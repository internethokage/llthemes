// Configuration for API endpoints and keys
export const config = {
  openai: {
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    baseURL: import.meta.env.VITE_OPENAI_BASE_URL,
    defaultModel: 'nemotron-mini:4b'
  }
};