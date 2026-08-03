import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import * as bcrypt from 'bcryptjs';

const MIGRATION_SQL = `
DO $$
BEGIN
  -- Enums
  BEGIN CREATE TYPE "WebhookStatus" AS ENUM ('PENDING','SUCCESS','FAILED','RETRYING'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "Role" AS ENUM ('ADMIN','AFFILIATE'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "UserStatus" AS ENUM ('ACTIVE','INACTIVE','SUSPENDED','PENDING'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "ReferralStatus" AS ENUM ('PENDING','APPROVED','REJECTED'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "ConversionType" AS ENUM ('SIGNUP','PURCHASE','TRIAL','LEAD'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "ConversionStatus" AS ENUM ('PENDING','APPROVED','REJECTED'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "CommissionStatus" AS ENUM ('PENDING','APPROVED','PAID','CANCELLED','CLAWBACK'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "PayoutMethod" AS ENUM ('PAYPAL','BANK_TRANSFER','STRIPE','WISE','BANK_CSV','STRIPE_CONNECT'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "PayoutStatus" AS ENUM ('PENDING','PROCESSING','COMPLETED','FAILED'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "CommissionRuleType" AS ENUM ('PERCENTAGE','FIXED'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "TransactionStatus" AS ENUM ('PENDING','COMPLETED','REFUNDED','FAILED'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "EmailTemplateType" AS ENUM ('WELCOME_EMAIL','FIRST_REFERRAL','NEW_REFERRAL','PARTNER_PAID','PARTNER_INVITATION','PARTNER_APPROVAL','PARTNER_DECLINED','COMMISSION_APPROVED','PAYOUT_GENERATED','REFERRAL_CONVERTED'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "EmailStatus" AS ENUM ('PENDING','SENT','FAILED','BOUNCED'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "ReportFrequency" AS ENUM ('DAILY','WEEKLY','BIWEEKLY','MONTHLY'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "InvoiceStatus" AS ENUM ('DRAFT','ISSUED','PAID','CANCELLED','OVERDUE'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "TeamRole" AS ENUM ('OWNER','ADMIN','MANAGER','VIEWER'); EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN CREATE TYPE "TeamMemberStatus" AS ENUM ('PENDING','ACTIVE','DEACTIVATED'); EXCEPTION WHEN duplicate_object THEN null; END;

  -- Tables
  CREATE TABLE IF NOT EXISTS "users" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"email" TEXT NOT NULL,"name" TEXT NOT NULL,"password" TEXT NOT NULL,"role" "Role" NOT NULL DEFAULT 'AFFILIATE',"status" "UserStatus" NOT NULL DEFAULT 'PENDING',"last_login" TIMESTAMP(3),"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"profile_picture" TEXT,CONSTRAINT "users_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "partner_groups" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"name" TEXT NOT NULL,"description" TEXT,"commission_rate" DOUBLE PRECISION NOT NULL,"signup_url" TEXT,"is_default" BOOLEAN NOT NULL DEFAULT false,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "partner_groups_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "affiliates" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"user_id" TEXT NOT NULL,"referral_code" TEXT NOT NULL,"payout_details" JSONB NOT NULL DEFAULT '{}'::jsonb,"balance_cents" INTEGER NOT NULL DEFAULT 0,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"partner_group_id" TEXT,CONSTRAINT "affiliates_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "referrals" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"affiliate_id" TEXT NOT NULL,"lead_name" TEXT NOT NULL,"lead_email" TEXT NOT NULL,"lead_phone" TEXT,"subscription_id" TEXT,"status" "ReferralStatus" NOT NULL DEFAULT 'PENDING',"notes" TEXT,"metadata" JSONB NOT NULL DEFAULT '{}'::jsonb,"reviewed_by" TEXT,"reviewed_at" TIMESTAMP(3),"review_notes" TEXT,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "referrals_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "referral_clicks" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"referral_id" TEXT NOT NULL,"ip_address" TEXT NOT NULL,"user_agent" TEXT,"referer" TEXT,"metadata" JSONB NOT NULL DEFAULT '{}'::jsonb,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "referral_clicks_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "conversions" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"affiliate_id" TEXT NOT NULL,"referral_id" TEXT,"event_type" "ConversionType" NOT NULL,"amount_cents" INTEGER NOT NULL,"currency" TEXT NOT NULL DEFAULT 'USD',"status" "ConversionStatus" NOT NULL DEFAULT 'PENDING',"event_metadata" JSONB NOT NULL DEFAULT '{}'::jsonb,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "conversions_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "commissions" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"conversion_id" TEXT NOT NULL,"affiliate_id" TEXT NOT NULL,"user_id" TEXT NOT NULL,"amount_cents" INTEGER NOT NULL,"rate" DOUBLE PRECISION NOT NULL,"status" "CommissionStatus" NOT NULL DEFAULT 'PENDING',"approved_by" TEXT,"approved_at" TIMESTAMP(3),"paid_at" TIMESTAMP(3),"matures_at" TIMESTAMP(3),"clawback_note" TEXT,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"payout_id" TEXT,CONSTRAINT "commissions_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "payouts" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"affiliate_id" TEXT NOT NULL,"user_id" TEXT NOT NULL,"amount_cents" INTEGER NOT NULL,"commission_count" INTEGER NOT NULL DEFAULT 0,"method" TEXT,"status" "PayoutStatus" NOT NULL DEFAULT 'PENDING',"notes" TEXT,"processed_at" TIMESTAMP(3),"created_by" TEXT NOT NULL,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "payouts_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "commission_rules" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"name" TEXT NOT NULL,"type" "CommissionRuleType" NOT NULL,"value" DOUBLE PRECISION NOT NULL,"conditions" JSONB NOT NULL DEFAULT '{}'::jsonb,"is_default" BOOLEAN NOT NULL DEFAULT false,"is_active" BOOLEAN NOT NULL DEFAULT true,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "commission_rules_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "audit_logs" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"actor_id" TEXT NOT NULL,"action" TEXT NOT NULL,"object_type" TEXT NOT NULL,"object_id" TEXT NOT NULL,"payload" JSONB NOT NULL DEFAULT '{}'::jsonb,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "otps" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"email" TEXT NOT NULL,"code" TEXT NOT NULL,"expires_at" TIMESTAMP(3) NOT NULL,"is_used" BOOLEAN NOT NULL DEFAULT false,"attempts" INTEGER NOT NULL DEFAULT 0,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "otps_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "program_settings" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"program_id" TEXT NOT NULL,"product_name" TEXT NOT NULL,"program_name" TEXT NOT NULL,"website_url" TEXT NOT NULL,"currency" TEXT NOT NULL DEFAULT 'INR',"blocked_countries" JSONB NOT NULL DEFAULT '[]'::jsonb,"portal_subdomain" TEXT NOT NULL,"terms_of_service" TEXT,"minimum_payout_threshold" INTEGER NOT NULL DEFAULT 0,"payout_term" TEXT NOT NULL DEFAULT 'NET-15',"payout_methods" JSONB NOT NULL DEFAULT '["PAYPAL"]'::jsonb,"brand_background_color" TEXT NOT NULL DEFAULT '#000000',"brand_button_color" TEXT NOT NULL DEFAULT '#000000',"brand_text_color" TEXT NOT NULL DEFAULT '#ffffff',"company_logo" TEXT,"favicon" TEXT,"cookie_duration" INTEGER NOT NULL DEFAULT 30,"url_parameters" JSONB NOT NULL DEFAULT '[]'::jsonb,"hide_customer_emails" BOOLEAN NOT NULL DEFAULT true,"disable_personalized_links" BOOLEAN NOT NULL DEFAULT false,"block_keywords" JSONB NOT NULL DEFAULT '[]'::jsonb,"block_social_media_ads" JSONB NOT NULL DEFAULT '[]'::jsonb,"allow_manual_lead_submission" BOOLEAN NOT NULL DEFAULT false,"program_wide_coupon_code" TEXT,"hide_partner_links" BOOLEAN NOT NULL DEFAULT false,"require_business_email" BOOLEAN NOT NULL DEFAULT false,"enable_postbacks" BOOLEAN NOT NULL DEFAULT false,"auto_approve_payouts" BOOLEAN NOT NULL DEFAULT false,"payout_frequency" TEXT NOT NULL DEFAULT 'MONTHLY',"commission_hold_days" INTEGER NOT NULL DEFAULT 30,"min_payout_cents" INTEGER NOT NULL DEFAULT 100000,"company_name" TEXT,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "program_settings_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "transactions" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"referral_id" TEXT NOT NULL,"affiliate_id" TEXT NOT NULL,"customer_id" TEXT,"customer_name" TEXT NOT NULL,"customer_email" TEXT NOT NULL,"amount_cents" INTEGER NOT NULL,"commission_cents" INTEGER NOT NULL,"commission_rate" DOUBLE PRECISION NOT NULL,"status" "TransactionStatus" NOT NULL DEFAULT 'PENDING',"description" TEXT,"invoice_id" TEXT,"payment_method" TEXT,"paid_at" TIMESTAMP(3),"created_by" TEXT NOT NULL,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "transactions_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "email_templates" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"type" "EmailTemplateType" NOT NULL,"name" TEXT NOT NULL,"subject" TEXT NOT NULL,"body" TEXT NOT NULL,"variables" JSONB NOT NULL DEFAULT '[]'::jsonb,"is_active" BOOLEAN NOT NULL DEFAULT true,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "email_templates_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "email_logs" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"template_id" TEXT NOT NULL,"recipient_id" TEXT NOT NULL,"recipient_email" TEXT NOT NULL,"subject" TEXT NOT NULL,"body" TEXT NOT NULL,"status" "EmailStatus" NOT NULL DEFAULT 'PENDING',"sent_at" TIMESTAMP(3),"error" TEXT,"metadata" JSONB NOT NULL DEFAULT '{}'::jsonb,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "email_logs_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "integration_settings" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"user_id" TEXT NOT NULL,"provider" TEXT NOT NULL,"api_key" TEXT,"public_key" TEXT,"webhook_url" TEXT,"tracking_script" TEXT,"is_active" BOOLEAN NOT NULL DEFAULT true,"config" JSONB NOT NULL DEFAULT '{}'::jsonb,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "integration_settings_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "webhooks" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"name" TEXT NOT NULL,"url" TEXT NOT NULL,"secret" TEXT NOT NULL,"events" JSONB NOT NULL DEFAULT '[]'::jsonb,"is_active" BOOLEAN NOT NULL DEFAULT true,"failure_count" INTEGER NOT NULL DEFAULT 0,"last_triggered_at" TIMESTAMP(3),"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "webhooks_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "webhook_logs" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"webhook_id" TEXT NOT NULL,"event_type" TEXT NOT NULL,"payload" JSONB NOT NULL DEFAULT '{}'::jsonb,"status" "WebhookStatus" NOT NULL DEFAULT 'PENDING',"status_code" INTEGER,"response" TEXT,"error" TEXT,"attempts" INTEGER NOT NULL DEFAULT 0,"next_retry_at" TIMESTAMP(3),"completed_at" TIMESTAMP(3),"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "webhook_logs_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "scheduled_reports" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"name" TEXT NOT NULL,"report_type" TEXT NOT NULL,"frequency" "ReportFrequency" NOT NULL DEFAULT 'WEEKLY',"recipients" JSONB NOT NULL DEFAULT '[]'::jsonb,"filters" JSONB NOT NULL DEFAULT '{}'::jsonb,"format" TEXT NOT NULL DEFAULT 'csv',"is_active" BOOLEAN NOT NULL DEFAULT true,"last_run_at" TIMESTAMP(3),"next_run_at" TIMESTAMP(3),"created_by" TEXT NOT NULL,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "scheduled_reports_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "saved_reports" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"name" TEXT NOT NULL,"description" TEXT,"report_type" TEXT NOT NULL,"columns" JSONB NOT NULL DEFAULT '[]'::jsonb,"filters" JSONB NOT NULL DEFAULT '{}'::jsonb,"sort_by" TEXT,"sort_order" TEXT DEFAULT 'desc',"created_by" TEXT NOT NULL,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "saved_reports_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "api_keys" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"name" TEXT NOT NULL,"key" TEXT,"key_hash" TEXT NOT NULL,"prefix" TEXT NOT NULL,"user_id" TEXT NOT NULL,"scopes" JSONB NOT NULL DEFAULT '["read"]'::jsonb,"rate_limit" INTEGER NOT NULL DEFAULT 100,"is_active" BOOLEAN NOT NULL DEFAULT true,"last_used_at" TIMESTAMP(3),"expires_at" TIMESTAMP(3),"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "api_keys_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "api_usage_logs" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"api_key_id" TEXT NOT NULL,"endpoint" TEXT NOT NULL,"method" TEXT NOT NULL,"status_code" INTEGER NOT NULL,"response_ms" INTEGER NOT NULL,"ip_address" TEXT,"user_agent" TEXT,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "api_usage_logs_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "rate_limit_entries" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"identifier" TEXT NOT NULL,"endpoint" TEXT NOT NULL,"window_start" TIMESTAMP(3) NOT NULL,"request_count" INTEGER NOT NULL DEFAULT 0,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "rate_limit_entries_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "coupons" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"code" TEXT NOT NULL,"description" TEXT,"discount_type" TEXT NOT NULL DEFAULT 'PERCENTAGE',"discount_value" DOUBLE PRECISION NOT NULL,"currency" TEXT NOT NULL DEFAULT 'INR',"max_uses" INTEGER,"used_count" INTEGER NOT NULL DEFAULT 0,"affiliate_id" TEXT,"program_id" TEXT,"is_active" BOOLEAN NOT NULL DEFAULT true,"starts_at" TIMESTAMP(3),"expires_at" TIMESTAMP(3),"created_by" TEXT NOT NULL,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "coupons_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "resources" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"title" TEXT NOT NULL,"description" TEXT,"type" TEXT NOT NULL,"file_url" TEXT NOT NULL,"file_name" TEXT NOT NULL,"file_size" INTEGER,"mime_type" TEXT,"category" TEXT,"tags" JSONB NOT NULL DEFAULT '[]'::jsonb,"downloads" INTEGER NOT NULL DEFAULT 0,"is_active" BOOLEAN NOT NULL DEFAULT true,"created_by" TEXT NOT NULL,"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "resources_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "invoices" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"invoice_number" TEXT NOT NULL,"affiliate_id" TEXT NOT NULL,"payout_id" TEXT,"amount_cents" INTEGER NOT NULL,"tax_cents" INTEGER NOT NULL DEFAULT 0,"total_cents" INTEGER NOT NULL,"currency" TEXT NOT NULL DEFAULT 'INR',"status" "InvoiceStatus" NOT NULL DEFAULT 'DRAFT',"line_items" JSONB NOT NULL DEFAULT '[]'::jsonb,"billing_info" JSONB NOT NULL DEFAULT '{}'::jsonb,"notes" TEXT,"issued_at" TIMESTAMP(3),"due_at" TIMESTAMP(3),"paid_at" TIMESTAMP(3),"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "invoices_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "programs" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"name" TEXT NOT NULL,"slug" TEXT NOT NULL,"description" TEXT,"commission_rate" DOUBLE PRECISION NOT NULL DEFAULT 20,"commission_type" TEXT NOT NULL DEFAULT 'PERCENTAGE',"cookie_duration" INTEGER NOT NULL DEFAULT 30,"currency" TEXT NOT NULL DEFAULT 'INR',"is_active" BOOLEAN NOT NULL DEFAULT true,"is_default" BOOLEAN NOT NULL DEFAULT false,"auto_approve" BOOLEAN NOT NULL DEFAULT false,"min_payout_cents" INTEGER NOT NULL DEFAULT 100000,"payout_frequency" TEXT NOT NULL DEFAULT 'MONTHLY',"terms_url" TEXT,"logo_url" TEXT,"brand_color" TEXT NOT NULL DEFAULT '#10b981',"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "programs_pkey" PRIMARY KEY ("id"));
  CREATE TABLE IF NOT EXISTS "team_members" ("id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,"email" TEXT NOT NULL,"name" TEXT NOT NULL,"role" "TeamRole" NOT NULL DEFAULT 'VIEWER',"permissions" JSONB NOT NULL DEFAULT '[]'::jsonb,"invited_by" TEXT NOT NULL,"user_id" TEXT,"status" "TeamMemberStatus" NOT NULL DEFAULT 'PENDING',"invited_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"accepted_at" TIMESTAMP(3),"created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "team_members_pkey" PRIMARY KEY ("id"));

  -- Unique indexes
  CREATE UNIQUE INDEX IF NOT EXISTS "users_email_key" ON "users"("email");
  CREATE UNIQUE INDEX IF NOT EXISTS "affiliates_user_id_key" ON "affiliates"("user_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "affiliates_referral_code_key" ON "affiliates"("referral_code");
  CREATE UNIQUE INDEX IF NOT EXISTS "program_settings_program_id_key" ON "program_settings"("program_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "integration_settings_user_id_key" ON "integration_settings"("user_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "api_keys_key_hash_key" ON "api_keys"("key_hash");
  CREATE UNIQUE INDEX IF NOT EXISTS "coupons_code_key" ON "coupons"("code");
  CREATE UNIQUE INDEX IF NOT EXISTS "invoices_invoice_number_key" ON "invoices"("invoice_number");
  CREATE UNIQUE INDEX IF NOT EXISTS "programs_slug_key" ON "programs"("slug");
  CREATE UNIQUE INDEX IF NOT EXISTS "team_members_email_key" ON "team_members"("email");
  CREATE UNIQUE INDEX IF NOT EXISTS "rate_limit_entries_identifier_endpoint_window_start_key" ON "rate_limit_entries"("identifier","endpoint","window_start");

  -- Regular indexes
  CREATE INDEX IF NOT EXISTS "otps_email_idx" ON "otps"("email");
  CREATE INDEX IF NOT EXISTS "otps_code_idx" ON "otps"("code");
  CREATE INDEX IF NOT EXISTS "email_logs_recipient_id_idx" ON "email_logs"("recipient_id");
  CREATE INDEX IF NOT EXISTS "email_logs_template_id_idx" ON "email_logs"("template_id");
  CREATE INDEX IF NOT EXISTS "webhook_logs_webhook_id_idx" ON "webhook_logs"("webhook_id");
  CREATE INDEX IF NOT EXISTS "webhook_logs_event_type_idx" ON "webhook_logs"("event_type");
  CREATE INDEX IF NOT EXISTS "webhook_logs_status_idx" ON "webhook_logs"("status");
  CREATE INDEX IF NOT EXISTS "api_keys_key_hash_idx" ON "api_keys"("key_hash");
  CREATE INDEX IF NOT EXISTS "api_keys_user_id_idx" ON "api_keys"("user_id");
  CREATE INDEX IF NOT EXISTS "api_usage_logs_api_key_id_idx" ON "api_usage_logs"("api_key_id");
  CREATE INDEX IF NOT EXISTS "api_usage_logs_created_at_idx" ON "api_usage_logs"("created_at");
  CREATE INDEX IF NOT EXISTS "api_usage_logs_endpoint_idx" ON "api_usage_logs"("endpoint");
  CREATE INDEX IF NOT EXISTS "rate_limit_entries_identifier_idx" ON "rate_limit_entries"("identifier");
  CREATE INDEX IF NOT EXISTS "coupons_code_idx" ON "coupons"("code");
  CREATE INDEX IF NOT EXISTS "coupons_affiliate_id_idx" ON "coupons"("affiliate_id");
  CREATE INDEX IF NOT EXISTS "invoices_affiliate_id_idx" ON "invoices"("affiliate_id");
  CREATE INDEX IF NOT EXISTS "invoices_invoice_number_idx" ON "invoices"("invoice_number");

  -- Foreign keys
  BEGIN ALTER TABLE "affiliates" ADD CONSTRAINT "affiliates_partner_group_id_fkey" FOREIGN KEY ("partner_group_id") REFERENCES "partner_groups"("id") ON DELETE SET NULL ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "affiliates" ADD CONSTRAINT "affiliates_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "referrals" ADD CONSTRAINT "referrals_affiliate_id_fkey" FOREIGN KEY ("affiliate_id") REFERENCES "affiliates"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "referral_clicks" ADD CONSTRAINT "referral_clicks_referral_id_fkey" FOREIGN KEY ("referral_id") REFERENCES "referrals"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "conversions" ADD CONSTRAINT "conversions_affiliate_id_fkey" FOREIGN KEY ("affiliate_id") REFERENCES "affiliates"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "conversions" ADD CONSTRAINT "conversions_referral_id_fkey" FOREIGN KEY ("referral_id") REFERENCES "referrals"("id") ON DELETE SET NULL ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "commissions" ADD CONSTRAINT "commissions_affiliate_id_fkey" FOREIGN KEY ("affiliate_id") REFERENCES "affiliates"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "commissions" ADD CONSTRAINT "commissions_conversion_id_fkey" FOREIGN KEY ("conversion_id") REFERENCES "conversions"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "commissions" ADD CONSTRAINT "commissions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "commissions" ADD CONSTRAINT "commissions_payout_id_fkey" FOREIGN KEY ("payout_id") REFERENCES "payouts"("id") ON DELETE SET NULL ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "payouts" ADD CONSTRAINT "payouts_affiliate_id_fkey" FOREIGN KEY ("affiliate_id") REFERENCES "affiliates"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "payouts" ADD CONSTRAINT "payouts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "transactions" ADD CONSTRAINT "transactions_referral_id_fkey" FOREIGN KEY ("referral_id") REFERENCES "referrals"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "transactions" ADD CONSTRAINT "transactions_affiliate_id_fkey" FOREIGN KEY ("affiliate_id") REFERENCES "affiliates"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "email_logs" ADD CONSTRAINT "email_logs_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "email_templates"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "webhook_logs" ADD CONSTRAINT "webhook_logs_webhook_id_fkey" FOREIGN KEY ("webhook_id") REFERENCES "webhooks"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
  BEGIN ALTER TABLE "api_usage_logs" ADD CONSTRAINT "api_usage_logs_api_key_id_fkey" FOREIGN KEY ("api_key_id") REFERENCES "api_keys"("id") ON DELETE CASCADE ON UPDATE CASCADE; EXCEPTION WHEN duplicate_object THEN null; END;
END $$;
`;

export async function POST(request: NextRequest) {
  const setupSecret = request.headers.get('x-setup-secret');
  if (setupSecret !== process.env.JWT_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { email, password, name } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
    }

    // Step 1: Run entire migration as ONE query
    await prisma.$executeRawUnsafe(MIGRATION_SQL);

    // Step 2: Create admin user
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ message: 'Admin already exists', email });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: name || 'Admin',
        role: 'ADMIN',
        status: 'ACTIVE',
      },
    });

    // Step 3: Create default commission rule
    await prisma.commissionRule.upsert({
      where: { id: 'default-rule' },
      update: {},
      create: {
        id: 'default-rule',
        name: 'Standard Rate',
        type: 'PERCENTAGE',
        value: 15,
        isDefault: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Admin created successfully',
      admin: { id: admin.id, email: admin.email, role: admin.role },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
