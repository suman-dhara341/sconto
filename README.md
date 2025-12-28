# Smart Rewards & Wallet Backend

## 📌 Project Overview
This project is a **MERN Stack Backend** for a digital wallet and rewards system. It simulates a real-world payment platform where users can maintain a wallet balance, add money, and redeem vouchers (e.g., Amazon, Zomato). 


---

## 🚀 Features
* **User Authentication:** JWT-based Signup & Login with password hashing.
* **Wallet System:**
    * Users start with ₹0.
    * **Atomic Transactions:** Uses MongoDB Sessions to ensure money is never lost during Credit/Debit operations.
    * Full audit trail of all transactions.
* **Rewards Redemption:** Redeem wallet balance for predefined vouchers.
* **Technical Constraints Met:**
    * **Indexing:** Optimized MongoDB indexes for Email and UserID lookups.
    * **Error Handling:** Centralized global error middleware.

---

## 🛠️ Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **Authentication:** JSON Web Tokens (JWT) & bcryptjs

---

## ⚙️ Setup & Installation Steps

### 1. Clone the Repository
```bash
git clone <YOUR_REPO_LINK_HERE>
cd backend
npm install
```
### 2.Create a .env file in the root directory. You can copy the structure from .env.example:

```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart_wallet_db
JWT_SECRET=your_secure_random_secret
```

### 3.Seed Database (Mandatory)

```bash
node seed.js
```


### 4.Start the Server

```bash
node index.js
```

## API Endpoints Overview

### 🔐Authentication 
post http://localhost:5000/api/users/signup
post http://localhost:5000/api/users/login

### 💰Wallet
get http://localhost:5000/api/wallet
post http://localhost:5000/api/wallet/add-money

### 🎁Rewards
post http://localhost:5000/api/rewards/redeem/FLIP300