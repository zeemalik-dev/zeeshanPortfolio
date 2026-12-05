import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  industry?: string;
  productType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  website?: string; // honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    // Silent honeypot drop for automated spam
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ message: 'Inquiry received' }, { status: 200 });
    }

    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const company = (body.company || '').trim();
    const industry = (body.industry || '').trim();
    const productType = (body.productType || '').trim();
    const budget = (body.budget || '').trim();
    const timeline = (body.timeline || '').trim();
    const message = (body.message || '').trim();

    if (name.length < 2) {
      return NextResponse.json(
        { message: 'Please provide your full name.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid business email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { message: 'Please share a brief description of your product or goal (at least 10 characters).' },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS;

    if (!gmailUser || !gmailPass) {
      return NextResponse.json(
        {
          message:
            'Email delivery is not configured in this environment yet. Please use WhatsApp or email directly.',
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const subjectIndustry = industry ? ` [${industry}]` : '';

    await transporter.sendMail({
      from: `"Portfolio Inquiry" <${gmailUser}>`,
      replyTo: email,
      to: gmailUser,
      subject: `New Product Inquiry${subjectIndustry} from ${name}`,
      text: [
        `Name: ${name}`,
        `Business Email: ${email}`,
        `Company / Project: ${company || 'Not specified'}`,
        `Industry: ${industry || 'Not specified'}`,
        `Product Type: ${productType || 'Not specified'}`,
        `Estimated Budget: ${budget || 'Not specified'}`,
        `Expected Timeline: ${timeline || 'Not specified'}`,
        '',
        'Project Brief:',
        message,
      ].join('\n'),
    });

    return NextResponse.json(
      { message: 'Inquiry sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending contact inquiry:', error);
    return NextResponse.json(
      { message: 'Unable to send message right now. Please try email or WhatsApp.' },
      { status: 500 }
    );
  }
}
