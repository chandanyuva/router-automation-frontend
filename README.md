# Router Automation UI

The frontend user interface for the Router Automation System. This application provides a modern, responsive dashboard to manage IoT switches, interact with routers, visualize live Wi-Fi adapter states, and monitor real-time backend hardware events.

## Tech Stack

This project is built with a modern React ecosystem:

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (Zero-config)
- **Routing:** React Router v6
- **Data Fetching & Caching:** TanStack Query (React Query) v5
- **Real-time Communication:** Socket.IO Client
- **HTTP Client:** Axios (configured for HttpOnly JWT cookies)

## Core Features

### 1. Authentication & Security

- **JWT Cookie Auth:** Secure login system that automatically handles HttpOnly cookies via Axios interceptors.
- **Protected Routes:** Unauthenticated users are redirected to `/login`.
- **Role-Based Access Control (RBAC):** Admin users have access to a dedicated settings page and specific destructive actions (e.g., deleting hardware) that are hidden from standard users.

### 2. Hardware Inventory Dashboard

A responsive, 3-column master-detail layout:

- **Column 1 (Switches):** Displays IoT NodeMCU switches. Features a "Power All" toggle to instantly cycle every router attached to a switch.
- **Column 2 (Routers):** Dynamically filters and lists routers attached to the selected switch.
- **Column 3 (Details):**
    - Shows detailed router configuration.
    - Individual Power ON/OFF toggles.
    - Smart Wi-Fi Band selection (2.4GHz / 5GHz / 6GHz) that cross-references database SSIDs with live physical scan data to enable/disable connection buttons.

### 3. Wi-Fi Management

- **Live Status Indicator:** A pulsating widget in the header that subscribes to WebSocket events to show the exact SSID and Signal Strength (%) the host machine is currently connected to.
- **Scan Widget:** A floating action button that triggers a physical Wi-Fi scan and displays nearby networks, BSSIDs, bands, and security types.

### 4. Live Logs Terminal (Power User Feature)

- A semi-transparent, draggable "hacker" terminal overlaid on the UI.
- **Global Shortcut:** Press `Ctrl + T` from anywhere in the app to toggle visibility.
- **WebSocket Stream:** Listens to the `live-log` Socket.IO channel to display real-time, auto-scrolling terminal output from the backend (e.g., tracking the 20-second connection loop of the Windows Wi-Fi adapter).

## Getting Started

### Prerequisites

- Node.js (v18+)
- The `router-automation-backend` must be running locally on port 3000.

### Installation

1. Install dependencies:
    ```bash
    npm install
    ```
2. Start the Vite development server:
   `npm run dev`
3. Open your browser to http://localhost:5173.

## Environment Notes

`Because the backend interacts with the physical Windows netsh API, this frontend should be tested on a Windows host machine where the backend is running in a native PowerShell environment (not purely inside WSL). `
