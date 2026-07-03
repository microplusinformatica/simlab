import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async getStatus() {
    let database = false;

    try {
      await this.prisma.$queryRaw`SELECT 1`;
      database = true;
    } catch {
      database = false;
    }

    return {
      status: 'Online',
      api: true,
      database,
      simcore: false,
      yume: false,
      versao: '0.0.3',
      timestamp: new Date(),
    };
  }
}