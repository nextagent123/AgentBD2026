'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  Banknote,
  Users,
  TrendingUp,
  CheckCircle2,
  Clock,
  Zap,
  Target,
  Shield,
  Calendar,
  Percent,
  AlertCircle,
  Loader2,
  ChevronRight,
  Star,
  Layers,
} from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  slug: string;
  description: string;
  commissionRate: number;
  commissionType: string;
  cookieDuration: number;
  currency: string;
  isActive: boolean;
  autoApprove: boolean;
  minPayoutCents: number;
  payoutFrequency: string;
  brandColor: string;
  category: string;
  totalAffiliates: number;
  totalLeads: number;
  conversionRate: number;
  enrolled: boolean;
  requirements: string;
  highlights: string[];
  createdAt: string;
}

function fmtVND(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(value) + '₫';
}

function fmtCommission(campaign: Campaign): string {
  if (campaign.commissionType === 'PERCENTAGE') {
    return `${campaign.commissionRate}%`;
  }
  return fmtVND(campaign.commissionRate);
}

function fmtPayoutFreq(freq: string): string {
  const map: Record<string, string> = {
    WEEKLY: 'Hàng tuần',
    BIWEEKLY: 'Hai tuần/lần',
    MONTHLY: 'Hàng tháng',
  };
  return map[freq] || freq;
}

