'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/i18n/LanguageContext';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  BookOpen,
  Server,
  Database,
  Shield,
  Layers,
  Mail,
  Webhook,
  BarChart3,
  Users,
  CreditCard,
  Settings,
  Code,
  Globe,
  Zap,
  FileText,
  HelpCircle,
  ChevronRight,
  CheckCircle2,
  Rocket,
  UserPlus,
  Link,
  DollarSign,
  PieChart,
  Bell,
  Key,
  MonitorSmartphone,
  Palette,
  Search,
} from 'lucide-react';

interface DocSection {
  icon: React.ReactNode;
  title: string;
  description: string;
  items: { label: string; detail: string }[];
}

export default function DocsPage() {
  const { t } = useTranslation();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const systemDocs: DocSection[] = [
    {
      icon: <Layers className="h-5 w-5 text-blue-600" />,
      title: t('docs.system.architecture'),
      description: t('docs.system.architectureDesc'),
      items: [
        { label: 'Frontend', detail: 'Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui' },
        { label: 'Backend', detail: 'Next.js App Router, 52 API Routes (REST)' },
        { label: 'Database', detail: 'PostgreSQL 16 + Prisma ORM (28 models)' },
        { label: 'Authentication', detail: 'JWT (jose) + OTP + Password-based login' },
        { label: 'Email', detail: 'Resend API + React Email templates' },
        { label: 'Hosting', detail: 'Vercel (serverless) / Docker (self-hosted)' },
      ],
    },
    {
      icon: <Database className="h-5 w-5 text-emerald-600" />,
      title: t('docs.system.database'),
      description: t('docs.system.databaseDesc'),
      items: [
        { label: 'User / Affiliate', detail: t('docs.system.dbUsers') },
        { label: 'Referral / ReferralClick', detail: t('docs.system.dbReferrals') },
        { label: 'Conversion / Commission', detail: t('docs.system.dbConversions') },
        { label: 'Payout / Transaction', detail: t('docs.system.dbPayouts') },
        { label: 'Program / CommissionRule', detail: t('docs.system.dbPrograms') },
        { label: 'Webhook / AuditLog / ApiKey', detail: t('docs.system.dbIntegrations') },
      ],
    },
    {
      icon: <Code className="h-5 w-5 text-violet-600" />,
      title: t('docs.system.api'),
      description: t('docs.system.apiDesc'),
      items: [
        { label: 'Auth (6 endpoints)', detail: 'login, register, send-otp, verify-otp, me, logout' },
        { label: 'Admin (34+ endpoints)', detail: 'affiliates, referrals, commissions, payouts, settings, team, programs, reports, webhooks, api-keys...' },
        { label: 'Affiliate (8 endpoints)', detail: 'profile, referrals, payouts, resources, branding, generate-code' },
        { label: 'Tracking (3 endpoints)', detail: 'referral click, conversion tracking, webhook events' },
        { label: 'Rate Limiting', detail: '100 req/min (API key), 5 req/min (auth)' },
        { label: 'Format', detail: 'JSON REST, JWT cookie auth, pagination & filtering' },
      ],
    },
    {
      icon: <Shield className="h-5 w-5 text-red-600" />,
      title: t('docs.system.security'),
      description: t('docs.system.securityDesc'),
      items: [
        { label: 'Authentication', detail: t('docs.system.secAuth') },
        { label: 'Password', detail: t('docs.system.secPassword') },
        { label: 'Rate Limiting', detail: t('docs.system.secRateLimit') },
        { label: 'Headers', detail: 'CSP, HSTS, X-Frame-Options, X-XSS-Protection' },
        { label: 'Input Validation', detail: t('docs.system.secValidation') },
        { label: 'Audit Log', detail: t('docs.system.secAudit') },
      ],
    },
    {
      icon: <Mail className="h-5 w-5 text-orange-600" />,
      title: t('docs.system.email'),
      description: t('docs.system.emailDesc'),
      items: [
        { label: 'Welcome Email', detail: t('docs.system.emailWelcome') },
        { label: 'OTP Verification', detail: t('docs.system.emailOtp') },
        { label: 'New Referral', detail: t('docs.system.emailReferral') },
        { label: 'Commission Approved', detail: t('docs.system.emailCommission') },
        { label: 'Payout Processed', detail: t('docs.system.emailPayout') },
        { label: 'Admin Notifications', detail: t('docs.system.emailAdmin') },
      ],
    },
    {
      icon: <Webhook className="h-5 w-5 text-cyan-600" />,
      title: t('docs.system.integrations'),
      description: t('docs.system.integrationsDesc'),
      items: [
        { label: 'Webhooks', detail: t('docs.system.intWebhooks') },
        { label: 'Tracking Script', detail: t('docs.system.intTracking') },
        { label: 'API Keys', detail: t('docs.system.intApiKeys') },
        { label: 'Stripe (planned)', detail: t('docs.system.intStripe') },
      ],
    },
  ];

  const userGuideSections: DocSection[] = [
    {
      icon: <Rocket className="h-5 w-5 text-blue-600" />,
      title: t('docs.guide.gettingStarted'),
      description: t('docs.guide.gettingStartedDesc'),
      items: [
        { label: t('docs.guide.step1'), detail: t('docs.guide.step1Detail') },
        { label: t('docs.guide.step2'), detail: t('docs.guide.step2Detail') },
        { label: t('docs.guide.step3'), detail: t('docs.guide.step3Detail') },
        { label: t('docs.guide.step4'), detail: t('docs.guide.step4Detail') },
      ],
    },
    {
      icon: <UserPlus className="h-5 w-5 text-emerald-600" />,
      title: t('docs.guide.managePartners'),
      description: t('docs.guide.managePartnersDesc'),
      items: [
        { label: t('docs.guide.partnerApprove'), detail: t('docs.guide.partnerApproveDetail') },
        { label: t('docs.guide.partnerGroups'), detail: t('docs.guide.partnerGroupsDetail') },
        { label: t('docs.guide.partnerStatus'), detail: t('docs.guide.partnerStatusDetail') },
        { label: t('docs.guide.partnerProfile'), detail: t('docs.guide.partnerProfileDetail') },
      ],
    },
    {
      icon: <Link className="h-5 w-5 text-violet-600" />,
      title: t('docs.guide.referrals'),
      description: t('docs.guide.referralsDesc'),
      items: [
        { label: t('docs.guide.refHow'), detail: t('docs.guide.refHowDetail') },
        { label: t('docs.guide.refReview'), detail: t('docs.guide.refReviewDetail') },
        { label: t('docs.guide.refTrack'), detail: t('docs.guide.refTrackDetail') },
      ],
    },
    {
      icon: <DollarSign className="h-5 w-5 text-amber-600" />,
      title: t('docs.guide.commissions'),
      description: t('docs.guide.commissionsDesc'),
      items: [
        { label: t('docs.guide.commRules'), detail: t('docs.guide.commRulesDetail') },
        { label: t('docs.guide.commApprove'), detail: t('docs.guide.commApproveDetail') },
        { label: t('docs.guide.commHold'), detail: t('docs.guide.commHoldDetail') },
      ],
    },
    {
      icon: <CreditCard className="h-5 w-5 text-green-600" />,
      title: t('docs.guide.payouts'),
      description: t('docs.guide.payoutsDesc'),
      items: [
        { label: t('docs.guide.payCreate'), detail: t('docs.guide.payCreateDetail') },
        { label: t('docs.guide.payMethods'), detail: t('docs.guide.payMethodsDetail') },
        { label: t('docs.guide.payAuto'), detail: t('docs.guide.payAutoDetail') },
      ],
    },
    {
      icon: <PieChart className="h-5 w-5 text-pink-600" />,
      title: t('docs.guide.reports'),
      description: t('docs.guide.reportsDesc'),
      items: [
        { label: t('docs.guide.reportDashboard'), detail: t('docs.guide.reportDashboardDetail') },
        { label: t('docs.guide.reportExport'), detail: t('docs.guide.reportExportDetail') },
        { label: t('docs.guide.reportSchedule'), detail: t('docs.guide.reportScheduleDetail') },
      ],
    },
    {
      icon: <Settings className="h-5 w-5 text-gray-600" />,
      title: t('docs.guide.settings'),
      description: t('docs.guide.settingsDesc'),
      items: [
        { label: t('docs.guide.settProgram'), detail: t('docs.guide.settProgramDetail') },
        { label: t('docs.guide.settBranding'), detail: t('docs.guide.settBrandingDetail') },
        { label: t('docs.guide.settTeam'), detail: t('docs.guide.settTeamDetail') },
        { label: t('docs.guide.settIntegration'), detail: t('docs.guide.settIntegrationDetail') },
      ],
    },
    {
      icon: <HelpCircle className="h-5 w-5 text-blue-500" />,
      title: t('docs.guide.faq'),
      description: t('docs.guide.faqDesc'),
      items: [
        { label: t('docs.guide.faqReset'), detail: t('docs.guide.faqResetDetail') },
        { label: t('docs.guide.faqNoEmail'), detail: t('docs.guide.faqNoEmailDetail') },
        { label: t('docs.guide.faqCommission'), detail: t('docs.guide.faqCommissionDetail') },
        { label: t('docs.guide.faqPayout'), detail: t('docs.guide.faqPayoutDetail') },
      ],
    },
  ];

  const toggleSection = (title: string) => {
    setExpandedSection(expandedSection === title ? null : title);
  };

  const renderSections = (sections: DocSection[]) => (
    <div className="grid gap-4">
      {sections.map((section) => {
        const isExpanded = expandedSection === section.title;
        return (
          <Card
            key={section.title}
            className="cursor-pointer transition-all hover:shadow-md"
            onClick={() => toggleSection(section.title)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    {section.icon}
                  </div>
                  <div>
                    <CardTitle className="text-base">{section.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {section.description}
                    </CardDescription>
                  </div>
                </div>
                <ChevronRight
                  className={`h-5 w-5 text-muted-foreground transition-transform ${
                    isExpanded ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </CardHeader>
            {isExpanded && (
              <CardContent className="pt-0">
                <Separator className="mb-4" />
                <div className="space-y-3">
                  {section.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <div>
                        <span className="font-medium text-sm">{item.label}</span>
                        <p className="text-sm text-muted-foreground">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('docs.title')}</h1>
        <p className="text-muted-foreground">{t('docs.subtitle')}</p>
      </div>

      <div className="flex items-center gap-3">
        <Badge variant="secondary">v1.1.0</Badge>
        <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20">
          {t('docs.productionReady')}
        </Badge>
        <Badge variant="outline">Next.js 16</Badge>
        <Badge variant="outline">PostgreSQL</Badge>
      </div>

      <Tabs defaultValue="system" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="system" className="gap-2">
            <Server className="h-4 w-4" />
            {t('docs.systemTab')}
          </TabsTrigger>
          <TabsTrigger value="guide" className="gap-2">
            <BookOpen className="h-4 w-4" />
            {t('docs.guideTab')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="system" className="space-y-4">
          <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-900 dark:bg-blue-950/20">
            <CardContent className="flex items-start gap-3 pt-6">
              <Server className="mt-0.5 h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-sm">{t('docs.systemIntro')}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {t('docs.systemIntroDetail')}
                </p>
              </div>
            </CardContent>
          </Card>
          {renderSections(systemDocs)}
        </TabsContent>

        <TabsContent value="guide" className="space-y-4">
          <Card className="border-emerald-200 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20">
            <CardContent className="flex items-start gap-3 pt-6">
              <BookOpen className="mt-0.5 h-5 w-5 text-emerald-600" />
              <div>
                <p className="font-medium text-sm">{t('docs.guideIntro')}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {t('docs.guideIntroDetail')}
                </p>
              </div>
            </CardContent>
          </Card>
          {renderSections(userGuideSections)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
