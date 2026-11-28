import crypto from 'node:crypto';
import os from 'node:os';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

function getLanAddress() {
  const interfaces = os.networkInterfaces();
  for (const entries of Object.values(interfaces)) {
    for (const entry of entries || []) {
      if (entry.family === 'IPv4' && !entry.internal && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(entry.address)) return entry.address;
    }
  }
  return '127.0.0.1';
}

function localAuth(): Plugin {
  const username = process.env.GNX_PREVIEW_USER || 'gnx-local';
  const password = process.env.GNX_PREVIEW_PASSWORD || crypto.randomBytes(18).toString('base64url');
  const lanAddress = getLanAddress();
  return {
    name: 'gnx-local-preview-auth',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.url?.startsWith('/@vite/') || request.url?.startsWith('/@react-refresh')) return next();
        const host = request.headers.host || '';
        const hostName = (host.startsWith('[') ? host.slice(1, host.indexOf(']')) : host.replace(/:\d+$/, '')).toLowerCase();
        const remoteAddress = request.socket.remoteAddress?.toLowerCase() || '';
        // The desktop window can resolve loopback as IPv4, IPv6, or IPv4-mapped
        // IPv6. Trust only loopback peers; devices on the LAN still need Basic Auth.
        const localHost = ['127.0.0.1', 'localhost', '::1'].includes(hostName);
        const localPeer = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(remoteAddress);
        if (localHost || localPeer) return next();
        const expected = `Basic ${Buffer.from(`${username}:${password}`).toString('base64')}`;
        if (request.headers.authorization !== expected) {
          console.log('GNX preview auth required:', { host, remoteAddress, url: request.url });
          response.statusCode = 401;
          response.setHeader('WWW-Authenticate', 'Basic realm="GNX Genie local preview"');
          response.end('GNX Genie local preview requires authentication.');
          return;
        }
        next();
      });
      console.log(`GNX Genie LAN preview: https://${lanAddress}:5174/`);
      console.log(`Preview credentials: ${username} / ${password}`);
      console.log('Access is limited to the local network interface; do not port-forward this server.');
    }
  };
}

export default defineConfig({
  // Electron production loads dist/index.html through file://. Relative asset
  // URLs are required there; absolute /assets URLs resolve to the drive root.
  base: './',
  plugins: [basicSsl(), react(), localAuth()],
  define: { __GNX_LAN_URL__: JSON.stringify(`https://${getLanAddress()}:5174/`) },
  server: { host: '0.0.0.0', port: 5174, strictPort: true }
});
