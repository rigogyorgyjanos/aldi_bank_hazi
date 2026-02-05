import { useState } from 'react';
import type * as Account from '../models/Account';

export const useBank = () => {
    const [accounts, setAccounts] = useState<Account.Account[]>([]);

    const createAccount = (userName: string, id: string, type: Account.AccountType, interestRate = 0): boolean => {
        if (accounts.some(a => a.id === id)) {
            alert("Account number already exists!");
            return false;
        }

        const newAccount: Account.Account = type === 'NORMAL'
            ? { id, userName, balance: 10, type: 'NORMAL', overdraftLimit: -500 }
            : { id, userName, balance: 0, type: 'SAVINGS', interestRate };

        setAccounts([...accounts, newAccount]);
        return true;
    };

    const deposit = (accountId: string, amount: number): boolean => {
        if (amount <= 0) return false;

        setAccounts(prev => prev.map(acc =>
            acc.id === accountId ? { ...acc, balance: Math.round((acc.balance + amount) * 100) / 100 } : acc
        ));
        return true;
    };

    const withdraw = (accountId: string, amount: number): boolean => {
        const acc = accounts.find(a => a.id === accountId);

        if (!acc) return false;

        const newBalance = Math.round((acc.balance - amount) * 100) / 100;

        if (acc.type === 'SAVINGS' && newBalance < 0) {
            alert("Savings account cannot be negative!");
            return false;
        }

        if (acc.type === 'NORMAL' && newBalance < -500) {
            alert("Overdraft limit reached (-500 EUR)!");
            return false;
        }

        setAccounts(prev =>
            prev.map(a => a.id === accountId ? { ...a, balance: newBalance } : a)
        );

        return true;
    };

    const transfer = (fromId: string, toId: string, amount: number): boolean => {
        const fromAcc = accounts.find(a => a.id === fromId);
        const toAcc = accounts.find(a => a.id === toId);
        if (!fromAcc || !toAcc) return false;;

        const potentialBalance = fromAcc.balance - amount;
        if (fromAcc.type === 'SAVINGS' && potentialBalance < 0) {
            alert("Transfer failed: Savings cannot go below 0");
            return false;
        }
        if (fromAcc.type === 'NORMAL' && potentialBalance < -500) {
            alert("Transfer failed: Normal account overdraft limit reached");
            return false;
        }

        /*withdraw(fromId, amount);
        deposit(toId, amount);*/

        setAccounts(prev => prev.map(acc => {
            if (acc.id === fromId) return { ...acc, balance: Math.round((acc.balance - amount) * 100) / 100 };
            if (acc.id === toId) return { ...acc, balance: Math.round((acc.balance + amount) * 100) / 100 };
            return acc;
        }));
        return true;
    };

    return { accounts, createAccount, deposit, withdraw, transfer };
};