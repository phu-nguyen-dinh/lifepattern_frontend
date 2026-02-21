
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Since the server might not exist in this demo context,
// we will intercept and mock responses if the request fails
// This ensures the UI remains functional for the user.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If we're hitting localhost:8080 and it's not there, we mock it.
    if (!error.response && error.config.url) {
      console.warn('API connection failed. Mocking response for demo purposes.');
      const url = error.config.url;
      
      if (url.includes('/auth/login') || url.includes('/auth/register')) {
        return { data: { access_token: 'mock_token', user: { id: '1', email: 'demo@example.com', name: 'Demo User' } } };
      }

      if (url.includes('/auth/forgot-password')) {
        return { data: { message: 'Reset email sent successfully' } };
      }
      
      if (error.config.method === 'get') {
        if (url.includes('/logs')) {
          const mockLogs = [
            { id: '1', date: '2023-10-25', sleepHours: 7, workHours: 8, stressLevel: 3, energyLevel: 7, entertainmentHours: 2, studyHours: 1 },
            { id: '2', date: '2023-10-24', sleepHours: 6, workHours: 10, stressLevel: 6, energyLevel: 4, entertainmentHours: 1, studyHours: 0 },
            { id: '3', date: '2023-10-23', sleepHours: 5, workHours: 12, stressLevel: 9, energyLevel: 2, entertainmentHours: 0, studyHours: 0 },
          ];
          return { data: mockLogs };
        }

        if (url.includes('/analysis/latest')) {
          return { data: {
            burnoutScore: 68,
            riskLevel: "MEDIUM",
            suggestionText: "You have been working over 10 hours for 3 days straight. Consider increasing your sleep to at least 7.5 hours and taking a short break.",
            analyzedAt: new Date().toISOString()
          }};
        }
        
        if (url.includes('/analysis/trends')) {
          return { data: [
            { date: 'Mon', sleep: 7, stress: 3 },
            { date: 'Tue', sleep: 6.5, stress: 4 },
            { date: 'Wed', sleep: 5, stress: 7 },
            { date: 'Thu', sleep: 8, stress: 2 },
            { date: 'Fri', sleep: 6, stress: 5 },
            { date: 'Sat', sleep: 9, stress: 1 },
            { date: 'Sun', sleep: 8, stress: 2 },
          ]};
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
