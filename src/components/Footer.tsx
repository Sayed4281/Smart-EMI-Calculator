/**
 * Global Footer Component
 * 
 * Displays the developer attribution and portfolio link at the bottom of the app.
 * Utilizes Tailwind styling to adapt to both light and dark themes.
 */
export function Footer() {
  return (
    <footer className="w-full mt-12 mb-8 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center gap-2 text-center text-slate-600 dark:text-slate-400 text-sm">
      <div className="flex flex-col sm:flex-row gap-1 sm:gap-6 items-center">
        <p>Name: <span className="font-semibold text-slate-900 dark:text-slate-100">Sayed Shahloob P</span></p>
        <p className="hidden sm:block">•</p>
        <p>Email: <a href="mailto:sayedshahloobpofficial@gmail.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">sayedshahloobpofficial@gmail.com</a></p>
      </div>
      
      <div className="mt-4 flex items-center justify-center">
        <a 
          href="https://digitalheroesco.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-medium text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700"
        >
          [ Built for Digital Heroes ]
        </a>
      </div>
    </footer>
  );
}
