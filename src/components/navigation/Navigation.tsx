import React from 'react';
import styles from './Navigation.module.css';

export type ViewType = 'CREATE' | 'LIST' | 'TRANSFER' | 'WITHDRAW' | 'DEPOSIT';

interface NavItem {
    id: ViewType;
    label: string;
}

const navItems: NavItem[] = [
    { id: 'CREATE', label: 'Create Account' },
    { id: 'LIST', label: 'List Accounts' },
    { id: 'TRANSFER', label: 'Transfer' },
    { id: 'WITHDRAW', label: 'Withdraw' },
    { id: 'DEPOSIT', label: 'Deposit' },
];

interface NavigationProps {
    activeView: ViewType;
    onNavigate: (view: ViewType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeView, onNavigate }) => {
    return (
        <nav className={styles.nav}>
            <ul className={styles.navList}>
                {navItems.map((item) => (
                    <li key={item.id} className={styles.navItem}>
                        <button
                            className={`${styles.navButton} ${activeView === item.id ? styles.active : ''}`}
                            onClick={() => onNavigate(item.id)}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navigation;