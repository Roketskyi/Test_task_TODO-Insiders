import jwt from 'jsonwebtoken';
import { RefreshToken } from '../models/index.js';

// Генерація access token
export const generateAccessToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRE || '15m' }
  );
};

// Генерація refresh token
export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
  );
};

// Збереження refresh token в БД
export const saveRefreshToken = async (userId, token) => {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 днів

  await RefreshToken.create({
    token,
    userId,
    expiresAt,
  });
};

// Верифікація refresh token
export const verifyRefreshToken = async (token) => {
  try {
    // Перевірка JWT
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

    // Перевірка в БД
    const refreshToken = await RefreshToken.findOne({
      where: {
        token,
        isRevoked: false,
      },
    });

    if (!refreshToken) {
      throw new Error('Invalid refresh token');
    }

    if (new Date() > refreshToken.expiresAt) {
      throw new Error('Refresh token expired');
    }

    return decoded.userId;
  } catch (error) {
    throw error;
  }
};

// Видалення refresh token (logout)
export const revokeRefreshToken = async (token) => {
  await RefreshToken.update(
    { isRevoked: true },
    { where: { token } }
  );
};

// Очищення старих токенів
export const cleanupExpiredTokens = async () => {
  await RefreshToken.destroy({
    where: {
      expiresAt: {
        [Op.lt]: new Date(),
      },
    },
  });
};
