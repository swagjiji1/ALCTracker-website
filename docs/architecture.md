# System Architecture

## Overview
The system follows a three-tier architecture:
- Frontend: HTML, CSS, Bootstrap/Tailwind, JavaScript
- Backend: Node.js + Express.js
- Database: MySQL

## Component Diagram
```mermaid
flowchart LR
    UI[Web UI] --> API[Express REST API]
    API --> DB[(MySQL Database)]
    API --> Storage[File Uploads]
    API --> Auth[JWT Authentication]
```

## Main Modules
- Authentication Module
- Lost and Found Module
- Claiming Module
- ID Replacement Module
- Admin Dashboard
- Notification System
- Reports Module
