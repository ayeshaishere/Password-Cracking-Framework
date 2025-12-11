# 🔐 Password Cracking Framework – Educational Simulation

This project is a **web-based Password Cracking Framework** designed purely for **educational and demonstration purposes**.  
It simulates three major password‑cracking techniques:

- **Brute-Force Attack**
- **Dictionary Attack**
- **Rainbow Table Attack**

---

## 🚀 Features

### ✔ Brute-Force Attack  
- Tries all possible combinations (a–z, 0–9, length ≤ 4)  
- Real-time attempt updates  
- Shows attempts, speed & time taken  

### ✔ Dictionary Attack  
- Uses a curated dictionary of 1000 common passwords  
- Includes transformed variants (123, !, 2024, capitalization)  
- Crack time is extremely fast for weak passwords  

### ✔ Rainbow Table Attack  
- Uses a **precomputed hash → password** lookup table  
- Cracks passwords instantly if the hash exists  
- Demonstrates why **salting** is necessary  

---

## 🎯 Project Purpose

- Educate students about password vulnerabilities  
- Demonstrate why strong passwords are necessary  
- Visualize and compare speed of different attack vectors  
- Show the importance of salting & hashing  

---

## 🛠 Tech Stack

- **React + TypeScript**
- **Vite**
- **Tailwind CSS**
- **JavaScript hashing (simpleHash – educational)**
- Client-side only (no backend)

---

## 📌 How It Works

### 1️⃣ User selects attack type  
### 2️⃣ Enters target password  
### 3️⃣ Starts the simulation  
### 4️⃣ UI displays:
- Status  
- Attempts  
- Current guessed password  
- Time taken  
- Final result  



## 🖥 System Requirements

### Hardware  
- Any device that runs a modern browser

### Software  
- Node.js + npm  
- Browser: Chrome/Firefox/Edge/Safari  

---

## 📂 Project Structure (Simple)

```

src/
│ App.tsx
│ passwordService.ts
│
├─ attacks/
│  ├─ BruteForceAttack.tsx
│  ├─ DictionaryAttack.tsx
│  └─ RainbowTableAttack.tsx

```

---

## 📘 Key Learning Outcomes

- Weak passwords = easy to crack  
- Dictionary and rainbow attacks are extremely fast  
- Brute-force becomes slow exponentially  
- Salting defeats rainbow table attacks  
- Secure hashing (bcrypt, Argon2) is critical  

---

## ⚠ Disclaimer

This project is **strictly for educational use**.  
Do **NOT** use it for unauthorized password cracking or illegal activity.

