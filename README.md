# UIIP – Round 3 Implementation
## Infrastructure Capacity & Utilization Monitoring

This document describes the **Round 3 implementation** of the **Urban Intelligence Infrastructure Platform (UIIP)** developed for the hackathon.

Round 3 focuses on **monitoring how city infrastructure resources are used relative to their intended capacity** and detecting situations such as:

- Underutilization
- Optimal usage
- Infrastructure congestion
- Infrastructure overload

The system aggregates telemetry signals from infrastructure assets and visualizes capacity conditions across city zones using a geospatial digital twin interface.

---

# Objective

The goal of Round 3 was to build a system capable of:

- Measuring infrastructure load using sensor telemetry
- Identifying congestion and overload conditions
- Aggregating asset utilization into zone-level analytics
- Visualizing infrastructure capacity on a geospatial map

This allows city operators to **detect infrastructure stress patterns in real time**.

---

# System Architecture

The capacity monitoring system operates across three main layers.

## 1. Data Layer

Infrastructure metadata and telemetry readings are stored in **Supabase PostgreSQL**.

Primary tables used:

| Table | Purpose |
|------|--------|
| infrastructure_assets | Static infrastructure asset metadata |
| asset_telemetry | Simulated sensor telemetry |
| zones | Infrastructure zones across the city |

---

## 2. Analytics Layer

All capacity analytics are computed inside the database using **SQL analytical views**.

Key views introduced for Round 3:

| View | Purpose |
|-----|--------|
| infrastructure_asset_utilization | Computes asset capacity utilization |
| zone_utilization_view | Aggregates zone-level congestion |

This ensures that **capacity analytics run inside the database**, keeping the frontend lightweight and scalable.

---

## 3. Visualization Layer

Infrastructure utilization is visualized using a geospatial digital twin built with:

- React
- TypeScript
- Vite
- React Leaflet

The map displays **zone capacity using color-coded overlays**.

---

# Telemetry Simulation

Because real IoT infrastructure sensors were unavailable, a **telemetry simulator** was implemented.

The simulator runs every **10 seconds** and updates telemetry values for randomly selected assets.

Simulated telemetry signals:

| Metric | Description |
|------|-------------|
| temperature | Thermal load indicator |
| vibration | Structural stress indicator |
| pressure | Infrastructure throughput indicator |

Typical simulated ranges:

| Metric | Range |
|------|------|
| temperature | 30 – 95 °C |
| vibration | 0 – 12 Hz |
| pressure | 60 – 140 PSI |

---

# Asset Utilization Model

Telemetry signals are normalized into **utilization metrics**.

### Temperature Utilization


temp_util = (temperature - 30) / 50


### Vibration Utilization


vib_util = vibration / 10


### Pressure Utilization


pressure_util = (pressure - 60) / 60


---

# Asset Utilization Score

The three normalized metrics are **summed** to produce a utilization score.


asset_utilization =
temp_util +
vib_util +
pressure_util


Possible range:


0 → idle infrastructure
3 → extreme infrastructure overload


---

# Asset Capacity Classification

Assets are categorized according to utilization score.

| Utilization | Status |
|-------------|--------|
| < 0.8 | UNDERUSED |
| 0.8 – 1.6 | NORMAL |
| 1.6 – 2.2 | HIGH_LOAD |
| > 2.2 | OVERLOADED |

This classification is implemented in the view:


infrastructure_asset_utilization


---

# Zone Capacity Aggregation

Assets are grouped into **infrastructure zones**.

Zone utilization is computed using:


avg_utilization = AVG(asset_utilization)


This provides a **zone-wide infrastructure stress indicator**.

---

# Zone Congestion Model

Zones are classified based on their average utilization.

| Avg Utilization | Zone Status |
|---------------|--------------|
| < 0.8 | UNDERUTILIZED |
| 0.8 – 1.6 | HEALTHY |
| 1.6 – 2.2 | CONGESTED |
| > 2.2 | OVERLOADED |

This logic is implemented in the SQL view:


zone_utilization_view


---

# Map Visualization

Infrastructure capacity is visualized on a geospatial map.

Each zone is rendered as a **circle overlay positioned at its centroid**.

Circle colors represent capacity status.

| Status | Color |
|------|------|
| UNDERUTILIZED | Blue |
| HEALTHY | Green |
| CONGESTED | Orange |
| OVERLOADED | Red |

This enables operators to quickly identify **infrastructure stress regions**.

---

# Map Mode System

To avoid visualization conflicts between infrastructure health monitoring and capacity monitoring, the map supports **two modes**.

### Operational Mode

Displays infrastructure health markers.

Data source:


infrastructure_asset_health


### Capacity Mode

Displays infrastructure utilization across zones.

Data source:


zone_utilization_view


This separation ensures efficient rendering and avoids UI conflicts.

---

# Key Features Implemented in Round 3

- Asset-level infrastructure capacity monitoring
- Zone-level congestion detection
- Infrastructure utilization modeling
- Telemetry-driven analytics
- Geospatial capacity visualization
- Map mode switching between operational and capacity views

---

# Impact

The implemented system enables cities to:

- Detect overloaded infrastructure zones
- Identify underutilized infrastructure assets
- Predict congestion risk
- Optimize infrastructure resource allocation
- Monitor infrastructure utilization in real time

This approach shifts infrastructure management from **reactive maintenance to proactive capacity monitoring**.

---

# Future Improvements

Potential enhancements include:

- Integration with real IoT infrastructure sensors
- Machine learning models for failure prediction
- Infrastructure risk heatmaps
- Automated maintenance prioritization
- Real-time city-scale digital twin simulation
