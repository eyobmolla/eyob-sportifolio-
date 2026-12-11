import { motion } from 'motion/react';

export default function PortfolioHome() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="flex min-h-[100dvh] w-full items-center justify-center bg-[#030307] px-6 text-zinc-100"
    >
      {/* Hero, About, Skills, Projects, Contact, Terminal, and Footer sections will be added in future phases */}
      <h1 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
        Portfolio Home
      </h1>
    </motion.main>
  );
}
