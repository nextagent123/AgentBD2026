import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';

const DEMO_ADMIN = {
  id: 'demo-admin',
  email: 'admin@nextagent.demo',
  name: 'Demo Admin',
  password: '',
  role: 'ADMIN' as const,
  status: 'ACTIVE' as const,
  lastLogin: null,
  createdAt: new Date(),
  updatedAt: new Date(),
  profilePicture: null,
  affiliate: null,
};

export async function getAdminUser(request: NextRequest) {
  if (process.env.DEMO_MODE === 'true') {
    return DEMO_ADMIN;
  }
  const userId = request.headers.get('x-user-id')!;
  return prisma.user.findUnique({ where: { id: userId } });
}
