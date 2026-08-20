import { createApp } from '../server/src/app.js';
import { connectDB } from '../server/src/config/db.js';

let appInstance = null;

export default async function handler(req, res) {
  // Garante conexão única com o MongoDB Atlas em ambiente Serverless
  await connectDB();

  if (!appInstance) {
    appInstance = createApp();
  }

  return appInstance(req, res);
}
