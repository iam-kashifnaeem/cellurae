import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

// Compatibility endpoint for previously published forms, which already save leads.
// Never insert again or log customer messages. Notifications await sender verification.
Deno.serve(req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  return new Response(JSON.stringify({ queued: false, reason: 'awaiting_sender_verification' }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})