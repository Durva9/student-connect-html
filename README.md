# 🎓 StudentConnect – Campus Networking Platform

StudentConnect is a student-focused campus networking web application built using HTML, CSS, and JavaScript.

The platform is designed to connect students at KJSIT (K. J. Somaiya Institute of Technology), allowing them to share ideas, collaborate on projects, discover teammates, publish blogs, and communicate with fellow students.

It provides a simple and interactive environment for student networking, collaboration, and knowledge sharing.

## 📌 Project Overview

StudentConnect aims to bring students together through a centralized campus networking platform.

Students can create profiles, explore other student profiles, share posts, write blogs, discover potential project teammates, and communicate through a chat interface.

The application is developed using frontend web technologies and uses browser LocalStorage to manage application data.

## ✨ Features

### 1. 🔐 User Authentication Interface
- Student login page.
- Student registration page.
- Form-based account interfaces.
- Password visibility controls.

### 2. 👤 Student Profiles
- Create student profiles.
- Edit profile information.
- Add personal details.
- View public student profiles.
- Display student information.

### 3. 📰 Social Media Feed
- Create and publish posts.
- Share text and images.
- View posts from other students.
- Like posts.
- Comment on posts.
- Edit existing posts.

### 4. 🤝 Find Teammates
- Discover fellow students.
- Search for potential collaborators.
- Filter students.
- Find teammates for projects, hackathons, and study groups.

### 5. 📝 Blogging Platform
- Write and publish blogs.
- Edit existing articles.
- Read published blogs.
- View individual blog posts.
- Share knowledge and ideas.

### 6. 💬 Student Chatroom
- Browse sample student contacts.
- Search users.
- Open individual conversations.
- Send text messages.
- Display simulated chat replies.
- Store messages in browser LocalStorage.

### 7. ⚙️ User Settings
- Access application settings.
- Manage user preferences.
- Navigate between different application sections.

### 8. 📱 Responsive User Interface
- Modern campus networking interface.
- Responsive layouts.
- Glass-style UI components.
- Interactive navigation.
- Font Awesome icons.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend application logic |
| LocalStorage | Browser-side data storage |
| Font Awesome 5 | Icons |
| Google Fonts / External Fonts | Typography |

## 📂 Project Structure

```text
student-connect-html/
│
├── css/
│   └── style.css
│
├── js/
│   └── store.js
│
├── index.html
├── homepage.html
├── login.html
├── signup.html
├── about.html
├── faqs.html
│
├── create-profile.html
├── user-profile.html
├── public-profile.html
│
├── all-posts.html
├── create-post.html
├── edit-post.html
├── view-post.html
│
├── write-blog.html
├── edit-blog.html
├── read-blog.html
├── read-single-blog.html
│
├── chatroom.html
├── search.html
├── filter.html
└── settings.html
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Git
- Visual Studio Code (recommended)
- Google Chrome or another modern web browser
- Live Server VS Code extension (recommended)

No backend server, database, or Node.js installation is required for this frontend version.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Durva9/student-connect-html.git
```

### Step 2: Navigate to the Project Directory

```bash
cd student-connect-html
```

### Step 3: Open the Project in VS Code

```bash
code .
```

### Step 4: Install Live Server

1. Open Visual Studio Code.
2. Navigate to Extensions.
3. Search for Live Server.
4. Install the extension.

### Step 5: Start the Application

1. Open `index.html`.
2. Right-click inside the editor.
3. Select **Open with Live Server**.

The application will open in your browser.

Default local URL:

```text
http://127.0.0.1:5500/
```

### Alternative: Run Using Python HTTP Server

If you do not want to use Live Server, you can use Python's built-in HTTP server.

Run from the project root:

```bash
python -m http.server 8000
```

Open the following URL:

```text
http://localhost:8000
```

## 🚀 How to Use

1. Open StudentConnect in your browser.
2. Explore the landing page.
3. Navigate to the login or signup interface.
4. Explore the student homepage.
5. Create sample posts and interact with the feed.
6. Explore student profiles.
7. Use the teammate filter to discover students.
8. Open the blogs section to read or create articles.
9. Open the chatroom and test messaging.
10. Explore the settings and other application pages.

## 💾 Data Storage

This version uses browser LocalStorage for client-side data management.

Data is stored in the browser under application-specific keys.

Examples include:

- Student profiles.
- Social posts.
- Blog information.
- Chat messages.
- User-related application data.

The application does not require a remote database.

Clearing browser storage may remove saved application data.

## 🔄 Application Workflow

1. The user opens the StudentConnect landing page.
2. The user navigates to the login or signup interface.
3. The user explores the student networking pages.
4. JavaScript handles page interactions.
5. Application data is read from or saved to LocalStorage.
6. The user can create posts, explore profiles, read blogs, and interact with the chat interface.

## ⚠️ Limitations

- This repository is a frontend-only implementation.
- There is no integrated FastAPI or Node.js backend.
- There is no PostgreSQL database.
- Login and signup interfaces do not provide production-grade server authentication.
- Chat messages are stored locally and are not exchanged between real users.
- Chatroom replies are simulated using predefined messages.
- LocalStorage data is specific to the browser and origin.
- Some functionality uses sample or seeded data.
- External icons and fonts may require an internet connection.

## 🔐 Security Considerations

This project is intended as an educational frontend application.

For a production-ready student networking platform:

- Implement server-side authentication.
- Store passwords securely using password hashing.
- Add backend APIs.
- Use a persistent database.
- Implement proper access control.
- Validate and sanitize user input.
- Use HTTPS for deployed applications.

## 🎯 Learning Outcomes

This project demonstrates practical knowledge of:

- Frontend web development.
- HTML5 and CSS3.
- JavaScript DOM manipulation.
- Responsive web design.
- Browser LocalStorage.
- Client-side application logic.
- Form validation.
- Social networking UI development.
- Chat interface development.
- Multi-page website architecture.

## 🔮 Future Enhancements

Potential improvements include:

- Integrating a backend using Python FastAPI.
- Adding PostgreSQL database support.
- Implementing real student authentication.
- Enabling real-time chat using WebSockets.
- Adding notifications.
- Implementing actual student-to-student connections.
- Improving search and teammate recommendations.
- Adding cloud-based image and document storage.
- Deploying the application online.

## 📜 License

Please refer to the repository for licensing information.

---

**Project Name:** StudentConnect

**Project Type:** Frontend Web Application

**Frontend:** HTML, CSS, JavaScript

**Data Storage:** Browser LocalStorage

**Domain:** Campus Networking and Student Collaboration

**Target Users:** KJSIT Students
