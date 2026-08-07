const now = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();

export const DEMO_PROGRAMS = [
  {
    id: 'prog-liobank',
    name: 'Liobank by OCB',
    slug: 'liobank-ocb',
    description: 'Mở tài khoản thanh toán ngân hàng số Liobank - Hoa hồng 1,200,000 VNĐ/hạn mức tín dụng từ 10M VNĐ',
    commissionRate: 1200000,
    commissionType: 'FIXED',
    cookieDuration: 30,
    currency: 'VND',
    isActive: true,
    isDefault: true,
    autoApprove: false,
    minPayoutCents: 50000000,
    payoutFrequency: 'MONTHLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#E31937',
    createdAt: daysAgo(60),
    updatedAt: daysAgo(5),
  },
  {
    id: 'prog-msb',
    name: 'MSB - Tài khoản ngân hàng',
    slug: 'msb-tai-khoan',
    description: 'Mở tài khoản MSB - Hoa hồng 70,000 VNĐ/PSGD lần đầu',
    commissionRate: 70000,
    commissionType: 'FIXED',
    cookieDuration: 30,
    currency: 'VND',
    isActive: true,
    isDefault: false,
    autoApprove: true,
    minPayoutCents: 20000000,
    payoutFrequency: 'BIWEEKLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#D4213D',
    createdAt: daysAgo(45),
    updatedAt: daysAgo(20),
  },
  {
    id: 'prog-tpbank',
    name: 'TPBank - Thẻ tín dụng',
    slug: 'tpbank-the-tin-dung',
    description: 'Mở thẻ tín dụng TPBank - Hoa hồng 550,000 VND/thẻ vật lý kích hoạt thành công',
    commissionRate: 550000,
    commissionType: 'FIXED',
    cookieDuration: 45,
    currency: 'VND',
    isActive: true,
    isDefault: false,
    autoApprove: false,
    minPayoutCents: 30000000,
    payoutFrequency: 'MONTHLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#5B2D8E',
    createdAt: daysAgo(40),
    updatedAt: daysAgo(26),
  },
  {
    id: 'prog-fecredit',
    name: 'FE Credit - Vay tín chấp',
    slug: 'fecredit-vay-tin-chap',
    description: 'Vay tín chấp FE Credit - Hoa hồng 2.7% giá trị giải ngân',
    commissionRate: 2.7,
    commissionType: 'PERCENTAGE',
    cookieDuration: 60,
    currency: 'VND',
    isActive: true,
    isDefault: false,
    autoApprove: false,
    minPayoutCents: 100000000,
    payoutFrequency: 'MONTHLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#FF6600',
    createdAt: daysAgo(35),
    updatedAt: daysAgo(26),
  },
  {
    id: 'prog-vpbank',
    name: 'VPBank NEO',
    slug: 'vpbank-neo',
    description: 'Mở tài khoản VPBank NEO - Hoa hồng 50,000 VNĐ/tài khoản xác thực eKYC',
    commissionRate: 50000,
    commissionType: 'FIXED',
    cookieDuration: 30,
    currency: 'VND',
    isActive: true,
    isDefault: false,
    autoApprove: true,
    minPayoutCents: 15000000,
    payoutFrequency: 'BIWEEKLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#00A651',
    createdAt: daysAgo(30),
    updatedAt: daysAgo(10),
  },
  {
    id: 'prog-homecredit',
    name: 'Home Credit - Vay tiêu dùng',
    slug: 'home-credit-vay',
    description: 'Vay tiêu dùng Home Credit - Hoa hồng 1.8% giá trị giải ngân',
    commissionRate: 1.8,
    commissionType: 'PERCENTAGE',
    cookieDuration: 45,
    currency: 'VND',
    isActive: false,
    isDefault: false,
    autoApprove: false,
    minPayoutCents: 50000000,
    payoutFrequency: 'MONTHLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#E60012',
    createdAt: daysAgo(50),
    updatedAt: daysAgo(26),
  },
  {
    id: 'prog-mbbank',
    name: 'MB Bank - Tài khoản số đẹp',
    slug: 'mbbank-so-dep',
    description: 'Mở tài khoản MB Bank số đẹp - Hoa hồng 45,000 VNĐ/tài khoản',
    commissionRate: 45000,
    commissionType: 'FIXED',
    cookieDuration: 30,
    currency: 'VND',
    isActive: true,
    isDefault: false,
    autoApprove: true,
    minPayoutCents: 10000000,
    payoutFrequency: 'WEEKLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#1E4D92',
    createdAt: daysAgo(25),
    updatedAt: daysAgo(3),
  },
  {
    id: 'prog-techcombank',
    name: 'Techcombank - Thẻ tín dụng',
    slug: 'techcombank-credit-card',
    description: 'Mở thẻ tín dụng Techcombank - Hoa hồng 800,000 VND/thẻ kích hoạt thành công',
    commissionRate: 800000,
    commissionType: 'FIXED',
    cookieDuration: 30,
    currency: 'VND',
    isActive: true,
    isDefault: false,
    autoApprove: false,
    minPayoutCents: 40000000,
    payoutFrequency: 'MONTHLY',
    termsUrl: null,
    logoUrl: null,
    brandColor: '#D0021B',
    createdAt: daysAgo(20),
    updatedAt: daysAgo(2),
  },
];

