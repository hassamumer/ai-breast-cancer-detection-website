'use client';

import { motion } from 'framer-motion';
import Card from './Card';
import Button from './Button';

export default function Demo() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Try Our Demo
          </h2>
          <p className="text-xl text-gray-600">
            Experience the power of AI-driven breast cancer detection
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="text-center">
                  <div className="text-6xl mb-4">🔬</div>
                  <p className="text-gray-500">
                    Mammogram Image Preview
                  </p>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                AI-Powered Analysis
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-pink-500 mr-2">✓</span>
                  <span>Automatic anomaly detection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-500 mr-2">✓</span>
                  <span>Heat map visualization</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-500 mr-2">✓</span>
                  <span>Confidence scoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-500 mr-2">✓</span>
                  <span>Detailed diagnostic report</span>
                </li>
              </ul>
              <Button variant="primary" size="lg" className="w-full">
                Upload Image to Analyze
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Sample Results
              </h3>
              <div className="space-y-4 mb-6">
                <div className="p-4 bg-green-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-green-800">
                      Normal Tissue
                    </span>
                    <span className="text-green-600">
                      98.5% Confidence
                    </span>
                  </div>
                  <div className="w-full bg-green-200">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.5%' }} />
                  </div>
                </div>

                <div className="p-4 bg-yellow-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-yellow-800">
                      Benign Lesion
                    </span>
                    <span className="text-yellow-600">
                      85.2% Confidence
                    </span>
                  </div>
                  <div className="w-full bg-yellow-200">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '85.2%' }} />
                  </div>
                </div>

                <div className="p-4 bg-red-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-red-800">
                      Potential Malignancy
                    </span>
                    <span className="text-red-600">
                      12.3% Confidence
                    </span>
                  </div>
                  <div className="w-full bg-red-200">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '12.3%' }} />
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50">
                <p className="text-sm text-blue-800">
                  <strong>Recommendation:</strong> Further clinical evaluation recommended for areas 
                  with elevated confidence scores. This AI analysis serves as a diagnostic aid and 
                  should be reviewed by qualified healthcare professionals.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
