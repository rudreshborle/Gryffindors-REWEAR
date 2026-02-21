# ReWear Frontend

React + TypeScript frontend for the ReWear community clothing exchange platform.

## Features

- User authentication (login/register)
- Browse and filter clothing items
- Upload new items
- Item detail pages with swap/redeem functionality
- User dashboard and profile
- Responsive design with Tailwind CSS
- shadcn/ui components

## Setup

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

### Configuration

The API base URL is configured in `src/app/api/axios.ts`:
```typescript
const API_BASE_URL = 'http://localhost:8000';
```

Update this if your backend runs on a different URL.

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── app/
│   ├── api/          # API client configuration
│   ├── components/   # Reusable components
│   ├── context/      # React context (Auth)
│   ├── pages/        # Page components
│   └── App.tsx       # Main app component
├── styles/           # Global styles
└── main.tsx          # Entry point
```

## Key Technologies

- React 18
- TypeScript
- React Router 7
- Axios for API calls
- Tailwind CSS
- shadcn/ui components
- Lucide icons
- Sonner for toast notifications
