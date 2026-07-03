import { Injectable } from '@nestjs/common';

@Injectable()
export class SystemService {

  getInfo() {
    return {
      application: 'SIMLAB Server',
      version: '0.0.3',
      codename: 'Genesis',
      engine: 'SimCore',
      company: 'Microplus Informática',
      status: 'Online',
      environment: 'Development',
      slogan: 'Informática se aprende praticando.'
    };
  }

}