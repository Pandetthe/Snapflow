import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { createApiClient } from '#lib/core/createApiClient.ts';

export const apiClient = createApiClient({ baseUrl: () => PUBLIC_API_BASE_URL || '' });
