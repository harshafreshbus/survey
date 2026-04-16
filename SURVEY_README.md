# FreshBus Survey Application

A modern, interactive survey application built with Next.js, React, and Tailwind CSS. The survey is designed with the FreshBus theme and includes multiple question types with smooth transitions and an engaging UI.

## Features

- **Single-Page Survey**: Questions appear one at a time on the same page without page reloads
- **Multiple Question Types**:
  - NPS Scale (0-10 circular rating)
  - Star Matrix (1-5 star ratings)
  - Likert Scale (Matrix 1-5 agreement)
  - Boolean (Yes/No)
  - Multi-Select (Checkboxes)
  - Open-Ended (Long Text)
- **Progress Tracking**: Visual progress bar showing survey completion
- **Thank You Page**: Personalized completion screen with testimonials
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Matches FreshBus branding with blue, white, and yellow colors

## Project Structure

```
survey/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page (redirects to survey)
│   └── survey.tsx           # Main survey component
├── components/
│   ├── Header.tsx           # Survey header with FreshBus branding
│   ├── ProgressBar.tsx      # Progress indicator
│   ├── ThankYou.tsx         # Completion screen
│   └── questions/           # Question type components
│       ├── NPSRating.tsx    # NPS 0-10 circular rating
│       ├── StarMatrix.tsx   # 1-5 star ratings
│       ├── LikertMatrix.tsx # 1-5 agreement scale
│       ├── BooleanQuestion.tsx # Yes/No
│       ├── MultiSelect.tsx  # Multiple choice checkboxes
│       └── OpenEnded.tsx    # Text area for long responses
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. **Clone or navigate to the project**:
   ```bash
   cd survey
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

## Survey Questions

The survey includes 8 questions covering:

1. **NPS (Net Promoter Score)**: 0-10 circular rating for recommendation likelihood
2. **Journey Experience**: 1-5 star ratings for various aspects
3. **Brand Sentiment**: Likert scale for brand trust statement
4. **Competitor Comparison**: 1-5 rating for bus operators
5. **Social Media Awareness**: Yes/No question about Instagram
6. **Loyalty Drivers**: Multiple select for improvement preferences
7. **Improvement Suggestions**: Open-ended text field
8. **Brand Recall**: Open-ended text field

## UI Components

### NPSRating Component
- Circular layout with numbers 0-10
- Color gradient from red (low) to green (high)
- Selected state with blue ring

### StarMatrix Component
- Horizontal layout with item names
- 5-star rating system
- Hover effects for interactivity

### LikertMatrix Component
- Numbered scale buttons (1-5)
- Grid layout for multiple items
- Blue selection state

### BooleanQuestion Component
- Yes/No buttons
- Color-coded (green for yes, red for no)

### MultiSelect Component
- Checkbox items with labels
- Hover effects for better UX
- Border highlight on selection

### OpenEnded Component
- Text area for long-form responses
- Focus state with blue border

## Customization

### Changing Colors

Edit `components/Header.tsx` for header background:
```tsx
<header className="bg-gradient-to-r from-blue-700 to-blue-600">
```

### Adding New Questions

1. Add question object to `QUESTIONS` array in `app/survey.tsx`:
```tsx
{
  id: 'q9',
  type: 'starMatrix',
  title: 'Question Title',
  items: ['Item 1', 'Item 2'],
}
```

2. Add handler in survey component:
```tsx
{question.id === 'q9' && (
  <StarMatrix
    items={question.items}
    values={responses.q9 || {}}
    onChange={(values) => handleResponse('q9', values)}
  />
)}
```

### Storing Responses

Currently, responses are stored in component state. To persist data:
1. Add API endpoint: `app/api/survey/route.ts`
2. Update ThankYou component to send responses to endpoint
3. Add database integration (MongoDB, PostgreSQL, etc.)

## Styling

The project uses Tailwind CSS v4 for styling. Key color classes:
- `bg-blue-600`: Primary blue
- `bg-yellow-400`: Accent yellow
- `text-gray-*`: Gray text variants
- `ring-*`: Focus/selection rings

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Next.js SSR optimization
- Component lazy loading ready
- Smooth CSS transitions
- Minimal re-renders with React hooks

## Accessibility

- Semantic HTML
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance

## Deployment

### Vercel (Recommended)

```bash
npm run build
vercel deploy
```

### Docker

```bash
docker build -t freshbus-survey .
docker run -p 3000:3000 freshbus-survey
```

### Traditional Server

```bash
npm run build
npm start
```

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm start`: Start production server
- `npm run lint`: Run ESLint

### Technologies Used

- **Next.js 16.2.4**: React framework
- **React 19.2.4**: UI library
- **TypeScript 5**: Type safety
- **Tailwind CSS 4**: Styling
- **PostCSS 4**: CSS processing

## Notes

- The survey is designed to flow smoothly without page reloads
- All responses are validated before moving to the next question
- The thank you page displays a random testimonial
- Progress bar animates smoothly as you progress through questions

## Support

For issues or questions, please check the project documentation or create an issue.

---

Built with ❤️ for FreshBus
