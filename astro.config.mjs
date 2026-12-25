// @ts-check
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField } from 'astro/config';

export default defineConfig({
  site: 'https://muddra.com',
  adapter: node({ mode: 'standalone' }),
  security: {
    // Traefik terminates TLS. Without this, Astro sees http:// and its origin
    // check rejects every submission of the contact form.
    allowedDomains: [{ hostname: 'muddra.com', protocol: 'https' }],
  },
  // Paths from the old ASP.NET site.
  redirects: {
    '/Home': '/',
    '/home': '/',
    '/Home/Index': '/',
    '/home/index': '/',
    '/Home/Tos': '/villkor',
    '/home/tos': '/villkor',
    '/Home/Contact': '/#contact-form',
    '/home/contact': '/#contact-form',
  },
  env: {
    schema: {
      SMTP_HOST: envField.string({ context: 'server', access: 'secret' }),
      SMTP_PORT: envField.number({ context: 'server', access: 'secret', default: 587 }),
      SMTP_USERNAME: envField.string({ context: 'server', access: 'secret' }),
      SMTP_KEY: envField.string({ context: 'server', access: 'secret' }),
      // Comma-separated addresses that receive the contact form.
      CONTACT_RECIPIENTS: envField.string({ context: 'server', access: 'secret' }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
