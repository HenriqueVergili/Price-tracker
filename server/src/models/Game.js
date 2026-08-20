import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema(
  {
    rawgId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      index: true,
    },
    backgroundImage: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      default: 0,
    },
    released: {
      type: String,
      default: '',
    },
    genres: [
      {
        id: Number,
        name: String,
        slug: String,
      },
    ],
    tags: [
      {
        id: Number,
        name: String,
        slug: String,
      },
    ],
    currentPrice: {
      type: Number,
      default: null,
    },
    initialPrice: {
      type: Number,
      default: null,
    },
    discountPercent: {
      type: Number,
      default: 0,
    },
    steamAppId: {
      type: Number,
      default: null,
    },
    steamUrl: {
      type: String,
      default: null,
    },
    isFree: {
      type: Boolean,
      default: false,
    },
    lastPriceCheck: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export const Game = mongoose.model('Game', gameSchema);
