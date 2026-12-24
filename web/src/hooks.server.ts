import type { Handle, HandleServerError } from '@sveltejs/kit/hooks';
import { COOKIE_DOMAIN } from '$app/env/private';
import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { UsersService } from '#lib/features/users/api/users.ts';
import { apiClient } from '#lib/server/api.server.ts';
import logger from '#lib/logger.ts';
import { requestCounter, requestDuration, errorCounter } from '#lib/metrics.ts';

export const handle: Handle = async ({ event, resolve }) => {
  const start = Date.now();
  const session = event.cookies.get('Snapflow.Auth.Cookie');
  event.locals.session = session ?? null;
  event.locals.user = null;

  if (session) {
    try {
      const result = await new UsersService(apiClient).getMe(event);
      if (result.ok) {
        event.locals.user = result.value;
      } else if (result.problem?.status === 401) {
        event.locals.session = null;
        const cookieDomain = COOKIE_DOMAIN || undefined;
        event.cookies.delete('Snapflow.Auth.Cookie', { path: '/', domain: cookieDomain });
      }
    } catch (err) {
      logger.error({ err }, 'Failed to fetch user data');
    }
  }

  const response = await resolve(event);

  const apiBaseUrl = PUBLIC_API_BASE_URL || '';
  const wsBaseUrl = apiBaseUrl.replace(/^http/, 'ws');
  // CSP path matching: a path without a trailing slash is an exact match only.
  // Adding '/' makes it a prefix match, covering all subpaths (e.g. /api/auth/sign-in).
  const apiCspUrl = apiBaseUrl.endsWith('/') ? apiBaseUrl : `${apiBaseUrl}/`;
  const wsCspUrl = wsBaseUrl.endsWith('/') ? wsBaseUrl : `${wsBaseUrl}/`;

  const csp = [
    "default-src 'self'",
    `connect-src 'self' ${apiCspUrl} ${wsCspUrl} https://cloudflareinsights.com`,
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    // Card descriptions show images from any web address and YouTube videos in the privacy-enhanced player.
    `img-src 'self' data: https: ${apiCspUrl}`,
    'frame-src https://www.youtube-nocookie.com',
    "object-src 'none'"
  ].join('; ');

  response.headers.set('Content-Security-Policy', csp);
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  response.headers.set('X-Frame-Options', 'DENY');

  const duration = Date.now() - start;

  if (event.url.pathname.endsWith('/health') || event.url.pathname.endsWith('/alive')) {
    return response;
  }

  requestCounter.add(1, {
    method: event.request.method,
    url: event.url.pathname,
    status: response.status
  });

  requestDuration.record(duration, {
    method: event.request.method,
    url: event.url.pathname,
    status: response.status
  });

  logger.info(
    {
      method: event.request.method,
      url: event.url.pathname,
      status: response.status,
      duration_ms: duration,
      user_id: event.locals.user?.id,
      user_name: event.locals.user?.userName
    },
    'Request processed'
  );

  return response;
};

export const handleError: HandleServerError = ({ kind, error, event }) => {
  if (kind === 'app') return;

  errorCounter.add(1, {
    method: event.request.method,
    url: event.url.pathname
  });

  const errorObj =
    error instanceof Error
      ? { message: error.message, stack: error.stack, name: error.name }
      : { message: String(error) };

  logger.error(
    {
      err: errorObj,
      method: event.request.method,
      url: event.url.pathname,
      user_id: event.locals.user?.id,
      user_name: event.locals.user?.userName
    },
    'Unhandled server error'
  );

  return {
    message: 'Internal processing error',
    code: 'InternalServerError'
  };
};
