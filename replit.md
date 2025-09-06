# Where My Teacher - SMK Teacher Information System

## Overview

Where My Teacher is a web-based teacher information system designed for vocational schools (SMK) in Indonesia. The application helps students and staff locate teachers and view their schedules in real-time. The system provides a clean, responsive interface for searching teachers by name, subject, or location, and includes administrative features for managing teacher data.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: Pure HTML5, CSS3, and vanilla JavaScript
- **Design Pattern**: Component-based structure with modular CSS and JavaScript
- **Responsive Design**: Mobile-first approach using CSS Grid and Flexbox
- **UI Framework**: Font Awesome icons for consistent iconography
- **Styling**: Modern CSS with backdrop filters, gradients, and glass-morphism effects

### Authentication System
- **Client-Side Authentication**: Local storage-based session management
- **Role-Based Access**: Two user roles (Admin and Teacher) with different permissions
- **Security Model**: Simple credential validation with role-based UI rendering
- **Session Persistence**: Browser local storage for maintaining login state

### Data Management
- **Data Storage**: Static JavaScript objects in `data.js` file
- **Data Structure**: Hierarchical teacher objects with nested schedule arrays
- **State Management**: Global JavaScript variables for application state
- **CRUD Operations**: JavaScript functions for Create, Read, Update, Delete operations

### Application Structure
- **Entry Point**: `index.html` serves as the main dashboard
- **Authentication Flow**: Separate `login.html` for user authentication
- **Modular CSS**: Single `styles.css` file with organized component styles
- **Business Logic**: `script.js` contains all application functionality
- **Data Layer**: `data.js` holds static teacher and schedule information

### Teacher Information Model
Each teacher record contains:
- Personal information (name, phone, location)
- Online/offline status tracking
- Detailed weekly schedule with time slots, subjects, rooms, and classes
- Subject specialization (RPL - Software Engineering, general subjects)

## External Dependencies

### CDN Resources
- **Font Awesome 6.4.0**: Icon library loaded from CloudFlare CDN for UI icons
- **No JavaScript Frameworks**: Application built with vanilla JavaScript for simplicity

### Browser APIs
- **Local Storage API**: For client-side session and data persistence
- **DOM API**: For dynamic content manipulation and event handling
- **CSS3 Features**: Modern browser features like backdrop-filter and CSS Grid

### Development Dependencies
- **No Build Tools**: Direct HTML/CSS/JS without compilation or bundling
- **No Package Manager**: Self-contained application without npm or external packages
- **Static Hosting**: Designed to run on any web server or file system