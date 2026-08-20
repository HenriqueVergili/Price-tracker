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
      if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Nome e E-mail são obrigatórios' });
      }

      let user = await User.findOne({ email });
      if (!user) {
        user = await User.create({ name, email });
      }
      res.status(201).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }
}
