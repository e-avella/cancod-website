'use server';

import { ServerActionResponse } from '@/src/common-types';
import nodemailer from 'nodemailer';
import { ContactUsSchemaType } from '..';

export async function contactUsFormSubmit(
  values: ContactUsSchemaType
): Promise<ServerActionResponse<boolean>> {
  const { name, email, subject, message, phone } = values;

  // Validate environment variables
  if (!process.env.CONTACT_MAIL_ADDRESS || !process.env.CONTACT_MAIL_PASSWORD) {
    console.error('Missing email configuration: CONTACT_MAIL_ADDRESS or CONTACT_MAIL_PASSWORD');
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

    const mailOptions = {
      from: `"${name}" <${process.env.CONTACT_MAIL_ADDRESS}>`,
      replyTo: email,
      to: process.env.CONTACT_RECIPIENT_EMAIL,
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00B070; margin-bottom: 20px;">New Contact Form Submission</h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 8px 0; color: #333;">Name:</h3>
            <p style="margin: 0; color: #666;">${name}</p>
          </div>

          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 8px 0; color: #333;">Email:</h3>
            <p style="margin: 0; color: #666;"><a href="mailto:${email}" style="color: #00B070;">${email}</a></p>
          </div>

          ${
            phone
              ? `
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 8px 0; color: #333;">Phone:</h3>
            <p style="margin: 0; color: #666;"><a href="tel:${phone.replace(/\s/g, '')}" style="color: #00B070;">${phone}</a></p>
          </div>
          `
              : ''
          }

          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 8px 0; color: #333;">Subject:</h3>
            <p style="margin: 0; color: #666;">${subject}</p>
          </div>
          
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
      message: 'Thanks for getting in touch! We\'ll respond soon.',
    };
  } catch (error) {
    console.error('Email sending error:', error);

    return {
      isSuccess: false,
      data: null,
      message: 'Failed to send message. Please try again later or contact us directly.',
    };
  }
}
