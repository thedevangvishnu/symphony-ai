import 'dotenv/config';

export const NODE_ENV = process.env.NODE_ENV;
export const API_SERVER_PORT = Number(process.env.API_SERVER_PORT) || 8050;
export const DB_HOST = process.env.DB_HOST || 'localhost';
export const DB_PORT = Number(process.env.DB_PORT) || 5432;
export const DB_USER = process.env.DB_USER;
export const DB_PASSWORD = process.env.DB_PASSWORD;
export const DB_DATABASE = process.env.DB_DATABASE;
