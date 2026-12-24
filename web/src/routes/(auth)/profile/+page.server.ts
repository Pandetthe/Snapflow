import type { ServerLoadEvent } from '@sveltejs/kit';
import { AuthService } from '#lib/features/auth/api/auth.ts';
import { UsersService } from '#lib/features/users/api/users.ts';
import { apiClient } from '#lib/server/api.server.ts';

export const load = async (event: ServerLoadEvent) => {
  const usersService = new UsersService(apiClient);
  const [authProviders, twoFactor, passkeys, logins, passwordStatus] = await Promise.all([
    new AuthService(apiClient).getProviders(event),
    usersService.getTwoFactor(event),
    usersService.getPasskeys(event),
    usersService.getLogins(event),
    usersService.getPasswordStatus(event)
  ]);

  return {
    user: event.locals.user,
    authProviders,
    twoFactor: twoFactor.ok ? twoFactor.value : null,
    passkeys: authProviders.passwordSignIn && passkeys.ok ? passkeys.value : null,
    logins: logins.ok ? logins.value : null,
    hasPassword: passwordStatus.ok ? passwordStatus.value.hasPassword : true
  };
};
