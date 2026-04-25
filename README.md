# 🥦 The Ugly Box

> **First Runner Up — Changemaker Award | CAUSE 2026, CMR University**

A full-stack platform connecting Kolar farmers with rejected produce directly to Bengaluru buyers — at 40% below market price.

---

## 🌱 The Problem

40% of India's vegetables never reach a plate — not because they rot, but because they're the **wrong shape**.

Farmers in Kolar, Chikkaballapur, and Tumkur earn **₹0** from perfectly nutritious produce rejected by mandis on aesthetics alone. Two hours away, a family in Bengaluru pays supermarket prices for the same vegetable grown in the same district.

**Root cause:** A broken distribution system that values aesthetics over nutrition — cutting farmers out of the value chain entirely.

---

## 💡 The Solution

**The Ugly Box** is a coordinator-managed weekly vegetable distribution system that connects peri-urban farmers directly to Bengaluru hostels, apartments, and community kitchens.
Farmer calls coordinator on Tuesday
↓
Coordinator registers produce on dashboard
↓
Thursday — truck picks up from farm
↓
Delivered to Bengaluru buyers by 10am
↓
Farmer paid same day via UPI

**Key insight:** We deliberately didn't build an app for farmers. Farmers don't need an app — they need a phone call. The technology serves the coordinator, not the farmer.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js + Express |
| Database | Supabase (PostgreSQL) |
| Hosting | Netlify (frontend) + ngrok (backend) |
| Languages | English + Kannada |

---

## 📁 Project Structure
uglybox/
├── backend/
│   ├── server.js          ← Express server
│   ├── routes/
│   │   ├── farmers.js     ← Farmer API (GET, POST, PATCH)
│   │   └── orders.js      ← Buyer orders API
│   ├── .env               ← Supabase credentials (not committed)
│   └── package.json
│
├── frontend/
│   ├── index.html         ← Landing page with live counters
│   ├── farmer.html        ← Coordinator registers farmers
│   ├── buyer.html         ← Custom vegetable order portal
│   ├── dashboard.html     ← Coordinator dashboard (EN + KN)
│   └── whatsapp.html      ← WhatsApp bot demo

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- A Supabase account (free tier)

### 1. Clone the repository
```bash
git clone https://github.com/Sowmya-kc/uglybox.git
cd uglybox
```

### 2. Set up the backend
```bash
cd backend
npm install
```

### 3. Create your .env file
```bash
# backend/.env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
PORT=4000
```

### 4. Set up Supabase database
Run this SQL in your Supabase SQL Editor:

```sql
CREATE TABLE farmers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reg_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  village TEXT NOT NULL,
  district TEXT NOT NULL,
  produce TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  earnings INTEGER NOT NULL,
  address TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  pincode TEXT NOT NULL,
  buyer_type TEXT NOT NULL,
  box_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  total INTEGER NOT NULL,
  saving INTEGER NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE farmers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all" ON farmers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON orders FOR ALL USING (true) WITH CHECK (true);
```

### 5. Start the backend
```bash
node server.js
# Server running on port 4000
```

### 6. Expose backend with ngrok (for live demo)
```bash
ngrok http 4000
# Copy the https://xxx.ngrok-free.dev URL
```

### 7. Update frontend API URL
In all frontend files, replace:
```javascript
const API = 'http://localhost:4000';
```
With your ngrok URL:
```javascript
const API = 'https://xxx.ngrok-free.dev';
```

### 8. Open the frontend
```bash
cd frontend
# Open index.html in your browser
# Or deploy to Netlify by dragging the frontend folder
```

---

## 🌐 Live Platform

| Portal | Description |
|--------|-------------|
| 🏠 Homepage | Live counters pulling real data from database |
| 🌾 Farmer Portal | Coordinator registers farmers by phone call |
| 📦 Buyer Portal | Custom vegetable selection with live price calculator |
| 📊 Coordinator Dashboard | Real-time farmer + buyer management (EN/KN) |
| 💬 WhatsApp Bot Demo | Animated farmer onboarding flow |

---

## 💰 Unit Economics

| | Farmer | Buyer | Coordinator |
|--|--------|-------|-------------|
| **Before** | ₹0/kg (mandi rejection) | ₹640 (market price) | Role didn't exist |
| **After** | ₹8/kg guaranteed | ₹380 (40% savings) | ₹600–1200/week commission |
| **Impact** | +₹33,000/year | Save ₹260/box | Self-sustaining income |

**Self-funding from Day 1 — no grants or subsidies needed.**

---

## 🗺️ Pilot Plan
Week 1  → Coordinator visits Kolar APMC mandi, onboards 5 farmers
Week 2  → First test delivery to 2 hostel buyers (free)
Week 3  → First paid delivery
Month 2 → 10 farmers, 5 buyers
Month 6 → 50 farmers, coordinator self-sustaining
Year 2  → Expand to Tumkur + Chikkaballapur districts

---

## 🌍 SDG Alignment

**SDG 2 — Zero Hunger**
Converts aesthetically rejected but nutritionally identical produce into affordable food for urban communities.

**SDG 12 — Responsible Consumption and Production**
Eliminates source-level food waste caused by appearance-based rejection at mandis.

---

## 🏆 Recognition

**Changemaker Award — First Runner Up**
Design Thinking Day 'CAUSE 2026' — Global Open Innovation Challenge
CMR University, Department of Common Core Curriculum
April 23–24, 2026

Problem Statement 04 — Environment & Sustainability

---

## 🙏 Built by

**Team Trivya** — SOET, CMR University, Bengaluru

*"The Ugly Box doesn't change the tomato. It changes who gets to decide what's worth buying."*

---

## 📄 License

MIT License — feel free to fork, adapt, and deploy for your region.

If you use this for real-world impact, we'd love to hear about it.