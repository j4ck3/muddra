# muddra.com

Website for Hjälmarens Sjötjänst AB: services, past jobs and a contact form for job inquiries.

Built with TypeScript, [Astro](https://astro.build) and Tailwind CSS. There is no database. The services are listed in `src/data/services.ts`, with their images in `public/Assets/Imgs/Services`. The contact form is sent by email over SMTP.

## Development

```sh
cp .env.example .env   # SMTP settings, only needed to send the contact form
npm install
npm run dev            # http://localhost:4321
npm run build          # type-check and build
```

## Deployment

The VPS is arm64:

```sh
docker buildx build --platform linux/arm64 -t ghcr.io/j4ck3/muddra:latest --push .
```

The container listens on port 8080 and needs the variables in `.env.example`. The existing `.env` on the VPS uses the older `SmtpSettings__*` names, which its `compose.yml` can map:

```yaml
environment:
  SMTP_HOST: ${SmtpSettings__Host}
  SMTP_PORT: ${SmtpSettings__Port}
  SMTP_USERNAME: ${SmtpSettings__RelayUsername}
  SMTP_KEY: ${SmtpSettings__RelayKey}
  CONTACT_RECIPIENTS: ${SmtpSettings__Reciver1},${SmtpSettings__Reciver2}
```
