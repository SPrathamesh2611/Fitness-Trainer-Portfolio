const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, message, service, location, date, time, type } = await req.json();

    let subject = '';
    let body = '';

    if (type === 'booking') {
      subject = `New Booking Request from ${name}`;
      body = `
<h2>New Booking Request</h2>
<p><strong>Name:</strong> ${name}</p>
<p><strong>Phone:</strong> ${phone}</p>
<p><strong>Email:</strong> ${email || 'Not provided'}</p>
<p><strong>Service:</strong> ${service}</p>
<p><strong>Location:</strong> ${location}</p>
<p><strong>Date:</strong> ${date}</p>
<p><strong>Time:</strong> ${time}</p>
<p><strong>Message:</strong> ${message || 'None'}</p>
      `;
    } else {
      subject = `New Enquiry from ${name}`;
      body = `
<h2>New Contact Enquiry</h2>
<p><strong>Name:</strong> ${name}</p>
<p><strong>Email:</strong> ${email}</p>
<p><strong>Message:</strong> ${message}</p>
      `;
    }

    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

    if (!RESEND_API_KEY) {
      console.log('No RESEND_API_KEY set. Enquiry received:', { name, email, phone, message, service, type });
      return new Response(JSON.stringify({ success: true, method: 'logged' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'SwapnilFit <onboarding@resend.dev>',
        to: ['trainwithswapnilr@gmail.com'],
        subject,
        html: body,
      }),
    });

    const data = await res.json();
    console.log('Resend response:', data);

    return new Response(JSON.stringify({ success: true, data }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
