import type { HandleClientError } from '@sveltejs/kit/hooks';
import logger from '#lib/logger.ts';

export async function init(): Promise<void> {}

export const handleError: HandleClientError = ({ kind, error, event }) => {
  if (kind === 'app') return;

  logger.error(
    {
      error: error instanceof Error ? error : String(error),
      url: event.url.pathname
    },
    'Unhandled client side error'
  );

  return {
    message: 'Something went wrong'
  };
};
