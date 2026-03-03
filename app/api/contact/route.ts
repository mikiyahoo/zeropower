import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.ethereal.email',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASS || '',
      },
    });

    // Email to ZEROPOWER team
    await transporter.sendMail({
      from: `"ZEROPOWER Contact Form" <${process.env.SMTP_USER}>`,
      to: 'hello@zeropower.com',
      subject: `New Enquiry: ${subject}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
        <body style="margin:0;padding:0;background:#050816;font-family:Inter,sans-serif;">
          <div style="max-width:600px;margin:0 auto;background:#0a0f2e;border:1px solid rgba(99,102,241,0.2);border-radius:16px;overflow:hidden;">
            <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4);padding:32px;text-align:center;">
              <h1 style="color:white;margin:0;font-size:28px;font-weight:700;letter-spacing:-0.5px;">ZEROPOWER</h1>
              <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;font-size:14px;">New Contact Form Submission</p>
            </div>
            <div style="padding:32px;">
              <table style="width:100%;border-collapse:collapse;">
                ${[
                  ['Name', name],
                  ['Email', email],
                  ['Company', company || 'Not provided'],
                  ['Subject', subject],
                ].map(([label, value]) => `
                  <tr>
                    <td style="padding:10px 0;color:#94a3b8;font-size:12px;font-weight:600;text-transform:uppercase;width:100px;">${label}</td>
                    <td style="padding:10px 0;color:#e2e8f0;font-size:14px;">${value}</td>
                  </tr>
                `).join('')}
              </table>
              <div style="margin-top:20px;padding:20px;background:rgba(255,255,255,0.05);border-radius:12px;border:1px solid rgba(255,255,255,0.1);">
                <p style="color:#94a3b8;font-size:12px;font-weight:600;text-transform:uppercase;margin:0 0 8px;">Message</p>
                <p style="color:#e2e8f0;font-size:14px;line-height:1.7;margin:0;">${message.replace(/\n/g, '<br>')}</p>
              </div>
            </div>
            <div style="padding:20px 32px;border-top:1px solid rgba(255,255,255,0.08);text-align:center;">
              <p style="color:#64748b;font-size:12px;margin:0;">
                Sent via ZEROPOWER Contact Form &bull; Reply directly to ${email}
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
      replyTo: email,
    });

    // Confirmation email to sender
    await transporter.sendMail({
      from: `"ZEROPOWER" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'We received your message – ZEROPOWER',
      html: `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
        <body style="margin:0;padding:0;background:#f8fafc;font-family:Inter,sans-serif;">
          <div style="max-width:600px;margin:0 auto;background:white;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
            <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4);padding:40px;text-align:center;">
              <h1 style="color:white;margin:0;font-size:32px;font-weight:800;letter-spacing:-1px;">ZEROPOWER</h1>
              <p style="color:rgba(255,255,255,0.85);margin:12px 0 0;font-size:16px;">Thank you for reaching out!</p>
            </div>
            <div style="padding:40px;">
              <p style="font-size:16px;color:#334155;line-height:1.7;">Hi <strong>${name}</strong>,</p>
              <p style="font-size:15px;color:#475569;line-height:1.8;">
                Thank you for contacting ZEROPOWER. We've received your message and our team will get back to you 
                within <strong>24 hours</strong> on business days.
              </p>
              <div style="margin:28px 0;padding:24px;background:#f8fafc;border-radius:12px;border-left:4px solid #6366f1;">
                <p style="color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;margin:0 0 8px;">Your Subject</p>
                <p style="color:#1e293b;font-size:15px;font-weight:500;margin:0;">${subject}</p>
              </div>
              <p style="font-size:15px;color:#475569;line-height:1.8;">
                In the meantime, feel free to explore our services or connect with us on social media.
              </p>
              <div style="text-align:center;margin:32px 0;">
                <a href="https://zeropower.com" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:white;text-decoration:none;border-radius:12px;font-size:14px;font-weight:600;">
                  Visit ZEROPOWER
                </a>
              </div>
            </div>
            <div style="padding:20px 40px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="color:#94a3b8;font-size:12px;margin:0;">
                &copy; ${new Date().getFullYear()} ZEROPOWER. All rights reserved.<br>
                123 Innovation Drive, Tech City, TC 54321
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
