'use server';

import { roleOptions } from '@/data/careers';
import { ServerActionResponse } from '@/src/common-types';
import nodemailer from 'nodemailer';

const MAX_CV_BYTES = 10 * 1024 * 1024;
const CV_PATTERN = /\.(pdf|doc|docx)$/i;

function fieldBlock(label: string, value: string): string {
  return `
    <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
      <h3 style="margin: 0 0 8px 0; color: #333;">${label}:</h3>
      <p style="margin: 0; color: #666;">${value}</p>
    </div>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function applicationFormSubmit(
  formData: FormData
): Promise<ServerActionResponse<boolean>> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim();
  const role = String(formData.get('role') ?? '').trim();
  const experience = String(formData.get('experience') ?? '').trim();
  const portfolio = String(formData.get('portfolio') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  const consent = formData.get('consent');
  const cv = formData.get('cv');

  if (!name) {
    return { isSuccess: false, data: null, message: 'Please enter your name.' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      isSuccess: false,
      data: null,
      message: 'Please enter a valid email.',
    };
  }

  if (!role || !roleOptions.includes(role)) {
    return {
      isSuccess: false,
      data: null,
      message: 'Please choose a role.',
    };
  }

  if (!(cv instanceof File) || cv.size === 0) {
    return {
      isSuccess: false,
      data: null,
      message: 'Please attach your CV (PDF or Word).',
    };
  }

  if (!CV_PATTERN.test(cv.name)) {
    return {
      isSuccess: false,
      data: null,
      message: 'CV must be a PDF or Word document.',
    };
  }

  if (cv.size > MAX_CV_BYTES) {
    return {
      isSuccess: false,
      data: null,
      message: 'CV must be 10MB or smaller.',
    };
  }

  if (!message) {
    return {
      isSuccess: false,
      data: null,
      message: 'Please add a short cover note.',
    };
  }

  if (consent !== 'on' && consent !== 'true') {
    return {
      isSuccess: false,
      data: null,
      message: 'Please accept to continue.',
    };
  }

  if (
    portfolio &&
    !/^https?:\/\/.+/i.test(portfolio)
  ) {
    return {
      isSuccess: false,
      data: null,
      message: 'Please enter a valid portfolio URL.',
    };
  }

  if (!process.env.CONTACT_MAIL_ADDRESS || !process.env.CONTACT_MAIL_PASSWORD) {
    console.error(
      'Missing email configuration: CONTACT_MAIL_ADDRESS or CONTACT_MAIL_PASSWORD'
    );
    return {
      isSuccess: false,
      data: null,
      message: 'Email service is not configured. Please contact support.',
    };
  }

  if (!process.env.CONTACT_RECIPIENT_EMAIL) {
    console.error('Missing recipient email: CONTACT_RECIPIENT_EMAIL');
    return {
      isSuccess: false,
      data: null,
      message: 'Email service is not configured. Please contact support.',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.CONTACT_MAIL_ADDRESS,
        pass: process.env.CONTACT_MAIL_PASSWORD,
      },
    });

    const cvBuffer = Buffer.from(await cv.arrayBuffer());
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeRole = escapeHtml(role);
    const safeMessage = escapeHtml(message);

    const mailOptions = {
      from: `"${name}" <${process.env.CONTACT_MAIL_ADDRESS}>`,
      replyTo: email,
      to: process.env.CONTACT_RECIPIENT_EMAIL,
      subject: `Application — ${role}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0E7A4F; margin-bottom: 20px;">New Job Application</h2>

          ${fieldBlock('Name', safeName)}
          ${fieldBlock('Email', `<a href="mailto:${safeEmail}" style="color: #0E7A4F;">${safeEmail}</a>`)}
          ${fieldBlock('Phone', phone ? escapeHtml(phone) : '—')}
          ${fieldBlock('Role', safeRole)}
          ${fieldBlock('Experience', experience ? escapeHtml(experience) : '—')}
          ${fieldBlock(
            'Portfolio / GitHub / LinkedIn',
            portfolio
              ? `<a href="${escapeHtml(portfolio)}" style="color: #0E7A4F;">${escapeHtml(portfolio)}</a>`
              : '—'
          )}

          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
            <h3 style="margin: 0 0 8px 0; color: #333;">Cover note:</h3>
            <p style="margin: 0; color: #666; white-space: pre-wrap;">${safeMessage}</p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: cv.name,
          content: cvBuffer,
        },
      ],
    };

    await transporter.sendMail(mailOptions);

    return {
      isSuccess: true,
      data: true,
      message:
        'Application received — thank you. We’ll review and get back to you either way, usually within a week.',
    };
  } catch (error) {
    console.error('Application email error:', error);

    return {
      isSuccess: false,
      data: null,
      message:
        'Failed to send application. Please try again later or email us directly.',
    };
  }
}
