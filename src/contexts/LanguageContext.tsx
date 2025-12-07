import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'te';

interface Translations {
  [key: string]: {
    en: string;
    te: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': { en: 'Home', te: 'హోమ్' },
  'nav.dashboard': { en: 'Dashboard', te: 'డాష్‌బోర్డ్' },
  'nav.expenses': { en: 'Expenses', te: 'ఖర్చులు' },
  'nav.income': { en: 'Income', te: 'ఆదాయం' },
  'nav.savings': { en: 'Savings', te: 'పొదుపు' },
  'nav.goals': { en: 'Goals', te: 'లక్ష్యాలు' },
  
  // Hero Section
  'hero.title': { en: 'Financial Empowerment for Every Woman', te: 'ప్రతి మహిళకు ఆర్థిక సాధికారత' },
  'hero.subtitle': { en: 'Take control of your money, build savings, and grow financially independent with Sakthi Finance', te: 'శక్తి ఫైనాన్స్‌తో మీ డబ్బును నియంత్రించుకోండి, పొదుపు చేయండి, ఆర్థికంగా స్వతంత్రంగా ఎదగండి' },
  'hero.cta': { en: 'Start Your Journey', te: 'మీ ప్రయాణాన్ని ప్రారంభించండి' },
  'hero.secondary': { en: 'Learn More', te: 'మరింత తెలుసుకోండి' },
  
  // Features
  'features.title': { en: 'Empower Your Finances', te: 'మీ ఆర్థిక వ్యవస్థను బలోపేతం చేయండి' },
  'features.expense': { en: 'Expense Tracking', te: 'ఖర్చుల ట్రాకింగ్' },
  'features.expenseDesc': { en: 'Track daily, weekly & monthly expenses with smart insights', te: 'తెలివైన అంతర్దృష్టులతో రోజువారీ, వారపు & నెలవారీ ఖర్చులను ట్రాక్ చేయండి' },
  'features.income': { en: 'Income Management', te: 'ఆదాయ నిర్వహణ' },
  'features.incomeDesc': { en: 'Manage multiple income sources - job, skills, business', te: 'బహుళ ఆదాయ వనరులను నిర్వహించండి - ఉద్యోగం, నైపుణ్యాలు, వ్యాపారం' },
  'features.goals': { en: 'Goal Savings', te: 'లక్ష్య పొదుపు' },
  'features.goalsDesc': { en: 'Set and achieve financial goals - gold, education, emergency', te: 'ఆర్థిక లక్ష్యాలను సెట్ చేసి సాధించండి - బంగారం, విద్య, అత్యవసరం' },
  'features.security': { en: 'Sakthi Suraksha', te: 'శక్తి సురక్ష' },
  'features.securityDesc': { en: 'Secure vault for private savings with PIN protection', te: 'PIN రక్షణతో ప్రైవేట్ పొదుపు కోసం సురక్షితమైన ఖజానా' },
  
  // Dashboard
  'dashboard.welcome': { en: 'Welcome back', te: 'తిరిగి స్వాగతం' },
  'dashboard.balance': { en: 'Total Balance', te: 'మొత్తం బ్యాలెన్స్' },
  'dashboard.income': { en: 'This Month Income', te: 'ఈ నెల ఆదాయం' },
  'dashboard.expense': { en: 'This Month Expenses', te: 'ఈ నెల ఖర్చులు' },
  'dashboard.savings': { en: 'Total Savings', te: 'మొత్తం పొదుపు' },
  'dashboard.healthScore': { en: 'Financial Health Score', te: 'ఆర్థిక ఆరోగ్య స్కోర్' },
  'dashboard.recentTransactions': { en: 'Recent Transactions', te: 'ఇటీవలి లావాదేవీలు' },
  'dashboard.quickActions': { en: 'Quick Actions', te: 'శీఘ్ర చర్యలు' },
  'dashboard.addExpense': { en: 'Add Expense', te: 'ఖర్చు జోడించండి' },
  'dashboard.addIncome': { en: 'Add Income', te: 'ఆదాయం జోడించండి' },
  
  // Common
  'common.currency': { en: '₹', te: '₹' },
  'common.save': { en: 'Save', te: 'సేవ్ చేయండి' },
  'common.cancel': { en: 'Cancel', te: 'రద్దు చేయండి' },
  'common.add': { en: 'Add', te: 'జోడించు' },
  'common.edit': { en: 'Edit', te: 'సవరించు' },
  'common.delete': { en: 'Delete', te: 'తొలగించు' },
  'common.today': { en: 'Today', te: 'ఈ రోజు' },
  'common.thisWeek': { en: 'This Week', te: 'ఈ వారం' },
  'common.thisMonth': { en: 'This Month', te: 'ఈ నెల' },
  
  // Motivation
  'motivation.quote1': { en: 'Every rupee saved is a step towards independence.', te: 'సేవ్ చేసిన ప్రతి రూపాయి స్వాతంత్ర్యం వైపు ఒక అడుగు.' },
  'motivation.quote2': { en: 'Your financial strength is your family\'s strength.', te: 'మీ ఆర్థిక శక్తి మీ కుటుంబం యొక్క బలం.' },
  'motivation.quote3': { en: 'Smart spending today, secure tomorrow.', te: 'నేటి తెలివైన ఖర్చు, రేపటి భద్రత.' },
  
  // Categories
  'category.food': { en: 'Food & Groceries', te: 'ఆహారం & సరుకులు' },
  'category.transport': { en: 'Transport', te: 'రవాణా' },
  'category.utilities': { en: 'Utilities', te: 'యుటిలిటీలు' },
  'category.health': { en: 'Health', te: 'ఆరోగ్యం' },
  'category.education': { en: 'Education', te: 'విద్య' },
  'category.shopping': { en: 'Shopping', te: 'షాపింగ్' },
  'category.entertainment': { en: 'Entertainment', te: 'వినోదం' },
  'category.savings': { en: 'Savings', te: 'పొదుపు' },
  'category.job': { en: 'Job Salary', te: 'ఉద్యోగ జీతం' },
  'category.business': { en: 'Business', te: 'వ్యాపారం' },
  'category.skills': { en: 'Skill Income', te: 'నైపుణ్య ఆదాయం' },
  'category.govt': { en: 'Govt. Benefits', te: 'ప్రభుత్వ ప్రయోజనాలు' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
