-- This script will be automatically run by Prisma
-- It creates the necessary tables for order tracking and payment processing

-- Tables are defined in prisma/schema.prisma
-- Run: pnpm db:push to sync the database

-- Manual SQL commands for reference:
-- CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_customer_email ON "Order"(customer_email);
-- CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_payment_status ON "Order"(payment_status);
-- CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_webhook_events_processed ON "WebhookEvent"(processed);
