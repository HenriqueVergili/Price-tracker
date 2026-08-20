import mongoose from 'mongoose';

const priceAlertSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    game: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Game',
      required: true,
      index: true,
    },
    targetPrice: {
      type: Number,
      required: [true, 'Preço alvo é obrigatório'],
      min: [0, 'O preço alvo não pode ser negativo'],
    },
    initialPrice: {
      type: Number,
      default: null,
    },
    isTriggered: {
      type: Boolean,
      default: false,
    },
    lastNotifiedAt: {
      type: Date,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

priceAlertSchema.index({ user: 1, game: 1 }, { unique: true });

export const PriceAlert = mongoose.model('PriceAlert', priceAlertSchema);
