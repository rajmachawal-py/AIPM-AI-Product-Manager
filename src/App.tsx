import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lightbulb, 
  Target, 
  Layers, 
  Cpu, 
  Milestone, 
  AlertTriangle, 
  Send, 
  Loader2,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  Clock
} from 'lucide-react';
import { generatePRD, PRDResponse } from './services/gemini';
import { PRDSection } from './components/PRDSection';
import { HistorySidebar, HistoryItem } from './components/HistorySidebar';

export default function App() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [prd, setPrd] = useState<PRDResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    const savedHistory = localStorage.getItem('prd_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('prd_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleSelectItem = (item: HistoryItem) => {
    setPrd(item.prd);
    setIdea(item.idea);
    setIsHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      setHistory([]);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const result = await generatePRD(idea);
      setPrd(result);
      
      // Add to history
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substring(2, 15),
        timestamp: Date.now(),
        idea: idea,
        prd: result
      };
      setHistory(prev => [newItem, ...prev]);
    } catch (err) {
      console.error(err);
      setError('Failed to generate PRD. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-black/5 dark:border-white/5">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight font-display">AIPM</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 dark:text-zinc-400 relative"
              aria-label="View history"
            >
              <Clock className="w-5 h-5" />
              {history.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white dark:border-zinc-900" />
              )}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 dark:text-zinc-400"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="text-xs font-medium text-zinc-400 uppercase tracking-widest hidden sm:block">
              AI Product Manager
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero / Input Section */}
        <section className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-zinc-900 dark:text-zinc-100 font-display">
              Turn your raw idea into a <br />
              <span className="text-indigo-600 dark:text-indigo-400">structured roadmap.</span>
            </h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto mb-10">
              Enter your project idea or problem statement. Our AI Product Manager will help you define the vision, MVP, and technical strategy.
            </p>

            <form onSubmit={handleGenerate} className="max-w-2xl mx-auto relative">
              <div className="relative group">
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="e.g., A mobile app that uses AI to help people track their carbon footprint based on grocery receipts..."
                  className="w-full h-32 p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-black/10 dark:border-white/10 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !idea.trim()}
                  className="absolute bottom-4 right-4 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:bg-zinc-300 dark:disabled:bg-zinc-800 text-white px-6 py-2 rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-indigo-200 dark:shadow-none active:scale-95"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Generate PRD
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </section>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-2xl mx-auto mb-8"
            >
              <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PRD Output */}
        <AnimatePresence>
          {prd && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <PRDSection
                title="Product Vision & Strategy"
                content={prd.vision}
                icon={Target}
                delay={0.1}
                className="md:col-span-2"
              />
              <PRDSection
                title="Core Feature Set (MVP)"
                content={prd.mvp}
                icon={Layers}
                delay={0.2}
              />
              <PRDSection
                title="Technical Implementation"
                content={prd.technical}
                icon={Cpu}
                delay={0.3}
              />
              <PRDSection
                title="Roadmap & Prioritization"
                content={prd.roadmap}
                icon={Milestone}
                delay={0.4}
                className="md:col-span-2"
              />
              <PRDSection
                title="Critical Feedback"
                content={prd.feedback}
                icon={AlertTriangle}
                delay={0.5}
                className="md:col-span-2 border-red-100 dark:border-red-900/30 bg-red-50/30 dark:bg-red-900/10"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State / Placeholder */}
        {!prd && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-40 dark:opacity-20 grayscale pointer-events-none">
            <div className="h-48 bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700" />
            <div className="h-48 bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700" />
            <div className="h-48 bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700" />
          </div>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-black/5 dark:border-white/5 text-center">
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          Built with Gemini 3.1 Pro • Expert AI Product Management
        </p>
      </footer>

      <HistorySidebar
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectItem={handleSelectItem}
        onDeleteItem={handleDeleteItem}
        onClearHistory={handleClearHistory}
      />
    </div>
  );
}
