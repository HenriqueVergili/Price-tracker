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
  async sendPriceAlertEmail({ userEmail, userName, gameName, currentPrice, targetPrice, gameImage, steamUrl }) {
    if (!this.transporter) {
      await this.initTransporter();
    }

    const isFree = currentPrice === 0;
    const formattedPrice = isFree ? 'GRÁTIS' : `R$ ${currentPrice.toFixed(2)}`;

    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #090d16; color: #f8fafc; padding: 32px 20px; max-width: 600px; margin: 0 auto; border-radius: 16px; border: 1px solid #1e293b;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #38bdf8; font-size: 24px; margin: 0 0 8px 0;">🎮 Alerta de Preço Steam!</h1>
          <p style="font-size: 15px; color: #94a3b8; margin: 0;">Olá, <strong>${userName}</strong>! Um jogo da sua lista atingiu o seu preço alvo.</p>
        </div>
        
        <div style="background: linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%); border-radius: 12px; overflow: hidden; border: 1px solid #312e81; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);">
          ${gameImage ? `<img src="${gameImage}" alt="${gameName}" style="width: 100%; height: 220px; object-fit: cover; display: block;" />` : ''}
          
          <div style="padding: 24px;">
            <h2 style="margin: 0 0 16px 0; color: #ffffff; font-size: 20px;">${gameName}</h2>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 12px; background-color: rgba(15, 23, 42, 0.6); border-radius: 8px; border: 1px solid #1e293b; width: 50%;">
                  <span style="font-size: 11px; text-transform: uppercase; color: #94a3b8; display: block;">Seu Preço Alvo</span>
                  <strong style="font-size: 16px; color: #f59e0b;">R$ ${targetPrice.toFixed(2)}</strong>
                </td>
                <td style="width: 12px;"></td>
                <td style="padding: 12px; background-color: rgba(16, 185, 129, 0.1); border-radius: 8px; border: 1px solid rgba(16, 185, 129, 0.3); width: 50%;">
                  <span style="font-size: 11px; text-transform: uppercase; color: #34d399; display: block;">Preço Atual na Steam</span>
                  <strong style="font-size: 18px; color: #4ade80;">${formattedPrice}</strong>
                </td>
              </tr>
            </table>

            ${steamUrl ? `
              <div style="text-align: center; margin-top: 20px;">
                <a href="${steamUrl}" target="_blank" style="display: inline-block; background: linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%); color: #ffffff; text-decoration: none; font-weight: bold; font-size: 15px; padding: 14px 28px; border-radius: 10px; box-shadow: 0 4px 15px rgba(79, 70, 229, 0.4);">
                  👉 Ver e Comprar na Loja Steam
                </a>
              </div>
            ` : ''}
          </div>
        </div>

        <div style="margin-top: 24px; text-align: center; color: #64748b; font-size: 12px;">
          <p style="margin: 4px 0;">Você recebeu este e-mail porque configurou um alerta no <strong>Game Price Tracker</strong>.</p>
          <p style="margin: 4px 0;">Game Price Tracker & Recommendation Engine</p>
        </div>
      </div>
    `;

    try {
      const info = await this.transporter.sendMail({
        from: ENV.EMAIL.FROM,
        to: userEmail,
        subject: `🔥 O preço de ${gameName} atingiu ${formattedPrice}!`,
        html: htmlContent,
      });

      console.log(`[Email Sent] Mensagem enviada com sucesso para ${userEmail}: ${info.messageId}`);
      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        console.log(`[Email Preview URL (Ethereal)]: ${previewUrl}`);
      }
      return { success: true, messageId: info.messageId, previewUrl };
    } catch (error) {
      console.error(`[Email Service Error] Falha ao enviar e-mail para ${userEmail}: ${error.message}`);
      return { success: false, error: error.message };
    }
  }
}

export const emailService = new EmailService();
