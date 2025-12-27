// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    // Disable the dev toolbar during local development.
    // This keeps the toolbar off when running the dev server.
    devToolbar: { enabled: false },
});
