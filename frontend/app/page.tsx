'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Shield, Zap, ArrowRight, Check } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Exclusive Deals',
      description: 'Access premium SaaS tools at startup-friendly prices',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Save Up to 90%',
      description: 'Massive discounts on the tools you need to grow',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Verified Partners',
      description: 'All deals from trusted enterprise partners',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant Access',
      description: 'Claim deals instantly with company email verification',
    },
  ];

  const stats = [
    { value: '100+', label: 'SaaS Deals' },
    { value: '$500K+', label: 'Total Savings' },
    { value: '5K+', label: 'Startups Helped' },
    { value: '50+', label: 'Partner Companies' },
  ];

  const categories = [
    'Development Tools',
    'Marketing',
    'Design',
    'Analytics',
    'Cloud Services',
    'Productivity',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <Sparkles className="w-7 h-7" />
              StartupHub
            </motion.div>
          </Link>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <Link
              href="/deals"
              className="text-text-secondary hover:text-primary transition-colors duration-200"
            >
              Browse Deals
            </Link>
            <Link
              href="/login"
              className="text-text-secondary hover:text-primary transition-colors duration-200"
            >
              Login
            </Link>
            <Link href="/register" className="btn-primary">
              Get Started
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Trusted by 5,000+ Startups
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Premium SaaS Tools,{' '}
              <span className="text-primary">Startup Prices</span>
            </h1>
            
            <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
              Access exclusive discounts on the best SaaS tools. Save up to 90% on development, marketing, design, and analytics platforms.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/register"
                className="btn-primary flex items-center gap-2 text-lg px-8 py-4"
              >
                Start Saving Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/deals"
                className="btn-secondary flex items-center gap-2 text-lg px-8 py-4"
              >
                Browse Deals
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-text-secondary">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
              Why Startups Choose Us
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Everything you need to access the best deals on premium SaaS tools
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="card p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 text-primary rounded-xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
              Explore by Category
            </h2>
            <p className="text-xl text-text-secondary">
              Find the perfect deals for your startup needs
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={`/deals?category=${encodeURIComponent(category)}`}
                  className="inline-block px-6 py-3 bg-surface hover:bg-primary hover:text-white text-text-primary font-medium rounded-lg transition-all duration-200 border border-gray-200 hover:border-primary"
                >
                  {category}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary to-secondary">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Start Saving?
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Join thousands of startups already saving on premium SaaS tools
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="bg-white text-primary hover:bg-gray-100 font-medium px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-2 text-lg"
            >
              Create Free Account
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 text-2xl font-bold mb-4">
            <Sparkles className="w-6 h-6" />
            StartupHub
          </div>
          <p className="text-gray-400 mb-6">
            Helping startups access premium SaaS tools at affordable prices
          </p>
          <div className="text-gray-500 text-sm">
            © 2025 StartupHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}