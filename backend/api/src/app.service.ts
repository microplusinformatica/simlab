import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getServerInfo() {
    return {
      name: 'SIMLAB Server',
      version: '0.0.2',
      status: 'online',
      engine: 'SimCore',
      school: 'Microplus',
      message: 'Informática se aprende praticando.',
    };
  }
}