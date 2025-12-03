import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
// @ts-ignore
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  
}
