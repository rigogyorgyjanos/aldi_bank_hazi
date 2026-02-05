import React, { useState } from 'react';
import styles from './App.module.css';
import { useBank } from './hooks/useBank';
import Navigation, { type ViewType } from './components/navigation/Navigation';
import CreateAccount from './components/createAccount/CreateAccount';
import ListAccounts from './components/listAccounts/ListAccounts';
import Transfer from './components/transfer/Transfer';
import Deposit from './components/transaction/Deposit';
import Withdraw from './components/transaction/Withdraw';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('LIST');
  const { accounts, createAccount, transfer, deposit, withdraw } = useBank();

  const renderView = () => {
    switch (activeView) {
      case 'CREATE':
        return <CreateAccount onCreate={createAccount} existingAccounts={accounts.map(a => a.id)} />;
      case 'LIST':
        return <ListAccounts accounts={accounts} />;
      case 'TRANSFER':
        return <Transfer accounts={accounts} onTransfer={transfer} />;
      case 'WITHDRAW':
        return <Withdraw accounts={accounts} onWithdraw={withdraw} />;
      case 'DEPOSIT':
        return <Deposit accounts={accounts} onDeposit={deposit} />;
      default:
        return <ListAccounts accounts={accounts} />;
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>ALDI MiniBank</h1>
      </header>

      <Navigation
        activeView={activeView}
        onNavigate={(view) => setActiveView(view)}
      />

      <main className={styles.mainContent}>
        {renderView()}
      </main>
    </div>
  );
};

export default App;