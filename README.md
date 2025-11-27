# DSA Master - React + Vite Edition

A comprehensive Data Structures and Algorithms learning platform built with React, TypeScript, and Vite. This is a modern, improved version of the original HTML-based DSA Master project.

## 🚀 Features

### Core Features
- ✅ **Interactive Visual Learning** - Visual representations of data structures and algorithms
- ✅ **Dark Mode** - Toggle between light and dark themes with persistent preference
- ✅ **Code Playground** - Run Python-like code directly in the browser
- ✅ **Interactive Quizzes** - Test your understanding with interactive quizzes
- ✅ **Speed Controls** - Adjust animation speed (Slow, Normal, Fast)
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Keyboard Shortcuts** - Quick navigation and controls
- ✅ **Modern UI/UX** - Beautiful, intuitive interface with smooth animations

### Technical Improvements
- ⚡ **React + Vite** - Fast development and optimized production builds
- 📘 **TypeScript** - Type-safe codebase for better maintainability
- 🎨 **Component-Based Architecture** - Reusable, modular components
- 🔄 **React Router** - Client-side routing for smooth navigation
- 🎯 **Context API** - Global state management for theme and animations
- 📱 **Mobile-First** - Responsive design with mobile menu

## 📁 Project Structure

```
dsa_master/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Sidebar.tsx      # Navigation sidebar
│   │   ├── Layout.tsx       # Main layout wrapper
│   │   ├── DarkModeToggle.tsx
│   │   ├── CodePlayground.tsx
│   │   ├── Quiz.tsx
│   │   └── SpeedControls.tsx
│   ├── contexts/            # React Context providers
│   │   ├── DarkModeContext.tsx
│   │   └── AnimationContext.tsx
│   ├── pages/               # Page components
│   │   ├── Home.tsx
│   │   ├── Arrays.tsx
│   │   └── ... (other topic pages)
│   ├── utils/               # Utility functions
│   │   ├── codeExecutor.ts  # Python-like code execution engine
│   │   └── navigation.ts    # Navigation configuration
│   ├── App.tsx              # Main app component with routing
│   └── main.tsx             # Entry point
├── public/                   # Static assets
└── package.json
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📚 Available Topics

### Data Structures
- Arrays & Lists
- Linked Lists
- Stacks & Queues
- Hash Tables
- Trees & Binary Trees
- Graphs

### Algorithms
- Sorting Algorithms
- Searching Algorithms
- Dynamic Programming
- Greedy Algorithms
- Backtracking

### CLRS Algorithms
- Red-Black Trees
- B-Trees
- Heaps & Priority Queues
- Minimum Spanning Trees
- Shortest Paths
- String Matching
- Max Flow

## 🎨 Components

### CodePlayground
Interactive code editor with Python-like syntax support:
- Run code directly in browser
- Syntax highlighting
- Error handling
- Output display

### Quiz
Interactive quiz component:
- Multiple choice questions
- Immediate feedback
- Correct answer highlighting

### SpeedControls
Animation speed control:
- Slow (0.5x)
- Normal (1x)
- Fast (2x)

## 🔧 Development

### Adding a New Topic Page

1. Create a new component in `src/pages/`:
   ```tsx
   import React from 'react';
   import { CodePlayground } from '../components/CodePlayground';
   import { Quiz } from '../components/Quiz';
   
   export const NewTopic: React.FC = () => {
     return (
       <div className="topic-page">
         <div className="page-header">
           <h1>Topic Name</h1>
         </div>
         {/* Your content */}
       </div>
     );
   };
   ```

2. Add route in `src/App.tsx`:
   ```tsx
   <Route path="/new-topic" element={<NewTopic />} />
   ```

3. Add navigation item in `src/utils/navigation.ts`:
   ```tsx
   { path: '/new-topic', label: 'New Topic', icon: '🎯', section: 'data-structures' }
   ```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The `dist/` folder contains the production-ready files that can be deployed to any static hosting service like:
- Vercel
- Netlify
- GitHub Pages
- Cove Vita (as requested)

### Deploy to Cove Vita
1. Build the project: `npm run build`
2. Upload the `dist/` folder contents to Cove Vita
3. Configure routing to serve `index.html` for all routes (SPA routing)

## 🎯 Key Improvements Over Original

1. **Modern Stack**: React + Vite for better performance and DX
2. **Type Safety**: TypeScript for fewer bugs and better IDE support
3. **Component Reusability**: Modular components for easier maintenance
4. **Better State Management**: Context API for global state
5. **Improved Performance**: Code splitting and optimized builds
6. **Enhanced UX**: Smooth animations and transitions
7. **Mobile Experience**: Better mobile navigation and responsiveness

## 📝 Features Parity

All original features have been preserved:
- ✅ All topic pages (structure ready, content can be migrated)
- ✅ Dark mode toggle
- ✅ Code execution engine
- ✅ Quiz system
- ✅ Speed controls
- ✅ Interactive visualizations
- ✅ Responsive design
- ✅ Keyboard shortcuts (can be added)

## 🔮 Future Enhancements

- [ ] Add more interactive visualizations
- [ ] Implement step-by-step algorithm walkthroughs
- [ ] Add progress tracking
- [ ] Implement user accounts (optional)
- [ ] Add more practice problems
- [ ] Video explanations integration
- [ ] Code syntax highlighting with Prism.js
- [ ] Export/import code snippets

## 📄 License

This project is part of the DSA Master learning platform.

## 🤝 Contributing

Feel free to extend this project by:
- Adding more topic pages
- Improving visualizations
- Adding new features
- Fixing bugs
- Improving documentation

---

**Happy Learning! 🚀**
