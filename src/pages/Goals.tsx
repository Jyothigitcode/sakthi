import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFinance } from '@/contexts/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Goals: React.FC = () => {
  const { t } = useLanguage();
  const { savingsGoals, updateSavingsGoal, addSavingsGoal, getTotalSavings } = useFinance();
  const { toast } = useToast();
  
  const [addAmount, setAddAmount] = useState('');
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [newGoalOpen, setNewGoalOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({ name: '', target: '', icon: '🎯' });

  const handleAddToGoal = (goalId: string) => {
    if (!addAmount) return;
    
    updateSavingsGoal(goalId, parseFloat(addAmount));
    toast({
      title: 'Added to Goal! 🎯',
      description: `${t('common.currency')}${addAmount} added successfully`,
    });
    setAddAmount('');
    setSelectedGoal(null);
  };

  const handleCreateGoal = () => {
    if (!newGoal.name || !newGoal.target) return;
    
    addSavingsGoal({
      name: newGoal.name,
      targetAmount: parseFloat(newGoal.target),
      currentAmount: 0,
      icon: newGoal.icon,
      color: 'primary',
    });
    
    toast({
      title: 'Goal Created! ✨',
      description: `${newGoal.name} goal is ready`,
    });
    
    setNewGoal({ name: '', target: '', icon: '🎯' });
    setNewGoalOpen(false);
  };

  const goalIcons = ['🎯', '💛', '📚', '🏥', '💼', '🏠', '✈️', '👗', '💍', '🎓'];

  return (
    <Layout>
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 animate-slide-up">
            <div>
              <h1 className="font-display text-3xl font-bold mb-2">
                {t('nav.goals')} 🎯
              </h1>
              <p className="text-muted-foreground">
                Set and achieve your financial dreams
              </p>
            </div>
            
            <Dialog open={newGoalOpen} onOpenChange={setNewGoalOpen}>
              <DialogTrigger asChild>
                <Button className="gradient-primary gap-2">
                  <Plus className="h-4 w-4" />
                  New Goal
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="font-display">Create New Goal</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Goal Name</Label>
                    <Input
                      placeholder="e.g., Gold Savings"
                      value={newGoal.name}
                      onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Target Amount ({t('common.currency')})</Label>
                    <Input
                      type="number"
                      placeholder="50000"
                      value={newGoal.target}
                      onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Icon</Label>
                    <div className="flex flex-wrap gap-2">
                      {goalIcons.map((icon) => (
                        <Button
                          key={icon}
                          variant={newGoal.icon === icon ? 'default' : 'outline'}
                          size="icon"
                          onClick={() => setNewGoal({ ...newGoal, icon })}
                        >
                          {icon}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full gradient-primary" onClick={handleCreateGoal}>
                    Create Goal
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Total Savings */}
          <Card className="mb-6 border-0 gradient-gold text-foreground shadow-glow animate-slide-up">
            <CardContent className="p-6">
              <p className="text-sm opacity-80 mb-1">{t('dashboard.savings')}</p>
              <p className="text-4xl font-bold font-display">
                {t('common.currency')}{getTotalSavings().toLocaleString('en-IN')}
              </p>
            </CardContent>
          </Card>

          {/* Goals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savingsGoals.map((goal, index) => {
              const progress = Math.round((goal.currentAmount / goal.targetAmount) * 100);
              const isComplete = progress >= 100;
              
              return (
                <Card 
                  key={goal.id} 
                  className={`border-0 shadow-card overflow-hidden animate-slide-up ${isComplete ? 'ring-2 ring-success' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                          {goal.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg font-display">{goal.name}</CardTitle>
                          {isComplete && (
                            <span className="text-xs text-success font-medium">🎉 Goal Achieved!</span>
                          )}
                        </div>
                      </div>
                      <span className={`text-2xl font-bold ${isComplete ? 'text-success' : 'text-primary'}`}>
                        {progress}%
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Progress value={progress} className="h-3 mb-4" />
                    
                    <div className="flex justify-between text-sm mb-4">
                      <span className="text-muted-foreground">Saved</span>
                      <span className="font-semibold">
                        {t('common.currency')}{goal.currentAmount.toLocaleString('en-IN')} / {t('common.currency')}{goal.targetAmount.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {!isComplete && (
                      <div className="flex gap-2">
                        {selectedGoal === goal.id ? (
                          <>
                            <Input
                              type="number"
                              placeholder="Amount"
                              value={addAmount}
                              onChange={(e) => setAddAmount(e.target.value)}
                              className="flex-1"
                            />
                            <Button onClick={() => handleAddToGoal(goal.id)} className="gradient-primary">
                              Add
                            </Button>
                            <Button variant="outline" onClick={() => setSelectedGoal(null)}>
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <Button 
                            className="w-full gradient-success gap-2" 
                            onClick={() => setSelectedGoal(goal.id)}
                          >
                            <Plus className="h-4 w-4" />
                            Add Money
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Goals;
