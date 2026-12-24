import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  COOKIE_DOMAIN: { schema: (input) => input },
  PUBLIC_API_BASE_URL: { public: true, schema: (input) => input },
  API_BASE_URL: { schema: (input) => input }
});
