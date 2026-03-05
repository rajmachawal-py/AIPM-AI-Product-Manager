import React from 'react';
import Markdown from 'react-markdown';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PRDSectionProps {
  title: string;
  content: string;
  icon: LucideIcon;
  delay?: number;
  className?: string;
}

export function PRDSection({ title, content, icon: Icon, delay = 0, className }: PRDSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-black/5 dark:border-white/10 hover:shadow-md transition-shadow",
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
          <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 tracking-tight font-display">{title}</h3>
      </div>
      <div className="prose prose-zinc prose-sm max-w-none prose-headings:font-semibold prose-headings:text-zinc-900 dark:prose-headings:text-zinc-100 prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-li:text-zinc-600 dark:prose-li:text-zinc-400 prose-table:border prose-table:border-zinc-200 dark:prose-table:border-zinc-800 prose-th:bg-zinc-50 dark:prose-th:bg-zinc-900/50 prose-th:p-2 prose-td:p-2">
        <Markdown>{content}</Markdown>
      </div>
    </motion.div>
  );
}
