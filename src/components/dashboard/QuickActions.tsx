import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFinance } from '@/contexts/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Minus, Mic } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const expenseCategories = ['food', 'transport', 'utilities', 'health', 'education', 'shopping', 'entertainment'];
const incomeCategories = ['job', 'business', 'skills', 'govt'];

const QuickActions: React.FC = () => {
  const { t } = useLanguage();
  const { addTransaction } = useFinance();
  const { toast } = useToast();
  
  const [expenseOpen, setExpenseOpen] = useState(false);
  const [incomeOpen, setIncomeOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleAddExpense = () => {
    if (!amount || !category) return;
    
    addTransaction({
      type: 'expense',
      amount: parseFloat(amount),
      category,
      description: description || t(`category.${category}`),
      date: new Date(),
    });
    
    toast({
      title: 'Expense Added! 📝',
      description: `${t('common.currency')}${amount} for ${t(`category.${category}`)}`,
    });
    
    resetForm();
    setExpenseOpen(false);
  };

  const handleAddIncome = () => {
    if (!amount || !category) return;
    
    addTransaction({
      type: 'income',
      amount: parseFloat(amount),
      category,
      description: description || t(`category.${category}`),
      date: new Date(),
    });
    
    toast({
      title: 'Income Added! 💰',
      description: `${t('common.currency')}${amount} from ${t(`category.${category}`)}`,
    });
    
    resetForm();
    setIncomeOpen(false);
  };

  const resetForm = () => {
    setAmount('');
    setCategory('');
    setDescription('');
  };

  const simulateVoiceInput = () => {
    setIsListening(true);
    setTimeout(() => {
      setAmount('200');
      setCategory('food');
      setDescription('Vegetables');
      setIsListening(false);
      toast({
        title: 'Voice Input Received! 🎙️',
        description: '"200 vegetables" - Ready to add',
      });
    }, 1500);
  };

  return (
    <Card className="border-0 shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-display">{t('dashboard.quickActions')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Add Expense */}
        <Dialog open={expenseOpen} onOpenChange={setExpenseOpen}>
          <DialogTrigger asChild>
            <Button className="w-full gradient-warm text-primary-foreground gap-2" size="lg">
              <Minus className="h-5 w-5" />
              {t('dashboard.addExpense')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">{t('dashboard.addExpense')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Amount ({t('common.currency')})</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={simulateVoiceInput}
                    className={isListening ? 'animate-pulse bg-destructive/10' : ''}
                  >
                    <Mic className={`h-4 w-4 ${isListening ? 'text-destructive' : ''}`} />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {expenseCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {t(`category.${cat}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Description (Optional)</Label>
                <Input
                  placeholder="What was this for?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <Button className="w-full gradient-primary" onClick={handleAddExpense}>
                {t('common.add')} {t('nav.expenses')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add Income */}
        <Dialog open={incomeOpen} onOpenChange={setIncomeOpen}>
          <DialogTrigger asChild>
            <Button className="w-full gradient-success text-primary-foreground gap-2" size="lg">
              <Plus className="h-5 w-5" />
              {t('dashboard.addIncome')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">{t('dashboard.addIncome')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Amount ({t('common.currency')})</Label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Source</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select source" />
                  </SelectTrigger>
                  <SelectContent>
                    {incomeCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {t(`category.${cat}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Description (Optional)</Label>
                <Input
                  placeholder="Income details"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <Button className="w-full gradient-success" onClick={handleAddIncome}>
                {t('common.add')} {t('nav.income')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default QuickActions;
