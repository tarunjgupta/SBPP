'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Lock,
  Check,
  ArrowLeft,
  ExternalLink,
  AlertCircle,
  ShieldCheck,
  Calendar,
  TrendingUp,
} from 'lucide-react';
import api from '@/lib/api';
import { getUser, getAuthToken } from '@/lib/utils';

export default function DealDetailPage() {
  const router = useRouter();
  const params = useParams();
  const dealId = params.id as string;

  const [deal, setDeal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [companyEmail, setCompanyEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = getUser();
    setUser(userData);
    if (userData?.companyEmail) {
      setCompanyEmail(userData.companyEmail);
    }
    fetchDeal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dealId]);

  const fetchDeal = async () => {
    try {
      setLoading(true);
      const response = await api.getDealById(dealId);
      setDeal(response.data.data.deal);
    } catch (error) {
      console.error('Error fetching deal:', error);
      setError('Failed to load deal details');
    } finally {
      setLoading(false);
    }
  };

  const handleClaim = async () => {
    if (!getAuthToken()) {
      router.push('/login');
      return;
    }

    setError('');
    setSuccess('');
    setClaiming(true);

    try {
      const claimData: any = { dealId };

      if (deal.accessLevel === 'locked' && deal.requirements?.companyEmailRequired) {
        if (!companyEmail) {
          setError('Company email is required for this locked deal');
          setClaiming(false);
          return;
        }
        claimData.companyEmail = companyEmail;
      }

      const response = await api.claimDeal(claimData);

      if (response.success) {
        setSuccess(response.message);
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to claim deal');
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading deal details...</p>
        </div>
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Deal not found</h2>
          <Link href="/deals" className="btn-primary">
            Back to Deals
          </Link>
        </div>
      </div>
    );
  }

  const isLocked = deal.accessLevel === 'locked';

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
            <Sparkles className="w-7 h-7" />
            StartupHub
          </Link>
          <div className="flex items-center gap-4">
            {user ? (
              <Link
                href="/dashboard"
                className="text-text-secondary hover:text-primary transition-colors duration-200"
              >
                Dashboard
              </Link>
            ) : (
              <Link href="/login" className="btn-primary">
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/deals"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Deals
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Header */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {deal.category}
                    </span>
                    {isLocked && (
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                        <Lock className="w-3 h-3" />
                        Verification Required
                      </span>
                    )}
                  </div>
                  <h1 className="text-4xl font-bold text-text-primary mb-2">
                    {deal.title}
                  </h1>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <span>by</span>
                    <span className="font-semibold text-primary">{deal.partner.name}</span>
                    {deal.partner.website && (
                      <a
                        href={deal.partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm hover:text-primary transition-colors duration-200"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-gray-100">
                <div className="text-4xl font-bold text-green-600">{deal.discountValue}</div>
                {deal.originalPrice && (
                  <>
                    <div className="text-xl text-text-secondary line-through">
                      {deal.originalPrice}
                    </div>
                    {deal.discountedPrice && (
                      <div className="text-2xl font-semibold text-text-primary">
                        → {deal.discountedPrice}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Description */}
              <div className="prose max-w-none">
                <p className="text-text-secondary text-lg leading-relaxed">
                  {deal.description}
                </p>
              </div>
            </div>

            {/* Features */}
            {deal.features && deal.features.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6">What's Included</h2>
                <div className="grid gap-4">
                  {deal.features.map((feature: string, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-text-secondary">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Eligibility */}
            {deal.eligibilityCriteria && (
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-text-primary mb-2">
                      Eligibility Criteria
                    </h3>
                    <p className="text-text-secondary">{deal.eligibilityCriteria}</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h3 className="text-xl font-bold text-text-primary mb-6">Claim This Deal</h3>

              {/* Stats */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                <div className="flex items-center gap-3 text-text-secondary">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span>{deal.claimCount || 0} startups claimed</span>
                </div>
                {deal.validUntil && (
                  <div className="flex items-center gap-3 text-text-secondary">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>
                      Valid until {new Date(deal.validUntil).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>

              {/* Claim Form */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2"
                  data-testid="claim-error-message"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{error}</span>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2"
                  data-testid="claim-success-message"
                >
                  <Check className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{success}</span>
                </motion.div>
              )}

              {isLocked && deal.requirements?.companyEmailRequired && (
                <div className="mb-4">
                  <label
                    htmlFor="companyEmail"
                    className="block text-sm font-medium text-text-primary mb-2"
                  >
                    Company Email *
                  </label>
                  <input
                    id="companyEmail"
                    type="email"
                    required
                    value={companyEmail}
                    onChange={(e) => setCompanyEmail(e.target.value)}
                    placeholder="you@yourstartup.com"
                    className="input"
                    data-testid="claim-company-email-input"
                  />
                  <p className="text-xs text-text-secondary mt-1">
                    Use your company domain for instant verification
                  </p>
                </div>
              )}

              <motion.button
                onClick={handleClaim}
                disabled={claiming}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="claim-deal-button"
              >
                {claiming ? 'Claiming...' : 'Claim This Deal'}
              </motion.button>

              {!user && (
                <p className="text-xs text-text-secondary text-center mt-4">
                  You'll need to login to claim this deal
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
