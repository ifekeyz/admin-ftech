/**
 * API endpoint modules.
 *
 * Pattern: one file per domain (e.g. users.ts, products.ts, orders.ts).
 * Each file exports functions that call the shared API client.
 *
 * Example:
 *
 *   import client from '@/api/client';
 *   import type { User, PaginationParams, PaginatedResponse } from '@/types';
 *
 *   export async function getUsers(params?: PaginationParams) {
 *     return client.get<PaginatedResponse<User>>('/users', { params });
 *   }
 */

export {};
