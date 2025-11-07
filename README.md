# QR Code Generator

A QR code generator with customizable styling and MCP integration. Built with HTML, CSS, and JavaScript and Designed in Figma !!

## Features

**Web App**
- Style presets for custom QR code designs
- Logo upload support
- Export as SVG or PNG
- Real-time preview
- Dark theme interface

**MCP Integration**
- Generate QR codes via Claude Desktop and Cursor
- HTTP endpoint at /api/mcp
- Access all style presets programmatically

## Getting Started

**Prerequisites**
- Node.js 18 or higher
- npm

**Installation**

1. Clone or download this repository
2. Install dependencies:
   ```
   npm install
   ```

**Running the Application**

Start the server:
npm start

The application will be available at:
- Web App: http://localhost:3000
# Project Structure

- index.html - Main HTML structure
- styles.css - Styling
- app.js - Web application logic
- qr-generator.js - Shared QR generation utility
- mcp-server.js - MCP HTTP server
- presets.json - Style preset configurations
- package.json - Dependencies and scripts

# Technologies

- HTML5
- CSS3
- JavaScript ES6+
- qr-code-styling library
- Express.js
- Node.js

# Development

**Scripts**
- npm start - Start the development server
- npm install - Install dependencies

**Environment Variables**
- PORT - Server port, default is 3000

# Deployment

**Local Deployment**
1. Install dependencies: npm install
2. Start server: npm start
3. Access at http://localhost:3000

# License

MIT License
