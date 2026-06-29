'use server';

import { contactSectionData } from '@/data/contact-section/v2';
import { ServerActionResponse } from '@/src/common-types';
import nodemailer from 'nodemailer';

export type ContactUsSchemaType = {
  name: string;
  email: string;
  company?: string;
  websiteUrl?: string;
  projectType?: string;
  budgetRange?: string;
  timeline?: string;
  message: string;
};

function getOptionLabel(
  options: { value: string; label: string }[],
  value: string
): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

function fieldBlock(label: string, value: string): string {
  return `
    <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
      <h3 style="margin: 0 0 8px 0; color: #333;">${label}:</h3>
      <p style="margin: 0; color: #666;">${value}</p>
    </div>
  `;
}

export async function contactUsFormSubmit(
  values: ContactUsSchemaType
): Promise<ServerActionResponse<boolean>> {
  const {
    name,
    email,
    company,
    websiteUrl,
    projectType,
    budgetRange,
    timeline,
    message,
  } = values;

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

  const { formOptions } = contactSectionData;
  const projectTypeLabel = getOptionLabel(
    formOptions.projectTypes,
    projectType ?? ''
  );
  const budgetRangeLabel = getOptionLabel(
    formOptions.budgetRanges,
    budgetRange ?? ''
  );
  const timelineLabel = getOptionLabel(formOptions.timelines, timeline ?? '');

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.CONTACT_MAIL_ADDRESS,
        pass: process.env.CONTACT_MAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"${name}" <${process.env.CONTACT_MAIL_ADDRESS}>`,
      replyTo: email,
      to: process.env.CONTACT_RECIPIENT_EMAIL,
      subject: `Consultation request: ${company ?? name} — ${projectTypeLabel}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00B070; margin-bottom: 20px;">New Shopify Consultation Request</h2>

          ${fieldBlock('Name', name)}
          ${fieldBlock('Email', `<a href="mailto:${email}" style="color: #00B070;">${email}</a>`)}
          ${fieldBlock('Company', company ?? '—')}
          ${fieldBlock('Website URL', websiteUrl ? `<a href="${websiteUrl}" style="color: #00B070;">${websiteUrl}</a>` : '—')}
          ${fieldBlock('Project type', projectTypeLabel)}
          ${fieldBlock('Budget range', budgetRangeLabel)}
          ${fieldBlock('Timeline', timelineLabel)}

          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
            <h3 style="margin: 0 0 8px 0; color: #333;">Message:</h3>
            <p style="margin: 0; color: #666; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return {
      isSuccess: true,
      data: true,
      message:
        'Thanks for your request. We’ll review your project and respond with next steps soon.',
    };
  } catch (error) {
    console.error('Email sending error:', error);

    return {
      isSuccess: false,
      data: null,
      message:
        'Failed to send message. Please try again later or contact us directly.',
    };
  }
}
