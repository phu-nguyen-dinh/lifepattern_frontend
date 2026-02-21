# LifePattern AI 🧠✨

**LifePattern AI** is a sophisticated personal well-being and burnout risk analytics platform. It helps users monitor their daily habits, energy levels, and stress to identify patterns that might lead to burnout, providing AI-powered insights and actionable suggestions.

## 🚀 Key Features

- **AI-Powered Analysis**: Leverages Google Gemini AI to analyze user patterns and provide real-time burnout risk assessment and personalized suggestions.
- **Daily Activity Logging**: 
  - Comprehensive tracking of sleep, work, study, and entertainment hours.
  - Stress and energy level monitoring.
  - Full CRUD operations for daily logs.
- **Advanced Log Management**:
  - Advanced filtering by date range, sleep hours, and work hours.
  - Search functionality for notes and dates.
  - Detailed view and edit modes for historical data.
- **Interactive Dashboards**: Visualize health trends over time using responsive charts (Sleep vs. Stress) and burnout risk gauges.
- **Secure Authentication**: Complete auth flow including registration, login, and password recovery.
- **Profile Management**: Customizable user profile with real-time synchronization to the backend.
- **Responsive Design**: Crafted with Tailwind CSS for a seamless experience across desktop and mobile devices.

## 🛠️ Technical Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router 7
- **State Management & Data Fetching**: TanStack Query (React Query) v5
- **Forms & Validation**: React Hook Form + Zod
- **Visualizations**: Recharts
- **Icons**: Lucide React
- **AI Integration**: @google/genai (Gemini 3 Flash)
- **API Client**: Axios with Interceptor-based mock layer

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Google Gemini API Key

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lifepattern-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Backend Configuration**
   The application expects a backend API running at `http://localhost:8080/api`. 
   *Note: The app includes a built-in mock interceptor for demonstration purposes if the backend is unavailable.*

5. **Start the development server**
   ```bash
   npm run dev
   ```

## 📖 API Documentation

The frontend interacts with the following main endpoints:

### Authentication
- `POST /auth/login`: User login
- `POST /auth/register`: User registration
- `GET /auth/me`: Get current user info
- `PUT /auth/profile`: Update user profile

### Activity Logs
- `GET /logs`: List all logs
- `POST /logs`: Create a new log
- `GET /logs/:id`: Get log details
- `PUT /logs/:id`: Update an existing log
- `DELETE /logs/:id`: Delete a log

### Analysis
- `GET /analysis/latest`: Get the latest AI burnout analysis
- `GET /analysis/trends`: Get data for trend charts

## 🧠 AI Integration

LifePattern AI uses the `gemini-3-flash-preview` model to:
- Calculate burnout scores based on activity ratios and stress levels.
- Generate personalized suggestions for improving well-being.
- Identify unhealthy trends in user behavior.

## 📸 Screenshots

### Figure 1. Login
![Figure 1. Login](image/login.png)
Login screen for existing users.

### Figure 2. Register
![Figure 2. Register](image/register.png)
Account registration screen for new users.

### Figure 3. Forgot Password
![Figure 3. Forgot Password](image/forgotpassword.png)
Password recovery screen.

### Figure 4. Dashboard - Overview
![Figure 4. Dashboard - Overview](image/dashboard_1.png)
Dashboard overview with key metrics and summary information.

### Figure 5. Dashboard - Charts
![Figure 5. Dashboard - Charts](image/dashboard_2.png)
Dashboard charts for tracking wellness and stress trends.

### Figure 6. Daily Logs
![Figure 6. Daily Logs](image/Dailylogs.png)
Daily activity log list screen.

### Figure 7. New Log
![Figure 7. New Log](image/newLog.png)
Screen for creating a new activity log entry.

### Figure 8. Settings
![Figure 8. Settings](image/setting.png)
Profile and user settings screen.

---

*Master your routine. Defeat burnout. Reclaim your energy.*