export const DEMO_AFFILIATES = [
  {
    id: 'aff-001',
    referralCode: 'NGUYENVAN',
    websiteUrl: 'https://taichinhnhanh.vn',
    status: 'ACTIVE',
    balanceCents: 1250000000,
    totalEarnedCents: 4560000000,
    totalPaidCents: 3310000000,
    partnerGroupId: null,
    createdAt: daysAgo(180),
    updatedAt: daysAgo(1),
    user: { id: 'u-001', name: 'Nguyen Van Minh', email: 'minh.nv@gmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(180) },
    _count: { referrals: 8420 },
  },
  {
    id: 'aff-002',
    referralCode: 'TRANTHIHA',
    websiteUrl: 'https://vaytienonline.blog',
    status: 'ACTIVE',
    balanceCents: 890000000,
    totalEarnedCents: 3210000000,
    totalPaidCents: 2320000000,
    partnerGroupId: null,
    createdAt: daysAgo(150),
    updatedAt: daysAgo(2),
    user: { id: 'u-002', name: 'Tran Thi Ha', email: 'ha.tt@yahoo.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(150) },
    _count: { referrals: 6350 },
  },
  {
    id: 'aff-003',
    referralCode: 'LEDUCHUNG',
    websiteUrl: 'https://reviewbank.vn',
    status: 'ACTIVE',
    balanceCents: 675000000,
    totalEarnedCents: 2850000000,
    totalPaidCents: 2175000000,
    partnerGroupId: null,
    createdAt: daysAgo(120),
    updatedAt: daysAgo(3),
    user: { id: 'u-003', name: 'Le Duc Hung', email: 'hung.ld@outlook.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(120) },
    _count: { referrals: 5180 },
  },
  {
    id: 'aff-004',
    referralCode: 'PHAMMINHT',
    websiteUrl: 'https://thetindung.info',
    status: 'ACTIVE',
    balanceCents: 420000000,
    totalEarnedCents: 1890000000,
    totalPaidCents: 1470000000,
    partnerGroupId: null,
    createdAt: daysAgo(100),
    updatedAt: daysAgo(5),
    user: { id: 'u-004', name: 'Pham Minh Tuan', email: 'tuan.pm@gmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(100) },
    _count: { referrals: 3920 },
  },
  {
    id: 'aff-005',
    referralCode: 'VUTHIMAI',
    websiteUrl: 'https://sosanhvay.vn',
    status: 'ACTIVE',
    balanceCents: 310000000,
    totalEarnedCents: 1520000000,
    totalPaidCents: 1210000000,
    partnerGroupId: null,
    createdAt: daysAgo(90),
    updatedAt: daysAgo(4),
    user: { id: 'u-005', name: 'Vu Thi Mai', email: 'mai.vt@hotmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(90) },
    _count: { referrals: 2870 },
  },
  {
    id: 'aff-006',
    referralCode: 'DANGQUANG',
    websiteUrl: 'https://taichinh360.vn',
    status: 'ACTIVE',
    balanceCents: 185000000,
    totalEarnedCents: 980000000,
    totalPaidCents: 795000000,
    partnerGroupId: null,
    createdAt: daysAgo(85),
    updatedAt: daysAgo(2),
    user: { id: 'u-006', name: 'Dang Quang Huy', email: 'huy.dq@gmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(85) },
    _count: { referrals: 2150 },
  },
  {
    id: 'aff-007',
    referralCode: 'HOANGLINH',
    websiteUrl: 'https://moneyviet.com',
    status: 'ACTIVE',
    balanceCents: 142000000,
    totalEarnedCents: 720000000,
    totalPaidCents: 578000000,
    partnerGroupId: null,
    createdAt: daysAgo(75),
    updatedAt: daysAgo(1),
    user: { id: 'u-007', name: 'Hoang Thi Linh', email: 'linh.ht@gmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(75) },
    _count: { referrals: 1680 },
  },
  {
    id: 'aff-008',
    referralCode: 'BUIQUOCB',
    websiteUrl: 'https://vaynhanh24h.vn',
    status: 'ACTIVE',
    balanceCents: 98000000,
    totalEarnedCents: 560000000,
    totalPaidCents: 462000000,
    partnerGroupId: null,
    createdAt: daysAgo(60),
    updatedAt: daysAgo(3),
    user: { id: 'u-008', name: 'Bui Quoc Bao', email: 'bao.bq@yahoo.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(60) },
    _count: { referrals: 1240 },
  },
  {
    id: 'aff-009',
    referralCode: 'TRINHTHUY',
    websiteUrl: 'https://nganhangso.net',
    status: 'ACTIVE',
    balanceCents: 67000000,
    totalEarnedCents: 430000000,
    totalPaidCents: 363000000,
    partnerGroupId: null,
    createdAt: daysAgo(50),
    updatedAt: daysAgo(6),
    user: { id: 'u-009', name: 'Trinh Thi Thuy', email: 'thuy.tt@outlook.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(50) },
    _count: { referrals: 960 },
  },
  {
    id: 'aff-010',
    referralCode: 'LYMINHAN',
    websiteUrl: 'https://topvay.vn',
    status: 'ACTIVE',
    balanceCents: 45000000,
    totalEarnedCents: 310000000,
    totalPaidCents: 265000000,
    partnerGroupId: null,
    createdAt: daysAgo(40),
    updatedAt: daysAgo(2),
    user: { id: 'u-010', name: 'Ly Minh An', email: 'an.lm@gmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(40) },
    _count: { referrals: 750 },
  },
  {
    id: 'aff-011',
    referralCode: 'CAOVANTA',
    websiteUrl: 'https://smartfinance.vn',
    status: 'ACTIVE',
    balanceCents: 32000000,
    totalEarnedCents: 215000000,
    totalPaidCents: 183000000,
    partnerGroupId: null,
    createdAt: daysAgo(35),
    updatedAt: daysAgo(4),
    user: { id: 'u-011', name: 'Cao Van Thanh', email: 'thanh.cv@gmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(35) },
    _count: { referrals: 520 },
  },
  {
    id: 'aff-012',
    referralCode: 'DOTHINGA',
    websiteUrl: null,
    status: 'ACTIVE',
    balanceCents: 18000000,
    totalEarnedCents: 125000000,
    totalPaidCents: 107000000,
    partnerGroupId: null,
    createdAt: daysAgo(25),
    updatedAt: daysAgo(7),
    user: { id: 'u-012', name: 'Do Thi Nga', email: 'nga.dt@yahoo.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(25) },
    _count: { referrals: 380 },
  },
  {
    id: 'aff-013',
    referralCode: 'VOQUANGH',
    websiteUrl: null,
    status: 'PENDING',
    balanceCents: 0,
    totalEarnedCents: 0,
    totalPaidCents: 0,
    partnerGroupId: null,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
    user: { id: 'u-013', name: 'Vo Quang Hieu', email: 'hieu.vq@gmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(3) },
    _count: { referrals: 0 },
  },
  {
    id: 'aff-014',
    referralCode: 'NGOTHIKM',
    websiteUrl: null,
    status: 'PENDING',
    balanceCents: 0,
    totalEarnedCents: 0,
    totalPaidCents: 0,
    partnerGroupId: null,
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
    user: { id: 'u-014', name: 'Ngo Thi Kim', email: 'kim.nt@hotmail.com', role: 'AFFILIATE', status: 'ACTIVE', createdAt: daysAgo(1) },
    _count: { referrals: 0 },
  },
];

const affiliatePool = [
  { id: 'aff-001', name: 'Nguyen Van Minh', email: 'minh.nv@gmail.com', referralCode: 'NGUYENVAN' },
  { id: 'aff-002', name: 'Tran Thi Ha', email: 'ha.tt@yahoo.com', referralCode: 'TRANTHIHA' },
  { id: 'aff-003', name: 'Le Duc Hung', email: 'hung.ld@outlook.com', referralCode: 'LEDUCHUNG' },
  { id: 'aff-004', name: 'Pham Minh Tuan', email: 'tuan.pm@gmail.com', referralCode: 'PHAMMINHT' },
  { id: 'aff-005', name: 'Vu Thi Mai', email: 'mai.vt@hotmail.com', referralCode: 'VUTHIMAI' },
  { id: 'aff-006', name: 'Dang Quang Huy', email: 'huy.dq@gmail.com', referralCode: 'DANGQUANG' },
  { id: 'aff-007', name: 'Hoang Thi Linh', email: 'linh.ht@gmail.com', referralCode: 'HOANGLINH' },
  { id: 'aff-008', name: 'Bui Quoc Bao', email: 'bao.bq@yahoo.com', referralCode: 'BUIQUOCB' },
];

const programPool = ['Liobank by OCB', 'MSB', 'TPBank Credit Card', 'FE Credit', 'VPBank NEO', 'MB Bank', 'Techcombank Credit Card', 'Home Credit'];

const firstNames = ['Anh', 'Binh', 'Chi', 'Dung', 'Em', 'Giang', 'Hanh', 'Hoa', 'Hung', 'Huong', 'Khanh', 'Lan', 'Linh', 'Long', 'Mai', 'Minh', 'Nam', 'Nga', 'Nhi', 'Phong', 'Phuong', 'Quang', 'Son', 'Tam', 'Thao', 'Thi', 'Thu', 'Thuy', 'Tien', 'Trang', 'Trung', 'Tuan', 'Van', 'Vy', 'Xuan'];
const lastNames = ['Nguyen', 'Tran', 'Le', 'Pham', 'Hoang', 'Huynh', 'Phan', 'Vu', 'Vo', 'Dang', 'Bui', 'Do', 'Ho', 'Ngo', 'Duong', 'Ly', 'Trinh', 'Cao', 'Dinh', 'Lam'];
const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
const statuses: Array<'APPROVED' | 'PENDING' | 'REJECTED'> = ['APPROVED', 'APPROVED', 'APPROVED', 'APPROVED', 'PENDING', 'PENDING', 'REJECTED'];
const notes: Record<string, string[]> = {
  'APPROVED': ['Da mo tai khoan thanh cong', 'Kich hoat the thanh cong', 'Giai ngan thanh cong', 'eKYC xac nhan thanh cong', 'Hoan tat dang ky', 'PSGD lan dau thanh cong'],
  'PENDING': ['Dang cho xac nhan eKYC', 'Dang xu ly ho so', 'Cho duyet ho so vay', 'Dang xet duyet', 'Cho xac minh thong tin'],
  'REJECTED': ['Ho so khong hop le', 'Thong tin khong chinh xac', 'Khach hang tu choi', 'Trung thong tin'],
};

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateReferrals(count: number) {
  const result = [];
  for (let i = 0; i < count; i++) {
    const r = seededRandom(i + 42);
    const status = statuses[Math.floor(seededRandom(i + 100) * statuses.length)];
    const aff = affiliatePool[Math.floor(seededRandom(i + 200) * affiliatePool.length)];
    const prog = programPool[Math.floor(seededRandom(i + 300) * programPool.length)];
    const ln = lastNames[Math.floor(seededRandom(i + 400) * lastNames.length)];
    const fn = firstNames[Math.floor(seededRandom(i + 500) * firstNames.length)];
    const domain = domains[Math.floor(seededRandom(i + 600) * domains.length)];
    const noteList = notes[status];
    const note = noteList[Math.floor(seededRandom(i + 700) * noteList.length)];
    const dayOffset = Math.floor(r * 90);
    const values = [3000000, 5000000, 8000000, 10000000, 12000000, 15000000, 20000000, 25000000, 30000000, 40000000, 50000000, 60000000, 80000000];
    const value = values[Math.floor(seededRandom(i + 800) * values.length)];
    const phone = `09${String(Math.floor(seededRandom(i + 900) * 100000000)).padStart(8, '0')}`;

    result.push({
      id: `ref-${String(i + 1).padStart(5, '0')}`,
      leadEmail: `${fn.toLowerCase()}.${ln.toLowerCase()}${Math.floor(seededRandom(i + 1000) * 99)}@${domain}`,
      leadName: `${ln} ${fn}`,
      leadPhone: phone,
      status,
      notes: note,
      createdAt: daysAgo(dayOffset),
      estimatedValue: value,
      company: prog,
      affiliate: { id: aff.id, name: aff.name, email: aff.email, referralCode: aff.referralCode, partnerGroup: 'Default', commissionRate: 0.10 },
    });
  }
  return result;
}

export const DEMO_REFERRALS = generateReferrals(50);

export const DEMO_DASHBOARD_STATS = {
  success: true,
  stats: {
    totalAffiliates: 156,
    totalUsers: 157,
    totalReferrals: 34520,
    totalConversions: 18230,
    pendingReferrals: 8750,
    approvedReferrals: 22180,
    totalRevenue: 8945000000,
    totalEstimatedRevenue: 27500000000,
    totalEstimatedCommission: 2750000000,
  },
};

export const DEMO_ANALYTICS = {
  success: true,
  analytics: {
    overview: {
      totalReferrals: 34520,
      approvedReferrals: 22180,
      conversionRate: '64.25',
      totalRevenue: 2750000000,
      totalCommissionsPaid: 2175000000,
      pendingCommissions: 575000000,
    },
    topAffiliates: [
      { id: 'aff-001', name: 'Nguyen Van Minh', email: 'minh.nv@gmail.com', referralCode: 'NGUYENVAN', totalReferrals: 8420, totalEarnings: 1250000000, totalCommissions: 2850, totalRevenue: 4560000000 },
      { id: 'aff-002', name: 'Tran Thi Ha', email: 'ha.tt@yahoo.com', referralCode: 'TRANTHIHA', totalReferrals: 6350, totalEarnings: 890000000, totalCommissions: 2140, totalRevenue: 3210000000 },
      { id: 'aff-003', name: 'Le Duc Hung', email: 'hung.ld@outlook.com', referralCode: 'LEDUCHUNG', totalReferrals: 5180, totalEarnings: 675000000, totalCommissions: 1720, totalRevenue: 2850000000 },
      { id: 'aff-004', name: 'Pham Minh Tuan', email: 'tuan.pm@gmail.com', referralCode: 'PHAMMINHT', totalReferrals: 3920, totalEarnings: 420000000, totalCommissions: 1350, totalRevenue: 1890000000 },
      { id: 'aff-005', name: 'Vu Thi Mai', email: 'mai.vt@hotmail.com', referralCode: 'VUTHIMAI', totalReferrals: 2870, totalEarnings: 310000000, totalCommissions: 980, totalRevenue: 1520000000 },
    ],
    referralsByStatus: [
      { status: 'APPROVED', count: 22180 },
      { status: 'PENDING', count: 8750 },
      { status: 'REJECTED', count: 3590 },
    ],
    dailyRevenue: Array.from({ length: 30 }, (_, i) => ({
      date: daysAgo(29 - i),
      amount: Math.floor(Math.sin(i * 0.5 + 1) * 40000000 + 80000000 + (i * 2000000)),
    })),
    commissionStats: {
      total: { count: 9040, amount: 2750000000 },
      paid: { count: 7520, amount: 2175000000 },
      pending: { count: 1520, amount: 575000000 },
    },
  },
  period: 'Last 30 days',
};

// ── Affiliate Portal demo data ──

export const DEMO_AFFILIATE_USER = {
  id: 'demo-affiliate',
  name: 'Nguyen Van Minh',
  email: 'minh.nv@gmail.com',
  role: 'AFFILIATE',
};

export const DEMO_AFFILIATE_DETAIL = {
  id: 'aff-001',
  userId: 'demo-affiliate',
  referralCode: 'NGUYENVAN',
  websiteUrl: 'https://taichinhnhanh.vn',
  status: 'ACTIVE',
  balanceCents: 1250000000,
  totalEarnedCents: 4560000000,
  totalPaidCents: 3310000000,
  payoutDetails: {
    company: 'Tài Chính Nhanh JSC',
    country: 'VN',
    paymentMethod: 'bank_transfer',
    bankName: 'Vietcombank',
    accountNumber: '0071001234567',
    accountHolder: 'NGUYEN VAN MINH',
  },
  createdAt: daysAgo(180),
  updatedAt: daysAgo(1),
};

export const DEMO_AFFILIATE_PROFILE = {
  success: true,
  user: DEMO_AFFILIATE_USER,
  affiliate: DEMO_AFFILIATE_DETAIL,
  stats: {
    totalEarnings: 4560000000,
    pendingEarnings: 875000000,
    pendingEarningsList: 24,
    nextMaturesAt: new Date(Date.now() + 12 * 86400000).toISOString(),
    totalCommissions: 312,
    pendingCommissions: 24,
    totalConversions: 285,
    totalClicks: 8420,
    conversionRate: 3.38,
  },
  referrals: generateReferrals(20).filter((_, i) => i < 10),
  conversions: [],
  commissions: [],
  currencySymbol: '₫',
};

export const DEMO_AFFILIATE_PAYOUTS = {
  success: true,
  payouts: [
    { id: 'po-001', amount: 850000000, status: 'COMPLETED', method: 'BANK_TRANSFER', createdAt: daysAgo(15), paidAt: daysAgo(13) },
    { id: 'po-002', amount: 720000000, status: 'COMPLETED', method: 'BANK_TRANSFER', createdAt: daysAgo(45), paidAt: daysAgo(43) },
    { id: 'po-003', amount: 640000000, status: 'COMPLETED', method: 'BANK_TRANSFER', createdAt: daysAgo(75), paidAt: daysAgo(72) },
    { id: 'po-004', amount: 560000000, status: 'COMPLETED', method: 'BANK_TRANSFER', createdAt: daysAgo(105), paidAt: daysAgo(102) },
    { id: 'po-005', amount: 540000000, status: 'COMPLETED', method: 'BANK_TRANSFER', createdAt: daysAgo(135), paidAt: daysAgo(133) },
  ],
};

export const DEMO_AFFILIATE_RESOURCES = {
  success: true,
  resources: [
    { id: 'res-001', title: 'Banner TPBank - Thẻ tín dụng', description: 'Banner quảng cáo TPBank kích thước 728x90', type: 'BANNER', fileUrl: '#', fileName: 'tpbank-banner-728x90.png', fileSize: 45000, mimeType: 'image/png', category: 'Thẻ tín dụng', downloads: 234, createdAt: daysAgo(30) },
    { id: 'res-002', title: 'Landing Page Template - Vay tín chấp', description: 'Template landing page cho chiến dịch vay tín chấp', type: 'DOCUMENT', fileUrl: '#', fileName: 'landing-page-template.html', fileSize: 128000, mimeType: 'text/html', category: 'Vay tín chấp', downloads: 89, createdAt: daysAgo(25) },
    { id: 'res-003', title: 'Logo VPBank NEO', description: 'Logo VPBank NEO chính thức, định dạng SVG + PNG', type: 'LOGO', fileUrl: '#', fileName: 'vpbank-neo-logo.zip', fileSize: 256000, mimeType: 'application/zip', category: 'Tài khoản ngân hàng', downloads: 156, createdAt: daysAgo(20) },
    { id: 'res-004', title: 'Hướng dẫn chiến dịch MB Bank', description: 'Tài liệu hướng dẫn chi tiết chạy chiến dịch MB Bank', type: 'DOCUMENT', fileUrl: '#', fileName: 'mbbank-campaign-guide.pdf', fileSize: 512000, mimeType: 'application/pdf', category: 'Tài khoản ngân hàng', downloads: 67, createdAt: daysAgo(15) },
    { id: 'res-005', title: 'Banner FE Credit - Social Media', description: 'Bộ banner quảng cáo FE Credit cho Facebook & Zalo', type: 'BANNER', fileUrl: '#', fileName: 'fecredit-social-banners.zip', fileSize: 890000, mimeType: 'application/zip', category: 'Vay tín chấp', downloads: 198, createdAt: daysAgo(10) },
  ],
};

export const DEMO_EMPTY_LIST = {
  success: true,
  data: [],
  total: 0,
  page: 1,
  limit: 10,
};

export const DEMO_AFFILIATE_CAMPAIGNS = DEMO_PROGRAMS.map((prog, i) => ({
  ...prog,
  category: prog.commissionType === 'PERCENTAGE' ? 'Vay tín chấp' : i < 2 ? 'Tài khoản ngân hàng' : 'Thẻ tín dụng',
  totalAffiliates: [156, 89, 124, 67, 203, 45, 178, 95][i] || 50,
  totalLeads: [8420, 3200, 5600, 2100, 7800, 1500, 4300, 6100][i] || 1000,
  conversionRate: [64.2, 72.1, 58.5, 41.3, 78.9, 35.6, 61.8, 55.2][i] || 50,
  enrolled: [true, false, true, false, true, false, false, true][i],
  requirements: prog.commissionType === 'PERCENTAGE'
    ? 'Khách hàng cần CCCD/CMND, thu nhập tối thiểu 5 triệu/tháng'
    : 'Khách hàng cần CCCD/CMND, SĐT chính chủ, xác thực eKYC',
  highlights: prog.commissionType === 'PERCENTAGE'
    ? ['Hoa hồng theo % giải ngân', 'Duyệt hồ sơ trong 24h', 'Thanh toán hàng tháng']
    : ['Hoa hồng cố định mỗi đơn', prog.autoApprove ? 'Tự động duyệt' : 'Duyệt trong 48h', `Cookie ${prog.cookieDuration} ngày`],
}));
