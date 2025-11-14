# Design Guidelines: Madagascar Driving License Learning Platform

## Design Approach

**System Selected:** Material Design 3 (Educational Focus)
**Rationale:** This is a utility-focused educational platform requiring clear information hierarchy, efficient navigation, and consistent patterns. Material Design provides established conventions for forms, lists, feedback states, and data display that enhance learnability.

**Core Principles:**
- Clarity over decoration - prioritize readability and comprehension
- Consistent feedback - clear success/error states throughout
- Efficient navigation - quick access to categories, exams, and admin functions
- Accessibility-first - high contrast text, proper ARIA labels for bilingual content

## Typography System

**Font Family:** 
- Primary: 'Inter' or 'Roboto' for UI elements and body text
- Secondary: 'Merriweather' or 'Lora' for question content (enhanced readability)

**Hierarchy:**
- Page Titles: text-3xl/text-4xl, font-bold
- Section Headers: text-xl/text-2xl, font-semibold
- Question Text: text-lg, font-medium (increased size for clarity)
- Body/Options: text-base
- Helper Text/Timer: text-sm
- Category Labels: text-xs, uppercase, tracking-wide

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4, p-6, p-8
- Section gaps: space-y-6, space-y-8
- Card spacing: gap-4, gap-6
- Form field gaps: space-y-4

**Container Strategy:**
- Max width: max-w-4xl for exam/learning content (optimal reading)
- Max width: max-w-6xl for admin dashboard
- Sidebar width: w-64 (category navigation)
- Full-width: Admin tables and result grids

**Responsive Breakpoints:**
- Mobile-first approach, stack to single column on small screens
- Tablet (md:): Two-column layouts for question options
- Desktop (lg:): Sidebar + main content layout

## Component Library

### Navigation & Layout
**Top Bar:**
- Fixed height (h-16), flex justify-between
- Contains: Platform logo, language toggle (FR/MG), mode switcher (Admin/Student)
- Language toggle: Segmented button group with flag icons

**Sidebar (Student Mode):**
- Category list with icon + label + question count badge
- Sticky position, scrollable on overflow
- Active category: subtle background treatment

**Breadcrumb Navigation:**
- Shows current location: Mode > Category > Exam/Question
- text-sm with separator icons

### Admin Mode Components

**Question Builder Form:**
- Large textarea for question text (rows="4")
- Four option input fields in 2x2 grid (md: layout)
- Radio button group to select correct answer
- Category dropdown select
- Image upload placeholder (optional enhancement)
- Action buttons: "Save Question", "Cancel" (right-aligned)

**Question Management Table:**
- Columns: Question preview (truncated), Category, Options count, Actions
- Row actions: Edit icon button, Delete icon button
- Pagination controls at bottom
- Search/filter bar above table

### Student Mode Components

**Category Grid (Dashboard):**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Cards with: Category icon, title, question count, "Start Learning" button
- Progress indicator (if tracking enabled)

**Learning View:**
- Question card: elevated card with p-8
- Question number indicator: "Question 12/45" (top-right)
- Question text: Large, centered
- Options: Stack vertically with full-width buttons, gap-3
- Navigation: "Previous" | "Next" buttons (bottom)

**Exam Mode:**
- Sticky timer header: Large countdown display, auto-submit warning at 5min
- Question grid sidebar (mobile: collapsible): Shows 1-40 numbered buttons, color-coded (answered/unanswered)
- Main area: Single question with 4 option buttons
- Submit button: Prominent, requires confirmation dialog

**Results Page:**
- Score display: Large percentage in circular progress indicator (top)
- Stats cards: Total correct, incorrect, time taken (3-column grid)
- Review section: Expandable accordion for each question
  - Shows: Question text, user's answer, correct answer, explanation
  - Visual feedback: Checkmark/X icons
- Action buttons: "Review Mistakes", "Take New Exam", "Back to Categories"

### Form Elements
**Standard Inputs:**
- Height: h-12 for text inputs
- Padding: px-4
- Border radius: rounded-lg
- Focus ring: ring-2 on focus

**Buttons:**
- Primary actions: px-6 py-3, rounded-lg, font-medium
- Secondary actions: px-4 py-2, rounded-md
- Icon buttons: p-2, rounded-full (for table actions)
- Option buttons (quiz): Full-width, text-left, p-4, rounded-lg, gap-3 (icon + text)

**Select Dropdowns:**
- Matches input height (h-12)
- Category dropdown: Shows icon + label

**Radio Buttons (Admin):**
- Large clickable area (p-4)
- Label + radio in flex layout

### Feedback & States
**Success State:**
- Checkmark icon, confirmation message
- Applied to correct answers in results

**Error State:**
- X icon, error message
- Applied to incorrect answers, form validation

**Loading State:**
- Spinner icon for async operations
- Skeleton screens for content loading

**Empty States:**
- Illustration + message + CTA
- "No questions in this category yet" (Student)
- "Add your first question" (Admin)

## Animations

**Minimal Motion:**
- Page transitions: Fade in/out (200ms)
- Modal/Dialog: Scale + fade (150ms)
- Button hover: Subtle scale (scale-105)
- Accordion expand: Smooth height transition (300ms)
**No** scroll animations, parallax, or decorative effects

## Accessibility

- All form inputs with proper labels (bilingual)
- Keyboard navigation throughout (focus-visible states)
- ARIA labels for icon-only buttons in both languages
- Color-independent feedback (icons + text)
- Timer announcements for screen readers

## Images

**No hero images required** - This is a functional educational platform, not a marketing site.

**Optional Image Usage:**
- Category icons: Use icon library (Heroicons or Material Icons)
- Question illustrations: Placeholder for admin upload (traffic signs, road scenarios)
- Empty state illustrations: Simple line drawings

This design creates a professional, efficient learning environment that prioritizes user comprehension and task completion over visual flourish.