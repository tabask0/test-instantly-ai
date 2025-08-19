# Frontend Structure - Apple Mail Style Email App

## Overview

This frontend is built with Next.js and Material-UI, following Apple Mail design principles with a clean, modern interface.

## Architecture

### Components (`src/components/`)

- **Layout.js** - Main app layout with AppBar
- **Sidebar.js** - Apple Mail-style sidebar with email list and navigation
- **EmailViewer.js** - Email display with actions (reply, forward, delete, etc.)
- **ComposeModal.js** - Email composition form with all required fields
- **AIGenerationModal.js** - AI-powered email generation interface

### API Services (`src/api/`)

- **emailService.js** - Centralized API calls for email operations
  - CRUD operations for emails
  - AI generation with streaming support
  - EventSource implementation for real-time updates

### Pages (`src/pages/`)

- **index.js** - Main application page with state management
- **\_app.js** - App wrapper with MUI theme provider

## Design Principles

### Apple Mail Style Features

1. **Sidebar Design**

   - Clean navigation with icons
   - Email list with status indicators
   - Compose button at bottom
   - Proper spacing and typography

2. **Email Viewer**

   - Header with subject and actions
   - Meta information display
   - Clean body text presentation
   - Action buttons (reply, forward, delete, archive, star)

3. **Compose Interface**

   - Modal-based composition
   - All required fields (To, CC, BCC, Subject, Body)
   - AI integration button
   - Professional form layout

4. **AI Generation**
   - Streaming content display
   - Test endpoint toggle
   - User-friendly prompt interface
   - Real-time generation feedback

## Features

### Core Functionality

- ✅ Email list with Apple Mail design
- ✅ Email viewing and composition
- ✅ AI-powered email generation
- ✅ Streaming content display
- ✅ Reply and forward functionality
- ✅ Test endpoint for demo purposes

### Technical Features

- ✅ Component-based architecture
- ✅ Service layer for API calls
- ✅ Real-time streaming with EventSource
- ✅ Responsive Material-UI design
- ✅ State management with React hooks
- ✅ Error handling and user feedback

## Usage

### Starting the App

```bash
cd frontend
yarn install
yarn dev
```

### AI Generation

1. Click "AI ✨" button in compose form
2. Describe your email
3. Choose between OpenAI or test endpoint
4. Watch real-time generation
5. Edit generated content as needed

### Test Endpoint

- Toggle "Use test endpoint" for demo without OpenAI
- Generates sample content for testing
- Perfect for development and demonstrations

## Design System

### Colors

- Primary: #007aff (Apple Blue)
- Background: #f8f9fa (Light Gray)
- Text: #1d1d1f (Dark Gray)
- Borders: #e0e0e0 (Light Border)

### Typography

- Headers: 600 weight
- Body: Normal weight
- Captions: Smaller, muted colors

### Spacing

- Consistent 8px grid system
- Proper padding and margins
- Clean visual hierarchy
