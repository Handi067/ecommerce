const config = {
  port: Number(process.env.PORT || 5000),
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  midtransServerKey: process.env.MIDTRANS_SERVER_KEY || '',
  xenditSecretKey: process.env.XENDIT_SECRET_KEY || '',
  rajaOngkirKey: process.env.RAJAONGKIR_KEY || '',
  cloudinaryUrl: process.env.CLOUDINARY_URL || '',
  redisUrl: process.env.REDIS_URL || '',
  dbUrl: process.env.DATABASE_URL || process.env.PG_CONNECTION_STRING || '',
  dbSsl: process.env.DB_SSL === 'true' || false,
};

module.exports = { config };
