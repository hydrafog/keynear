import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function workspaceVersion(): string {
  const manifest = readFileSync(new URL('../../Cargo.toml', import.meta.url), 'utf8');
  const section = manifest.match(/\[workspace\.package\]([\s\S]*?)(?:\n\[|$)/);
  const version = section?.[1].match(/^version\s*=\s*"([^"]+)"/m)?.[1];
  if (!version) {
    throw new Error('No [workspace.package] version found in the root Cargo.toml.');
  }
  return version;
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(workspaceVersion()),
  },
});
