# 🎨 Dynamic Theme Configuration Engine (Advanced State Architecture)

![Project Status](https://img.shields.io/badge/status-active-success)
![React](https://img.shields.io/badge/React-v18+-blue)
![Architecture](https://img.shields.io/badge/State-Context_API-orange)
![Animation](https://img.shields.io/badge/Framer_Motion-v11-pink)

A professional-grade React application showcasing a dynamic theme management system. The platform features a sophisticated state synchronization engine that handles role-based access, theme versioning, and persistent user preferences.

Developed as a proof-of-concept for high-performance UI engines without the overhead of heavy state libraries.

🔗 **Author:** [Ivo Kalendarov](https://github.com/ivo-kalendar) | ivokalendar@icloud.com

---

## 🧩 Functional Core & Logic

### 🛡️ User & Session Management
* **Simulation Layer**: The ```User Select``` route acts as the entry point. It handles user creation, deletion, and session persistence between refreshes.
* **Access Rights**: 
    - **Customer**: Access to personalized Dashboard for theme selection.
    - **Admin**: Immutable account with exclusive rights to the ```Theme Configuration``` suite.
* **Persistent State**: Utilizing ```localStorage``` to simulate a backend environment via ```db_themes``` and ```db_users```, ensuring a seamless experience across browser restarts.

### 🎨 Theme Configuration Engine
* **Dynamic Overrides**: Administrators can modify three core color properties (Background, Text, Highlight) for any theme.
* **Global Inheritance**: Users who haven't explicitly chosen a theme will automatically inherit the "Global Default" defined by the Admin.
* **Version Diffing**: Implements a strict versioning protocol. If a selected theme is updated by an Admin, the affected user receives a UI notification (Popup) upon their next login to synchronize the design update.

---

## 🏗️ Technical Implementation

### Optimized State Management
The application employs a custom **Redux-like Context API** within the ```system/utils/context``` directory:
* **Selective Hydration**: Large data arrays (Users/Themes) are only pulled into active memory when navigating to management routes, reducing the application's memory footprint during standard usage.
* **The Hook Pattern**: All business logic is encapsulated within custom hooks (```useThemeActions```, ```useUserActions```), keeping components clean and purely presentational.

### High-Performance UI
* **Styling Strategy**: **Pure CSS** combined with **CSS Modules**. This ensures zero style leakage and maintainable, scoped stylesheets located directly alongside their JSX components.
* **Motion Design**: Fluid transitions and layout animations powered by ```framer-motion``` for a premium UX/UI feel.
* **Type Safety**: Strict **JSDoc** documentation across the entire codebase to provide full Intellisense and runtime clarity without the overhead of TypeScript.

---

## 📂 Project Structure

```text
dynamic-theme-config/
├── 📁 public/              # Static vector assets and icons
├── 📁 src/                 # Main Source Code
│   ├── 📁 outlets/         # Layout shells and Framer Motion wrappers
│   │   ├── 📄 MainLayout.jsx       
│   │   └── 📄 PageTransition.jsx   
│   ├── 📁 routes/          # Declarative Route Definitions
│   │   ├── 📄 dashboard.jsx        
│   │   ├── 📄 themes.jsx           # Protected Admin route
│   │   └── 📄 userSelect.jsx       # Identity gateway
│   ├── 📁 system/          # Application Core
│   │   ├── 📁 config/      # Constants and Global JSDoc Types
│   │   └── 📁 utils/       # Context API and Custom Hooks
│   └── 📁 views/           # Isolated UI Views with CSS Modules
│       ├── 📁 theme-config/ # Admin panel modular components
│       └── 📁 theme-select/ # Dashboard modular components
├── 📄 .env                 # Dynamic environment variables
└── 📄 vite.config.js       # Vite toolchain settings
```

---

## ⚙️ Initial Data Structures

### 📋 Theme Schema
```javascript
{
    _id: "1",
    version: 1,
    name: "Light Theme",
    background: "#ffffff",
    text: "#000000",
    selected_option: "#aaa",
    default: true
}
```

### 👥 User Schema
```javascript
{
    _id: "1",
    name: "Admin User",
    role: "admin",
    _selected_theme: "",
    theme_version: 1
}
```

---

## 🚀 Installation

1. **Clone & Install**
```bash
git clone https://github.com/ivo-kalendar/dynamic-theme-config.git
npm install
```

2. **Run Environment**
```bash
npm run dev
```

---

## 📝 License

MIT © 2026 **Ivo Kalendarov** - Dynamic Theme Configuration Engine.