
import React from 'react';
import { UserRole, User, Transaction, Loan } from './types';

export const COLORS = {
  primary: '#059669', // Emerald 600
  secondary: '#D97706', // Amber 600
  accent: '#1D4ED8', // Blue 700
  bg: '#F8FAFC',
};

export const MOCK_USER: User = {
  id: 'u1',
  memberId: 'MESOB-00421',
  name: 'Abebe Kebede',
  email: 'abebe.k@example.com',
  phone: '+251911234567',
  role: UserRole.MEMBER,
  avatar: 'https://picsum.photos/seed/abebe/200',
};

export const MOCK_ADMIN: User = {
  id: 'a1',
  memberId: 'ADMIN-001',
  name: 'Association Admin',
  email: 'admin@mesob.coop',
  phone: '+251911000000',
  role: UserRole.ADMIN,
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', type: 'SAVINGS', amount: 5000, date: '2023-12-01', description: 'Monthly Contribution', status: 'SUCCESS' },
  { id: 't2', type: 'LOAN_REPAYMENT', amount: 1200, date: '2023-12-05', description: 'Loan Installment #4', status: 'SUCCESS' },
  { id: 't3', type: 'SAVINGS', amount: 5000, date: '2023-11-01', description: 'Monthly Contribution', status: 'SUCCESS' },
  { id: 't4', type: 'WITHDRAWAL', amount: 1000, date: '2023-10-15', description: 'Emergency Withdrawal', status: 'SUCCESS' },
  { id: 't5', type: 'INTEREST', amount: 150, date: '2023-09-30', description: 'Quarterly Interest', status: 'SUCCESS' },
];

export const MOCK_LOANS: Loan[] = [
  {
    id: 'l1',
    amount: 50000,
    remainingBalance: 32400,
    status: 'APPROVED',
    nextPaymentDate: '2024-01-05',
    interestRate: 0.08,
    termMonths: 24,
    appliedDate: '2023-05-10'
  }
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];
