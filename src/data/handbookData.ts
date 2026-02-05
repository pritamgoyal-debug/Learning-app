 export interface Subtopic {
   id: string;
   title: string;
   slug: string;
   content: string;
 }
 
 export interface Topic {
   id: string;
   title: string;
   slug: string;
   subtopics: Subtopic[];
 }
 
 export const handbookData: Topic[] = [
   {
     id: "installation",
     title: "Installation",
     slug: "installation",
     subtopics: [
       {
         id: "getting-started",
         title: "Getting Started",
         slug: "getting-started",
         content: `# Getting Started with React
 
 React is a JavaScript library for building user interfaces. It lets you create reusable UI components and efficiently update the DOM when your data changes.
 
 ## Prerequisites
 
 Before you begin, make sure you have:
 - Node.js version 14.0 or higher installed
 - npm or yarn package manager
 - A code editor (VS Code recommended)
 - Basic knowledge of HTML, CSS, and JavaScript
 
 ## Quick Start
 
 The easiest way to get started with React is using Create React App:
 
 \`\`\`bash
 npx create-react-app my-app
 cd my-app
 npm start
 \`\`\`
 
 This will create a new React application with a modern build setup configured.
 
 ## What You'll Learn
 
 In this handbook, you'll learn:
 - How to create and nest components
 - How to add markup and styles
 - How to display data
 - How to render conditions and lists
 - How to respond to events and update the screen
 - How to share data between components
 
 ## Next Steps
 
 Once you have your development environment set up, you're ready to start learning React. Continue to the next section to add React to an existing website.`
       },
       {
         id: "add-react-to-website",
         title: "Add React to a Website",
         slug: "add-react-to-website",
         content: `# Add React to a Website
 
 You can add React to an existing HTML page in under a minute. This approach is perfect for adding interactive components to an existing project.
 
 ## Step 1: Add a DOM Container
 
 First, add an empty \`<div>\` tag to mark the spot where you want to display something with React:
 
 \`\`\`html
 <div id="like-button-container"></div>
 \`\`\`
 
 ## Step 2: Add Script Tags
 
 Next, add three \`<script>\` tags to the HTML page right before the closing \`</body>\` tag:
 
 \`\`\`html
 <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
 <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
 <script src="like-button.js"></script>
 \`\`\`
 
 ## Step 3: Create a React Component
 
 Create a file called \`like-button.js\` next to your HTML page:
 
 \`\`\`javascript
 function LikeButton() {
   const [liked, setLiked] = React.useState(false);
 
   if (liked) {
     return 'You liked this!';
   }
 
   return React.createElement(
     'button',
     { onClick: () => setLiked(true) },
     'Like'
   );
 }
 
 const container = document.getElementById('like-button-container');
 const root = ReactDOM.createRoot(container);
 root.render(React.createElement(LikeButton));
 \`\`\`
 
 ## Using JSX (Optional)
 
 The above example uses plain JavaScript. If you want to use JSX, you'll need to add Babel to compile it. This is recommended for larger applications.`
       },
       {
         id: "create-react-app",
         title: "Create a New React App",
         slug: "create-react-app",
         content: `# Create a New React App
 
 When starting a new React project, we recommend using a toolchain that provides a production-ready build setup.
 
 ## Create React App
 
 Create React App is a comfortable environment for learning React and the best way to start building a new single-page application:
 
 \`\`\`bash
 npx create-react-app my-app
 \`\`\`
 
 This command creates a new folder with all the necessary files and configurations.
 
 ## Project Structure
 
 After creation, your project should look like this:
 
 \`\`\`
 my-app/
   README.md
   node_modules/
   package.json
   public/
     index.html
     favicon.ico
   src/
     App.css
     App.js
     index.css
     index.js
 \`\`\`
 
 ## Available Scripts
 
 In the project directory, you can run:
 
 - \`npm start\` - Runs the app in development mode
 - \`npm test\` - Launches the test runner
 - \`npm run build\` - Builds the app for production
 
 ## Alternative: Vite
 
 For faster development experience, consider using Vite:
 
 \`\`\`bash
 npm create vite@latest my-app -- --template react
 cd my-app
 npm install
 npm run dev
 \`\`\`
 
 Vite offers faster hot module replacement and quicker build times.`
       },
       {
         id: "cdn-links",
         title: "CDN Links",
         slug: "cdn-links",
         content: `# CDN Links
 
 Both React and ReactDOM are available over a CDN. These links are useful for quick prototyping or adding React to an existing page.
 
 ## Development Versions
 
 For development, use these unminified versions:
 
 \`\`\`html
 <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
 <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
 \`\`\`
 
 ## Production Versions
 
 For production, use these minified and optimized versions:
 
 \`\`\`html
 <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
 <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
 \`\`\`
 
 ## Why Use CDN?
 
 - Quick prototyping without build setup
 - Adding React to existing projects incrementally
 - Educational purposes and demos
 
 ## Considerations
 
 - CDN versions are not recommended for production applications
 - They don't include the benefits of tree-shaking
 - Consider using a bundler like webpack or Vite for production`
       },
       {
         id: "release-channels",
         title: "Release Channels",
         slug: "release-channels",
         content: `# Release Channels
 
 React uses multiple release channels to manage different levels of stability.
 
 ## Latest Channel
 
 The Latest channel is used for stable, semver React releases. It's what you get when you install React from npm:
 
 \`\`\`bash
 npm install react
 \`\`\`
 
 This is the recommended channel for all production applications.
 
 ## Canary Channel
 
 The Canary channel tracks the main branch of the React repository. These are release candidates for the next semver release:
 
 \`\`\`bash
 npm install react@canary
 \`\`\`
 
 Use Canary to test upcoming features before they're released.
 
 ## Experimental Channel
 
 The Experimental channel includes experimental APIs and features:
 
 \`\`\`bash
 npm install react@experimental
 \`\`\`
 
 Experimental features may change significantly or be removed entirely.
 
 ## Version Numbering
 
 - Latest releases follow semver (e.g., 18.2.0)
 - Canary releases include a hash (e.g., 18.3.0-canary-abc123)
 - Experimental releases are labeled accordingly
 
 ## Choosing a Channel
 
 | Channel | Best For |
 |---------|----------|
 | Latest | Production apps |
 | Canary | Testing new features |
 | Experimental | Exploring future APIs |`
       }
     ]
   },
   {
     id: "main-concepts",
     title: "Main Concepts",
     slug: "main-concepts",
     subtopics: [
       {
         id: "hello-world",
         title: "Hello World",
         slug: "hello-world",
         content: `# Hello World
 
 The smallest React example looks like this:
 
 \`\`\`jsx
 const root = ReactDOM.createRoot(document.getElementById('root'));
 root.render(<h1>Hello, world!</h1>);
 \`\`\`
 
 It displays a heading saying "Hello, world!" on the page.
 
 ## How to Read This Guide
 
 In this guide, we will examine the building blocks of React apps: elements and components. Once you master them, you can create complex apps from small reusable pieces.
 
 ## Knowledge Level Assumptions
 
 React is a JavaScript library, so we'll assume you have a basic understanding of the JavaScript language. If you don't feel very confident, we recommend going through a JavaScript tutorial first to check your knowledge level.`
       },
       {
         id: "introducing-jsx",
         title: "Introducing JSX",
         slug: "introducing-jsx",
         content: `# Introducing JSX
 
 Consider this variable declaration:
 
 \`\`\`jsx
 const element = <h1>Hello, world!</h1>;
 \`\`\`
 
 This funny tag syntax is neither a string nor HTML. It is called JSX, and it is a syntax extension to JavaScript.
 
 ## Why JSX?
 
 React embraces the fact that rendering logic is inherently coupled with other UI logic: how events are handled, how the state changes over time, and how the data is prepared for display.
 
 ## Embedding Expressions in JSX
 
 You can put any valid JavaScript expression inside curly braces in JSX:
 
 \`\`\`jsx
 const name = 'Josh Perez';
 const element = <h1>Hello, {name}</h1>;
 \`\`\`
 
 ## JSX is an Expression Too
 
 After compilation, JSX expressions become regular JavaScript function calls and evaluate to JavaScript objects.`
       },
       {
         id: "rendering-elements",
         title: "Rendering Elements",
         slug: "rendering-elements",
         content: `# Rendering Elements
 
 Elements are the smallest building blocks of React apps. An element describes what you want to see on the screen.
 
 ## Rendering an Element into the DOM
 
 Let's say there is a \`<div>\` somewhere in your HTML file:
 
 \`\`\`html
 <div id="root"></div>
 \`\`\`
 
 We call this a "root" DOM node because everything inside it will be managed by React DOM.
 
 \`\`\`jsx
 const root = ReactDOM.createRoot(document.getElementById('root'));
 const element = <h1>Hello, world</h1>;
 root.render(element);
 \`\`\`
 
 ## Updating the Rendered Element
 
 React elements are immutable. Once you create an element, you can't change its children or attributes. The only way to update the UI is to create a new element and pass it to \`root.render()\`.`
       },
       {
         id: "components-and-props",
         title: "Components and Props",
         slug: "components-and-props",
         content: `# Components and Props
 
 Components let you split the UI into independent, reusable pieces, and think about each piece in isolation.
 
 ## Function and Class Components
 
 The simplest way to define a component is to write a JavaScript function:
 
 \`\`\`jsx
 function Welcome(props) {
   return <h1>Hello, {props.name}</h1>;
 }
 \`\`\`
 
 This function is a valid React component because it accepts a single "props" object argument with data and returns a React element.
 
 ## Rendering a Component
 
 \`\`\`jsx
 const root = ReactDOM.createRoot(document.getElementById('root'));
 const element = <Welcome name="Sara" />;
 root.render(element);
 \`\`\`
 
 ## Composing Components
 
 Components can refer to other components in their output. This lets us use the same component abstraction for any level of detail.`
       },
       {
         id: "state-and-lifecycle",
         title: "State and Lifecycle",
         slug: "state-and-lifecycle",
         content: `# State and Lifecycle
 
 This page introduces the concept of state and lifecycle in a React component.
 
 ## Converting a Function to a Class
 
 State is similar to props, but it is private and fully controlled by the component.
 
 ## Using State Correctly
 
 There are three things you should know about \`setState()\`:
 
 1. **Do Not Modify State Directly**
 
 \`\`\`jsx
 // Wrong
 this.state.comment = 'Hello';
 
 // Correct
 this.setState({comment: 'Hello'});
 \`\`\`
 
 2. **State Updates May Be Asynchronous**
 
 React may batch multiple \`setState()\` calls into a single update for performance.
 
 3. **State Updates are Merged**
 
 When you call \`setState()\`, React merges the object you provide into the current state.`
       }
     ]
   },
   {
     id: "advanced-guides",
     title: "Advanced Guides",
     slug: "advanced-guides",
     subtopics: [
       {
         id: "accessibility",
         title: "Accessibility",
         slug: "accessibility",
         content: `# Accessibility
 
 Web accessibility (also referred to as a11y) is the design and creation of websites that can be used by everyone.
 
 ## Why Accessibility?
 
 Accessibility support is necessary to allow assistive technology to interpret web pages. React fully supports building accessible websites, often by using standard HTML techniques.
 
 ## Standards and Guidelines
 
 - **WCAG** - Web Content Accessibility Guidelines provide guidelines for creating accessible web sites.
 - **WAI-ARIA** - The Web Accessibility Initiative - Accessible Rich Internet Applications document contains techniques for building fully accessible JavaScript widgets.
 
 ## Semantic HTML
 
 Semantic HTML is the foundation of accessibility in a web application. Using the various HTML elements to reinforce the meaning of information in our websites will often give us accessibility for free.`
       },
       {
         id: "code-splitting",
         title: "Code-Splitting",
         slug: "code-splitting",
         content: `# Code-Splitting
 
 Bundling is great, but as your app grows, your bundle will grow too. Code-splitting is a feature supported by bundlers which can create multiple bundles.
 
 ## import()
 
 The best way to introduce code-splitting into your app is through the dynamic \`import()\` syntax:
 
 \`\`\`jsx
 // Before
 import { add } from './math';
 
 // After
 import('./math').then(math => {
   console.log(math.add(16, 26));
 });
 \`\`\`
 
 ## React.lazy
 
 \`React.lazy\` lets you render a dynamic import as a regular component:
 
 \`\`\`jsx
 const OtherComponent = React.lazy(() => import('./OtherComponent'));
 \`\`\`
 
 This will automatically load the bundle containing the \`OtherComponent\` when this component is first rendered.`
       },
       {
         id: "context",
         title: "Context",
         slug: "context",
         content: `# Context
 
 Context provides a way to pass data through the component tree without having to pass props down manually at every level.
 
 ## When to Use Context
 
 Context is designed to share data that can be considered "global" for a tree of React components, such as the current authenticated user, theme, or preferred language.
 
 ## Creating Context
 
 \`\`\`jsx
 const ThemeContext = React.createContext('light');
 
 function App() {
   return (
     <ThemeContext.Provider value="dark">
       <Toolbar />
     </ThemeContext.Provider>
   );
 }
 \`\`\`
 
 ## useContext Hook
 
 \`\`\`jsx
 function ThemedButton() {
   const theme = useContext(ThemeContext);
   return <button className={theme}>Themed Button</button>;
 }
 \`\`\``
       },
       {
         id: "error-boundaries",
         title: "Error Boundaries",
         slug: "error-boundaries",
         content: `# Error Boundaries
 
 Error boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI.
 
 ## Introducing Error Boundaries
 
 A class component becomes an error boundary if it defines either \`static getDerivedStateFromError()\` or \`componentDidCatch()\`:
 
 \`\`\`jsx
 class ErrorBoundary extends React.Component {
   constructor(props) {
     super(props);
     this.state = { hasError: false };
   }
 
   static getDerivedStateFromError(error) {
     return { hasError: true };
   }
 
   componentDidCatch(error, errorInfo) {
     logErrorToMyService(error, errorInfo);
   }
 
   render() {
     if (this.state.hasError) {
       return <h1>Something went wrong.</h1>;
     }
     return this.props.children;
   }
 }
 \`\`\`
 
 ## Where to Place Error Boundaries
 
 You can wrap top-level route components or individual widgets to protect them from crashing the rest of the application.`
       }
     ]
   },
   {
     id: "api-reference",
     title: "API Reference",
     slug: "api-reference",
     subtopics: [
       {
         id: "react-api",
         title: "React",
         slug: "react-api",
         content: `# React Top-Level API
 
 React is the entry point to the React library. If you use ES6 with npm, you can write \`import React from 'react'\`.
 
 ## Overview
 
 ### Components
 
 React components let you split the UI into independent, reusable pieces:
 
 - \`React.Component\`
 - \`React.PureComponent\`
 - \`React.memo\`
 
 ### Creating React Elements
 
 - \`createElement()\`
 - \`createFactory()\`
 
 ### Transforming Elements
 
 - \`cloneElement()\`
 - \`isValidElement()\`
 - \`React.Children\`
 
 ### Fragments
 
 - \`React.Fragment\`
 
 ### Refs
 
 - \`React.createRef\`
 - \`React.forwardRef\`
 
 ### Suspense
 
 - \`React.lazy\`
 - \`React.Suspense\``
       },
       {
         id: "react-dom-api",
         title: "ReactDOM",
         slug: "react-dom-api",
         content: `# ReactDOM
 
 The react-dom package provides DOM-specific methods that can be used at the top level of your app.
 
 ## Overview
 
 ### React 18 APIs
 
 - \`createRoot()\` - Creates a root to render React elements
 - \`hydrateRoot()\` - Same as createRoot but for server-rendered content
 
 ### Legacy APIs (React 17 and earlier)
 
 - \`render()\` - Renders a React element into the DOM
 - \`hydrate()\` - For hydrating server-rendered markup
 - \`unmountComponentAtNode()\` - Removes a mounted React component
 
 ## Browser Support
 
 React supports all modern browsers, including IE11 with polyfills.
 
 ## createRoot
 
 \`\`\`jsx
 import { createRoot } from 'react-dom/client';
 
 const container = document.getElementById('root');
 const root = createRoot(container);
 root.render(<App />);
 \`\`\``
       },
       {
         id: "dom-elements",
         title: "DOM Elements",
         slug: "dom-elements",
         content: `# DOM Elements
 
 React implements a browser-independent DOM system for performance and cross-browser compatibility.
 
 ## Differences In Attributes
 
 There are a number of attributes that work differently between React and HTML:
 
 ### className
 
 To specify a CSS class, use the \`className\` attribute:
 
 \`\`\`jsx
 <div className="menu">Menu</div>
 \`\`\`
 
 ### htmlFor
 
 Since \`for\` is a reserved word in JavaScript, React uses \`htmlFor\`:
 
 \`\`\`jsx
 <label htmlFor="name">Name</label>
 \`\`\`
 
 ### style
 
 The \`style\` attribute accepts a JavaScript object:
 
 \`\`\`jsx
 <div style={{ color: 'blue', fontSize: 20 }}>Styled</div>
 \`\`\`
 
 ### dangerouslySetInnerHTML
 
 React's replacement for using \`innerHTML\` in the browser DOM:
 
 \`\`\`jsx
 <div dangerouslySetInnerHTML={{ __html: '<b>Bold</b>' }} />
 \`\`\``
       }
     ]
   },
   {
     id: "hooks",
     title: "Hooks",
     slug: "hooks",
     subtopics: [
       {
         id: "hooks-intro",
         title: "Introducing Hooks",
         slug: "hooks-intro",
         content: `# Introducing Hooks
 
 Hooks are a new addition in React 16.8. They let you use state and other React features without writing a class.
 
 ## Motivation
 
 Hooks solve a wide variety of seemingly unconnected problems in React that we've encountered over five years of writing and maintaining tens of thousands of components:
 
 - **It's hard to reuse stateful logic between components**
 - **Complex components become hard to understand**
 - **Classes confuse both people and machines**
 
 ## No Breaking Changes
 
 Before we continue, note that Hooks are:
 
 - **Completely opt-in.** You can try Hooks in a few components without rewriting any existing code.
 - **100% backwards-compatible.** Hooks don't contain any breaking changes.
 - **Available now.** Hooks are now available with the release of v16.8.0.`
       },
       {
         id: "hooks-overview",
         title: "Hooks at a Glance",
         slug: "hooks-overview",
         content: `# Hooks at a Glance
 
 This page provides an overview of Hooks for experienced React users.
 
 ## State Hook
 
 \`\`\`jsx
 import React, { useState } from 'react';
 
 function Example() {
   const [count, setCount] = useState(0);
 
   return (
     <div>
       <p>You clicked {count} times</p>
       <button onClick={() => setCount(count + 1)}>
         Click me
       </button>
     </div>
   );
 }
 \`\`\`
 
 ## Effect Hook
 
 \`\`\`jsx
 import React, { useState, useEffect } from 'react';
 
 function Example() {
   const [count, setCount] = useState(0);
 
   useEffect(() => {
     document.title = \`You clicked \${count} times\`;
   });
 
   return (
     <p>You clicked {count} times</p>
   );
 }
 \`\`\`
 
 ## Rules of Hooks
 
 - Only call Hooks at the top level
 - Only call Hooks from React functions`
       },
       {
         id: "use-state",
         title: "useState",
         slug: "use-state",
         content: `# useState
 
 \`useState\` is a Hook that lets you add React state to function components.
 
 ## Declaring a State Variable
 
 \`\`\`jsx
 const [count, setCount] = useState(0);
 \`\`\`
 
 \`useState\` returns a pair: the current state value and a function that lets you update it.
 
 ## Functional Updates
 
 If the new state is computed using the previous state, you can pass a function to setState:
 
 \`\`\`jsx
 setCount(prevCount => prevCount + 1);
 \`\`\`
 
 ## Lazy Initial State
 
 If the initial state is the result of an expensive computation, you may provide a function instead:
 
 \`\`\`jsx
 const [state, setState] = useState(() => {
   const initialState = someExpensiveComputation(props);
   return initialState;
 });
 \`\`\`
 
 ## Bailing out of a state update
 
 If you update a State Hook to the same value as the current state, React will bail out without rendering the children or firing effects.`
       },
       {
         id: "use-effect",
         title: "useEffect",
         slug: "use-effect",
         content: `# useEffect
 
 The Effect Hook lets you perform side effects in function components.
 
 ## Basic Usage
 
 \`\`\`jsx
 useEffect(() => {
   document.title = 'Hello World';
 });
 \`\`\`
 
 ## Effects with Cleanup
 
 Some effects require cleanup to prevent memory leaks:
 
 \`\`\`jsx
 useEffect(() => {
   const subscription = props.source.subscribe();
   return () => {
     subscription.unsubscribe();
   };
 });
 \`\`\`
 
 ## Conditionally Firing an Effect
 
 Pass an array of dependencies to control when the effect runs:
 
 \`\`\`jsx
 useEffect(() => {
   document.title = \`You clicked \${count} times\`;
 }, [count]); // Only re-run if count changes
 \`\`\`
 
 ## Empty Dependency Array
 
 Passing an empty array \`[]\` means the effect runs only once on mount:
 
 \`\`\`jsx
 useEffect(() => {
   fetchData();
 }, []);
 \`\`\``
       },
       {
         id: "use-context",
         title: "useContext",
         slug: "use-context",
         content: `# useContext
 
 \`useContext\` accepts a context object and returns the current context value.
 
 ## Basic Usage
 
 \`\`\`jsx
 const themes = {
   light: { foreground: "#000", background: "#eee" },
   dark: { foreground: "#fff", background: "#222" }
 };
 
 const ThemeContext = React.createContext(themes.light);
 
 function App() {
   return (
     <ThemeContext.Provider value={themes.dark}>
       <Toolbar />
     </ThemeContext.Provider>
   );
 }
 
 function ThemedButton() {
   const theme = useContext(ThemeContext);
   return (
     <button style={{ background: theme.background, color: theme.foreground }}>
       I am styled by theme context!
     </button>
   );
 }
 \`\`\`
 
 ## When to Use Context
 
 Context is designed for data that needs to be accessible by many components at different nesting levels. Apply it sparingly because it makes component reuse more difficult.`
       }
     ]
   }
 ];
 
 // Helper to get flattened list of all subtopics with their parent topic
 export function getAllSubtopics(): Array<{ topic: Topic; subtopic: Subtopic; index: number }> {
   const result: Array<{ topic: Topic; subtopic: Subtopic; index: number }> = [];
   let index = 0;
   
   handbookData.forEach(topic => {
     topic.subtopics.forEach(subtopic => {
       result.push({ topic, subtopic, index });
       index++;
     });
   });
   
   return result;
 }
 
 export function getSubtopicBySlug(topicSlug: string, subtopicSlug: string): { topic: Topic; subtopic: Subtopic } | null {
   const topic = handbookData.find(t => t.slug === topicSlug);
   if (!topic) return null;
   
   const subtopic = topic.subtopics.find(s => s.slug === subtopicSlug);
   if (!subtopic) return null;
   
   return { topic, subtopic };
 }