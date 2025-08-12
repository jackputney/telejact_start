# TeleJact - AI-Powered Fitness Revolution

A comprehensive Next.js 14 application for athletes and bodybuilders featuring AI-powered coaching, progress tracking, and intelligent workout optimization.

## 🚀 Features

### Core Features
- **AI-Powered Coaching**: Adaptive workout plans based on your progress and RPE feedback
- **Smart Calculators**: 1RM estimations and macro calculations with multiple proven formulas
- **Progress Analytics**: Comprehensive tracking of strength gains, volume, and performance metrics
- **Workout Logger**: Effortless exercise tracking with automatic calculations
- **Glassmorphic UI**: Modern, dark, futuristic design with smooth animations

### Technical Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **UI Components**: Radix UI + Custom glassmorphic components
- **Animations**: Framer Motion
- **Authentication**: NextAuth.js with credentials provider
- **Database**: PostgreSQL with Prisma ORM
- **State Management**: Zustand
- **Charts**: Recharts
- **Deployment**: Vercel-ready

## 🏗️ Database Architecture

The platform uses a comprehensive PostgreSQL schema designed for scalability:

### Core Models
- **User**: Authentication and profile data
- **TrainingProfile**: Goals, activity level, and split preferences
- **Exercise**: Comprehensive exercise database with muscle groups
- **Workout** & **WorkoutEntry**: Detailed workout logging with RPE tracking
- **MaxRecord**: Historical 1RM tracking with source attribution
- **ProgressSample**: Body composition and metrics over time
- **AIWorkoutPlan**: Generated plans with context snapshots

### Key Features
- Append-only logging for complete audit trails
- Efficient indexes for time-series queries
- Support for multiple training splits and periodization
- AI context aggregation for intelligent coaching

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- OpenAI API key (for AI features)

### Installation

1. **Clone and install dependencies**
```bash
git clone <your-repo>
cd telejact
npm install
```

2. **Set up environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your database URL, NextAuth secret, etc.
```

3. **Set up the database**
```bash
# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed with exercises
npm run seed
```

4. **Start development server**
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📊 Database Setup

### Environment Variables
Create a `.env.local` file with:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/telejact"
NEXTAUTH_SECRET="your-super-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
OPENAI_API_KEY="your-openai-api-key"
```

### Seeding Data
The application includes comprehensive seeding scripts:

```bash
# Seed exercises (compound & isolation movements)
npm run seed

# Optional: Seed AI knowledge base
npm run seed:kb
```

## 🎯 Key Pages & Features

### Public Pages
- **Landing Page** (`/`): Hero section with feature highlights
- **1RM Calculator** (`/calculators/one-rep-max`): Public calculator tool
- **Macro Calculator** (`/calculators/calories`): Nutrition planning tool

### Authenticated Dashboard
- **Dashboard** (`/dashboard`): Overview with quick stats and actions
- **Workout Logger** (`/dashboard/workouts`): Exercise tracking system
- **Progress Analytics** (`/dashboard/progress`): Charts and trends
- **AI Coach** (`/dashboard/ai-coach`): Intelligent workout planning

### API Endpoints
- `POST /api/calc/1rm`: One-rep max calculations
- `POST /api/calc/calories`: Macro and calorie calculations
- `POST /api/workouts`: Workout logging with auto-calculations
- `GET /api/progress`: User progress data for charts
- `POST /api/ai/adapt`: AI workout generation with context

## 🧠 AI Coaching System

### Context Collection
The AI coach uses comprehensive context including:
- Last 4 strength workouts with RPE data
- Recent cardio sessions and recovery metrics
- Weekly volume and intensity trends
- Current training split and muscle group frequency
- Historical max records and strength progression

### Adaptive Logic
- **Volume Adjustment**: Based on weekly RPE averages
- **Deload Detection**: Triggers when average RPE > 8.5
- **Progressive Overload**: Suggests load increases when RPE < 6.5
- **Recovery Optimization**: Considers muscle group frequency

### Implementation
```typescript
// Get AI context for workout generation
const context = await getAIContext(userId)

// Generate adaptive workout plan
const plan = await generateWorkoutPlan(context, preferences)

// Store with audit trail
await saveAIWorkoutPlan(userId, plan, context)
```

## 📱 UI/UX Design

### Design Philosophy
- **Tesla-Inspired**: Minimalist, functional, premium feel
- **Glassmorphism**: Translucent elements with backdrop blur
- **Dark Theme**: Optimized for extended use
- **Smooth Animations**: Framer Motion for delightful interactions

### Component System
```typescript
// Glassmorphic cards
<GlassCard className="hover-lift">
  <CardContent>Your content</CardContent>
</GlassCard>

// Gradient text
<h1 className="gradient-text">AI-Powered Coaching</h1>

// Glow buttons
<Button variant="glow">Start Training</Button>
```

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Prisma Studio
npm run seed         # Seed exercise database
```

### Code Organization
```
src/
├── app/                 # Next.js 14 app router
│   ├── (auth)/         # Authentication pages
│   ├── dashboard/      # Protected dashboard
│   └── calculators/    # Public calculator tools
├── components/
│   ├── ui/            # Reusable UI components
│   └── layout/        # Layout components
├── lib/
│   ├── auth.ts        # NextAuth configuration
│   ├── calc.ts        # Calculation utilities
│   ├── context.ts     # AI context aggregation
│   └── db.ts          # Prisma client
└── prisma/
    ├── schema.prisma   # Database schema
    └── seeds/         # Database seeding scripts
```

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. **Connect to Vercel**
```bash
npx vercel --prod
```

2. **Set Environment Variables**
In Vercel dashboard, add:
- `DATABASE_URL`: Your PostgreSQL connection string
- `NEXTAUTH_SECRET`: Random secret key
- `NEXTAUTH_URL`: Your production URL
- `OPENAI_API_KEY`: For AI features

3. **Run Migrations**
```bash
# After deployment
npx prisma migrate deploy
npx prisma db seed
```

### Database Options
- **Neon**: Serverless PostgreSQL (recommended)
- **Vercel Postgres**: Integrated with Vercel
- **PlanetScale**: MySQL alternative
- **Railway**: Full-stack deployment

## 📊 Performance & Scaling

### Database Optimization
- Indexed queries for time-series data
- Efficient workout context aggregation
- Append-only logging for auditability
- Optional read replicas for analytics

### Caching Strategy
- Redis for hot AI context (optional)
- Static generation for public pages
- SWR for client-side data fetching

### Monitoring
- Built-in Prisma query logging
- Vercel Analytics integration
- Error tracking with structured logging

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push branch: `git push origin feature/amazing-feature`
5. Open Pull Request

### Code Standards
- TypeScript strict mode
- ESLint + Prettier configuration
- Conventional commits
- Component-driven development

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For questions and support:
- Create an issue on GitHub
- Check the documentation
- Review the example implementations

---

**Built for athletes, by athletes. Train smarter with AI.** 🏋️‍♂️
