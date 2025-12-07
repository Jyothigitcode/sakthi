import React from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import FinanceOverview from '@/components/dashboard/FinanceOverview';
import HealthScore from '@/components/dashboard/HealthScore';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import SavingsGoals from '@/components/dashboard/SavingsGoals';
import QuickActions from '@/components/dashboard/QuickActions';
import DailyTip from '@/components/dashboard/DailyTip';

const Dashboard: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 animate-slide-up">
            <h1 className="font-display text-3xl font-bold mb-2">
              {t('dashboard.welcome')}, <span className="text-gradient">Lakshmi</span> 👋
            </h1>
            <p className="text-muted-foreground">
              Here's your financial overview for this month
            </p>
          </div>

          {/* Daily Tip */}
          <div className="mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <DailyTip />
          </div>

          {/* Stats Overview */}
          <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <FinanceOverview />
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Transactions & Goals */}
            <div className="lg:col-span-2 space-y-6">
              <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <RecentTransactions />
              </div>
              <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <SavingsGoals />
              </div>
            </div>

            {/* Right Column - Score & Actions */}
            <div className="space-y-6">
              <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <HealthScore />
              </div>
              <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <QuickActions />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