export default function CampaignsPage() {
  const { loading: authLoading } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [enrolling, setEnrolling] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    if (!authLoading) fetchCampaigns();
  }, [authLoading]);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/affiliate/campaigns');
      const data = await res.json();
      if (data.success) setCampaigns(data.campaigns || []);
    } catch (error) {
      console.error('Failed to fetch campaigns:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (campaignId: string) => {
    setEnrolling(true);
    try {
      const res = await fetch('/api/affiliate/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaignId }),
      });
      const data = await res.json();
      if (data.success) {
        setCampaigns((prev) =>
          prev.map((c) => (c.id === campaignId ? { ...c, enrolled: true } : c))
        );
        setNotification({ type: 'success', message: 'Đăng ký chiến dịch thành công!' });
        setSelectedCampaign(null);
      } else {
        setNotification({ type: 'error', message: data.error || 'Đăng ký thất bại' });
      }
    } catch (_e) {
      setNotification({ type: 'error', message: 'Có lỗi xảy ra' });
    } finally {
      setEnrolling(false);
      setTimeout(() => setNotification(null), 4000);
    }
  };

  const categories = ['all', ...Array.from(new Set(campaigns.map((c) => c.category)))];

  const filtered = campaigns.filter((c) => {
    const matchesSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'enrolled' && c.enrolled) ||
      (statusFilter === 'available' && !c.enrolled && c.isActive) ||
      (statusFilter === 'inactive' && !c.isActive);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const stats = {
    total: campaigns.length,
    active: campaigns.filter((c) => c.isActive).length,
    enrolled: campaigns.filter((c) => c.enrolled).length,
    totalLeads: campaigns.reduce((sum, c) => sum + c.totalLeads, 0),
  };

  if (authLoading || loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-20" />)}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} className="h-64" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {notification && (
        <Alert variant={notification.type === 'error' ? 'destructive' : 'default'}>
          {notification.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <AlertDescription>{notification.message}</AlertDescription>
        </Alert>
      )}

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Chiến dịch</h1>
        <p className="text-muted-foreground">Khám phá và đăng ký các chiến dịch để bắt đầu kiếm hoa hồng</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                <Layers className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Tổng chiến dịch</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <Zap className="h-4 w-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600">{stats.active}</p>
                <p className="text-xs text-muted-foreground">Đang hoạt động</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
                <CheckCircle2 className="h-4 w-4 text-violet-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-violet-600">{stats.enrolled}</p>
                <p className="text-xs text-muted-foreground">Đã đăng ký</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <Target className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalLeads.toLocaleString('vi-VN')}</p>
                <p className="text-xs text-muted-foreground">Tổng leads toàn hệ thống</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm chiến dịch..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Danh mục" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả danh mục</SelectItem>
            {categories.filter((c) => c !== 'all').map((cat) => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            <SelectItem value="enrolled">Đã đăng ký</SelectItem>
            <SelectItem value="available">Chưa đăng ký</SelectItem>
            <SelectItem value="inactive">Tạm dừng</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Campaign Grid */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Layers className="h-12 w-12 text-muted-foreground/40 mb-3" />
            <p className="font-medium">Không tìm thấy chiến dịch</p>
            <p className="mt-1 text-sm text-muted-foreground">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((campaign) => (
            <Card
              key={campaign.id}
              className="group relative overflow-hidden hover:shadow-md transition-all cursor-pointer"
              onClick={() => setSelectedCampaign(campaign)}
            >
              <div
                className="absolute top-0 left-0 right-0 h-1.5"
                style={{ backgroundColor: campaign.brandColor }}
              />
              <CardHeader className="pb-3 pt-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-white font-bold text-sm"
                      style={{ backgroundColor: campaign.brandColor }}
                    >
                      {campaign.name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-base leading-tight">{campaign.name}</CardTitle>
                      <Badge variant="outline" className="mt-1 text-[10px]">{campaign.category}</Badge>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {campaign.enrolled ? (
                      <Badge variant="default" className="gap-1 text-xs">
                        <CheckCircle2 className="h-3 w-3" />
                        Đã tham gia
                      </Badge>
                    ) : campaign.isActive ? (
                      <Badge variant="secondary" className="text-xs">Mở đăng ký</Badge>
                    ) : (
                      <Badge variant="destructive" className="text-xs">Tạm dừng</Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">{campaign.description}</p>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-muted/50 p-2.5 text-center">
                    <p className="text-lg font-bold text-primary">{fmtCommission(campaign)}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
                      {campaign.commissionType === 'PERCENTAGE' ? 'Hoa hồng %' : 'Hoa hồng/đơn'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2.5 text-center">
                    <p className="text-lg font-bold">{campaign.conversionRate}%</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Tỷ lệ duyệt</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {campaign.totalAffiliates} đối tác
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="h-3 w-3" />
                    {campaign.totalLeads.toLocaleString('vi-VN')} leads
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {fmtPayoutFreq(campaign.payoutFrequency)}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  {campaign.autoApprove && (
                    <Badge variant="outline" className="gap-1 text-[10px] text-emerald-600 border-emerald-200 bg-emerald-50">
                      <Zap className="h-3 w-3" />
                      Tự động duyệt
                    </Badge>
                  )}
                  {!campaign.autoApprove && (
                    <Badge variant="outline" className="gap-1 text-[10px]">
                      <Shield className="h-3 w-3" />
                      Duyệt thủ công
                    </Badge>
                  )}
                  <Button variant="ghost" size="sm" className="gap-1 text-xs">
                    Chi tiết
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Campaign Detail Dialog */}
      <Dialog open={!!selectedCampaign} onOpenChange={(open) => !open && setSelectedCampaign(null)}>
        {selectedCampaign && (
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-white font-bold text-lg"
                  style={{ backgroundColor: selectedCampaign.brandColor }}
                >
                  {selectedCampaign.name.charAt(0)}
                </div>
                <div>
                  <DialogTitle className="text-lg">{selectedCampaign.name}</DialogTitle>
                  <DialogDescription>{selectedCampaign.category}</DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-5">
              <p className="text-sm text-muted-foreground">{selectedCampaign.description}</p>

              {/* Commission highlight */}
              <div className="rounded-xl p-4 text-center" style={{ backgroundColor: `${selectedCampaign.brandColor}10` }}>
                <p className="text-sm text-muted-foreground mb-1">Hoa hồng</p>
                <p className="text-3xl font-bold" style={{ color: selectedCampaign.brandColor }}>
                  {fmtCommission(selectedCampaign)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedCampaign.commissionType === 'PERCENTAGE' ? 'trên giá trị giải ngân' : 'cho mỗi đơn thành công'}
                </p>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{selectedCampaign.totalAffiliates}</p>
                    <p className="text-xs text-muted-foreground">Đối tác tham gia</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{selectedCampaign.totalLeads.toLocaleString('vi-VN')}</p>
                    <p className="text-xs text-muted-foreground">Tổng leads</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{selectedCampaign.conversionRate}%</p>
                    <p className="text-xs text-muted-foreground">Tỷ lệ duyệt</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{fmtPayoutFreq(selectedCampaign.payoutFrequency)}</p>
                    <p className="text-xs text-muted-foreground">Chu kỳ thanh toán</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Highlights */}
              {selectedCampaign.highlights.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2 flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-amber-500" />
                    Điểm nổi bật
                  </p>
                  <ul className="space-y-1.5">
                    {selectedCampaign.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requirements */}
              {selectedCampaign.requirements && (
                <div>
                  <p className="text-sm font-medium mb-2 flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-blue-500" />
                    Yêu cầu
                  </p>
                  <p className="text-sm text-muted-foreground">{selectedCampaign.requirements}</p>
                </div>
              )}

              {/* Payout info */}
              <div className="rounded-lg bg-muted/50 p-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Thanh toán tối thiểu</span>
                  <span className="font-medium">{fmtVND(selectedCampaign.minPayoutCents / 100)}</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-muted-foreground">Cookie tracking</span>
                  <span className="font-medium">{selectedCampaign.cookieDuration} ngày</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-muted-foreground">Phê duyệt</span>
                  <span className="font-medium">{selectedCampaign.autoApprove ? 'Tự động' : 'Thủ công (48h)'}</span>
                </div>
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={() => setSelectedCampaign(null)}>
                Đóng
              </Button>
              {selectedCampaign.enrolled ? (
                <Button disabled className="gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  Đã tham gia
                </Button>
              ) : selectedCampaign.isActive ? (
                <Button
                  onClick={() => handleEnroll(selectedCampaign.id)}
                  disabled={enrolling}
                  className="gap-1.5"
                  style={{ backgroundColor: selectedCampaign.brandColor }}
                >
                  {enrolling ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Zap className="h-4 w-4" />
                  )}
                  Đăng ký ngay
                </Button>
              ) : (
                <Button disabled variant="secondary">
                  Chiến dịch tạm dừng
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
