import { defineConfig } from 'vite';

// Relative paths so the build also works in a subfolder on the FTP server.
export default defineConfig({
    base: './',
});
