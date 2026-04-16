# Quick Start Guide

## Installation & Setup

### 1. Start Development Server
```bash
npm run dev
```

You should see output like:
```
> survey@0.1.0 dev
> next dev

  ▲ Next.js 16.2.4
  ▲ Ready in 2.1s
  ▲ App URL: http://localhost:3000
```

### 2. Open in Browser
- Navigate to: **http://localhost:3000**
- You should see the FreshBus survey page

## Survey Flow

```
Start Survey
    ↓
Q1: NPS Rating (0-10 Circular)
    ↓ Click Next
Q2: Journey Experience (Star Matrix)
    ↓ Click Next
Q3: Brand Sentiment (Likert Scale)
    ↓ Click Next
Q4: Competitor Comparison (Likert Scale)
    ↓ Click Next
Q5: Instagram Awareness (Yes/No)
    ↓ Click Next
Q6: Improvement Preferences (Multi-Select)
    ↓ Click Next
Q7: Improvement Suggestion (Open-Ended)
    ↓ Click Next
Q8: Brand Recall (Open-Ended)
    ↓ Click Submit
Thank You Page with Testimonial & Progress
```

## Question Types Explained

### 1. NPS Rating (Circular 0-10)
- **Question**: "How likely are you to recommend Freshbus to a friend or colleague?"
- **UI**: Circular arrangement of numbers 0-10
- **Colors**: Red (0-3) → Orange (4-6) → Yellow (7-8) → Green (9-10)
- **What to do**: Click any number from 0 to 10

### 2. Star Matrix (5-Star Ratings)
- **Question**: "Rate each aspect of your journey"
- **Items**: 10 journey aspects (Punctuality, Comfort, Cleanliness, etc.)
- **UI**: Stars that fill when clicked
- **What to do**: Click stars to rate each item 1-5

### 3. Likert Scale (1-5 Agreement)
- **Question**: "Please indicate how strongly you agree..."
- **UI**: Numbered buttons 1-5
- **What to do**: Click number representing your agreement level

### 4. Boolean (Yes/No)
- **Question**: "Are you aware of Freshbus Instagram Handle?"
- **UI**: Two buttons - Yes (green) and No (red)
- **What to do**: Click Yes or No

### 5. Multi-Select (Checkboxes)
- **Question**: "What would make you choose Freshbus more often?"
- **Items**: 5 improvement options with checkboxes
- **UI**: Checkbox items with hover effects
- **What to do**: Click on items to select/unselect multiple options

### 6. Open-Ended (Text Area)
- **Questions**: 
  - "What is one improvement you would suggest?"
  - "What is one thing you remember about Freshbus?"
- **UI**: Text area for long-form responses
- **What to do**: Type your response

## Navigation

- **Next Button**: Move to the next question
- **Previous Button**: Go back to the previous question (disabled on first question)
- **Submit Button**: Appears on the last question to complete survey

## Progress Indicator

- Visual progress bar at the bottom shows survey completion
- Shows "Question X of 8" 
- Also displays percentage (0-100%)

## After Completing Survey

- See a personalized thank you message
- View your response summary
- See a random customer testimonial
- Animated progress bar (0-100%)
- Options to "Back to Home" or "Share Feedback"

## Keyboard Shortcuts

- **Tab**: Navigate between buttons
- **Enter**: Select/activate focused button
- **Space**: Select checkboxes or toggle buttons

## Mobile Usage

The survey is fully responsive:
- **Mobile (Mobile phones)**: Vertical layout, touch-friendly buttons
- **Tablet**: Medium layout with better spacing
- **Desktop**: Optimal spacing and hover effects

## Troubleshooting

### Port Already in Use
If port 3000 is in use:
```bash
npm run dev -- -p 3001
```

### Build Issues
```bash
npm install
npm run build
```

### TypeScript Errors
All TypeScript is pre-configured. If you see errors:
```bash
npm run lint
```

## Customizing Survey

### Change Questions
Edit `app/survey.tsx` in the `QUESTIONS` array

### Change Colors
Update Tailwind classes in component files:
- Header: `bg-gradient-to-r from-blue-700 to-blue-600`
- Buttons: `bg-blue-600`, `bg-green-600`, etc.

### Add New Question Type
1. Create new component in `components/questions/`
2. Add question type in `QUESTIONS` array
3. Add handler in survey component

## Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run lint` | Check for code issues |

## Browser Support

✅ Chrome/Edge (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Features

✅ Smooth animations and transitions
✅ Single-page navigation (no reloads)
✅ Progress tracking
✅ Type-safe with TypeScript
✅ Mobile responsive
✅ Accessible UI
✅ FreshBus branded design
✅ Multiple question types

## Files Reference

- `app/survey.tsx` - Main survey logic
- `app/page.tsx` - Home page (redirects to survey)
- `components/Header.tsx` - Navigation header
- `components/ProgressBar.tsx` - Progress indicator
- `components/ThankYou.tsx` - Completion page
- `components/questions/*` - Question type components

## Next Steps

1. ✅ Run the survey
2. ✅ Test all question types
3. ✅ Check mobile responsiveness
4. ✅ Customize questions as needed
5. ✅ Connect to backend (optional)
6. ✅ Deploy to production

---

Need help? Check `SURVEY_README.md` or `IMPLEMENTATION_CHECKLIST.md` for more details.
