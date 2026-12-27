
/* ==========================================================================
   NEXORA Runtime Configuration
   ========================================================================== */

window.NEXORA_CONFIG = {
  API_BASE_URL: (() => {
    const { protocol, hostname } = window.location;

    // Local development
    if (protocol === 'file:' ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1') {
      return `http://${hostname === '127.0.0.1' ? '127.0.0.1' : 'localhost'}:5000/api`;
    }

    // Production backend on Render
    return 'https://nexora-social-platform.onrender.com/api';
  })(),

  TOKEN_KEY: 'nexora_auth_token',
  USER_KEY: 'nexora_auth_user',
};
