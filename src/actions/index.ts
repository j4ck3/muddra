import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z.object({
      email: z.email().max(254),
      name: z.string().trim().min(1).max(200),
      message: z.string().trim().min(1).max(5000),
      area: z.string().trim().min(1).max(200),
      // Honeypot: hidden from people, filled in by bots.
      lastName: z.string().nullish(),
    }),
    handler: async ({ lastName, ...message }) => {
      if (lastName) return { sent: true as const };
      try {
        // Imported here so that missing SMTP settings fail inside this try.
        const { sendContactEmail } = await import('../lib/email');
        await sendContactEmail(message);
        return { sent: true as const };
      } catch (error) {
        console.error('Contact form email failed:', error);
        return { sent: false as const, message };
      }
    },
  }),
};
