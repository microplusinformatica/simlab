import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getStatus() {
    return {
      status: 'Online',
      api: true,
      database: false,
      simcore: false,
      yume: false,
      versao: '0.0.3',
      timestamp: new Date(),
    };
  }
}