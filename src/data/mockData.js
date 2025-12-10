export const portfolioData = [
  { month: 'Jan', value: 5000 },
  { month: 'Feb', value: 5800 },
  { month: 'Mar', value: 6200 },
  { month: 'Apr', value: 7100 },
  { month: 'May', value: 8500 },
  { month: 'Jun', value: 10250 }
];

export const allocationData = [
  { name: 'Tech Stocks', value: 35, color: '#8b5cf6' },
  { name: 'Bonds', value: 25, color: '#3b82f6' },
  { name: 'Crypto', value: 20, color: '#10b981' },
  { name: 'Real Estate', value: 20, color: '#f59e0b' }
];

export const transactions = [
  { id: 1, type: 'deposit', amount: 1000, date: '2024-12-08', status: 'completed' },
  { id: 2, type: 'investment', amount: 500, date: '2024-12-07', status: 'completed', asset: 'Tech Growth Fund' },
  { id: 3, type: 'return', amount: 125, date: '2024-12-05', status: 'completed' },
  { id: 4, type: 'deposit', amount: 2000, date: '2024-12-01', status: 'completed' }
];

export const investments = [
  { 
    id: 1, 
    name: 'High Yield Tech Fund', 
    return: '18.5%', 
    period: '6 months', 
    risk: 'Medium', 
    minInvest: 100, 
    investors: 2847, 
    description: 'Diversified tech portfolio with AI and cloud computing focus' 
  },
  { 
    id: 2, 
    name: 'Crypto Growth Portfolio', 
    return: '24.2%', 
    period: '3 months', 
    risk: 'High', 
    minInvest: 50, 
    investors: 1923, 
    description: 'Top 10 cryptocurrencies with automated rebalancing' 
  },
  { 
    id: 3, 
    name: 'Stable Income Bonds', 
    return: '12.8%', 
    period: '12 months', 
    risk: 'Low', 
    minInvest: 500, 
    investors: 4521, 
    description: 'Government and corporate bonds for steady returns' 
  },
  { 
    id: 4, 
    name: 'Student Starter Pack', 
    return: '15.5%', 
    period: '6 months', 
    risk: 'Low', 
    minInvest: 25, 
    investors: 8934, 
    description: 'Perfect first investment with low entry and solid returns' 
  }
];

export const socialFeed = [
  { user: 'Sarah M.', action: 'earned', amount: 450, portfolio: 'Tech Growth Fund', time: '2h ago', avatar: 'SM' },
  { user: 'James K.', action: 'invested', amount: 1000, portfolio: 'Crypto Portfolio', time: '4h ago', avatar: 'JK' },
  { user: 'Emily R.', action: 'earned', amount: 280, portfolio: 'Stable Bonds', time: '6h ago', avatar: 'ER' },
  { user: 'Mike T.', action: 'invested', amount: 500, portfolio: 'Student Starter', time: '8h ago', avatar: 'MT' }
];