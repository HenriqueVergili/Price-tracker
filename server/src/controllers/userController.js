import { User } from '../models/User.js';

export class UserController {
  /**
   * Obtém ou cria um usuário padrão de demonstração para simplificar o uso do app.
   */
  static async getOrCreateDefaultUser(req, res, next) {
    try {
      let user = await User.findOne();
      if (!user) {
        user = await User.create({
          name: 'Gamer Explorer',
          email: 'gamer@example.com',
        });
      }
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  static async createUser(req, res, next) {
    try {
      const { name, email } = req.body;
      if (!email || !email.trim()) {
        return res.status(400).json({ success: false, message: 'O e-mail é obrigatório para login.' });
      }

      const cleanEmail = email.toLowerCase().trim();
      let user = await User.findOne({ email: cleanEmail });

      if (!user) {
        user = await User.create({
          name: name?.trim() || cleanEmail.split('@')[0],
          email: cleanEmail,
        });
      } else if (name && name.trim() && user.name !== name.trim()) {
        user.name = name.trim();
        await user.save();
      }

      res.status(200).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }
}
