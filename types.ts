
export enum UserRole {
  MEMBER = 'MEMBER',
  ADMIN = 'ADMIN',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  memberId: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
}

export interface SavingsAccount {
  balance: number;
  lastInterestDate: string;
  monthlyContribution: number;
}

export interface Loan {
  id: string;
  amount: number;
  remainingBalance: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAID';
  nextPaymentDate: string;
  interestRate: number;
  termMonths: number;
  appliedDate: string;
}

export interface Transaction {
  id: string;
  type: 'SAVINGS' | 'LOAN_REPAYMENT' | 'WITHDRAWAL' | 'INTEREST';
  amount: number;
  date: string;
  description: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
}

export interface AppState {
  currentUser: User | null;
  isAuthenticated: boolean;
  savings: SavingsAccount;
  loans: Loan[];
  transactions: Transaction[];
  excelLastSynced: string | null;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}
