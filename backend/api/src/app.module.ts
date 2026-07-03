import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { SystemModule } from './modules/system/system.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    SystemModule,

    HealthModule,
  ],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {}