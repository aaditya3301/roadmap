# AI/ML Engineer Roadmap

A comprehensive learning platform for aspiring AI/ML engineers with progress tracking and authentication.

## Overview

This application provides a structured roadmap covering essential topics from Python fundamentals to advanced machine learning concepts. Users can track their progress through Google authentication and maintain their learning journey across devices.

## Features

- **Structured Learning Path**: 25+ topics across 6 key categories
- **Progress Tracking**: Visual progress indicators with persistent storage
- **Google Authentication**: Secure login with OAuth integration
- **Responsive Design**: Optimized for desktop and mobile devices
- **Dark Mode Support**: Complete dark/light theme compatibility

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with Google OAuth
- **Icons**: Lucide React
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ and npm
- Supabase account
- Google Cloud Console account

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd roadmap
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.local.example .env.local
```

4. Configure your environment variables in `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## Database Setup

1. Create a new Supabase project
2. Run the SQL schema in the Supabase SQL editor:
```sql
-- Copy and paste the contents of supabase-schema.sql
```

## Google OAuth Configuration

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`
6. Configure the credentials in your Supabase Dashboard under Authentication > Providers

## Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Environment Variables

| Variable | Description | Source |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Supabase Dashboard > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Supabase Dashboard > Settings > API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Supabase Dashboard > Settings > API |

## Learning Categories

1. **Section 1: Python Fundamentals** - Variables, functions, OOP, libraries
2. **Section 2: Version Control (Git)** - Git basics, branching, collaboration
3. **Mathematics & Statistics** - Coming soon
4. **Data Science & Analysis** - Coming soon
5. **Machine Learning** - Coming soon
6. **Deep Learning** - Coming soon
7. **MLOps & Production** - Coming soon

## Database Schema

The application uses a simple `user_progress` table:

```sql
user_progress (
  id: UUID (Primary Key)
  user_id: UUID (Foreign Key to auth.users)
  topic_id: TEXT
  completed: BOOLEAN
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
)
```

## Deployment

The application can be deployed on Vercel, Netlify, or any platform supporting Next.js applications.

1. Build the application:
```bash
npm run build
```

2. Set environment variables in your deployment platform
3. Deploy the built application

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details.
