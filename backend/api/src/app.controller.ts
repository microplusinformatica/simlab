import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getServerInfo() {
    return this.appService.getServerInfo();
  }

  @Get('health')
  health() {
    return {
      status: 'ok',
      server: 'SIMLAB',
      uptime: process.uptime(),
      timestamp: new Date(),
    };
  }

  @Get('version')
  version() {
    return {
      version: '0.0.2',
      engine: 'SimCore',
    };
  }
}