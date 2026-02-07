My First React App (Vite)







📖 Overview

This project sets up a professional React development environment using Vite and demonstrates the fundamentals of the Node.js ecosystem and project structure.

The application renders a simple React functional component displaying a greeting message.

🎯 Assignment Objective

This assignment was designed to:

Verify a working Node.js installation

Initialize a React project using Vite

Install dependencies using npm

Modify the default project structure

Create a functional React component

Run and verify a development server

🛠 Technologies Used

Node.js – JavaScript runtime

npm – Package manager

Vite – Fast build tool and dev server

React – UI library

JavaScript (ES6+)

🚀 Setup Instructions
1. Check Node.js Installation

Open a terminal and run:

node -v

If a version number appears, Node.js is installed correctly.

2. Create the Project
npm create vite@latest

When prompted:

Project Name: my-first-app
Framework: React
Variant: JavaScript
3. Install Dependencies
cd my-first-app
npm install
4. Clean Up Default Files

Delete:

src/App.css
src/index.css

Open src/App.jsx and remove all existing code.

5. Implement the Component

Replace src/App.jsx with:

function App() {
  return (
    <h1>Hello World, I am [Your Name]</h1>
  );
}

export default App;
6. Run the Development Server
npm run dev

The terminal will display a local URL similar to:

http://localhost:5173/

Open the link in your browser to view the application.

📂 Project Structure
my-first-app/
│
├── node_modules/        # Installed dependencies
├── public/              # Static assets
├── src/
│   ├── App.jsx          # Main component
│   └── main.jsx         # Application entry point
│
├── index.html           # Root HTML file
├── package.json         # Project metadata & dependencies
├── package-lock.json    # Dependency lock file
└── vite.config.js       # Vite configuration
✅ Expected Output

When running the project, the browser should display:

Hello World, I am [Your Name]
📌 Conclusion

This project establishes a basic workflow for building React applications using Vite. It demonstrates project initialization, dependency installation, component creation, and running a development server.

This setup will serve as the foundation for future React development and more advanced component-based applications.