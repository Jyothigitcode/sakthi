import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import MotivationSection from '@/components/home/MotivationSection';
import CTASection from '@/components/home/CTASection';

const Index: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      <MotivationSection />
      <CTASection />
      
      {/* Footer */}
      <footer className="py-8 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌸</span>
              <span className="font-display text-lg font-bold text-gradient">Sakthi Finance</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Empowering women with financial independence. Built with 💜
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">© 2024 Sakthi Finance</span>
            </div>
          </div>
        </div>
      </footer>
    </Layout>
  );
};

export default Index;
