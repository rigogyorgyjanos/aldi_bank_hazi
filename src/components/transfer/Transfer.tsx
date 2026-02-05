import React, { useState } from 'react';
import type { Account } from '../../models/Account';
import styles from './Transfer.module.css';
import { formatCurrency } from '../../utils/currencyUtils';

interface TransferProps {
    accounts: Account[];
    onTransfer: (fromId: string, toId: string, amount: number) => boolean;
}

const Transfer: React.FC<TransferProps> = ({ accounts, onTransfer }) => {
    const [fromId, setFromId] = useState('');
    const [toId, setToId] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        const transferAmount = parseFloat(amount);

        const sender = accounts.find(acc => acc.id === fromId);
        const receiver = accounts.find(acc => acc.id === toId);

        if (!fromId || !toId || isNaN(transferAmount) || transferAmount <= 0) {
            alert("Please fill in all fields with valid data.");
            return;
        }

        if (fromId === toId) {
            alert("Source and destination accounts cannot be the same.");
            return;
        }

        const success = onTransfer(fromId, toId, transferAmount);
        setAmount('');

        if (success) {
            const successMessage = `Transfer successful!\n` +
                `Amount: ${transferAmount} EUR\n` +
                `From: ${sender?.userName} (${fromId})\n` +
                `To: ${receiver?.userName} (${toId})`;
            alert(successMessage);
        }
    };

    const selectedFromAccount = accounts.find(a => a.id === fromId);

    return (
        <div className={styles.container}>
            <h2>Money Transfer</h2>

            <form onSubmit={handleSubmit}>

                <div className={styles.formGroup}>
                    <label className={styles.label}>From Account</label>
                    <select
                        className={styles.select}
                        value={fromId}
                        onChange={(e) => setFromId(e.target.value)}
                        required
                    >
                        <option value="">Select source account</option>
                        {accounts.map(acc => (
                            <option key={acc.id} value={acc.id}>
                                {acc.userName} ({acc.id}) - {formatCurrency(acc.balance)}
                            </option>
                        ))}
                    </select>
                    {selectedFromAccount && (
                        <p className={styles.helperText}>
                            Available: {formatCurrency(selectedFromAccount.balance)}
                            {selectedFromAccount.type === 'NORMAL' ? ` (Overdraft up to ${formatCurrency(-500)})` : ' (No overdraft)'}
                        </p>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>To Account</label>
                    <select
                        className={styles.select}
                        value={toId}
                        onChange={(e) => setToId(e.target.value)}
                        required
                    >
                        <option value="">Select destination account</option>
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
                        placeholder={formatCurrency(0.0)}
                        min="0.1"
                        step="0.1"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className={styles.button}
                    disabled={!fromId || !toId || !amount}
                >
                    Send Money
                </button>
            </form>
        </div>
    );
};

export default Transfer;