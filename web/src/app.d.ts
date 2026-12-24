/// <reference types="@unplugin-pwa/core/info" />
/// <reference types="@unplugin-pwa/core/client" />

import type { User } from '#lib/features/users/api/users.ts';

declare module '*.svelte';

declare global {
  const __APP_VERSION__: string;

  namespace App {
    interface Locals {
      session: string | null;
      user: User | null;
    }
  }
}

export {};
