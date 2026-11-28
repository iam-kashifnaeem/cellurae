import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3.25.76'

const schema = z.object({
  kind: z.enum(['lead', 'individual', 'employer', 'government', 'partner']),
  submission_key: z.string().uuid(),
  source_path: z.string().max(500).regex(/^\/[^?#]*$/),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(3).max(50),
  website: z.string().max(300).default(''),
  organization: z.string().max(200).optional(),
  service_slug: z.string().max(100).optional(),
  details: z.record(z.string().max(3000)).optional(),
  goal: z.string().trim().min(1).max(5000).optional(),
  source: z.string().max(100).optional(),
  interest_type: z.enum(['Community', 'Consultation', 'Products', 'Coaching', 'Laboratory', 'Advanced Wellness', 'Integrative Wellness', 'Nutrition', 'Hormonal Education', 'General', 'Wellness & Longevity', 'Weight Management', 'Digital Products']).optional(),
}).superRefine((v, ctx) => {
  if (v.website) ctx.addIssue({ code: 'custom', message: 'Submission rejected' })
  if (v.kind === 'lead' && (!v.goal || !v.interest_type)) ctx.addIssue({ code: 'custom', message: 'Inquiry category and message are required' })
})

Deno.serve(async req => {
  const headers = { ...corsHeaders, 'Content-Type': 'application/json' }
  if (req.method === 'OPTIONS') return new Response('ok', { headers })
  if (req.method !== 'POST') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers })
  try {
    const raw = await req.text()
    if (raw.length > 16000) return new Response(JSON.stringify({ error: 'Inquiry is too long' }), { status: 400, headers })
    const parsed = schema.safeParse(JSON.parse(raw))
    if (!parsed.success) return new Response(JSON.stringify({ error: 'Please provide valid inquiry and contact details' }), { status: 400, headers })
    const url = Deno.env.get('SUPABASE_URL')
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!url || !key) throw new Error('Missing configuration')
    // Public lead capture, not an authenticated action. No client-selected recipient or email trigger.
    const client = createClient(url, key)
    const { data: id, error } = await client.rpc('save_website_inquiry', { payload: parsed.data })
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 400, headers })
    // Sending remains unwired until the sender domain verifies; saved records are retained.
    return new Response(JSON.stringify({ saved: true, id, emailStatus: 'awaiting_sender_verification' }), { headers })
  } catch {
    return new Response(JSON.stringify({ error: 'Your inquiry could not be saved. Please try again.' }), { status: 500, headers })
  }
})