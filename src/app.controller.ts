import { Controller, Get, Res, Query } from '@nestjs/common';
import { CommonService } from './common/utils/common.service';

function logMemoryUsage() {
  const memoryUsage = process.memoryUsage();
  const cupUsage = process.cpuUsage();
  return {
    'RSS (Resident Set Size)': `${(memoryUsage.rss / 1024 / 1024).toFixed(
      2,
    )} MB`,
    'Heap Total': `${(memoryUsage.heapTotal / 1024 / 1024).toFixed(2)} MB`,
    'Heap Used': `${(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
    External: `${(memoryUsage.external / 1024 / 1024).toFixed(2)} MB`,
    User: ` ${(cupUsage.user / 1024 / 1024).toFixed(2)} MB`,
    System: `${(cupUsage.system / 1024 / 1024).toFixed(2)} MB`,
  };
}
@Controller()
export class AppController {
  constructor(private readonly commonService: CommonService) {}
  @Get()
  async getWelcome(@Res() res) {
    return res.redirect('https://app.quickreviews.click');
  }
  @Get('/health')
  getHealth(): { status: number } {
    return { status: 200 };
  }
  @Get(process.env.ENV === 'PROD' ? '/graphql' : '/')
  graphql(@Res() res): string {
    return res.redirect('https://app.quickhub.ai');
  }
  @Get('/memoryUsage')
  getMemoryUsage(): any {
    return logMemoryUsage();
  }
}
