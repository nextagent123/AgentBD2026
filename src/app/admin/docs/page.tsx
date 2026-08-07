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
  Network,
  ArrowRight,
  Lock,
  ShieldCheck,
  Activity,
  GitBranch,
} from 'lucide-react';

interface DocSection {
  icon: React.ReactNode;
  title: string;
  description: string;
  items: { label: string; detail: string }[];
}

/* ─── Architecture Diagram Components ─── */

function ArchOverviewDiagram({ t }: { t: (k: string) => string }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
            <Network className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <CardTitle className="text-base">{t('docs.arch.overview')}</CardTitle>
            <CardDescription>{t('docs.arch.overviewDesc')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <svg viewBox="0 0 820 470" className="w-full min-w-[640px] max-w-[820px] mx-auto" style={{ height: 'auto' }} role="img" aria-label="Three-tier architecture diagram">
            <defs>
              <marker id="ov-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="currentColor" opacity="0.4"/>
              </marker>
            </defs>

            {/* Layer labels */}
            <text x="16" y="24" fill="currentColor" fontSize="10" fontWeight="700" letterSpacing="1.5" opacity="0.4">CLIENTS</text>
            <text x="16" y="172" fill="currentColor" fontSize="10" fontWeight="700" letterSpacing="1.5" opacity="0.4">APPLICATION</text>
            <text x="16" y="362" fill="currentColor" fontSize="10" fontWeight="700" letterSpacing="1.5" opacity="0.4">INFRASTRUCTURE</text>

            {/* Client boxes */}
            <rect x="30" y="38" width="170" height="56" rx="8" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="30" y="38" width="170" height="56" rx="8" fill="none" stroke="currentColor" opacity="0.2"/>
            <text x="115" y="62" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.adminDash')}</text>
            <text x="115" y="80" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.adminDashDesc')}</text>

            <rect x="220" y="38" width="170" height="56" rx="8" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="220" y="38" width="170" height="56" rx="8" fill="none" stroke="currentColor" opacity="0.2"/>
            <text x="305" y="62" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.affPortal')}</text>
            <text x="305" y="80" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.affPortalDesc')}</text>

            <rect x="410" y="38" width="170" height="56" rx="8" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="410" y="38" width="170" height="56" rx="8" fill="none" stroke="currentColor" opacity="0.2"/>
            <text x="495" y="62" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.authPages')}</text>
            <text x="495" y="80" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.authPagesDesc')}</text>

            <rect x="600" y="38" width="190" height="56" rx="8" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="600" y="38" width="190" height="56" rx="8" fill="none" stroke="currentColor" opacity="0.2"/>
            <text x="695" y="62" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.trackingScript')}</text>
            <text x="695" y="80" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.trackingScriptDesc')}</text>

            {/* Arrows down */}
            <line x1="115" y1="94" x2="115" y2="122" stroke="currentColor" strokeWidth="1" opacity="0.2"/>
            <line x1="305" y1="94" x2="305" y2="122" stroke="currentColor" strokeWidth="1" opacity="0.2"/>
            <line x1="495" y1="94" x2="495" y2="122" stroke="currentColor" strokeWidth="1" opacity="0.2"/>
            <line x1="695" y1="94" x2="695" y2="122" stroke="currentColor" strokeWidth="1" opacity="0.2"/>

            {/* Middleware bar */}
            <rect x="30" y="122" width="760" height="32" rx="6" fill="currentColor" opacity="0.05"/>
            <rect x="30" y="122" width="760" height="32" rx="6" fill="none" stroke="currentColor" opacity="0.15"/>
            <text x="410" y="143" fill="currentColor" fontSize="11" fontWeight="600" textAnchor="middle" opacity="0.7">{t('docs.arch.middleware')} — {t('docs.arch.middlewareDesc')}</text>

            {/* API layer */}
            <rect x="30" y="186" width="760" height="130" rx="10" fill="currentColor" opacity="0.03"/>
            <rect x="30" y="186" width="760" height="130" rx="10" fill="none" stroke="currentColor" opacity="0.1" strokeDasharray="4,3"/>

            <rect x="48" y="200" width="170" height="46" rx="6" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="48" y="200" width="170" height="3" rx="3" fill="#3b82f6"/>
            <text x="133" y="222" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.adminApi')}</text>
            <text x="133" y="237" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.adminApiEndpoints')}</text>

            <rect x="236" y="200" width="170" height="46" rx="6" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="236" y="200" width="170" height="3" rx="3" fill="#059669"/>
            <text x="321" y="222" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.affApi')}</text>
            <text x="321" y="237" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.affApiEndpoints')}</text>

            <rect x="424" y="200" width="170" height="46" rx="6" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="424" y="200" width="170" height="3" rx="3" fill="#d97706"/>
            <text x="509" y="222" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.authApi')}</text>
            <text x="509" y="237" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.authApiEndpoints')}</text>

            <rect x="612" y="200" width="160" height="46" rx="6" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="612" y="200" width="160" height="3" rx="3" fill="currentColor" opacity="0.3"/>
            <text x="692" y="222" fill="currentColor" fontSize="12" fontWeight="700" textAnchor="middle">{t('docs.arch.publicApi')}</text>
            <text x="692" y="237" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.publicApiEndpoints')}</text>

            {/* Lib bar */}
            <rect x="48" y="264" width="724" height="32" rx="6" fill="currentColor" opacity="0.05"/>
            <rect x="48" y="264" width="724" height="32" rx="6" fill="none" stroke="currentColor" opacity="0.1"/>
            <text x="410" y="285" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.libModulesDesc')}</text>

            {/* Arrows to infra */}
            <line x1="180" y1="316" x2="180" y2="370" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#ov-arrow)" opacity="0.3"/>
            <line x1="410" y1="316" x2="410" y2="370" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#ov-arrow)" opacity="0.3"/>
            <line x1="650" y1="316" x2="650" y2="370" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#ov-arrow)" opacity="0.3"/>

            <text x="180" y="350" fill="currentColor" fontSize="9" textAnchor="middle" opacity="0.4">Prisma ORM</text>
            <text x="410" y="350" fill="currentColor" fontSize="9" textAnchor="middle" opacity="0.4">Resend SDK</text>
            <text x="650" y="350" fill="currentColor" fontSize="9" textAnchor="middle" opacity="0.4">HTTPS POST</text>

            {/* Infrastructure boxes */}
            <rect x="60" y="376" width="240" height="66" rx="8" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="60" y="376" width="240" height="3" rx="3" fill="#8b5cf6"/>
            <text x="180" y="404" fill="currentColor" fontSize="13" fontWeight="700" textAnchor="middle">{t('docs.arch.postgres')}</text>
            <text x="180" y="422" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.postgresDesc')}</text>

            <rect x="330" y="376" width="170" height="66" rx="8" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="330" y="376" width="170" height="3" rx="3" fill="#ef4444"/>
            <text x="415" y="404" fill="currentColor" fontSize="13" fontWeight="700" textAnchor="middle">{t('docs.arch.resend')}</text>
            <text x="415" y="422" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.resendDesc')}</text>

            <rect x="530" y="376" width="240" height="66" rx="8" fill="var(--card)" stroke="currentColor" opacity="0.15" strokeWidth="1"/>
            <rect x="530" y="376" width="240" height="3" rx="3" fill="currentColor" opacity="0.2"/>
            <text x="650" y="404" fill="currentColor" fontSize="13" fontWeight="700" textAnchor="middle">{t('docs.arch.webhooks')}</text>
            <text x="650" y="422" fill="currentColor" fontSize="10" textAnchor="middle" opacity="0.5">{t('docs.arch.webhooksDesc')}</text>

            {/* Deploy badge */}
            <rect x="685" y="455" width="105" height="18" rx="4" fill="currentColor" opacity="0.06"/>
            <text x="737" y="468" fill="currentColor" fontSize="9" fontWeight="600" textAnchor="middle" opacity="0.4">Deploy: Vercel</text>
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}

function DataFlowDiagram({ t }: { t: (k: string) => string }) {
  const steps = [
    { num: '1', title: t('docs.arch.step1'), desc: t('docs.arch.step1Desc'), model: 'Referral', color: '#059669' },
    { num: '2', title: t('docs.arch.step2'), desc: t('docs.arch.step2Desc'), model: 'ReferralClick', color: '#059669' },
    { num: '3', title: t('docs.arch.step3'), desc: t('docs.arch.step3Desc'), model: 'Conversion', color: '#059669' },
    { num: '4', title: t('docs.arch.step4'), desc: t('docs.arch.step4Desc'), model: 'Commission', color: '#d97706' },
    { num: '5', title: t('docs.arch.step5'), desc: t('docs.arch.step5Desc'), model: 'Payout', color: '#3b82f6' },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
            <Activity className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <CardTitle className="text-base">{t('docs.arch.dataFlow')}</CardTitle>
            <CardDescription>{t('docs.arch.dataFlowDesc')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Steps as responsive cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              <div className="rounded-lg border p-3 text-center" style={{ borderTopWidth: 3, borderTopColor: step.color }}>
                <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: step.color }}>
                  {t('docs.arch.step1').split(' ')[0] === 'Chia' ? 'Bước' : 'Step'} {step.num}
                </div>
                <div className="text-xs font-semibold">{step.title}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{step.desc}</div>
                <div className="mt-2 text-[10px] font-mono text-muted-foreground bg-muted rounded px-2 py-0.5 inline-block">{step.model}</div>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute top-1/2 -right-2 z-10 text-muted-foreground hidden md:block">
                  <ArrowRight className="h-3 w-3" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Admin review */}
        <div className="mt-4 flex justify-center">
          <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 px-6 py-3 text-center">
            <div className="text-xs font-bold text-red-600">{t('docs.arch.adminReview')}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{t('docs.arch.adminReviewDesc')}</div>
            <div className="text-[10px] text-muted-foreground mt-1 opacity-60">↕ {t('docs.arch.step3')} + {t('docs.arch.step4')}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AuthFlowDiagram({ t }: { t: (k: string) => string }) {
  const authSteps = [
    { title: t('docs.arch.emailPassword'), sub: t('docs.arch.orOtp'), color: 'currentColor' },
    { title: 'Auth API', sub: t('docs.arch.bcryptVerify') + '\n' + t('docs.arch.jwtSign'), color: '#d97706' },
    { title: t('docs.arch.jwtCookie'), sub: t('docs.arch.httpOnly24h'), color: 'currentColor' },
    { title: t('docs.arch.middleware'), sub: t('docs.arch.roleCheck'), color: '#8b5cf6' },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
            <Lock className="h-5 w-5 text-amber-600" />
          </div>
          <div>
            <CardTitle className="text-base">{t('docs.arch.authFlow')}</CardTitle>
            <CardDescription>{t('docs.arch.authFlowDesc')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          {authSteps.map((step, i) => (
            <React.Fragment key={i}>
              <div className="rounded-lg border px-4 py-3 min-w-[140px] text-center shrink-0">
                <div className="text-xs font-bold">{step.title}</div>
                {step.sub.split('\n').map((line, j) => (
                  <div key={j} className="text-[10px] text-muted-foreground">{line}</div>
                ))}
              </div>
              {i < authSteps.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />}
            </React.Fragment>
          ))}
          <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
          <div className="flex flex-col gap-1 shrink-0">
            <div className="rounded-md bg-blue-100 dark:bg-blue-900/30 px-3 py-1.5 text-[11px] font-bold text-blue-700 dark:text-blue-300 text-center">ADMIN</div>
            <div className="rounded-md bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 text-center">AFFILIATE</div>
          </div>
        </div>

        <div className="rounded-lg border border-dashed p-3 text-center">
          <p className="text-xs text-muted-foreground">{t('docs.arch.demoMode')}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function StatsCards({ t }: { t: (k: string) => string }) {
  const stats = [
    { val: '28', label: t('docs.arch.totalPages') },
    { val: '53', label: t('docs.arch.apiEndpoints') },
    { val: '28', label: t('docs.arch.dbModels') },
    { val: '14', label: t('docs.arch.libCount') },
    { val: '2', label: t('docs.arch.languages') },
    { val: '691', label: t('docs.arch.schemaLines') },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
      {stats.map(s => (
        <Card key={s.label} className="text-center py-4">
          <div className="text-2xl font-bold text-emerald-600 tabular-nums">{s.val}</div>
          <div className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">{s.label}</div>
        </Card>
      ))}
    </div>
  );
}

function DatabaseModels({ t }: { t: (k: string) => string }) {
  const groups = [
    { title: t('docs.arch.dbGroupUsers'), color: 'text-blue-600', dotColor: 'bg-blue-500', models: ['User', 'Affiliate', 'PartnerGroup', 'TeamMember'] },
    { title: t('docs.arch.dbGroupTracking'), color: 'text-emerald-600', dotColor: 'bg-emerald-500', models: ['Referral', 'ReferralClick', 'Conversion', 'Coupon'] },
    { title: t('docs.arch.dbGroupFinance'), color: 'text-amber-600', dotColor: 'bg-amber-500', models: ['Commission', 'CommissionRule', 'Payout', 'Transaction', 'Invoice'] },
    { title: t('docs.arch.dbGroupConfig'), color: 'text-gray-600 dark:text-gray-400', dotColor: 'bg-gray-500', models: ['Program', 'ProgramSettings', 'Resource', 'IntegrationSettings'] },
    { title: t('docs.arch.dbGroupSystem'), color: 'text-violet-600', dotColor: 'bg-violet-500', models: ['ApiKey', 'ApiUsageLog', 'RateLimitEntry', 'Webhook', 'WebhookLog', 'AuditLog'] },
    { title: t('docs.arch.dbGroupComms'), color: 'text-red-600', dotColor: 'bg-red-500', models: ['OTP', 'EmailTemplate', 'EmailLog', 'ScheduledReport', 'SavedReport'] },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-900/30">
            <Database className="h-5 w-5 text-violet-600" />
          </div>
          <div>
            <CardTitle className="text-base">{t('docs.arch.dbTitle')}</CardTitle>
            <CardDescription>{t('docs.arch.dbDesc')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {groups.map(g => (
            <div key={g.title} className="rounded-lg border p-3">
              <h4 className={`text-xs font-bold uppercase tracking-wider mb-2 ${g.color}`}>{g.title}</h4>
              <ul className="space-y-1">
                {g.models.map(m => (
                  <li key={m} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className={`h-1.5 w-1.5 rounded-full ${g.dotColor} shrink-0`} />
                    <span className="font-mono">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function SecurityPipeline({ t }: { t: (k: string) => string }) {
  const layers = [
    { title: t('docs.arch.secRateLimit'), desc: t('docs.arch.secRateLimitDesc'), color: '#ef4444', icon: <Shield className="h-4 w-4" /> },
    { title: t('docs.arch.secJwt'), desc: t('docs.arch.secJwtDesc'), color: '#d97706', icon: <Key className="h-4 w-4" /> },
    { title: t('docs.arch.secRbac'), desc: t('docs.arch.secRbacDesc'), color: '#8b5cf6', icon: <Users className="h-4 w-4" /> },
    { title: t('docs.arch.secValidation'), desc: t('docs.arch.secValidationDesc'), color: '#3b82f6', icon: <CheckCircle2 className="h-4 w-4" /> },
    { title: t('docs.arch.secSsrf'), desc: t('docs.arch.secSsrfDesc'), color: '#059669', icon: <Globe className="h-4 w-4" /> },
    { title: t('docs.arch.secAudit'), desc: t('docs.arch.secAuditDesc'), color: '#6b7280', icon: <FileText className="h-4 w-4" /> },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
            <ShieldCheck className="h-5 w-5 text-red-600" />
          </div>
          <div>
            <CardTitle className="text-base">{t('docs.arch.security')}</CardTitle>
            <CardDescription>{t('docs.arch.securityDesc')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {layers.map((layer, i) => (
            <React.Fragment key={layer.title}>
              <div className="rounded-lg border px-3 py-3 text-center min-w-[110px] shrink-0" style={{ borderTopWidth: 3, borderTopColor: layer.color }}>
                <div className="flex justify-center mb-1 opacity-60">{layer.icon}</div>
                <div className="text-xs font-bold">{layer.title}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5 whitespace-nowrap">{layer.desc}</div>
              </div>
              {i < layers.length - 1 && <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />}
            </React.Fragment>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function PageStructure({ t }: { t: (k: string) => string }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
            <Layers className="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <CardTitle className="text-base">{t('docs.arch.pageStructure')}</CardTitle>
            <CardDescription>{t('docs.arch.pageStructureDesc')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-[10px]">ADMIN</Badge>
              <span className="text-xs text-muted-foreground">16 trang</span>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span>Dashboard</span><span>Đối tác + chi tiết</span>
              <span>Khách hàng + chi tiết</span><span>Thanh toán</span>
              <span>Hóa đơn</span><span>Email</span>
              <span>Mã giảm giá</span><span>Tài nguyên</span>
              <span>Chiến dịch</span><span>Cài đặt CT</span>
              <span>Báo cáo</span><span>API Keys</span>
              <span>API Analytics</span><span>Nhóm</span>
              <span>Tài liệu</span><span>Cài đặt</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 text-[10px]">AFFILIATE</Badge>
                <span className="text-xs text-muted-foreground">7 trang</span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span>Dashboard</span><span>Chiến dịch</span>
                <span>Giới thiệu</span><span>Thanh toán</span>
                <span>Tài nguyên</span><span>Báo cáo</span>
                <span>Cài đặt</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 text-[10px]">AUTH</Badge>
                  <span className="text-[10px] text-muted-foreground">3</span>
                </div>
                <div className="text-xs text-muted-foreground space-y-0.5">
                  <div>Login</div><div>Register</div><div>OTP</div>
                </div>
              </div>
              <div className="rounded-lg border p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 text-[10px]">PUBLIC</Badge>
                  <span className="text-[10px] text-muted-foreground">2</span>
                </div>
                <div className="text-xs text-muted-foreground space-y-0.5">
                  <div>Trang chủ</div><div>API Setup</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── Referral Tracking Flow (from artifact section 3) ─── */

function ReferralTrackingFlow() {
  const steps = [
    { num: '1', title: 'CTV chia sẻ link', desc: '/r/ABC123', color: '#8b5cf6', borderColor: 'border-violet-500' },
    { num: '2', title: 'Khách click', desc: '/r/[code] route', color: '#8b5cf6', borderColor: 'border-violet-500' },
    { num: '3', title: 'Set Cookie', desc: 'ref=ABC123 · 30 ngày', color: '#22d3ee', borderColor: 'border-cyan-500' },
    { num: '4', title: 'Redirect', desc: '302 → Website NQC', color: '#d97706', borderColor: 'border-amber-500' },
    { num: '5', title: 'Khách đăng ký', desc: 'Form submit', color: '#d97706', borderColor: 'border-amber-500' },
    { num: '6', title: 'Tạo Referral', desc: 'status: PENDING', color: '#059669', borderColor: 'border-emerald-500' },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-900/30">
            <Link className="h-5 w-5 text-violet-600" />
          </div>
          <div>
            <CardTitle className="text-base">Luồng Referral Tracking</CardTitle>
            <CardDescription>Từ lúc CTV chia sẻ link đến khi hệ thống ghi nhận click và tạo lead</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              <div className={`rounded-lg border ${step.borderColor} p-3 text-center`} style={{ borderTopWidth: 3, borderTopColor: step.color }}>
                <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: step.color }}>
                  Bước {step.num}
                </div>
                <div className="text-xs font-semibold">{step.title}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">{step.desc}</div>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute top-1/2 -right-2 z-10 text-muted-foreground hidden md:block">
                  <ArrowRight className="h-3 w-3" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Fraud detection & tracking data */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 px-4 py-3">
            <div className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-1">Fraud Check</div>
            <div className="text-xs text-muted-foreground">Bot detection · IP rate limit (10/hr) · Cookie stuffing check · Risk score 0–100</div>
          </div>
          <div className="rounded-lg border border-cyan-200 dark:border-cyan-900 bg-cyan-50/50 dark:bg-cyan-950/20 px-4 py-3">
            <div className="text-[10px] font-bold text-cyan-600 uppercase tracking-wider mb-1">Tracking Data</div>
            <div className="text-xs text-muted-foreground">IP Address · User Agent · Referer · Referral Code · Timestamp · Page URL</div>
          </div>
        </div>

        <div className="rounded-lg border border-dashed p-3 text-center">
          <p className="text-xs text-muted-foreground">
            Cookie duration: <span className="font-mono font-semibold">30 ngày</span>. Nếu khách đã có cookie từ CTV khác, cookie mới sẽ ghi đè <span className="font-semibold">(last-click attribution)</span>.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── Conversion → Commission → Payout Flow (from artifact section 4) ─── */

function ConversionPayoutFlow() {
  const phases = [
    {
      label: 'PHASE 1 — GHI NHẬN',
      color: '#d97706',
      bgColor: 'bg-amber-50/50 dark:bg-amber-950/20',
      borderColor: 'border-amber-200 dark:border-amber-900',
      steps: [
        { title: 'NQC gửi', desc: 'POST /webhook', col: '#d97706' },
        { title: 'Verify Auth', desc: 'API Key | HMAC sig', col: '#ef4444' },
        { title: 'Tìm Affiliate', desc: 'referral_code lookup', col: '#8b5cf6' },
        { title: 'Tạo Conversion', desc: 'status: PENDING', col: '#059669' },
        { title: 'Tạo Commission', desc: '= CPA × 70% · PENDING', col: '#22d3ee' },
      ],
    },
    {
      label: 'PHASE 2 — XỬ LÝ & HOLD',
      color: '#22d3ee',
      bgColor: 'bg-cyan-50/50 dark:bg-cyan-950/20',
      borderColor: 'border-cyan-200 dark:border-cyan-900',
      steps: [
        { title: 'Hold 30 ngày', desc: 'commissionHoldDays', col: '#22d3ee' },
        { title: 'Fraud Detection', desc: 'riskScore 0–100', col: '#ef4444' },
        { title: 'NQC xác nhận', desc: '✓ hợp lệ | ✗ reject', col: '#d97706' },
        { title: 'Đối soát nội bộ', desc: 'CPA vs Commission', col: '#22d3ee' },
        { title: 'Mature', desc: '→ APPROVED', col: '#059669' },
      ],
    },
    {
      label: 'PHASE 3 — DUYỆT & CHI TRẢ',
      color: '#059669',
      bgColor: 'bg-emerald-50/50 dark:bg-emerald-950/20',
      borderColor: 'border-emerald-200 dark:border-emerald-900',
      steps: [
        { title: 'Admin duyệt', desc: 'select commissions', col: '#22d3ee' },
        { title: 'Tạo Payout', desc: 'PROCESSING', col: '#059669' },
        { title: 'Xuất file đối soát', desc: 'CSV: CTV, NH, STK, $', col: '#d97706' },
        { title: 'Chuyển khoản', desc: 'Bank Transfer', col: '#059669' },
        { title: 'CTV nhận tiền ✓', desc: 'status: PAID', col: '#059669' },
      ],
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
            <DollarSign className="h-5 w-5 text-amber-600" />
          </div>
          <div>
            <CardTitle className="text-base">Luồng Conversion → Commission → Payout</CardTitle>
            <CardDescription>Từ khi NQC gửi webhook đến khi CTV nhận tiền — 3 giai đoạn</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {phases.map((phase) => (
          <div key={phase.label} className={`rounded-lg border ${phase.borderColor} ${phase.bgColor} p-4`}>
            <div className="text-[10px] font-bold uppercase tracking-wider mb-3 font-mono" style={{ color: phase.color }}>
              {phase.label}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {phase.steps.map((step, i) => (
                <div key={i} className="relative">
                  <div className="rounded-lg border bg-background p-2.5 text-center" style={{ borderTopWidth: 3, borderTopColor: step.col }}>
                    <div className="text-xs font-semibold">{step.title}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">{step.desc}</div>
                  </div>
                  {i < phase.steps.length - 1 && (
                    <div className="absolute top-1/2 -right-2 z-10 text-muted-foreground hidden md:block">
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Refund branch */}
        <div className="flex justify-center">
          <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 px-6 py-2.5 text-center">
            <div className="text-xs font-bold text-red-600">Hoàn tiền → CLAWBACK</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">NQC gửi webhook refund → Commission bị thu hồi, balance CTV giảm</div>
          </div>
        </div>

        {/* Important note */}
        <div className="rounded-lg border border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/20 px-4 py-3">
          <p className="text-xs text-muted-foreground">
            <span className="font-bold text-blue-600">Quan trọng:</span> Balance CTV không tăng khi tạo Commission mà chỉ tăng khi chuyển từ{' '}
            <code className="bg-muted px-1 rounded text-[10px]">PENDING → APPROVED</code> (sau kỳ hold 30 ngày). Điều này bảo vệ hệ thống khỏi trường hợp hoàn tiền.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── User Roles & Demo Switching (from artifact section 6) ─── */

function UserRolesSection() {
  const adminPages = [
    { name: 'Dashboard', url: '/admin', desc: 'Tổng quan doanh thu, CTV, referrals, conversions' },
    { name: 'Quản lý Đối tác', url: '/admin/partners', desc: 'Danh sách CTV, duyệt PENDING, xem chi tiết' },
    { name: 'Chi tiết Đối tác', url: '/admin/partners/[id]', desc: 'Hồ sơ CTV, thống kê, referrals, commissions' },
    { name: 'Quản lý Khách hàng', url: '/admin/customers', desc: 'Danh sách khách hàng từ referral' },
    { name: 'Thanh toán', url: '/admin/payouts', desc: 'Tạo đợt chi trả, duyệt, xuất file đối soát' },
    { name: 'Hóa đơn', url: '/admin/invoices', desc: 'Quản lý invoice cho mỗi đợt chi trả' },
    { name: 'Chương trình CPA', url: '/admin/programs', desc: 'Quản lý chiến dịch CPA (thêm/sửa/tắt)' },
    { name: 'Báo cáo', url: '/admin/reports', desc: 'Báo cáo doanh thu, chuyển đổi, hiệu suất' },
    { name: 'Mã giảm giá', url: '/admin/coupons', desc: 'Quản lý coupon (double-sided rewards)' },
    { name: 'Email', url: '/admin/emails', desc: 'Cấu hình email templates, xem log gửi' },
    { name: 'API Keys', url: '/admin/api-keys', desc: 'Tạo/thu hồi API key, xem usage log' },
    { name: 'Tài nguyên', url: '/admin/resources', desc: 'Upload banner, logo, tài liệu cho CTV' },
    { name: 'Quản lý Team', url: '/admin/team', desc: 'Thành viên team (OWNER/ADMIN/MANAGER/VIEWER)' },
    { name: 'Cài đặt', url: '/admin/program-settings', desc: 'Cookie duration, payout term, branding' },
    { name: 'Tài liệu', url: '/admin/docs', desc: 'Tài liệu kiến trúc & hướng dẫn sử dụng' },
  ];

  const affiliatePages = [
    { name: 'Dashboard', url: '/affiliate', desc: 'Tổng thu nhập, pending, clicks, conversion rate' },
    { name: 'Chiến dịch', url: '/affiliate/campaigns', desc: 'Xem & đăng ký chương trình CPA' },
    { name: 'Referrals', url: '/affiliate/referrals', desc: 'Danh sách lead đã giới thiệu, trạng thái' },
    { name: 'Thanh toán', url: '/affiliate/payouts', desc: 'Lịch sử chi trả, số dư, pending balance' },
    { name: 'Báo cáo', url: '/affiliate/reports', desc: 'Thống kê hiệu suất cá nhân' },
    { name: 'Tài nguyên', url: '/affiliate/resources', desc: 'Banner, tài liệu marketing từ Admin' },
    { name: 'Cài đặt', url: '/affiliate/settings', desc: 'Thông tin cá nhân, tài khoản ngân hàng' },
  ];

  const nqcEndpoints = [
    { endpoint: '/api/track/referral', method: 'POST', auth: 'API Key', desc: 'Ghi nhận lead/referral mới' },
    { endpoint: '/api/track/conversion', method: 'POST', auth: 'API Key', desc: 'Ghi nhận sự kiện chuyển đổi' },
    { endpoint: '/api/webhook/conversion', method: 'POST', auth: 'API Key | HMAC', desc: 'Đơn hàng thành công' },
    { endpoint: '/api/webhook/refund', method: 'POST', auth: 'API Key | HMAC', desc: 'Hoàn tiền / hủy đơn' },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
            <Users className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <CardTitle className="text-base">Vai trò Người dùng & Quyền Truy cập</CardTitle>
            <CardDescription>4 loại client, 2 vai trò đăng nhập — chuyển đổi demo qua endpoint</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* 4 client types overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="rounded-lg border p-3 text-center" style={{ borderTopWidth: 3, borderTopColor: '#3b82f6' }}>
            <div className="text-xs font-bold">Admin Dashboard</div>
            <div className="text-[10px] text-muted-foreground">15 trang · JWT login</div>
            <Badge className="mt-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-[9px]">ĐĂNG NHẬP</Badge>
          </div>
          <div className="rounded-lg border p-3 text-center" style={{ borderTopWidth: 3, borderTopColor: '#059669' }}>
            <div className="text-xs font-bold">Affiliate Portal</div>
            <div className="text-[10px] text-muted-foreground">7 trang · JWT login</div>
            <Badge className="mt-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 text-[9px]">ĐĂNG NHẬP</Badge>
          </div>
          <div className="rounded-lg border p-3 text-center" style={{ borderTopWidth: 3, borderTopColor: '#d97706' }}>
            <div className="text-xs font-bold">Nhà Quảng Cáo</div>
            <div className="text-[10px] text-muted-foreground">API only · API Key</div>
            <Badge variant="outline" className="mt-1 text-[9px]">KHÔNG ĐĂNG NHẬP</Badge>
          </div>
          <div className="rounded-lg border p-3 text-center" style={{ borderTopWidth: 3, borderTopColor: '#8b5cf6' }}>
            <div className="text-xs font-bold">Khách hàng</div>
            <div className="text-[10px] text-muted-foreground">/r/[code] redirect</div>
            <Badge variant="outline" className="mt-1 text-[9px]">KHÔNG ĐĂNG NHẬP</Badge>
          </div>
        </div>

        {/* Admin pages table */}
        <div>
          <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2 font-mono">ADMIN DASHBOARD — 15 TRANG · 34 API ROUTES</div>
          <div className="rounded-lg border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="text-left px-3 py-2 font-semibold">#</th>
                    <th className="text-left px-3 py-2 font-semibold">Trang</th>
                    <th className="text-left px-3 py-2 font-semibold">URL</th>
                    <th className="text-left px-3 py-2 font-semibold">Chức năng</th>
                  </tr>
                </thead>
                <tbody>
                  {adminPages.map((page, i) => (
                    <tr key={i} className="border-t hover:bg-muted/30">
                      <td className="px-3 py-1.5 text-muted-foreground">{i + 1}</td>
                      <td className="px-3 py-1.5 font-medium">{page.name}</td>
                      <td className="px-3 py-1.5 font-mono text-[10px] text-blue-600">{page.url}</td>
                      <td className="px-3 py-1.5 text-muted-foreground">{page.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Affiliate pages table */}
        <div>
          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-2 font-mono">AFFILIATE (CTV) PORTAL — 7 TRANG · 7 API ROUTES</div>
          <div className="rounded-lg border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="text-left px-3 py-2 font-semibold">#</th>
                    <th className="text-left px-3 py-2 font-semibold">Trang</th>
                    <th className="text-left px-3 py-2 font-semibold">URL</th>
                    <th className="text-left px-3 py-2 font-semibold">Chức năng</th>
                  </tr>
                </thead>
                <tbody>
                  {affiliatePages.map((page, i) => (
                    <tr key={i} className="border-t hover:bg-muted/30">
                      <td className="px-3 py-1.5 text-muted-foreground">{i + 1}</td>
                      <td className="px-3 py-1.5 font-medium">{page.name}</td>
                      <td className="px-3 py-1.5 font-mono text-[10px] text-emerald-600">{page.url}</td>
                      <td className="px-3 py-1.5 text-muted-foreground">{page.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* NQC API endpoints */}
        <div>
          <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-2 font-mono">NHÀ QUẢNG CÁO (NQC) — API ENDPOINTS</div>
          <div className="rounded-lg border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="text-left px-3 py-2 font-semibold">Endpoint</th>
                    <th className="text-left px-3 py-2 font-semibold">Method</th>
                    <th className="text-left px-3 py-2 font-semibold">Xác thực</th>
                    <th className="text-left px-3 py-2 font-semibold">Mục đích</th>
                  </tr>
                </thead>
                <tbody>
                  {nqcEndpoints.map((ep, i) => (
                    <tr key={i} className="border-t hover:bg-muted/30">
                      <td className="px-3 py-1.5 font-mono text-[10px] text-amber-600">{ep.endpoint}</td>
                      <td className="px-3 py-1.5 font-mono">{ep.method}</td>
                      <td className="px-3 py-1.5 text-muted-foreground">{ep.auth}</td>
                      <td className="px-3 py-1.5 text-muted-foreground">{ep.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Demo mode switching */}
        <div className="rounded-lg border border-dashed border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 p-4">
          <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-2 font-mono">CHẾ ĐỘ DEMO — CHUYỂN ĐỔI VAI TRÒ (DEMO_MODE=true)</div>
          <p className="text-xs text-muted-foreground mb-3">
            Chuyển vai trò bằng endpoint, hệ thống set cookie <code className="bg-muted px-1 rounded text-[10px]">demo-role</code> và redirect sang dashboard tương ứng:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="rounded-lg border bg-background px-4 py-2.5 flex items-center justify-between" style={{ borderLeftWidth: 3, borderLeftColor: '#3b82f6' }}>
              <code className="text-[10px] text-blue-600">GET /api/auth/demo-switch?role=ADMIN</code>
              <span className="text-[10px] text-muted-foreground">→ /admin</span>
            </div>
            <div className="rounded-lg border bg-background px-4 py-2.5 flex items-center justify-between" style={{ borderLeftWidth: 3, borderLeftColor: '#059669' }}>
              <code className="text-[10px] text-emerald-600">GET /api/auth/demo-switch?role=AFFILIATE</code>
              <span className="text-[10px] text-muted-foreground">→ /affiliate</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── Webhook Bidirectional System (from artifact section 7) ─── */

function WebhookSystemSection() {
  const outboundEvents = [
    { event: 'affiliate.created', trigger: 'CTV mới đăng ký' },
    { event: 'affiliate.approved', trigger: 'Admin duyệt CTV' },
    { event: 'referral.submitted', trigger: 'Lead mới được gửi' },
    { event: 'referral.approved', trigger: 'Admin duyệt referral' },
    { event: 'commission.created', trigger: 'Hoa hồng mới được tạo' },
    { event: 'commission.approved', trigger: 'Hoa hồng qua kỳ hold, được duyệt' },
    { event: 'commission.paid', trigger: 'Hoa hồng đã thanh toán' },
    { event: 'payout.completed', trigger: 'Đợt chi trả hoàn tất' },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-100 dark:bg-cyan-900/30">
            <Webhook className="h-5 w-5 text-cyan-600" />
          </div>
          <div>
            <CardTitle className="text-base">Hệ thống Webhook hai chiều</CardTitle>
            <CardDescription>Nhận webhook từ NQC (conversion, refund) và gửi webhook ra hệ thống bên ngoài</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Inbound */}
        <div className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 p-4">
          <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-3 font-mono">INBOUND (NQC → NEXTAGENT)</div>
          <div className="flex items-center gap-2 overflow-x-auto">
            {[
              { title: 'Nhà quảng cáo', desc: 'POST + HMAC sig', col: '#d97706' },
              { title: 'Auth Check', desc: 'API Key | SHA-256', col: '#ef4444' },
              { title: 'Process', desc: '/webhook/*', col: '#22d3ee' },
            ].map((step, i) => (
              <React.Fragment key={i}>
                <div className="rounded-lg border px-4 py-3 min-w-[130px] text-center shrink-0" style={{ borderTopWidth: 3, borderTopColor: step.col }}>
                  <div className="text-xs font-bold">{step.title}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">{step.desc}</div>
                </div>
                {i < 2 && <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />}
              </React.Fragment>
            ))}
            <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
            <div className="text-[10px] text-muted-foreground shrink-0">→ Conversion / Clawback</div>
          </div>
        </div>

        {/* Outbound */}
        <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 p-4">
          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-3 font-mono">OUTBOUND (NEXTAGENT → EXTERNAL)</div>
          <div className="flex items-center gap-2 overflow-x-auto mb-3">
            {[
              { title: 'Event trigger', desc: '12 event types', col: '#059669' },
              { title: 'HMAC Sign', desc: 'SHA-256 + secret', col: '#8b5cf6' },
              { title: 'POST', desc: '→ External URL', col: '#3b82f6' },
            ].map((step, i) => (
              <React.Fragment key={i}>
                <div className="rounded-lg border px-4 py-3 min-w-[130px] text-center shrink-0" style={{ borderTopWidth: 3, borderTopColor: step.col }}>
                  <div className="text-xs font-bold">{step.title}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">{step.desc}</div>
                </div>
                {i < 2 && <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />}
              </React.Fragment>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px] text-muted-foreground">
            <span>SSRF protection (block private IPs)</span>
            <span>Auto-disable sau 10 failures</span>
            <span>Timeout: 30s · Log mọi request</span>
          </div>
        </div>

        {/* Outbound events table */}
        <div className="rounded-lg border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left px-3 py-2 font-semibold">Outbound Event</th>
                  <th className="text-left px-3 py-2 font-semibold">Trigger khi</th>
                </tr>
              </thead>
              <tbody>
                {outboundEvents.map((ev, i) => (
                  <tr key={i} className="border-t hover:bg-muted/30">
                    <td className="px-3 py-1.5 font-mono text-[10px] text-cyan-600">{ev.event}</td>
                    <td className="px-3 py-1.5 text-muted-foreground">{ev.trigger}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── Revenue Split Card ─── */

function RevenueSplitCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
            <PieChart className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <CardTitle className="text-base">Mô hình Chia sẻ Doanh thu</CardTitle>
            <CardDescription>Tỷ lệ phân chia hoa hồng mặc định giữa nền tảng và CTV</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-5 text-center">
            <div className="text-4xl font-bold text-emerald-600 tabular-nums">70%</div>
            <div className="text-sm font-semibold mt-1">CTV (Affiliate)</div>
            <div className="text-xs text-muted-foreground mt-1">Thu nhập từ hoa hồng, thanh toán NET-15</div>
          </div>
          <div className="rounded-xl border-2 border-blue-300 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 p-5 text-center">
            <div className="text-4xl font-bold text-blue-600 tabular-nums">30%</div>
            <div className="text-sm font-semibold mt-1">NextAgent (Platform)</div>
            <div className="text-xs text-muted-foreground mt-1">Phí nền tảng, vận hành, hỗ trợ kỹ thuật</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg border p-3">
            <div className="text-sm font-bold tabular-nums">NET-15</div>
            <div className="text-[10px] text-muted-foreground">Kỳ thanh toán</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-sm font-bold tabular-nums">1.000.000₫</div>
            <div className="text-[10px] text-muted-foreground">Ngưỡng tối thiểu</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-sm font-bold tabular-nums">30 ngày</div>
            <div className="text-[10px] text-muted-foreground">Hold period</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── Main Page ─── */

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
        { label: 'Backend', detail: 'Next.js App Router, 53 API Routes (REST)' },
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
        { label: 'Admin (34 endpoints)', detail: 'affiliates, referrals, commissions, payouts, settings, team, programs, reports, webhooks, api-keys...' },
        { label: 'Affiliate (7 endpoints)', detail: 'profile, referrals, payouts, resources, branding, campaigns, generate-code' },
        { label: 'Public (6 endpoints)', detail: 'docs, setup, track/referral, track/conversion, webhook/conversion, webhook/refund' },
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

      <Tabs defaultValue="architecture" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="architecture" className="gap-1 sm:gap-2 text-xs sm:text-sm">
            <Network className="h-4 w-4 shrink-0" />
            <span className="truncate">{t('docs.archTab')}</span>
          </TabsTrigger>
          <TabsTrigger value="system" className="gap-1 sm:gap-2 text-xs sm:text-sm">
            <Server className="h-4 w-4 shrink-0" />
            <span className="truncate">{t('docs.systemTab')}</span>
          </TabsTrigger>
          <TabsTrigger value="guide" className="gap-1 sm:gap-2 text-xs sm:text-sm">
            <BookOpen className="h-4 w-4 shrink-0" />
            <span className="truncate">{t('docs.guideTab')}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="architecture" className="space-y-4">
          <Card className="border-indigo-200 bg-indigo-50/50 dark:border-indigo-900 dark:bg-indigo-950/20">
            <CardContent className="flex items-start gap-3 pt-6">
              <Network className="mt-0.5 h-5 w-5 text-indigo-600" />
              <div>
                <p className="font-medium text-sm">{t('docs.archIntro')}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {t('docs.archIntroDetail')}
                </p>
              </div>
            </CardContent>
          </Card>

          <StatsCards t={t} />
          <ArchOverviewDiagram t={t} />
          <ReferralTrackingFlow />
          <ConversionPayoutFlow />
          <DataFlowDiagram t={t} />
          <AuthFlowDiagram t={t} />
          <UserRolesSection />
          <PageStructure t={t} />
          <DatabaseModels t={t} />
          <SecurityPipeline t={t} />
          <WebhookSystemSection />
          <RevenueSplitCard />
        </TabsContent>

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
