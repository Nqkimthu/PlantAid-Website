const API_BASE = import.meta.env.VITE_API_URL
  || (import.meta.env.DEV
    ? 'http://localhost:3000'
    : '')  // Empty string = relative paths, Nginx proxies /api to backend

export { API_BASE }
