import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// For a <username>.github.io repo the site lives at the root, so base is '/'.
// If you deploy from a repo with any other name (e.g. "portfolio"),
// change base to '/portfolio/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
