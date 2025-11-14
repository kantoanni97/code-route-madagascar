# Code de la Route Madagascar - Driving License Learning Platform

## Overview
A bilingual (French/Malagasy) web application for learning Madagascar's traffic code and preparing for the driving license exam. The platform features an admin mode for question management and a student mode for learning and exam practice.

## Project Status
- **Last Updated**: November 12, 2025
- **Status**: Fully functional MVP with persistent storage
- **Database**: PostgreSQL with 45+ questions across 6 categories

## Core Features

### Bilingual Support
- Full French and Malagasy translation support
- Language toggle in header (FR/MG)
- All UI elements and categories translated

### Admin Mode
- Create questions with 4 multiple-choice options
- Select correct answer and assign category
- View all questions in management list
- Delete questions
- Form validation with toast notifications

### Student Mode
- **Category Learning**: Browse 6 traffic code categories
  - Panneaux et Priorité (Road Signs & Priority)
  - Stationnement (Parking)
  - Limitations de vitesse (Speed Limits)
  - Sécurité routière (Road Safety)
  - Circulation (Traffic)
  - Piétons (Pedestrians)
- **Learning View**: Study questions by category with immediate feedback
- **Exam Mode**: 40 random questions with 40-minute timer
- **Results**: Score display with detailed review of all answers

### Exam System
- 40 questions randomly selected from all categories
- 40-minute countdown timer (2400 seconds)
- Warning when less than 5 minutes remain
- Auto-submit when time expires
- Question navigation grid showing answered/unanswered status
- Confirmation dialog before submission

### Results & Review
- Score percentage and pass/fail status (70% passing threshold)
- Breakdown of correct, incorrect, and unanswered questions
- Expandable accordion review showing:
  - Full question text
  - All options with correct answer highlighted
  - User's answer marked
  - Category tag
- Options to start new exam or return to categories

## Technical Architecture

### Frontend
- React with TypeScript
- Wouter for routing
- TanStack Query for data fetching and caching
- Shadcn UI components with Tailwind CSS
- Context API for language and mode state

### Backend
- Express.js REST API
- PostgreSQL database with Drizzle ORM
- Zod validation for request bodies

### Database Schema
```typescript
questions:
  - id (UUID)
  - questionText (text)
  - options (text array, 4 items)
  - correctAnswer (integer 0-3)
  - category (text)
  - createdAt (timestamp)

exams:
  - id (UUID)
  - answers (JSON stringified array)
  - score (integer)
  - totalQuestions (integer)
  - completedAt (timestamp)
```

## API Endpoints

- `GET /api/questions` - Fetch all questions (optional ?category filter)
- `POST /api/questions` - Create new question
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question
- `POST /api/exams` - Save exam results
- `GET /api/exams` - Fetch exam history

## Development

### Running the Project
```bash
npm run dev
```
Application runs on port 5000 with hot reload enabled.

### Database Management
```bash
npm run db:push  # Sync schema to database
```

### Project Structure
```
client/
  src/
    components/     # Reusable UI components
    contexts/       # React context providers
    lib/           # Utilities and translations
    pages/         # Page components
server/
  routes.ts        # API route handlers
  storage.ts       # Database operations
shared/
  schema.ts        # Database schema and types
db/
  index.ts         # Database connection
```

## Categories Content

The platform covers 6 main categories of Madagascar traffic code:

1. **signsPriority**: Road signs, traffic signals, priority rules
2. **parking**: Parking regulations, distances, prohibited zones
3. **speed**: Speed limits in different zones, conditions
4. **safety**: Safety equipment, emergency procedures, safe distances
5. **traffic**: Traffic flow, lane usage, overtaking rules
6. **pedestrians**: Pedestrian crossings, school zones, pedestrian priority

## User Workflows

### Admin Workflow
1. Switch to Admin mode
2. Fill in question form (text, 4 options, correct answer, category)
3. Click Save to add question
4. View/delete questions in management list

### Student Learning Workflow
1. Select category from grid
2. Study questions with immediate feedback
3. Navigate between questions using Previous/Next

### Student Exam Workflow
1. Click "Commencer l'examen" button
2. Answer 40 questions (navigate using question grid)
3. Monitor timer (40 minutes)
4. Submit exam or wait for auto-submit
5. Review results with detailed explanations
6. Start new exam or return to categories

## Recent Changes
- November 12, 2025: Initial MVP implementation
  - Database schema created
  - Admin question management
  - Student learning and exam features
  - Bilingual support implemented
  - 45 seed questions added across all categories
  - Exam results persistence

## Future Enhancements
- User authentication to track individual progress
- Statistics dashboard showing performance by category
- Image support for questions (traffic signs, scenarios)
- Practice mode with immediate feedback after each question
- Exam difficulty levels and adaptive learning
- Mobile app version
- Print certificate upon passing
