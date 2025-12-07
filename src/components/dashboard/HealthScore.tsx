import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFinance } from '@/contexts/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const HealthScore: React.FC = () => {
  const { t } = useLanguage();
  const { getHealthScore } = useFinance();
  
  const score = getHealthScore();
  
  const getScoreColor = () => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-sakthi-gold';
    if (score >= 40) return 'text-sakthi-orange';
    return 'text-destructive';
  };

  const getScoreLabel = () => {
    if (score >= 80) return 'Excellent! 🌟';
    if (score >= 60) return 'Good 👍';
    if (score >= 40) return 'Fair 💪';
    return 'Needs Attention ⚡';
  };

  const getScoreGradient = () => {
    if (score >= 80) return 'from-success to-sakthi-green';
    if (score >= 60) return 'from-sakthi-gold to-sakthi-orange';
    if (score >= 40) return 'from-sakthi-orange to-sakthi-pink';
    return 'from-destructive to-sakthi-pink';
  };

  return (
    <Card className="border-0 shadow-card overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-display">{t('dashboard.healthScore')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6">
          {/* Circular Progress */}
          <div className="relative w-28 h-28">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                className="text-muted"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
                r="48"
                cx="56"
                cy="56"
              />
              <circle
                className={getScoreColor()}
                strokeWidth="8"
                strokeDasharray={`${score * 3.01} 301`}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="48"
                cx="56"
                cy="56"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-3xl font-bold ${getScoreColor()}`}>{score}</span>
            </div>
          </div>

          {/* Score breakdown */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Status</span>
              <span className={`text-sm font-semibold ${getScoreColor()}`}>{getScoreLabel()}</span>
            </div>
            <Progress value={score} className={`h-2 bg-gradient-to-r ${getScoreGradient()}`} />
            <p className="text-xs text-muted-foreground">
              Based on your income, expenses and savings ratio
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HealthScore;
