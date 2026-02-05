export type AccountType = 'NORMAL' | 'SAVINGS';

export interface BaseAccount {
    id: string;
    userName: string;
    balance: number;
    type: AccountType;
}

export interface NormalAccount extends BaseAccount {
    type: 'NORMAL';
    overdraftLimit: -500;
}

export interface SavingsAccount extends BaseAccount {
    type: 'SAVINGS';
    interestRate: number;
}

export type Account = NormalAccount | SavingsAccount;