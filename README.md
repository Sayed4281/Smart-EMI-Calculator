# Smart EMI Calculator

A premium, modern, and highly-optimized Loan/EMI Calculator built with React, TypeScript, and Tailwind CSS v4. Designed with a focus on UI/UX, advanced React architecture, and performance.

## 🚀 Features

- **Interactive UI/UX**: Dual-input syncing (range sliders + numeric inputs) for a seamless user experience.
- **Advanced Architecture**: Logic is abstracted into a clean, reusable `useEmiCalculator.ts` custom hook.
- **Dynamic Performance**: Uses asynchronous dynamic imports for heavy dependencies (`jspdf`, `html2canvas`) to guarantee a lightweight initial bundle size.
- **Data Persistence**: Form state is lazily initialized and automatically preserved via `localStorage`.
- **Amortization Schedule**: Generates a complete mathematical breakdown of the loan, toggleable between Yearly and Monthly views.
- **PDF Export**: Users can instantly download their generated amortization schedule as a styled PDF.
- **Data Visualization**: Implements `Chart.js` for an intuitive doughnut chart breakdown of Principal vs. Interest.
- **Dark/Light Mode**: Full custom theme support adhering to WCAG accessibility contrast standards.
- **Fluid Animations**: Uses `framer-motion` for smooth, staggered UI transitions.
- **Robust Validation**: Visual error handling and strict mathematical safeguards against edge-cases (like `0%` interest rate division errors).

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Data Visualization**: [Chart.js](https://www.chartjs.org/) + `react-chartjs-2`
- **PDF Generation**: `jspdf` + `html2canvas` (Code-split / Lazy Loaded)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🏗️ Local Development

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd emi-calculator
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🧠 Architectural Highlights

### Bundle Optimization
To ensure maximum performance and maintain a high Core Web Vitals score, the PDF generation libraries (`jspdf` and `html2canvas`) are strictly code-split. They are dynamically imported *only* when the user clicks the "Download PDF" button. This prevents the browser from processing hundreds of kilobytes of unnecessary JavaScript during the initial page load.

### State Management & Separation of Concerns
Application state is managed via a dedicated custom hook (`useEmiCalculator`), strictly separating the complex business/mathematical logic from the presentation layer. Furthermore, lazy initialization (`useState(() => localStorage...)`) prevents unnecessary `localStorage` parsing on every render cycle.

---
*Designed & Developed by [Sayed Shahloob P](mailto:sayedshahloobpofficial@gmail.com)*
