import React from 'react';
import type { Account } from '../../models/Account';
import styles from './ListAccounts.module.css';
import { formatCurrency } from '../../utils/currencyUtils';

interface ListAccountsProps {
    accounts: Account[];
}

const ListAccounts: React.FC<ListAccountsProps> = ({ accounts }) => {
    if (accounts.length === 0) {
        return <p style={{ textAlign: 'center', padding: '20px' }}>No accounts found. Create one first!</p>;
    }

    return (
        <div className={styles.container}>
            <h2 style={{ marginBottom: '1rem' }}>Existing Accounts</h2>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Account Number</th>
                        <th>Owner</th>
                        <th>Type</th>
                        <th>Balance</th>
                        <th>Details</th>
                    </tr>
                </thead>
                <tbody>
                    {accounts.map((acc) => (
                        <tr key={acc.id}>
                            <td>{acc.id}</td>
                            <td>{acc.userName}</td>
                            <td>
                                <span className={`${styles.typeBadge} ${acc.type === 'NORMAL' ? styles.normal : styles.savings}`}>
                                    {acc.type}
                                </span>
                            </td>
                            <td className={`${styles.amount} ${acc.balance < 0 ? styles.negative : styles.positive}`}>
                                {formatCurrency(acc.balance)}
                            </td>
                            <td>
                                {acc.type === 'NORMAL'
                                    ? `Overdraft: ${formatCurrency(acc.overdraftLimit)}`
                                    : `Interest: ${acc.interestRate}%`}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ListAccounts;