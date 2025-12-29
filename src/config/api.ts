// Central place for API base URL and helpers
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export const jsonHeaders = () => ({ 'Content-Type': 'application/json' });

// helper to build full URL
export const apiPath = (path: string) => `${API_URL}${path.startsWith('/') ? '' : '/'}${path}`;
