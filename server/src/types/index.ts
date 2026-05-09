/**
 * Shared types for the Express API.
 * Extend this file as the API surface grows.
 */

export * from './database.js';

export interface HealthResponse {
  status: string;
  uptime: number;
  timestamp: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
