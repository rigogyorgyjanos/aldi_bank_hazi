import React, { useState, useEffect, useCallback } from 'react';
import type { AccountType } from '../../models/Account';
import { generateAccountNumber } from '../../utils/accountUtils'; 
import styles from './CreateAccount.module.css';

interface CreateAccountProps {
    onCreate: (userName: string, id: string, type: AccountType, interestRate?: number) => boolean;
    existingAccounts: string[];
}

const CreateAccount: React.FC<CreateAccountProps> = ({ onCreate, existingAccounts }) => {
    const [formData, setFormData] = useState({
        id: '',
        userName: '',
        type: 'NORMAL' as AccountType,
        interestRate: '0',
    });

    
    const getUniqueId = useCallback((type: AccountType): string => {
        let newId = generateAccountNumber(type);

        while (existingAccounts.includes(newId)) {
            newId = generateAccountNumber(type);
        }

        return newId;
    }, [existingAccounts]);

    useEffect(() => {
        setFormData(prev => ({ ...prev, id: getUniqueId(formData.type) }));
    }, [formData.type, getUniqueId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.userName.trim()) {
            alert("Please enter a user name.");
            return;
        }

        const success = onCreate(
            formData.userName,
            formData.id,
            formData.type,
            formData.type === 'SAVINGS' ? parseFloat(formData.interestRate) : 0
        );

        setFormData(prev => ({ ...prev, userName: '', interestRate: '0' }));
        
        if (success) alert(`Account created successfully!`);
    };

    return (
        <div className={styles.formContainer}>
            <h2 className={styles.title}>Open New Account</h2>

            <div className={styles.typeSelector}>
                <button
                    type="button"
                    className={`${styles.typeButton} ${formData.type === 'NORMAL' ? styles.activeType : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'NORMAL' }))}
                >
                    Normal Account
                </button>
                <button
                    type="button"
                    className={`${styles.typeButton} ${formData.type === 'SAVINGS' ? styles.activeType : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'SAVINGS' }))}
                >
                    Savings Account
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Account Number</label>
                    <input
                        type="text"
                        className={styles.input}
                        value={formData.id}
                        readOnly
                        style={{ backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="userName" className={styles.label}>User Name</label>
                    <input
                        type="text"
                        id="userName"
                        name="userName"
                        className={styles.input}
                        value={formData.userName}
                        onChange={handleChange}
                        placeholder="Mr. Big Buck"
                        required
                    />
                </div>

                {formData.type === 'SAVINGS' && (
                    <div className={styles.formGroup}>
                        <label htmlFor="interestRate" className={styles.label}>Interest Rate (%)</label>
                        <input
                            type="number"
                            id="interestRate"
                            name="interestRate"
                            className={styles.input}
                            value={formData.interestRate}
                            onChange={handleChange}
                            step="0.1"
                            min="0"
                        />
                    </div>
                )}

                <button type="submit" className={styles.submitButton}>Create Account</button>
            </form>
        </div>
    );
};

export default CreateAccount;