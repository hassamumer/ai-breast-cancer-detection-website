'use client';

import { motion } from 'framer-motion';
import Card from './Card';

const features = [
  {
    icon: '🎯',
    title: 'High Accuracy',
    description: 'State-of-the-art AI algorithms achieve 99.2% accuracy in detecting breast cancer at early stages.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Get results in under 30 seconds, significantly faster than traditional diagnostic methods.',
  },
  {
    icon: '🔬',
    title: 'Advanced Analysis',
    description: 'Deep learning models analyze mammograms with precision beyond human capability.',
  },
  {
    icon: '📊',
    title: 'Detailed Reports',
    description: 'Comprehensive reports with visualizations and recommendations for healthcare providers.',
  },
  {
    icon: '🛡️',
    title: 'Secure & Private',
    description: 'HIPAA-compliant infrastructure ensures patient data security and privacy.',
  },
  {
    icon: '🌐',
    title: 'Accessible Anywhere',
    description: 'Cloud-based platform accessible from anywhere, anytime, on any device.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600">
            Cutting-edge technology designed to revolutionize breast cancer detection
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card>
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
