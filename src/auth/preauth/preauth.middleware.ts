import { Injectable, NestMiddleware } from '@nestjs/common';
import { firebaseProvider } from 'src/firebase/firebase.module';
import * as admin from 'firebase-admin';
@Injectable()
export class PreauthMiddleware implements NestMiddleware {
  private defaulApp: any;
  constructor() {
    this.defaulApp = admin.initializeApp({
      credential: admin.credential.cert(firebaseProvider.useFactory()),
      databaseURL: ' https://firebase-ecommerce.firebaseio.com',
    });
  }
  use(req: any, res: any, next: () => void) {
    next();
  }
}
