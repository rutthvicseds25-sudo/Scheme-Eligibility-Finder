# Scheme Finder App - Development Guide

## Project Status

✅ **Fully Scaffolded and Ready to Run**

### Completed Components

1. **Core Setup**
   - Next.js 15 with App Router
   - TypeScript strict mode
   - Tailwind CSS with responsive design
   - ESLint configuration

2. **Features Implemented**
   - User input form with all required fields (age, income, state, occupation, gender, category, disability)
   - Scheme database with 20+ government and private sector schemes
   - Smart eligibility matching engine
   - Results page with filtering and detailed scheme information
   - Responsive UI with Tailwind CSS

3. **User Flow**
   - Users fill out a form with their profile information
   - System matches against eligibility criteria
   - Results displayed with filtering options
   - Expandable scheme details with benefits and eligibility reasons

### Setup Instructions

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/ (LTS version recommended)
   - Or use: `winget install OpenJS.NodeJS.LTS`

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Access the App**
   - Open http://localhost:3000 in your browser

### Build & Deployment

**Production Build:**
```bash
npm run build
npm start
```

### Key Files

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main page logic |
| `src/components/SchemeForm.tsx` | User input form |
| `src/components/SchemeResults.tsx` | Results display |
| `src/data/schemes.ts` | Scheme database |
| `src/lib/schemeMatchingEngine.ts` | Eligibility matching logic |

### How to Add New Schemes

Edit `src/data/schemes.ts` and add to the `schemes` array:

```typescript
{
  id: "unique-id",
  name: "Scheme Name",
  sector: "Government" | "Private",
  description: "Description",
  eligibility: {
    minAge: 18,
    maxAge: 65,
    minIncome: 0,
    maxIncome: 1000000,
    states: ["Maharashtra", "Delhi"],
    occupations: ["Farmer"],
    genders: ["Female"],
    categories: ["SC", "ST", "OBC", "General"],
    disabilities: true,
  },
  benefits: ["Benefit 1", "Benefit 2"],
}
```

### Testing

The matching engine automatically filters schemes based on:
- Age range
- Income range
- State availability
- Occupation eligibility
- Gender requirements
- Social category
- Disability status

Try different profile combinations to see the smart matching in action!
