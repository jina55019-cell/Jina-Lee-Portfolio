import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function ThankYou() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-light tracking-tight mb-8"
        >
          Thank You
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-text-secondary mb-12 leading-relaxed"
        >
          Your inquiry has been received. Jina Lee will review your details and get back to you within 2-3 business days.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link 
            to="/" 
            className="inline-block bg-text-primary text-white px-10 py-4 rounded-full text-sm tracking-widest uppercase"
          >
            Return Home
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
