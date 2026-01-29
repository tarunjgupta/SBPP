'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, TrendingUp, ArrowRight } from 'lucide-react';

interface DealCardProps {
  deal: any;
  index: number;
}

export default function DealCard({ deal, index }: DealCardProps) {
  const isLocked = deal.accessLevel === 'locked';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -5 }}
      data-testid={`deal-card-${deal._id}`}
    >
      <Link href={`/deals/${deal._id}`}>
        <div className="card p-6 h-full flex flex-col hover:border-primary border border-transparent transition-all duration-200 relative overflow-hidden group">
          {/* Locked Badge */}
          {isLocked && (
            <div className="absolute top-4 right-4 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Locked
            </div>
          )}

          {/* Category Badge */}
          <div className="inline-flex items-center text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-4 self-start">
            {deal.category}
          </div>

          {/* Partner */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-text-primary mb-1 group-hover:text-primary transition-colors duration-200">
              {deal.partner.name}
            </h3>
          </div>

          {/* Title */}
          <h4 className="text-lg font-semibold text-text-primary mb-3">
            {deal.title}
          </h4>

          {/* Short Description */}
          <p className="text-text-secondary text-sm mb-4 flex-grow line-clamp-3">
            {deal.shortDescription}
          </p>

          {/* Pricing */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-green-600">
              {deal.discountValue}
            </span>
            {deal.originalPrice && (
              <span className="text-sm text-text-secondary line-through">
                {deal.originalPrice}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <TrendingUp className="w-4 h-4" />
              {deal.claimCount || 0} claimed
            </div>
            <div className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all duration-200">
              View Deal
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Locked Overlay */}
          {isLocked && (
            <div className="absolute inset-0 bg-gradient-to-t from-amber-50/50 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}