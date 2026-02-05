
  
  

# **Functional Requirements**

  

### **Application Structure**

  

- The application must be a **single-page application**.

  

- A **top navigation menu** must allow users to access the following functions:

  

- Create Account

  

- List Accounts

  

- Transfer

  

- Withdraw

  

- Deposit

  

---

### **Account Types**

  

>The application must support **two types of bank accounts**, both operating in **EUR**.

  

**1. Normal Account**

  

**Fields:**

  

- Account number

  

- User name

  

- Amount (balance)

  

**Behavior:**

  

- Supports deposits and withdrawals

  

- The maximum allowed overdraft is **-500 EUR**

  

- Upon creation, the account receives a **10 EUR welcome bonus**

  

### **2. Savings Account**

  

**Fields:**

  

- Account number

  

- User name

  

- Amount (balance)

  

- Interest rate

  

**Behavior:**

  

- Supports deposits and withdrawals

  

-  **Overdraft is not allowed** (balance must never be negative)

---

### **Supported Operations**

  

>The application must provide the following functionalities:

  

- Create a new account (Normal or Savings)

  

- List all existing accounts

  

- Transfer money between two accounts (by account number)

  

- Withdraw money from an account

  

- Deposit money into an account
---
###  **Use Cases**

> Your solution should correctly handle the following scenarios:

1. A new **normal account** is created for **Mr. Big Buck**

Account number: `555-1111111-58`

  

2. Mr. Big Buck deposits **500 EUR** into account `555-1111111-58`

  

3. A new **savings account** is created for **Mr. Big Buck**

Account number: `666-2222222-31`

  

4. Mr. Big Buck transfers **250 EUR** from account `555-1111111-58` to `666-2222222-31`

  

5. A new **normal account** is created for **Ms. Small Pocket**

Account number: `555-3333333-10`

  

6. A new **savings account** is created for **Ms. Small Pocket**

Account number: `666-4444444-80`

  

7. Ms. Small Pocket transfers **50 EUR** from account `555-3333333-10` to `666-4444444-80`

  

8. Ms. Small Pocket attempts to transfer **250 EUR** from account `666-4444444-80` to `555-3333333-10`

(This scenario should respect the rules of savings accounts.)