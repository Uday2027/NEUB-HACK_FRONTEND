# 🏥 VaxGuard - Vaccination Management System

[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> A comprehensive vaccination management system for Bangladesh with AI-powered assistance, real-time tracking, and multilingual support (Bengali/English).

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Project Structure](#-project-structure)
- [Environment Setup](#-environment-setup)
- [Available Scripts](#-available-scripts)
- [Components](#-components)
- [API Integration](#-api-integration)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🤖 AI-Powered Assistant

- **Bilingual Support**: Bengali and English interface
- **Smart Recommendations**: Age-based vaccine suggestions
- **Real-time Chat**: AI-powered vaccine information chatbot
- **Quick Prompts**: 15+ pre-configured vaccine-related questions
- **Citation Support**: References for AI responses

### 👥 User Management

- **User Registration**: Complete health profile with NID verification
- **Authentication**: Secure JWT-based auth system
- **Health Profiles**: Age, gender, and health condition tracking
- **Notifications**: Real-time vaccination reminders

### 🏥 Center Management

- **Stock Tracking**: Real-time vaccine inventory management
- **Staff Management**: Healthcare worker information and tracking
- **Vaccination Recording**: Record administered vaccines
- **Request System**: Vaccine supply request management
- **Lot Receiver**: OTP-based vaccine lot confirmation

### 📊 Admin Dashboard

- **Analytics**: Vaccination statistics and trends
- **Demand Analysis**: AI-powered demand forecasting
- **Demographics**: Population vaccination coverage
- **Anomaly Detection**: ML-based anomaly identification
- **Map Visualization**: Geographic vaccination coverage

### 📱 Responsive Design

- **Mobile-First**: Optimized for all screen sizes
- **Touch-Friendly**: Mobile gesture support
- **Progressive Web App**: Installable on mobile devices
- **Offline Support**: Service worker integration

---

## 🛠 Tech Stack

### Frontend Framework

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server

### Styling

- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Component library
- **Lucide React** - Icon library
- **GSAP** - Animations

### State Management & Data Fetching

- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Axios** - HTTP client

### Utilities

- **html-react-parser** - HTML parsing
- **date-fns** - Date manipulation
- **clsx** - Conditional classes

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 or **yarn** >= 1.22.0
- **Git**

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/vaxguard.git
cd vaxguard
```

### 2. Install dependencies

```bash
npm install
```

Or using yarn:

```bash
yarn install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_URL=http://192.168.0.153:8080

# AI API Configuration
VITE_AI_API_URL=http://192.168.0.115:8000

# Optional: Analytics
VITE_ANALYTICS_ID=your_analytics_id
```

### 4. Start development server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

---

## 📁 Project Structure

```
vaxguard/
├── public/                     # Static assets
├── src/
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   └── ...
│   │   ├── VaccineAIAssistant.tsx
│   │   ├── VaccinationRecordEntry.tsx
│   │   ├── VaccineRequestForm.tsx
│   │   ├── VaccinationLotReceiver.tsx
│   │   ├── VaccineStockManagement.tsx
│   │   ├── StaffManagement.tsx
│   │   ├── NotificationComponent.tsx
│   │   ├── AnomalyDetection.tsx
│   │   ├── DemandAnalysis.tsx
│   │   ├── DemographicsVisualization.tsx
│   │   ├── DemandMapVisualization.tsx
│   │   ├── VaccineLotManagement.tsx
│   │   ├── CenterDashboard.tsx
│   │   └── adminDashboard.tsx
│   ├── pages/                 # Page components
│   │   └── auth/
│   │       ├── signup-form.tsx
│   │       └── ...
│   ├── lib/                   # Utility functions
│   │   └── utils.ts
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript type definitions
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── .env                       # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## ⚙️ Environment Setup

### Development Environment Variables

```env
# Backend API Base URL
VITE_API_URL=http://192.168.0.153:8080

# AI Chatbot API
VITE_AI_API_URL=http://192.168.0.115:8000

# Optional Configuration
VITE_APP_NAME=VaxGuard
VITE_APP_VERSION=1.0.0
```

### Production Environment Variables

```env
VITE_API_URL=https://api.vaxguard.com
VITE_AI_API_URL=https://ai.vaxguard.com
```

---

## 📜 Available Scripts

### Development

```bash
# Start development server
npm run dev

# Start with custom port
npm run dev -- --port 3000

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint code
npm run lint

# Format code
npm run format
```

---

## 🧩 Components

### Core Components

#### 1. VaccineAIAssistant

**Path**: `src/components/VaccineAIAssistant.tsx`

AI-powered chatbot for vaccine information with bilingual support.

**Features**:

- Bengali and English interface
- 15+ quick prompts
- Real-time AI responses
- Citation support
- Related questions
- Feedback system

**Usage**:

```tsx
import VaccineAIAssistant from "@/components/VaccineAIAssistant";

<VaccineAIAssistant />;
```

#### 2. SignupForm

**Path**: `src/pages/auth/signup-form.tsx`

User registration with comprehensive health profile.

**Features**:

- 16 form fields with validation
- NID verification
- Address collection (Division, District, Upozilla, Union)
- GSAP animations
- Real-time validation

**Usage**:

```tsx
import { SignupForm } from "@/pages/auth/signup-form";

<SignupForm />;
```

#### 3. VaccinationRecordEntry

**Path**: `src/components/VaccinationRecordEntry.tsx`

Record vaccine administration.

**API Endpoint**: `POST /center/record_vaccine`

**Usage**:

```tsx
import { VaccinationRecordEntry } from "@/components/VaccinationRecordEntry";

<VaccinationRecordEntry />;
```

#### 4. VaccineRequestForm

**Path**: `src/components/VaccineRequestForm.tsx`

Request vaccine supplies from ministry.

**API Endpoint**: `POST /center/request_vaccine`

#### 5. VaccinationLotReceiver

**Path**: `src/components/VaccinationLotReceiver.tsx`

Confirm vaccine lot receipt with OTP.

**API Endpoint**: `POST /transfer/receive`

#### 6. VaccineStockManagement

**Path**: `src/components/VaccineStockManagement.tsx`

View and manage vaccine inventory.

**API Endpoint**: `GET /center/stock_query`

#### 7. StaffManagement

**Path**: `src/components/StaffManagement.tsx`

View center staff information.

**API Endpoint**: `GET /center/staff_query`

#### 8. NotificationComponent

**Path**: `src/components/NotificationComponent.tsx`

View user vaccination notifications.

**API Endpoint**: `POST /users/notifications`

---

## 🔌 API Integration

### Authentication

All API requests include Bearer token authentication:

```typescript
const token = localStorage.getItem("authToken");

axios.post("http://192.168.0.153:8080/endpoint", payload, {
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
});
```

### Available Endpoints

#### User Endpoints

- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `POST /users/notifications` - Get user notifications

#### Center Endpoints

- `GET /center/stock_query` - Get vaccine stock
- `GET /center/staff_query` - Get center staff
- `POST /center/record_vaccine` - Record vaccination
- `POST /center/request_vaccine` - Request vaccine supply

#### Admin Endpoints

- `POST /admin/login` - Admin login
- `POST /vaccine/add` - Add vaccine to system
- `POST /vaccine/add_center` - Register new center

#### Transfer Endpoints

- `POST /transfer/send` - Send vaccine lot
- `POST /transfer/receive` - Confirm vaccine receipt

### Example API Call

```typescript
import axios from "axios";

const API_BASE_URL = "http://192.168.0.153:8080";

const recordVaccination = async (data) => {
  const token = localStorage.getItem("authToken");

  const response = await axios.post(
    `${API_BASE_URL}/center/record_vaccine`,
    {
      userId: data.userId,
      vaccineId: data.vaccineId,
      doseId: data.doseId,
      centerId: data.centerId,
      staffId: data.staffId,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
```

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

The build artifacts will be in the `dist/` directory.

### Deploy to Netlify

1. Install Netlify CLI:

```bash
npm install -g netlify-cli
```

2. Deploy:

```bash
netlify deploy --prod
```

### Deploy to Vercel

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel --prod
```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 5173

CMD ["npm", "run", "preview"]
```

Build and run:

```bash
docker build -t vaxguard .
docker run -p 5173:5173 vaxguard
```

---

## 🎨 Customization

### Theme Configuration

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3b82f6",
          foreground: "#ffffff",
        },
      },
    },
  },
};
```

### Component Customization

All UI components use `shadcn/ui` and can be customized through `src/components/ui/`.

---

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

---

## 📝 Best Practices

1. **Type Safety**: Always use TypeScript types
2. **Component Structure**: Keep components small and focused
3. **State Management**: Use React hooks for local state
4. **Error Handling**: Implement try-catch blocks for API calls
5. **Accessibility**: Follow WCAG guidelines
6. **Performance**: Use React.memo for expensive components
7. **Security**: Never expose API keys in frontend code

---

## 🐛 Troubleshooting

### Common Issues

**Issue**: Module not found error

```bash
npm install
npm run dev
```

**Issue**: Port already in use

```bash
npm run dev -- --port 3001
```

**Issue**: TypeScript errors

```bash
npm run type-check
```

**Issue**: Build fails

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Documentation

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/guide/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Contribution Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation
- Keep PRs focused and small

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

- **Developer**: Your Team Name
- **Email**: contact@vaxguard.com
- **Website**: https://vaxguard.com

---

## 🙏 Acknowledgments

- Bangladesh Ministry of Health
- EPI (Expanded Program on Immunization)
- shadcn for the amazing UI components
- Perplexity AI for AI assistance

---

## 📞 Support

For support, email support@vaxguard.com or join our Slack channel.

---

## 🔄 Changelog

### Version 1.0.0 (2025-11-08)

- ✨ Initial release
- 🤖 AI-powered vaccine assistant
- 🏥 Complete vaccination management system
- 📱 Mobile-responsive design
- 🇧🇩 Bengali language support
- 📊 Admin dashboard with analytics

---

**Made with ❤️ in Bangladesh** 🇧🇩

---

## 🌟 Star History

If you find this project useful, please consider giving it a ⭐️!

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/vaxguard&type=Date)](https://star-history.com/#yourusername/vaxguard&Date)

---

© 2025 VaxGuard. All Rights Reserved.
