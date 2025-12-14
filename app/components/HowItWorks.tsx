'use client';

import { motion } from 'framer-motion';
import Card from './Card';

const steps = [
  {
    number: '01',
    title: 'Upload Mammogram',
    description: 'Healthcare providers upload mammogram images through our secure platform. Supports DICOM and standard image formats.',
    icon: '📤',
  },
  {
    number: '02',
    title: 'AI Analysis',
    description: 'Our advanced neural networks analyze the images, detecting patterns and anomalies that may indicate breast cancer.',
    icon: '🤖',
  },
  {
    number: '03',
    title: 'Processing',
    description: 'Multiple AI models work together to cross-validate findings, ensuring the highest accuracy and reliability.',
    icon: '⚙️',
  },
  {
    number: '04',
    title: 'Results & Report',
    description: 'Receive detailed reports with visual annotations, risk assessments, and recommendations within seconds.',
    icon: '📋',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            How It Works
          </h2>
          <p className="text-xl text-gray-600">
            A simple, efficient process powered by advanced artificial intelligence
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-300 via-pink-500 to-pink-300" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                <Card className="relative z-10 text-center">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <div className="text-4xl font-bold text-pink-500">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
