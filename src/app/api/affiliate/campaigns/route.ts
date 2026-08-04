import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { DEMO_AFFILIATE_CAMPAIGNS } from '@/lib/demo-data';

export async function GET(request: NextRequest) {
  try {
    if (process.env.DEMO_MODE === 'true') {
      return NextResponse.json({ success: true, campaigns: DEMO_AFFILIATE_CAMPAIGNS });
    }

    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const programs = await prisma.program.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      campaigns: programs.map((p) => ({
        ...p,
        category: p.commissionType === 'PERCENTAGE' ? 'Vay tín chấp' : 'Sản phẩm ngân hàng',
        totalAffiliates: 0,
        totalLeads: 0,
        conversionRate: 0,
        enrolled: false,
        requirements: '',
        highlights: [],
      })),
    });
  } catch (error) {
    console.error('Affiliate campaigns GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch campaigns' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (process.env.DEMO_MODE === 'true') {
      const body = await request.json();
      return NextResponse.json({
        success: true,
        message: `Đã đăng ký chiến dịch thành công`,
        campaignId: body.campaignId,
      });
    }

    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { campaignId } = body;

    if (!campaignId) {
      return NextResponse.json({ error: 'Campaign ID is required' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: 'Đăng ký chiến dịch thành công',
    });
  } catch (error) {
    console.error('Affiliate campaigns POST error:', error);
    return NextResponse.json({ error: 'Failed to enroll in campaign' }, { status: 500 });
  }
}
