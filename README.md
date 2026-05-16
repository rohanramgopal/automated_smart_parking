# 🅿️ Enterprise Smart Parking Platform

![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0.0-38B2AC?logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0.0-646CFF?logo=vite&logoColor=white)
![Deployable](https://img.shields.io/badge/Deployable-Docker-2496ED?logo=docker&logoColor=white)

A real-time **Automated Smart Parking Digital Twin**. Built for enterprise scalability, this platform processes computer vision telemetry from edge devices to monitor massive parking grids, calculate dynamic pricing yields, and manage multi-zone sectors instantly.

## ✨ Features
- **Massive Digital Twin**: Real-time rendering of a 32+ slot grid across Standard, Premium, and EV Charging zones.
- **Dynamic Monetization Engine**: Simulates and tracks live revenue generation based on active zone pricing metrics.
- **Live CV Telemetry Feed**: A mission-control logging terminal streaming real-time edge device classifications and latency.
- **Hardware Health Monitoring**: Continuous mock monitoring of edge nodes, camera latency, and security alert events.
- **Enterprise-Grade UI**: Built with React and Tailwind CSS v4 featuring glassmorphism, dark mode, and highly optimized fluid animations.

---

## 🏗 System Architecture

The following diagram illustrates the edge-to-cloud pipeline of the Enterprise Smart Parking platform.

```mermaid
graph TD
    subgraph Edge Layer
        C1[Camera Node 1] -->|Raw Feed| O1[OpenCV Edge Server]
        C2[Camera Node 2] -->|Raw Feed| O1
        O1 -->|Edge Detection & Classification| M1[MQTT / WebSocket]
    end

    subgraph Cloud Layer
        M1 -->|State Changes & Confidence| B1[Node.js Backend]
        B1 -->|Stores Historic Logs| DB[(PostgreSQL Analytics)]
        B1 -->|Pushes Real-time Events| W1[WebSocket Server]
    end

    subgraph Presentation Layer
        W1 -->|Telemetry Stream| UI[React Digital Twin Dashboard]
        W1 -->|Slot State| UI
        W1 -->|Hardware Alerts| UI
    end
    
    style Edge Layer fill:#0f172a,stroke:#10b981,stroke-width:2px,color:#fff
    style Cloud Layer fill:#0f172a,stroke:#0ea5e9,stroke-width:2px,color:#fff
    style Presentation Layer fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff
```

---

## 🚀 Quick Start & Deployment

This project is configured to be instantly deployable via Docker for production environments.

### Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   *The platform will be available at `http://localhost:5175`.*

### Production Deployment (Docker)

To deploy this platform for immediate monetization or staging, use the included Dockerfile.

1. **Build the Docker Image**
   ```bash
   docker build -t smart-parking-enterprise .
   ```

2. **Run the Container**
   ```bash
   docker run -p 8080:80 -d smart-parking-enterprise
   ```
   *The application is now served on `http://localhost:8080` via Nginx.*
