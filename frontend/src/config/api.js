// Empty means same-origin: Vite proxies local development and Nginx proxies Docker.
// Set VITE_BACKEND_URL when the frontend and API are hosted separately.
export const serverurl = (import.meta.env.VITE_BACKEND_URL || '').replace(/\/$/, '')
