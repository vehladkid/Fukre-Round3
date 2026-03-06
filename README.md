# 🌆 UIIP — Urban Intelligence Infrastructure Platform

### A City-Scale Geospatial Intelligence System for Monitoring, Detecting, Predicting, and Simulating Urban Infrastructure Risk

---

## 🏙️ Overview

Modern cities operate in a **reactive infrastructure model** — problems are fixed **after failure occurs**.

Bridges collapse.  
Street lights fail.  
Road networks degrade.

Most systems only **visualize infrastructure data**.

**UIIP changes that paradigm.**

UIIP (Urban Intelligence Infrastructure Platform) is a **city-scale geospatial digital twin** that transforms infrastructure data into an **intelligence system capable of monitoring, anomaly detection, predictive analytics, and infrastructure simulation.**

Instead of reacting to failures, cities can now:

Monitor → Detect → Predict → Simulate → Prevent


All directly inside the browser.

---

# 🚀 Core Capabilities

### 🗺️ Geospatial Infrastructure Intelligence
Visualize thousands of infrastructure assets across the city using a **high-performance viewport-based map engine.**

### ❤️ Infrastructure Health Engine
Evaluate asset condition using rule-based scoring models.

### ⚠️ Anomaly Detection Engine
Detect abnormal infrastructure patterns such as:

- overdue inspections
- clusters of critical assets
- high-risk infrastructure zones

### 🔮 Failure Prediction Engine
Forecast future infrastructure failures with probabilistic risk scoring.

### 🌐 Digital Twin Simulation
Simulate infrastructure degradation and disaster propagation across the city.

### 📜 Infrastructure Audit Tracking
Track asset lifecycle history including creation, updates, inspections, and repairs.

---

# 🧠 Intelligence Architecture

UIIP is structured as a **layered infrastructure intelligence pipeline**.


Infrastructure Dataset
      ↓
Viewport Asset Engine
      ↓
Health Engine
      ↓
Anomaly Detection Engine
      ↓
Prediction Engine
      ↓
Digital Twin Simulation



Each layer transforms raw infrastructure data into **higher-level intelligence**.

| Layer | Purpose |
|------|--------|
| Health Engine | Evaluates asset condition |
| Anomaly Engine | Detects abnormal infrastructure behavior |
| Prediction Engine | Forecasts future asset failure |
| Digital Twin | Simulates infrastructure system dynamics |

---

# 🏗️ System Architecture

Frontend (React Digital Twin UI)
      ↓
Viewport Intelligence Engine
      ↓
Health & Anomaly Analytics
      ↓
Prediction Engine
      ↓
Simulation Engine
      ↓
Supabase Backend (PostgreSQL)



UIIP runs **entirely in the browser**, enabling real-time analysis without heavy backend computation.

---

# ⚡ Performance Architecture

Large geospatial datasets normally slow down browser rendering.

UIIP solves this using **Viewport Intelligence Loading**.

Instead of loading the entire city:

Load only assets inside the visible map viewport



Benefits:

- smooth map interaction
- scalable to thousands of assets
- minimal network overhead

Rendering uses:

- Canvas-based map layers
- Spatial clustering
- Debounced analytics engines

---

# 🗺️ Platform Features

## Digital Twin Map

A geospatial command center displaying:

- infrastructure assets
- health indicators
- anomaly signals
- prediction alerts

---

## Infrastructure Health Engine

Each asset receives a **dynamic health score (0-100)** based on:

- inspection delay
- asset age
- operational status

Health categories:

| Score | Status |
|------|------|
| 80-100 | Healthy |
| 50-79 | Warning |
| 0-49 | Critical |

---

## Infrastructure Anomaly Detection

Detect abnormal patterns in infrastructure operations.

Examples:
Inspection overdue
Critical asset clusters
High risk zones


The anomaly engine continuously evaluates **visible assets in the viewport**.

---

## Prediction Engine

Predicts future asset failures using risk modeling.

Example:
Bridge Asset — Risk 5.8 / 10
Forecast: Structural Degradation
Prediction Horizon: 3 Months
Confidence: 81%

---

## Digital Twin Simulation

Simulates cascading infrastructure failures.

Example scenario:

Bridge collapse
      ↓
Traffic rerouting
      ↓
Road network overload
      ↓
Infrastructure degradation



This enables planners to evaluate **impact scenarios before disasters occur**.

---

# 🔐 Role-Based Demo Access

UIIP simulates **municipal infrastructure governance** through role-based access.

| Role | Username | Password |
|-----|----------|---------|
| Admin | admin@city.gov | admin123 |
| Operator | operator@city.gov | operator123 |
| Viewer | viewer@city.gov | viewer123 |

---

# 🛠️ Technology Stack

| Layer | Technology |
|------|------------|
| Frontend | React + TypeScript |
| Build Tool | Vite |
| Mapping | Leaflet + Canvas Rendering |
| Backend | Supabase |
| Database | PostgreSQL |
| Analytics | SQL Views |
| Deployment | Vercel |

---

# 🗄️ Database Setup

The repository includes SQL scripts required to recreate the backend.

### Setup Steps

1. Create a **Supabase Project**
2. Open the **SQL Editor**
3. Execute SQL files in order:

phase2_infrastructure_schema.sql
phase5_.sql
phase6_analytics_views.sql
phase7_.sql
supabase_setup.sql


This will configure:

- infrastructure assets
- zone datasets
- analytics views
- audit logs
- simulation models

---

# ⚙️ Environment Configuration

Create `.env`:
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY


---

# ▶️ Running Locally

Install dependencies:


npm install


Start development server:


npm run dev


Application runs at:


http://localhost:5173


---

# 📁 Project Structure


UIIP/

│

├── public/

│

├── src/

│ ├── intelligence/

│ │ ├── healthEngine/

│ │ ├── anomalyEngine/

│ │ ├── predictionEngine/

│ │ └── simulationEngine/

│ │

│ ├── features/

│ │ ├── map/

│ │ ├── infrastructure/

│ │ └── simulation/

│

├── database/

│ ├── schema.sql

│ ├── analytics_views.sql

│ └── seed_data.sql

│

├── package.json

├── vite.config.ts

└── README.md



---

# 📊 Infrastructure Dataset

UIIP currently simulates a city environment with:


~3000 infrastructure assets
zone-based spatial distribution
realistic status classification
inspection history


Asset categories include:

- bridges
- roads
- streetlights
- utilities
- public infrastructure

---

# 🧭 Future Roadmap

Upcoming intelligence modules include:


AI-driven failure prediction
Multi-city scaling
Real-time IoT integration
Maintenance optimization engine
Scenario comparison dashboard


---

# 👨‍💻 Team

**UIIP Development Team**

Tejvir Singh  
Vanshiak Sharma  
Amberjeet Singh

---

# 🏆 Hackathon Context

This project demonstrates how **software-only intelligence systems** can transform infrastructure management.

Without requiring physical sensors, UIIP can already:

- monitor infrastructure
- detect abnormal conditions
- predict failures
- simulate infrastructure collapse

This showcases the potential of **data-driven urban infrastructure management**.

---

# 📄 License

This project was developed for **academic and hackathon purposes**.
