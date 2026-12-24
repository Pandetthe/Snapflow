import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import devtoolsJson from 'vite-plugin-devtools-json';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import { withPwa } from '@vite-pwa/sveltekit';
import pino from 'pino';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

const stripAnsi = (str: string) =>
  // eslint-disable-next-line no-control-regex -- ANSI escape sequences are control characters by definition
  str.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-?]*[ -/]*[@-~]/g, '');

const createCustomLogger = () => {
  const otlpEndpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT;

  const logger = pino({
    transport: {
      targets: [
        { target: 'pino-pretty', options: { colorize: true } },
        ...(otlpEndpoint
          ? [
              {
                target: 'pino-opentelemetry-transport',
                options: {
                  url: otlpEndpoint.endsWith('/v1/logs') ? otlpEndpoint : `${otlpEndpoint}/v1/logs`,
                  serviceName: process.env.OTEL_SERVICE_NAME || 'web-client-vite',
                  resourceAttributes: {
                    'service.name': process.env.OTEL_SERVICE_NAME || 'web-client-vite',
                    'telemetry.sdk.language': 'nodejs'
                  },
                  messageKey: 'msg',
                  loggerName: 'vite'
                },
                level: 'info'
              }
            ]
          : [])
      ]
    }
  });

  return {
    info: (msg: string) => logger.info(stripAnsi(msg)),
    warn: (msg: string) => logger.warn(stripAnsi(msg)),
    error: (msg: string) => logger.error(stripAnsi(msg)),
    warnOnce: (msg: string) => logger.warn(stripAnsi(msg)),
    clearScreen: () => {},
    hasErrorLogged: () => false,
    hasWarned: false
  };
};

export default defineConfig(({ command }) => {
  const isServe = command === 'serve';

  return {
    customLogger: createCustomLogger(),
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version)
    },
    build: {
      target: 'esnext',
      sourcemap: false,
      minify: 'oxc'
    },
    plugins: [
      tailwindcss(),
      withPwa(
        {
          preprocess: vitePreprocess(),
          adapter: adapter(),
          serviceWorker: { register: false },
          tracing: { server: true }
        },
        {
          registerType: 'autoUpdate',
          base: '/',
          scope: '/',
          kit: {
            includeVersionFile: true
          },
          manifest: {
            name: 'Snapflow',
            short_name: 'Snapflow',
            description:
              'Simple, open-source kanban application that helps teams collaborate effectively.',
            theme_color: '#465fff',
            background_color: '#f9fafb',
            display: 'standalone',
            scope: '/',
            start_url: '/',
            orientation: 'portrait-primary',
            icons: [
              {
                src: 'favicon.svg',
                sizes: 'any',
                type: 'image/svg+xml',
                purpose: 'any'
              },
              {
                src: 'web-app-manifest-192x192.png',
                sizes: '192x192',
                type: 'image/png',
                purpose: 'any'
              },
              {
                src: 'web-app-manifest-512x512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'any'
              },
              {
                src: 'apple-touch-icon.png',
                sizes: '180x180',
                type: 'image/png',
                purpose: 'any'
              }
            ]
          },
          generateSW: {
            globPatterns: ['client/**/*.{js,css,ico,png,svg,webp,webmanifest}'],
            globStrict: false,
            navigateFallback: null
          }
        }
      ),
      ...(isServe ? [devtoolsJson()] : [])
    ],
    server: {
      allowedHosts: [
        'host.docker.internal',
        'localhost',
        '.localhost',
        '.internal',
        'aspire.dev.internal'
      ]
    },
    test: {
      expect: { requireAssertions: true },
      projects: [
        {
          extends: './vite.config.ts',
          test: {
            name: 'client',
            browser: {
              enabled: true,
              provider: playwright(),
              instances: [{ browser: 'chromium', headless: true }]
            },
            include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
            exclude: ['src/lib/server/**']
          }
        },
        {
          extends: './vite.config.ts',
          test: {
            name: 'server',
            environment: 'node',
            include: ['src/**/*.{test,spec}.{js,ts}'],
            exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
          }
        }
      ]
    }
  };
});
