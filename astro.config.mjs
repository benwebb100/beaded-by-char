import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://beadedbychar.com.au',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [preact()],
  // GHL's old home page addresses. render.yaml has the same as proper 301s, but those only apply to
  // Blueprint-created services; these static redirect pages work either way.
  redirects: { '/home': '/', '/home522598': '/' },
});
