
# Leads Tracker

A lightweight and responsive link management web application built using Vanilla JavaScript and Firebase Realtime Database. The application allows users to save, manage, and access useful website links with persistent cloud storage and real-time synchronization.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

## Live Demo

[Launch Leads Tracker](https://cozy-yeot-a2ac50.netlify.app)

## Project Preview

![Leads Tracker Application](screenshots/leads-tracker-preview.png)

## Overview

Leads Tracker is a simple productivity application designed to store frequently visited websites, useful resources, and important links in a centralized location.

The application uses Firebase Realtime Database for persistent cloud storage, allowing saved links to remain available across browser sessions and automatically synchronize whenever the database changes.

The interface features a modern purple, blue, and soft-white color palette with responsive layouts and subtle animations.

## Features

- Save and manage website links.
- Persistent cloud-based storage using Firebase.
- Real-time synchronization of saved links.
- Automatic URL formatting.
- Support for website addresses without an explicit HTTPS prefix.
- Input validation and safe DOM rendering.
- Open saved websites in new browser tabs.
- Save links using the Enter key.
- Delete all saved links with confirmation.
- Asynchronous database operations and error handling.
- Clean and responsive user interface.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure |
| CSS3 | Styling, animations, and responsive design |
| JavaScript (ES6+) | Application logic and DOM manipulation |
| Firebase Realtime Database | Cloud-based persistent storage |
| Firebase JavaScript SDK | Database communication |
| Netlify | Web hosting and deployment |
| Git and GitHub | Version control and source code management |

## Application Architecture

    User Interface
          |
          v
    JavaScript Application Logic
          |
          v
    URL Formatting and Validation
          |
          v
    Firebase JavaScript SDK
          |
          v
    Firebase Realtime Database
          |
          v
    Real-Time Database Listener
          |
          v
    Dynamic UI Rendering

## How It Works

1. The user enters a website address.
2. JavaScript validates and formats the URL.
3. Firebase stores the URL with a unique database key.
4. A real-time database listener detects changes.
5. The updated data is retrieved from Firebase.
6. JavaScript dynamically renders the saved links.
7. Saved links remain available after refreshing the page.

## Firebase Integration

The application uses the modular Firebase JavaScript SDK to communicate directly with Firebase Realtime Database.

| Function | Description |
|----------|-------------|
| `initializeApp()` | Initializes the Firebase application |
| `getDatabase()` | Accesses the Realtime Database |
| `ref()` | References a specific database location |
| `push()` | Adds new data with a unique key |
| `onValue()` | Listens for real-time database changes |
| `remove()` | Deletes stored data |

## Project Structure

    leads-tracker-extension-web-app/
    |
    |-- assets/
    |-- screenshots/
    |   |-- leads-tracker-preview.png
    |
    |-- index.html
    |-- index.css
    |-- index.js
    |-- icon.png
    |-- favicon.ico
    |-- site.webmanifest
    |-- .gitignore
    |-- README.md

## Getting Started

### 1. Clone the repository

    git clone https://github.com/Arpit-AD2609/leads-tracker-extension-web-app.git

### 2. Navigate to the project directory

    cd leads-tracker-extension-web-app

### 3. Configure Firebase

- Create a Firebase project.
- Enable Firebase Realtime Database.
- Replace the databaseURL in index.js with your own Firebase database URL.
- Configure appropriate database security rules.

### 4. Run locally

Open the project in Visual Studio Code and launch index.html using the Live Server extension.

No additional npm dependencies or build process are required for the web application.

## Key Learning Outcomes

- JavaScript ES6 modules and external library imports.
- DOM manipulation and dynamic HTML rendering.
- Event-driven programming.
- Asynchronous JavaScript and async/await.
- Exception handling using try/catch.
- URL parsing, formatting, and validation.
- Firebase SDK integration.
- Real-time cloud database communication.
- Create, read, and delete operations.
- Responsive web design.
- Web application deployment.
- Git and GitHub version control.

## Current Limitations

- The current implementation uses a shared Firebase database location.
- Individual user authentication is not yet implemented.
- Database access depends on Firebase security rules.
- The Save Tab feature is reserved for the planned Chrome extension version.

This project is intended as a learning-focused web application rather than a production-ready multi-user platform.

## Future Improvements

- Chrome extension integration.
- Save the currently active browser tab.
- Individual link deletion.
- Search and filter functionality.
- Link categorization.
- Firebase Authentication.
- User-specific link storage.
- Dark mode support.

## Author

**Arpit Devashetti**

[GitHub Profile](https://github.com/Arpit-AD2609)
