# Dream Analyzer - Project Specification

## 1. Project Overview

**Project Name:** Dream Analyzer
**Type:** Full-stack Web Application (React.js Frontend + Node.js Backend)
**Core Functionality:** An AI-powered dream interpretation platform that analyzes user-submitted dreams and provides multi-dimensional interpretations based on scientific, astrological, and health perspectives.
**Target Users:** General public interested in dream interpretation, psychology enthusiasts, astrology believers, health-conscious individuals

---

## 2. UI/UX Specification

### Layout Structure

**Pages:**
1. Landing Page (Hero + Features)
2. Login Page
3. Registration Page
4. Dashboard (Main App)
5. Dream Analysis Result Page

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Primary: `#1a1a2e` (Deep Midnight Blue)
- Secondary: `#16213e` (Dark Navy)
- Accent: `#e94560` (Cosmic Pink)
- Accent Secondary: `#0f3460` (Starry Blue)
- Text Primary: `#eaeaea` (Starlight White)
- Text Secondary: `#a0a0a0` (Moon Gray)
- Success: `#4ecca3` (Aurora Green)
- Warning: `#ffc107` (Dream Gold)
- Background Gradient: `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`

**Typography:**
- Headings: 'Cinzel', serif (mystical, elegant)
- Body: 'Quicksand', sans-serif (modern, readable)
- Accent Text: 'Cormorant Garamond', serif (dreamy, ethereal)
- Font Sizes:
  - H1: 3.5rem
  - H2: 2.5rem
  - H3: 1.8rem
  - Body: 1rem
  - Small: 0.875rem

**Spacing System:**
- Base unit: 8px
- Section padding: 80px vertical
- Card padding: 24px
- Element gap: 16px

**Visual Effects:**
- Floating particles animation (stars/dust)
- Glowing borders on focus
- Smooth page transitions (fade + slide)
- Parallax scrolling on hero
- Card hover lift effect with glow
- Pulsing CTA buttons

### Components

**Navigation Bar:**
- Logo with moon/star icon
- Nav links: Home, Analyze, Dashboard, About
- Auth buttons: Login, Sign Up
- User avatar dropdown when logged in

**Hero Section:**
- Animated starfield background
- Main headline with typing effect
- Subheadline
- CTA buttons with glow effect
- Floating dream symbols (clouds, moons, stars)

**Feature Cards:**
- Icon with glow effect
- Title
- Description
- Hover: lift + border glow

**Dream Input Form:**
- Large textarea with placeholder animation
- Character counter
- Optional: dream date picker
- Optional: emotion tags selector
- Submit button with loading state

**Analysis Result Cards:**
- Tabbed interface: Scientific | Astrological | Health
- Each tab shows:
  - Interpretation title
  - Detailed explanation
  - Confidence level indicator
  - Related symbols list
  - Tips/Recommendations

**Login/Registration Forms:**
- Floating label inputs
- Password strength indicator (registration)
- Social login buttons (Google, GitHub)
- Form validation with error messages
- Remember me checkbox
- Forgot password link

---

## 3. Functionality Specification

### Core Features

**1. User Authentication:**
- Email/password registration
- Email/password login
- Password reset via email
- JWT token-based sessions
- Protected routes

**2. Dream Input:**
- Text area for dream description
- Character limit: 5000 characters
- Dream date selection (optional)
- Multiple emotion tags selection
- Clear form button

**3. Dream Analysis Engine:**
- **Scientific Analysis:**
  - Freud/Jung psychology interpretation
  - REM sleep cycle explanation
  - Memory consolidation theory
  - Stress/anxiety manifestation
  - Common dream symbols dictionary
  
- **Astrological Analysis:**
  - Moon phase correlation
  - Planetary influences
  - Zodiac sign connections
  - Numerology in dreams
  - Celestial event timing
  
- **Health Analysis:**
  - Sleep disorder indicators
  - Physical health correlations
  - Medication effects
  - Nutritional influences
  - Stress-related manifestations

**4. User Dashboard:**
- Dream history list
- Previous analyses view
- Favorite interpretations
- Account settings
- Profile management

**5. Additional Features:**
- Dark/Light theme toggle
- Dream symbol encyclopedia
- Community sharing (optional)
- Export analysis as PDF
- Share to social media

### User Interactions

1. **Landing → Login:** Click login button → Redirect to login
2. **Landing → Register:** Click sign up → Redirect to register
3. **Register → Dashboard:** Complete registration → Auto login → Dashboard
4. **Dashboard → Analyze:** Click "New Analysis" → Input form
5. **Analyze → Results:** Submit dream → Loading animation → Results
6. **Results → Save:** Click save → Stored in history

### Data Handling

- User data: MongoDB (via backend API)
- Dream history: Stored in database
- Session: JWT tokens in localStorage
- API: RESTful endpoints

### Edge Cases

- Empty dream description → Show validation error
- Very short dreams (< 20 chars) → Warn user, proceed anyway
- Network error → Show retry option
- Session expired → Redirect to login
- Rate limiting → Show wait message

---

## 4. Technical Stack

**Frontend:**
- React.js 18
- React Router v6
- Framer Motion (animations)
- Axios (API calls)
- CSS Modules / Styled Components

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- OpenAI API (for enhanced analysis)

**External APIs:**
- OpenAI GPT-4 (dream analysis)
- Astrology API (optional)

---

## 5. Acceptance Criteria

### Visual Checkpoints
- [ ] Landing page loads with animated starfield
- [ ] All text is readable with proper contrast
- [ ] Forms have floating labels and validation
- [ ] Cards have hover effects with glow
- [ ] Page transitions are smooth
- [ ] Mobile responsive layout works

### Functional Checkpoints
- [ ] User can register with email/password
- [ ] User can login and receive JWT
- [ ] Protected routes redirect to login
- [ ] Dream input accepts text up to 5000 chars
- [ ] Analysis returns 3 tabs (Scientific, Astrological, Health)
- [ ] Results display with proper formatting
- [ ] Dashboard shows dream history

### Performance
- [ ] Initial load < 3 seconds
- [ ] API response < 5 seconds
- [ ] Smooth 60fps animations

---

## 6. Standout Features for Resume

1. **AI-Powered Analysis** - Integration with OpenAI for intelligent interpretations
2. **Multi-dimensional Analysis** - Scientific, Astrological, Health perspectives
3. **Modern UI/UX** - Custom animations, particle effects, glassmorphism
4. **Full Authentication** - JWT-based auth with protected routes
5. **Responsive Design** - Mobile-first approach
6. **Clean Architecture** - Proper separation of concerns
7. **Error Handling** - Comprehensive error states
8. **Loading States** - Skeleton loaders, spinners
9. **Theme Toggle** - Dark/Light mode
10. **PDF Export** - Download analysis as PDF