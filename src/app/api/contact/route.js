// Contact form API handler
// In production, connect to your email service (SendGrid, SMTP, etc.)
// For now, this returns success so the contact form works without backend

export async function POST(request) {
  try {
    const data = await request.json();

    // Log for development
    console.log('Contact form submission:', data);

    // TODO: Send email or save to database
    // Example: integrate with SendGrid, Telegram bot, or Notion

    return Response.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
