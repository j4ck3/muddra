import { CONTACT_RECIPIENTS, SMTP_HOST, SMTP_KEY, SMTP_PORT, SMTP_USERNAME } from 'astro:env/server';
import nodemailer from 'nodemailer';

export interface ContactMessage {
  email: string;
  name: string;
  message: string;
  area: string;
}

const transport = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  requireTLS: true,
  connectionTimeout: 10_000,
  auth: { user: SMTP_USERNAME, pass: SMTP_KEY },
});

export async function sendContactEmail({ email, name, message, area }: ContactMessage) {
  await transport.sendMail({
    from: 'noreply@muddra.com',
    to: CONTACT_RECIPIENTS.split(',').map((address) => address.trim()),
    replyTo: email,
    subject: `Meddelande från ${name}`,
    text: [`Namn: ${name}`, `E-post: ${email}`, `Adress / Område: ${area}`, '', message].join('\n'),
  });
}
