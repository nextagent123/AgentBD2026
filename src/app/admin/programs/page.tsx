'use client';

import React, { useState, useEffect } from 'react';
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Layers, Plus, Star, Clock, Globe, Edit, Trash2,
  MoreVertical, Users, TrendingUp, CreditCard, Banknote,
  CheckCircle2, XCircle, Search, Filter, ArrowUpDown,
} from 'lucide-react';

interface Program {
  id: string;
  name: string;
  slug: string;
  description?: string;
  commissionRate: number;
  commissionType: string;
  cookieDuration: number;
  currency: string;
  isActive: boolean;
  isDefault: boolean;
  autoApprove: boolean;
  minPayoutCents: number;
  payoutFrequency: string;
  termsUrl?: string;
  logoUrl?: string;
  brandColor?: string;
  createdAt: string;
}

const emptyForm = {
  name: '', slug: '', description: '', commissionRate: '20', commissionType: 'PERCENTAGE',
  cookieDuration: '30', currency: 'VND', autoApprove: false, minPayoutCents: '100000',
  payoutFrequency: 'MONTHLY', termsUrl: '', logoUrl: '', brandColor: '#6366f1',
};

function fmtVND(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(value) + '₫';
}

function fmtCommission(rate: number, type: string): string {
  if (type === 'PERCENTAGE') return `${rate}%`;
  return fmtVND(rate);
}

function fmtCommissionLabel(type: string): string {
  if (type === 'PERCENTAGE') return '/ giá trị giải ngân';
  return '/ đơn thành công';
}

function fmtPayoutFreq(freq: string): string {
  switch (freq) {
    case 'WEEKLY': return 'Hàng tuần';
    case 'BIWEEKLY': return '2 tuần/lần';
    case 'MONTHLY': return 'Hàng tháng';
    case 'QUARTERLY': return 'Hàng quý';
    default: return freq;
  }
}

function fmtMinPayout(cents: number, currency: string): string {
  if (currency === 'VND') return fmtVND(cents / 100);
  const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency;
  return `${symbol}${(cents / 100).toLocaleString()}`;
}

function getCategory(program: Program): string {
  if (program.commissionType === 'PERCENTAGE') return 'Vay tín chấp';
  const name = program.name.toLowerCase();
  if (name.includes('thẻ tín dụng') || name.includes('credit')) return 'Thẻ tín dụng';
  return 'Tài khoản ngân hàng';
}

