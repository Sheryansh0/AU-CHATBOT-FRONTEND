// API configuration for different environments
export const getApiUrl = (): string => {
  // In production (Vercel), use environment variable
  const apiUrl = (import.meta as any).env.VITE_API_URL;
  
  if (apiUrl) {
    return apiUrl;
  }

  // In development, use localhost
  return "http://localhost:5000";
};

export const API_BASE_URL = getApiUrl();
