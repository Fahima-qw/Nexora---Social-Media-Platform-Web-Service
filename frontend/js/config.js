/* ==========================================================================
   NEXORA Runtime Configuration
   Automatically detects whether served from the Express backend or a static
   dev server (e.g., Live Server on port 5500).
   ========================================================================== */

window.NEXORA_CONFIG = {
  API_BASE_URL: (() => {
    const { protocol, hostname, port, origin } = window.location;
    if (protocol === 'file:') {
      return 'http://localhost:5000/api';
    }
    if (port && port !== '5000' && (hostname === 'localhost' || hostname === '127.0.0.1')) {
      return `http://${hostname}:5000/api`;
    }
    return `${origin}/api`;
  })(),
  TOKEN_KEY: 'nexora_auth_token',
  USER_KEY: 'nexora_auth_user',
};
