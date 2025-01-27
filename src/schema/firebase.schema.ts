import { Inject, Injectable } from '@nestjs/common';
import { app } from 'firebase-admin';
@Injectable()
export class FirebaseSchema {
  #database: FirebaseFirestore.Firestore;
  #collection: FirebaseFirestore.CollectionReference<FirebaseFirestore.DocumentData>;
  constructor(@Inject('FIREBASE_APP') private firebaseApp: app.App) {
    this.#database = this.firebaseApp.firestore();
    this.#collection = this.#database.collection('users');
  }
}
