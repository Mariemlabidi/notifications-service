import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async process(data: any) {
    this.logger.log(` Notification reçue`);
    this.logger.log(JSON.stringify(data));

    // Simulation d’envoi
    console.log(` Envoi notification à user ${data.userId}`);
  }
}
