import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const allowedOrigins = ["https://www.cellurae.com", "https://celluraecom.lovable.app", "http://localhost:8080"];
Deno.serve(async (request) => {
  const origin = request.headers.get("origin") ?? "";
  const originAllowed = allowedOrigins.includes(origin) || /^https:\/\/id-preview--[a-z0-9-]+\.lovable\.app$/.test(origin);
  const headers = { "Access-Control-Allow-Origin": originAllowed ? origin : allowedOrigins[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Content-Type": "application/json" };
  if (request.method === "OPTIONS") return new Response(null,{headers});
  if (request.method !== "POST" || !originAllowed) return new Response(JSON.stringify({error:"Request not allowed"}),{status:403,headers});
  const url = Deno.env.get("SUPABASE_URL"); const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return new Response(JSON.stringify({error:"Document service unavailable"}),{status:503,headers});
  const admin = createClient(url,key);
  try {
    const type = request.headers.get("content-type") ?? "";
    if (type.includes("multipart/form-data")) {
      const length = Number(request.headers.get("content-length") ?? 0);
      if (length > 6*1024*1024) return new Response(JSON.stringify({error:"Maximum document size is 5 MB"}),{status:413,headers});
      const form = await request.formData(); const token = String(form.get("token") ?? ""); const file = form.get("file");
      if (!/^[a-f0-9]{64}$/.test(token) || !(file instanceof File)) return new Response(JSON.stringify({error:"Invalid upload request"}),{status:400,headers});
      if (file.size === 0 || file.size > 5*1024*1024 || file.type !== "application/pdf") return new Response(JSON.stringify({error:"Upload a PDF no larger than 5 MB"}),{status:400,headers});
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (new TextDecoder().decode(bytes.slice(0,5)) !== "%PDF-") return new Response(JSON.stringify({error:"The document must be a valid PDF"}),{status:400,headers});
      const {data:invite,error:inviteError} = await admin.from("procurement_document_requests").select("id,expires_at").eq("token",token).gt("expires_at",new Date().toISOString()).maybeSingle();
      if (inviteError || !invite) return new Response(JSON.stringify({error:"This document link is invalid or expired"}),{status:403,headers});
      const {count} = await admin.from("procurement_documents").select("id",{count:"exact",head:true}).eq("request_id",invite.id);
      if ((count ?? 0) >= 5) return new Response(JSON.stringify({error:"This request has reached its five-document limit"}),{status:400,headers});
      const path = `${invite.id}/${crypto.randomUUID()}.pdf`;
      const {error:uploadError} = await admin.storage.from("procurement-documents").upload(path,bytes,{contentType:"application/pdf",upsert:false});
      if (uploadError) throw uploadError;
      const {error:recordError} = await admin.from("procurement_documents").insert({request_id:invite.id,storage_path:path,original_name:file.name.slice(0,200)});
      if (recordError) {await admin.storage.from("procurement-documents").remove([path]);throw recordError;}
      return new Response(JSON.stringify({success:true}),{headers});
    }
    const bearer = request.headers.get("authorization")?.replace(/^Bearer /,"") ?? "";
    const {data:{user},error:authError} = await admin.auth.getUser(bearer);
    if (authError || !user) return new Response(JSON.stringify({error:"Sign in as an administrator"}),{status:401,headers});
    const {data:role} = await admin.from("user_roles").select("role").eq("user_id",user.id).eq("role","admin").maybeSingle();
    if (!role) return new Response(JSON.stringify({error:"Administrator access required"}),{status:403,headers});
    const body = await request.json();
    if (body.action === "invite") {
      const {data:inquiry} = await admin.from("business_inquiries").select("id").eq("id",body.inquiry_id).eq("kind","government").maybeSingle();
      if (!inquiry) return new Response(JSON.stringify({error:"Procurement inquiry not found"}),{status:404,headers});
      const {data,error} = await admin.from("procurement_document_requests").insert({inquiry_id:inquiry.id}).select("token,expires_at").single();
      if (error) throw error;
      return new Response(JSON.stringify({url:`${origin}/procurement/upload?token=${data.token}`,expires_at:data.expires_at}),{headers});
    }
    if (body.action === "download") {
      const {data:doc} = await admin.from("procurement_documents").select("storage_path").eq("id",body.document_id).maybeSingle();
      if (!doc) return new Response(JSON.stringify({error:"Document not found"}),{status:404,headers});
      const {data,error} = await admin.storage.from("procurement-documents").createSignedUrl(doc.storage_path,300);
      if (error) throw error;
      return new Response(JSON.stringify({url:data.signedUrl}),{headers});
    }
    return new Response(JSON.stringify({error:"Unknown action"}),{status:400,headers});
  } catch { return new Response(JSON.stringify({error:"Document request could not be completed"}),{status:500,headers}); }
});