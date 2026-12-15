import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World Alison!';
  }

  getHealth():any {
    return {
      service: 'resistance-api',
      autor: 'Alisson Ormaza',
      version: '0.0.1'
    };
  }
}
