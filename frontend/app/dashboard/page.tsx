'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Sparkles,
  User,
  Mail,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  LogOut,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import api from '@/lib/api';
import { getUser, removeAuthToken, getAuthToken } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [claims, setClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getAuthToken()) {
      router.push('/login');
      return;
    }

    const userData = getUser();
    setUser(userData);
    fetchClaims();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchClaims = async () => {
    try {
      setLoading(true);
      const response = await api.getClaims();
      setClaims(response.data.data.claims);
    } catch (error) {
      console.error('Error fetching claims:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    removeAuthToken();
    router.push('/login');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-amber-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      approved: 'bg-green-100 text-green-800',
      pending: 'bg-amber-100 text-amber-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading dashboard...</p>
        </div>
      </div>
    );
  }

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
            <Link
              href="/deals"
              className="text-text-secondary hover:text-primary transition-colors duration-200"
            >
              Browse Deals
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors duration-200"
              data-testid="dashboard-logout-button"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-2">
            My Dashboard
          </h1>
          <p className="text-xl text-text-secondary">
            Manage your profile and track claimed deals
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* User Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-sm p-8 sticky top-24" data-testid="user-profile-card">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-text-primary mb-1">{user?.name}</h2>
                <p className="text-text-secondary text-sm">{user?.email}</p>
              </div>

              <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                {user?.companyName && (
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-text-secondary" />
                    <div>
                      <div className="text-xs text-text-secondary">Company</div>
                      <div className="text-sm font-medium text-text-primary">
                        {user.companyName}
                      </div>
                    </div>
                  </div>
                )}

                {user?.companyEmail && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-text-secondary" />
                    <div>
                      <div className="text-xs text-text-secondary">Company Email</div>
                      <div className="text-sm font-medium text-text-primary">
                        {user.companyEmail}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-text-secondary" />
                  <div>
                    <div className="text-xs text-text-secondary">Verification Status</div>
                    <div className="text-sm font-medium">
                      {user?.isVerified ? (
                        <span className="text-green-600 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          Verified
                        </span>
                      ) : (
                        <span className="text-amber-600 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          Not Verified
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {!user?.isVerified && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-amber-800">
                    <strong>Tip:</strong> Add a company email to unlock exclusive locked deals!
                  </p>
                </div>
              )}

              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">
                  {claims.length}
                </div>
                <div className="text-text-secondary text-sm">Total Claims</div>
              </div>
            </div>
          </motion.div>

          {/* Claims List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-text-primary">My Claimed Deals</h2>
                <Link href="/deals" className="btn-primary">
                  Browse More Deals
                </Link>
              </div>

              {claims.length > 0 ? (
                <div className="space-y-4" data-testid="claims-list">
                  {claims.map((claim, index) => (
                    <motion.div
                      key={claim._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border border-gray-200 rounded-xl p-6 hover:border-primary transition-all duration-200"
                      data-testid={`claim-item-${claim._id}`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-text-primary">
                              {claim.deal?.title}
                            </h3>
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full ${getStatusBadge(claim.status)}`}
                            >
                              {getStatusIcon(claim.status)}
                              {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                            </span>
                          </div>
                          <p className="text-text-secondary text-sm mb-2">
                            {claim.deal?.shortDescription}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-text-secondary">
                            <span>Claimed {new Date(claim.claimedAt).toLocaleDateString()}</span>
                            <span className="flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              {claim.deal?.category}
                            </span>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <div className="text-2xl font-bold text-green-600">
                            {claim.deal?.discountValue}
                          </div>
                        </div>
                      </div>

                      {claim.status === 'pending' && (
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                          Your claim is under review. We'll notify you once it's approved.
                        </div>
                      )}

                      {claim.status === 'approved' && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800 flex items-center justify-between">
                          <span>✓ Approved! Check your email for redemption details.</span>
                          {claim.deal?.partner?.website && (
                            <a
                              href={claim.deal.partner.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-green-700 font-medium hover:underline"
                            >
                              Visit Partner →
                            </a>
                          )}
                        </div>
                      )}

                      {claim.status === 'rejected' && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-800">
                          Unfortunately, your claim was not approved. Please contact support for more details.
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                  data-testid="no-claims-message"
                >
                  <div className="text-6xl mb-4">📦</div>
                  <h3 className="text-2xl font-semibold text-text-primary mb-2">
                    No claims yet
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Start browsing exclusive deals and claim your first discount!
                  </p>
                  <Link href="/deals" className="btn-primary">
                    Browse Deals
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
