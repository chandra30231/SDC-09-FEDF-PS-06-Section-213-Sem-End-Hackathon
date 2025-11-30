export const mockFunds = [
  {
    id: 1,
    name: "Bluechip Equity Fund",
    category: "Equity",
    risk: "High",
    returns: 18.5,
    aum: "₹25,000 Cr",
    manager: "Anya Sharma",
    description: "Large-cap equity fund focused on bluechip companies.",
    navHistory: [100, 105, 112, 118, 125],
    // Added properties for consistency across App.jsx (Tailwind portion) and other files
    ticker: 'BLUE', 
    price: 241.56,
    changePercent: 0.52,
    ytd: 14.5,
    expenseRatio: 0.8,
    history: [ 
        { date: '2023-10-01', value: 220 }, { date: '2023-10-15', value: 230 }, { date: '2023-10-30', value: 241.56 }
    ],
    allocation: [
      { name: "Stocks", value: 70 },
      { name: "Debt", value: 15 },
      { name: "Cash", value: 15 },
    ],
  },
  {
    id: 2,
    name: "Balanced Growth Fund",
    category: "Hybrid",
    risk: "Moderate",
    returns: 12.8,
    aum: "₹8,200 Cr",
    manager: "Vijay Singh",
    description: "Balanced allocation between equity & debt.",
    navHistory: [100, 102, 104, 108, 113],
    // Added properties
    ticker: 'BALG',
    price: 89.30,
    changePercent: -0.50,
    ytd: 12.8,
    assets: '₹8,200 Cr',
    expenseRatio: 0.75,
    history: [ 
        { date: '2023-10-01', value: 80 }, { date: '2023-10-15', value: 85 }, { date: '2023-10-30', value: 89.30 }
    ],
    allocation: [
      { name: "Stocks", value: 50 },
      { name: "Bonds", value: 40 },
      { name: "Cash", value: 10 },
    ],
  },
  {
    id: 3,
    name: "Secure Income Fund",
    category: "Debt",
    risk: "Low",
    returns: 6.2,
    aum: "₹5,400 Cr",
    manager: "Priya Rao",
    description: "Debt-focused stable income fund.",
    navHistory: [100, 100, 101, 102, 102.5],
    // Added properties
    ticker: 'SECURE',
    price: 102.50,
    changePercent: 0.05,
    ytd: 6.2,
    assets: '₹5,400 Cr',
    expenseRatio: 0.1,
    history: [ 
        { date: '2023-10-01', value: 100 }, { date: '2023-10-15', value: 101.5 }, { date: '2023-10-30', value: 102.50 }
    ],
    allocation: [
      { name: "Bonds", value: 85 },
      { name: "Stocks", value: 5 },
      { name: "Cash", value: 10 },
    ],
  },
];

export const mockMarketData = {
  topFunds: [
    { name: "Tech Sector Fund", category: "Equity", return: 32.5 },
    { name: "Mid-Cap Star Fund", category: "Equity", return: 25.1 },
    { name: "Dynamic Debt Fund", category: "Debt", return: 9.8 },
    { name: "Balanced Blue Fund", category: "Hybrid", return: 16.4 },
  ],
  indexHistory: [
    { month: "Jan", value: 100 },
    { month: "Mar", value: 104 },
    { month: "May", value: 108 },
    { month: "Jul", value: 106 },
    { month: "Sep", value: 112 },
    { month: "Nov", value: 115 },
  ],
};

export const getFunds = async () => mockFunds;

export const getFundById = async (id) =>
  mockFunds.find((f) => f.id === Number(id) || f.id === id);

export const getFundAnalytics = async (id) => {
  const fund = mockFunds.find((f) => f.id === Number(id) || f.id === id);
  return fund
    ? fund.navHistory.map((value, index) => ({
        month: `M${index + 1}`,
        value,
      }))
    : [];
};

export const getMockRecommendations = async (risk, goal) => {
    if (risk === 'high' || goal === 'retirement') {
        return mockFunds.filter(f => f.category === 'Equity' || f.category === 'Hybrid');
    }
    if (risk === 'low' || goal === 'short') {
        return mockFunds.filter(f => f.category === 'Debt' || f.category === 'Hybrid');
    }
    return mockFunds;
};