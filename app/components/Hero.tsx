'use client';

import { motion } from 'framer-motion';
import Button from './Button';
import AIVisualization from './AIVisualization';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-br from-pink-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-4 px-4 py-2 bg-pink-100 rounded-full text-pink-600 text-sm font-semibold"
            >
              AI-Powered Early Detection
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent leading-tight"
            >
              Advanced AI Breast Cancer Detection
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed"
            >
              Leveraging cutting-edge artificial intelligence to provide accurate, 
              early-stage breast cancer detection with unmatched precision and speed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="primary" size="lg" href="#demo">
                Try Demo
              </Button>
              <Button variant="outline" size="lg" href="#features">
                Learn More
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-12 flex flex-wrap gap-8 text-sm text-gray-600"
            >
              <div>
                <div className="text-3xl font-bold text-pink-600">99.2%</div>
                <div>Accuracy Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-600">&lt;30s</div>
                <div>Detection Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-600">10K+</div>
                <div>Cases Analyzed</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-full"
          >
            <AIVisualization />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
