# Contact Form Email Setup

This guide explains how to configure the contact form to send emails.

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# SMTP credentials for sending emails (Gmail recommended)
CONTACT_MAIL_ADDRESS="your-email@gmail.com"
CONTACT_MAIL_PASSWORD="your-app-password"

# Email address where contact form submissions will be sent
CONTACT_RECIPIENT_EMAIL="recipient@example.com"
```

## Gmail Setup (Recommended)

### Step 1: Enable 2-Step Verification

1. Go to your Google Account settings
2. Navigate to Security
3. Enable 2-Step Verification

### Step 2: Generate App Password

1. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" and "Other (Custom name)"
3. Enter "Shopify Contact Form" as the name
4. Click "Generate"
5. Copy the 16-character password (no spaces)

### Step 3: Configure Environment Variables

```env
CONTACT_MAIL_ADDRESS="your-email@gmail.com"
CONTACT_MAIL_PASSWORD="xxxx xxxx xxxx xxxx"  # Use the app password here
CONTACT_RECIPIENT_EMAIL="contact@yourdomain.com"  # Where you want to receive emails
```

## Other Email Providers

### Outlook/Hotmail

```env
CONTACT_MAIL_ADDRESS="your-email@outlook.com"
CONTACT_MAIL_PASSWORD="your-password"
CONTACT_RECIPIENT_EMAIL="contact@yourdomain.com"
```

You may need to update the transporter configuration in `src/sections/contact/v2/form/server/contact-us-form-submit.ts`:

```typescript
const transporter = nodemailer.createTransport({
  host: 'smtp-mail.outlook.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.CONTACT_MAIL_ADDRESS,
    pass: process.env.CONTACT_MAIL_PASSWORD,
  },
});
```

### Custom SMTP Server

```typescript
const transporter = nodemailer.createTransport({
  host: 'smtp.yourdomain.com',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.CONTACT_MAIL_ADDRESS,
    pass: process.env.CONTACT_MAIL_PASSWORD,
  },
});
```

## Testing

1. Fill out the contact form on `/contact`
2. Submit the form
3. Check the recipient email inbox (CONTACT_RECIPIENT_EMAIL)
4. The email will include:
   - Sender's name and email
   - Subject
   - Phone (if provided)
   - Message content

## Troubleshooting

### Emails not sending

- Verify all environment variables are set correctly
- Check that `.env.local` is in the root directory
- Restart your development server after adding/changing environment variables
- For Gmail, ensure you're using an App Password, not your regular password
- Check server logs for error messages

### "Email service is not configured" error

- Ensure all three environment variables are set:
  - `CONTACT_MAIL_ADDRESS`
  - `CONTACT_MAIL_PASSWORD`
  - `CONTACT_RECIPIENT_EMAIL`

### Gmail authentication errors

- Make sure 2-Step Verification is enabled
- Use an App Password, not your regular Gmail password
- Verify the email address is correct

## Security Notes

- Never commit `.env.local` to version control
- Use App Passwords for Gmail instead of your main password
- Keep your environment variables secure
- Consider using a dedicated email account for contact forms
