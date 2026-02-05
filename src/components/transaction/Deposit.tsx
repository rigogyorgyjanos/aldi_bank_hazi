import React, { useState } from 'react';
import type { Account } from '../../models/Account';
import styles from './Transaction.module.css';
import { formatCurrency } from '../../utils/currencyUtils';

interface DepositProps {
    accounts: Account[];
    onDeposit: (id: string, amount: number) => boolean;
}

const Deposit: React.FC<DepositProps> = ({ accounts, onDeposit }) => {
    const [selectedId, setSelectedId] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);
        if (!selectedId || isNaN(numAmount) || numAmount <= 0) return;

        const success = onDeposit(selectedId, numAmount);
        setAmount('');
        
        if (success) alert("Deposit successful!");
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Deposit Money</h2>
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Select Account</label>
                    <select className={styles.select} value={selectedId} onChange={(e) => setSelectedId(e.target.value)} required>
                        <option value="">-- Select --</option>
                        {accounts.map(acc => (
                            <option key={acc.id} value={acc.id}>
                                {acc.userName} ({acc.id}) - {formatCurrency(acc.balance)}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Amount (EUR)</label>
                    <input
                        type="number"
                        className={styles.input}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder={formatCurrency(0)}
                        min="0.1"
                        step="0.1"
                        required />
                </div>
                <button type="submit" className={styles.button}>Confirm Deposit</button>
            </form>
        </div>
    );
};

export default Deposit;