// File: src/context/PaymentContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { generateMockData } from '../data/DummyData';

const PaymentContext = createContext();

const initialState = {
  transactions: [],
  aiMetrics: {},
  fraudAlerts: [],
  recentActivities: [],
  systemMetrics: {},
  isLoading: true,
  aiModelStatus: 'active',
  riskThreshold: 70,
  filters: {
    dateRange: '30days',
    riskLevel: 'all',
    status: 'all',
  },
};

const paymentReducer = (state, action) => {
  switch (action.type) {
    case 'INITIALIZE_DATA':
      return {
        ...state,
        ...action.payload,
        isLoading: false,
      };
    case 'UPDATE_RISK_THRESHOLD':
      return {
        ...state,
        riskThreshold: action.payload,
      };
    case 'UPDATE_FILTERS':
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
        },
      };
    case 'RESOLVE_ALERT':
      return {
        ...state,
        fraudAlerts: state.fraudAlerts.map(alert =>
          alert.id === action.payload
            ? { ...alert, status: 'resolved' }
            : alert
        ),
      };
    case 'SIMULATE_NEW_TRANSACTION':
      const newTransaction = action.payload;
      return {
        ...state,
        transactions: [newTransaction, ...state.transactions],
        systemMetrics: {
          ...state.systemMetrics,
          totalProcessed: state.systemMetrics.totalProcessed + 1,
          totalAmount: (parseFloat(state.systemMetrics.totalAmount) + newTransaction.amount).toFixed(2),
        },
      };
    default:
      return state;
  }
};

export const PaymentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(paymentReducer, initialState);

  useEffect(() => {
    // Simulate API call to load data
    const timer = setTimeout(() => {
      const mockData = generateMockData();
      dispatch({ type: 'INITIALIZE_DATA', payload: mockData });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (!state.isLoading) {
        // Simulate occasional new transactions
        if (Math.random() > 0.7) {
          const newTransaction = {
            id: `TXN-${1000 + state.transactions.length}`,
            invoiceId: `INV-${2000 + state.transactions.length}`,
            vendor: ['New Vendor Corp', 'Test Services Inc'][Math.floor(Math.random() * 2)],
            amount: parseFloat((Math.random() * 5000 + 100).toFixed(2)),
            date: new Date().toISOString(),
            status: 'pending',
            riskScore: Math.floor(Math.random() * 100),
            riskLevel: Math.random() > 0.7 ? 'high' : 'low',
            aiConfidence: Math.floor(Math.random() * 20) + 80,
            duplicateProbability: Math.random() * 20,
            anomalyScore: Math.random() * 100,
            category: 'Services',
            paymentMethod: 'Credit Card',
          };
          dispatch({ type: 'SIMULATE_NEW_TRANSACTION', payload: newTransaction });
        }
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [state.isLoading, state.transactions.length]);

  return (
    <PaymentContext.Provider value={{ state, dispatch }}>
      {children}
    </PaymentContext.Provider>
  );
};

export const usePaymentContext = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePaymentContext must be used within PaymentProvider');
  }
  return context;
};