function getCategoryIcon(category: string) {
  switch (category) {
    case 'Thẻ tín dụng': return CreditCard;
    case 'Vay tín chấp': return Banknote;
    default: return Globe;
  }
}

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'commission' | 'date'>('date');

  useEffect(() => { fetchPrograms(); }, []);

  const fetchPrograms = async () => {
    try {
      const res = await fetch('/api/admin/programs');
      const data = await res.json();
      if (data.success) setPrograms(data.programs || []);
    } catch (error) {
      console.error('Failed to fetch programs:', error);
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (p: Program) => {
    setEditing(p);
    setForm({
      name: p.name, slug: p.slug, description: p.description || '',
      commissionRate: String(p.commissionRate), commissionType: p.commissionType,
      cookieDuration: String(p.cookieDuration), currency: p.currency,
      autoApprove: p.autoApprove, minPayoutCents: String(p.minPayoutCents),
      payoutFrequency: p.payoutFrequency, termsUrl: p.termsUrl || '',
      logoUrl: p.logoUrl || '', brandColor: p.brandColor || '#6366f1',
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const body: any = {
        name: form.name, slug: form.slug, description: form.description || null,
        commissionRate: parseFloat(form.commissionRate), commissionType: form.commissionType,
        cookieDuration: parseInt(form.cookieDuration), currency: form.currency,
        autoApprove: form.autoApprove, minPayoutCents: parseInt(form.minPayoutCents),
        payoutFrequency: form.payoutFrequency,
        termsUrl: form.termsUrl || null, logoUrl: form.logoUrl || null,
        brandColor: form.brandColor || null,
      };
      if (editing) body.id = editing.id;

      const res = await fetch('/api/admin/programs', {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        await fetchPrograms();
        setDialogOpen(false);
      } else {
        alert(data.error || 'Không thể lưu chương trình');
      }
    } catch (error) {
      console.error('Failed to save program:', error);
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (id: string, isActive: boolean) => {
    try {
      await fetch('/api/admin/programs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isActive }),
      });
      await fetchPrograms();
    } catch (error) { console.error('Failed to toggle program:', error); }
  };

  const setDefault = async (id: string) => {
    try {
      await fetch('/api/admin/programs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isDefault: true }),
      });
      await fetchPrograms();
    } catch (error) { console.error('Failed to set default:', error); }
  };

  const deleteProgram = async (id: string) => {
    if (!confirm('Xóa chương trình này? Hành động này không thể hoàn tác.')) return;
    try {
      await fetch(`/api/admin/programs?id=${id}`, { method: 'DELETE' });
      await fetchPrograms();
    } catch (error) { console.error('Failed to delete program:', error); }
  };

  const filteredPrograms = programs
    .filter(p => {
      if (filterStatus === 'active' && !p.isActive) return false;
      if (filterStatus === 'inactive' && p.isActive) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q);
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'vi');
      if (sortBy === 'commission') return b.commissionRate - a.commissionRate;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const stats = {
    total: programs.length,
    active: programs.filter(p => p.isActive).length,
    inactive: programs.filter(p => !p.isActive).length,
    defaultProgram: programs.find(p => p.isDefault),
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-4 md:grid-cols-4">{[1,2,3,4].map(i => <Skeleton key={i} className="h-24" />)}</div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-64" />)}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Quản lý chiến dịch</h1>
          <p className="text-sm text-muted-foreground">Quản lý các chương trình affiliate với cấu trúc hoa hồng khác nhau</p>
        </div>
        <Button onClick={openCreate} className="gap-2 w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          Tạo chiến dịch
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Tổng chiến dịch</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{stats.total}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Đang hoạt động</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold text-green-600">{stats.active}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Tạm dừng</CardTitle>
            <XCircle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold text-orange-600">{stats.inactive}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Chiến dịch mặc định</CardTitle>
            <Star className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent><div className="text-lg font-bold truncate">{stats.defaultProgram?.name || 'Chưa đặt'}</div></CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Tìm chiến dịch..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={filterStatus} onValueChange={(v: any) => setFilterStatus(v)}>
            <SelectTrigger className="w-[160px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="active">Đang hoạt động</SelectItem>
              <SelectItem value="inactive">Tạm dừng</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
            <SelectTrigger className="w-[160px]">
              <ArrowUpDown className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Mới nhất</SelectItem>
              <SelectItem value="name">Tên A-Z</SelectItem>
              <SelectItem value="commission">Hoa hồng cao</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Campaign Cards Grid */}
      {filteredPrograms.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Layers className="h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 text-lg font-semibold">
              {searchQuery || filterStatus !== 'all' ? 'Không tìm thấy chiến dịch' : 'Chưa có chiến dịch nào'}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {searchQuery || filterStatus !== 'all' ? 'Thử thay đổi bộ lọc' : 'Tạo chiến dịch affiliate đầu tiên'}
            </p>
            {!searchQuery && filterStatus === 'all' && (
              <Button onClick={openCreate} className="mt-4 gap-2">
                <Plus className="h-4 w-4" />
                Tạo chiến dịch
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map(p => {
            const category = getCategory(p);
            const CategoryIcon = getCategoryIcon(category);
            return (
              <Card key={p.id} className="group relative overflow-hidden transition-all hover:shadow-lg">
                {/* Brand color top stripe */}
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: p.brandColor || '#6366f1' }}
                />

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white text-sm font-bold"
                        style={{ backgroundColor: p.brandColor || '#6366f1' }}
                      >
                        {p.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <CardTitle className="text-base truncate flex items-center gap-2">
                          {p.name}
                          {p.isDefault && (
                            <Badge variant="secondary" className="text-[10px] shrink-0">
                              <Star className="h-3 w-3 mr-0.5 fill-amber-500 text-amber-500" />
                              Mặc định
                            </Badge>
                          )}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-[10px] font-normal gap-1">
                            <CategoryIcon className="h-3 w-3" />
                            {category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEdit(p)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Chỉnh sửa
                        </DropdownMenuItem>
                        {!p.isDefault && (
                          <DropdownMenuItem onClick={() => setDefault(p.id)}>
                            <Star className="mr-2 h-4 w-4" />
                            Đặt làm mặc định
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        {!p.isDefault && (
                          <DropdownMenuItem onClick={() => deleteProgram(p.id)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Xóa chiến dịch
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Description */}
                  {p.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{p.description}</p>
                  )}

                  {/* Commission - prominent display */}
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xs text-muted-foreground mb-1">Hoa hồng</p>
                    <div className="flex items-baseline gap-2">
                      <span
                        className="text-xl font-bold"
                        style={{ color: p.brandColor || '#059669' }}
                      >
                        {fmtCommission(p.commissionRate, p.commissionType)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {fmtCommissionLabel(p.commissionType)}
                      </span>
                    </div>
                  </div>

                  {/* Details grid */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground">Cookie</p>
                      <p className="font-medium flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        {p.cookieDuration} ngày
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Thanh toán tối thiểu</p>
                      <p className="font-medium">{fmtMinPayout(p.minPayoutCents, p.currency)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Chu kỳ thanh toán</p>
                      <p className="font-medium">{fmtPayoutFreq(p.payoutFrequency)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Duyệt đối tác</p>
                      <p className="font-medium">
                        {p.autoApprove ? (
                          <span className="text-green-600 flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> Tự động
                          </span>
                        ) : (
                          <span className="text-orange-600 flex items-center gap-1">
                            <Clock className="h-3 w-3" /> Thủ công
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Footer: status toggle */}
                  <div className="flex items-center justify-between border-t pt-3">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={p.isActive}
                        onCheckedChange={v => toggleActive(p.id, v)}
                      />
                      <span className={`text-xs font-medium ${p.isActive ? 'text-green-600' : 'text-muted-foreground'}`}>
                        {p.isActive ? 'Đang hoạt động' : 'Tạm dừng'}
                      </span>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => openEdit(p)} className="gap-1 text-xs">
                      <Edit className="h-3 w-3" />
                      Chi tiết
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create/Edit Program Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? 'Chỉnh sửa chiến dịch' : 'Tạo chiến dịch mới'}</DialogTitle>
            <DialogDescription>{editing ? 'Cập nhật cấu hình chiến dịch' : 'Thiết lập chương trình affiliate mới'}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Tên chiến dịch *</Label>
                <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="VD: Liobank by OCB" />
              </div>
              <div className="grid gap-2">
                <Label>Slug *</Label>
                <Input value={form.slug} onChange={e => setForm({...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-')})} placeholder="liobank-ocb" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Mô tả</Label>
              <Input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Mô tả chi tiết về chiến dịch..." />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label>Hoa hồng</Label>
                <Input type="number" value={form.commissionRate} onChange={e => setForm({...form, commissionRate: e.target.value})} />
              </div>
              <div className="grid gap-2">
                <Label>Loại hoa hồng</Label>
                <Select value={form.commissionType} onValueChange={v => setForm({...form, commissionType: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PERCENTAGE">Phần trăm (%)</SelectItem>
                    <SelectItem value="FIXED">Cố định (VNĐ)</SelectItem>
                    <SelectItem value="TIERED">Theo bậc</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Cookie (ngày)</Label>
                <Input type="number" value={form.cookieDuration} onChange={e => setForm({...form, cookieDuration: e.target.value})} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label>Đồng tiền</Label>
                <Select value={form.currency} onValueChange={v => setForm({...form, currency: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="VND">VND (₫)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Thanh toán tối thiểu</Label>
                <Input type="number" value={form.minPayoutCents} onChange={e => setForm({...form, minPayoutCents: e.target.value})} />
              </div>
              <div className="grid gap-2">
                <Label>Chu kỳ thanh toán</Label>
                <Select value={form.payoutFrequency} onValueChange={v => setForm({...form, payoutFrequency: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WEEKLY">Hàng tuần</SelectItem>
                    <SelectItem value="BIWEEKLY">2 tuần/lần</SelectItem>
                    <SelectItem value="MONTHLY">Hàng tháng</SelectItem>
                    <SelectItem value="QUARTERLY">Hàng quý</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Màu thương hiệu</Label>
                <div className="flex gap-2">
                  <Input type="color" value={form.brandColor} onChange={e => setForm({...form, brandColor: e.target.value})} className="w-14 h-10 p-1" />
                  <Input value={form.brandColor} onChange={e => setForm({...form, brandColor: e.target.value})} className="flex-1 font-mono" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Logo URL</Label>
                <Input value={form.logoUrl} onChange={e => setForm({...form, logoUrl: e.target.value})} placeholder="https://..." />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Điều khoản URL</Label>
              <Input value={form.termsUrl} onChange={e => setForm({...form, termsUrl: e.target.value})} placeholder="https://yoursite.com/terms" />
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.autoApprove as boolean} onCheckedChange={v => setForm({...form, autoApprove: v})} />
              <Label>Tự động duyệt đối tác mới</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Hủy</Button>
            <Button onClick={handleSave} disabled={saving || !form.name || !form.slug}>
              {saving ? 'Đang lưu...' : editing ? 'Cập nhật' : 'Tạo chiến dịch'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
