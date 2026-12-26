import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  PUBLIC_CLIENT_ID: { public: true, static: true },
  PUBLIC_CLIENT_SECRET: { public: true, static: true },
  PUBLIC_REFRESH_TOKEN: { public: true, static: true },
  PUBLIC_SONG_COUNT: { public: true, static: true },
});
