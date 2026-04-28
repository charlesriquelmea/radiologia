# Setup Guide - MercadoPago + Frappe LMS Integration

This guide will help you set up the MercadoPago payment integration and Frappe LMS backend.

## Prerequisites

1. **Database**: PostgreSQL database (Vercel Postgres, Supabase, Neon, etc.)
2. **MercadoPago Account**: Create an account at https://www.mercadopago.com.mx
3. **Frappe LMS Instance**: Running instance of Frappe LMS
4. **Resend Account**: For sending emails (https://resend.com)

## Environment Variables

Add these environment variables to your project:

```bash
# Database
DATABASE_URL="postgresql://user:password@host:5432/database"

# MercadoPago
MERCADOPAGO_ACCESS_TOKEN="your_access_token"
MERCADOPAGO_PUBLIC_KEY="your_public_key"
MERCADOPAGO_WEBHOOK_SECRET="your_webhook_secret" # Optional

# Frappe LMS
FRAPPE_API_URL="https://your-lms.com/api"
FRAPPE_API_KEY="your_api_key"
FRAPPE_API_SECRET="your_api_secret"

# Email (Resend)
RESEND_API_KEY="re_xxxxxxxxxxxx"
ADMIN_EMAIL="admin@academiaimagenmedica.com"

# Application
NEXT_PUBLIC_BASE_URL="https://your-app.vercel.app"
```

## Setup Steps

### 1. Database Setup

```bash
# Install dependencies
pnpm install

# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push
```

### 2. MercadoPago Setup

1. Go to https://www.mercadopago.com.mx/developers/panel
2. Create a new application
3. Get your credentials:
   - **Access Token**: Used for API calls
   - **Public Key**: Used for client-side integrations (if needed)
4. Configure webhook URL: `https://your-app.vercel.app/api/webhooks/mercadopago`
5. Subscribe to payment events

### 3. Frappe LMS Setup

1. Generate API keys in your Frappe LMS instance:
   - Go to: User → API Access → Generate Keys
2. Ensure your LMS has the following doctypes:
   - `LMS Course`
   - `LMS Enrollment`
   - `User`
3. Grant API permissions to create users and enrollments

### 4. Resend Setup

1. Sign up at https://resend.com
2. Verify your domain
3. Get your API key from the dashboard
4. Update the FROM_EMAIL in `lib/email-service.ts` if needed

## Testing

### Test Mode (MercadoPago)

Use MercadoPago's test credentials and test cards:

**Test Cards:**
- **Approved**: 5031 7557 3453 0604 (CVV: 123, Exp: any future date)
- **Rejected**: 5031 4332 1540 6351
- **Pending**: 5031 4332 1540 5066

### Webhook Testing

Use ngrok or similar tool for local testing:

```bash
# Install ngrok
npm install -g ngrok

# Start tunnel
ngrok http 3000

# Use the ngrok URL for webhook configuration
# Example: https://abc123.ngrok.io/api/webhooks/mercadopago
```

## Monitoring

### Database

```bash
# View database in Prisma Studio
pnpm db:studio
```

### Logs

Monitor application logs for:
- `[Orders]` - Order creation
- `[Webhook]` - Webhook processing
- `[Enrollment]` - Course enrollment
- `[Email]` - Email sending
- `[Frappe]` - Frappe LMS API calls
- `[MercadoPago]` - MercadoPago API calls

## Troubleshooting

### Webhook Not Receiving Events

1. Check webhook URL in MercadoPago dashboard
2. Ensure URL is publicly accessible
3. Check application logs for errors
4. Verify webhook signature (if enabled)

### Enrollment Failures

1. Check Frappe LMS API credentials
2. Verify API permissions in Frappe
3. Check course slug matches Frappe course name
4. Review `WebhookEvent` table for processing errors

### Email Not Sending

1. Verify Resend API key
2. Check domain verification in Resend
3. Review email service logs
4. Verify FROM_EMAIL is from verified domain

## Production Checklist

- [ ] Switch from test to production MercadoPago credentials
- [ ] Configure production webhook URL
- [ ] Set up database backups
- [ ] Configure monitoring and alerts
- [ ] Test complete purchase flow
- [ ] Verify email delivery
- [ ] Test Frappe LMS enrollment
- [ ] Set up error tracking (e.g., Sentry)
- [ ] Review security settings
- [ ] Test webhook signature validation

## Support

For issues:
1. Check application logs
2. Review database records in Prisma Studio
3. Check MercadoPago dashboard for payment status
4. Verify Frappe LMS enrollment status manually
