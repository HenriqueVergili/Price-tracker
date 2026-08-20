import nodemailer from 'nodemailer';
import { ENV } from '../config/env.js';

class EmailService {
  constructor() {
    this.transporter = null;
    this.initTransporter();
  }

  async initTransporter() {
    try {
      if (ENV.EMAIL.USER && ENV.EMAIL.PASS) {
        this.transporter = nodemailer.createTransport({
          host: ENV.EMAIL.HOST,
          port: ENV.EMAIL.PORT,
          secure: ENV.EMAIL.PORT === 465,
          auth: {
            user: ENV.EMAIL.USER,
            pass: ENV.EMAIL.PASS,
          },
        });
      } else {
        // Fallback: cria conta de teste no Ethereal se não houver credenciais
        const testAccount = await nodemailer.createTestAccount();
        this.transporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });
        console.log(`[Email Service] Conta de teste Ethereal criada: ${testAccount.user}`);
      }
    } catch (error) {
      console.error(`[Email Service Init Error] ${error.message}`);
    }
  }

  /**
   * Envia e-mail de notificação de queda de preço para o usuário.
   */
  async sendPriceAlertEmail({ userEmail, userName, gameName, currentPrice, targetPrice, gameImage }) {
    if (!this.transporter) {
      await this.initTransporter();
    }

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: auto;">
        <h1 style="color: #38bdf8; margin-bottom: 8px;">🎮 Alerta de Preço Atingido!</h1>
        <p style="font-size: 16px; color: #cbd5e1;">Olá <strong>${userName}</strong>, temos ótimas notícias sobre o jogo da sua Wishlist!</p>
        
        <div style="background-color: #1e293b; border-radius: 8px; padding: 20px; margin: 24px 0; border: 1px solid #334155;">
          ${gameImage ? `<img src="${gameImage}" alt="${gameName}" style="width: 100%; height: 220px; object-fit: cover; border-radius: 6px; margin-bottom: 16px;" />` : ''}
          <h2 style="margin: 0 0 12px 0; color: #f1f5f9;">${gameName}</h2>
          <div style="display: flex; gap: 16px; font-size: 15px;">
            <p style="margin: 4px 0;">🎯 Preço Alvo: <span style="color: #94a3b8; text-decoration: line-through;">R$ ${targetPrice.toFixed(2)}</span></p>
            <p style="margin: 4px 0; font-weight: bold; color: #4ade80;">🔥 Preço Atual: R$ ${currentPrice.toFixed(2)}</p>
          </div>
        </div>

        <p style="color: #94a3b8; font-size: 14px;">
          O preço do jogo atingiu ou caiu abaixo do seu limite configurado! Aproveite para garantir sua cópia.
        </p>
        
        <hr style="border: 0; border-top: 1px solid #334155; margin: 24px 0;" />
        <p style="color: #64748b; font-size: 12px; text-align: center;">Game Price Tracker & Recommendation Engine</p>
      </div>
    `;

    try {
      const info = await this.transporter.sendMail({
        from: ENV.EMAIL.FROM,
        to: userEmail,
        subject: `🔥 O preço de ${gameName} atingiu seu alvo!`,
        html: htmlContent,
      });

      console.log(`[Email Sent] Mensagem enviada para ${userEmail}: ${info.messageId}`);
      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        console.log(`[Email Preview URL (Ethereal)]: ${previewUrl}`);
      }
      return { success: true, previewUrl };
    } catch (error) {
      console.error(`[Email Service Error] Falha ao enviar e-mail: ${error.message}`);
      return { success: false, error: error.message };
    }
  }
}

export const emailService = new EmailService();
