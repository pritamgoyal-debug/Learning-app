export interface Subtopic {
  id: string;
  title: string;
  slug: string;
  content: string;
  tryItCode?: string;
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
     title: "JavaScript",
     slug: "installation",
  subtopics: [
       {
  id: "js-data-types",
  title: "Data Types, Arrays, Objects & Functions",
  slug: "data-types",
  content: `# JavaScript Data Types, Arrays, Objects & Functions

## Primitive Data Types
JavaScript has 7 primitive types:
- string
- number
- boolean
- undefined
- null
- symbol
- bigint

\`\`\`js
let name = "Pritam";
let age = 21;
let isStudent = true;
\`\`\`

## Arrays
Arrays store ordered collections of values.

\`\`\`js
const fruits = ["apple", "banana", "mango"];
fruits.push("orange");
\`\`\`

## Objects
Objects store key-value pairs.

\`\`\`js
const user = {
  name: "Pritam",
  role: "Intern",
  active: true
};
\`\`\`

## Functions
Functions help reuse logic.

\`\`\`js
function greet(name) {
  return "Hello " + name;
}
\`\`\`

## Arrow Functions
Shorter syntax for functions.

\`\`\`js
const greet = (name) => \`Hello \${name}\`;
\`\`\`
`
  ,
  tryItCode: `// Try editing and running this!
const user = { name: "Pritam", age: 21 };
const nums = [1, 2, 3];

console.log("Name:", user.name);
console.log("Sum:", nums.reduce((a, b) => a + b, 0));
`
},
{
  id: "js-control-flow",
  title: "Control Flow & Operators",
  slug: "control-flow",
  content: `# Control Flow in JavaScript

## If-Else
\`\`\`js
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
\`\`\`

## Switch
\`\`\`js
switch(day) {
  case "Monday":
    console.log("Start");
    break;
  default:
    console.log("Other day");
}
\`\`\`

## Loops
\`\`\`js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
\`\`\`

## Operators
\`\`\`js
let sum = 10 + 5;
let isEqual = (10 === "10"); // false
\`\`\`
`
  ,
  tryItCode: `const age = 17;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

const day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start");
    break;
  default:
    console.log("Other day");
}
`
},
{
  id: "js-events",
  title: "Events in JavaScript",
  slug: "events",
  content: `# JavaScript Events

Events allow interaction with the user.

## Click Event
\`\`\`html
<button id="btn">Click me</button>
\`\`\`

\`\`\`js
document.getElementById("btn")
  .addEventListener("click", () => {
    alert("Button clicked");
  });
\`\`\`

## Common Events
- click
- input
- submit
- mouseover
`
  ,
  tryItCode: `// Basic event simulation
function handleClick() {
  console.log("Button clicked");
}

handleClick();
`
},
{
  id: "js-hof",
  title: "Higher-Order Functions",
  slug: "higher-order-functions",
  content: `# Higher-Order Functions

## map
\`\`\`js
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
\`\`\`

## filter
\`\`\`js
const even = nums.filter(n => n % 2 === 0);
\`\`\`

## reduce
\`\`\`js
const sum = nums.reduce((acc, n) => acc + n, 0);
\`\`\`

## forEach
\`\`\`js
nums.forEach(n => console.log(n));
\`\`\`
`
  ,
  tryItCode: `const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
const evens = nums.filter(n => n % 2 === 0);
const sum = nums.reduce((acc, n) => acc + n, 0);

console.log("doubled:", doubled);
console.log("evens:", evens);
console.log("sum:", sum);
`
},
{
  id: "js-destructuring-crud",
  title: "Destructuring & CRUD Operations",
  slug: "destructuring-crud",
  content: `# Destructuring & CRUD

## Object Destructuring
\`\`\`js
const user = { name: "A", age: 20 };
const { name, age } = user;
\`\`\`

## Array Destructuring
\`\`\`js
const [first, second] = ["a", "b"];
\`\`\`

## CRUD Example
\`\`\`js
let users = [];

// Create
users.push({ id: 1, name: "A" });

// Read
users.find(u => u.id === 1);

// Update
users = users.map(u => u.id === 1 ? { ...u, name: "B" } : u);

// Delete
users = users.filter(u => u.id !== 1);
\`\`\`
`
  ,
  tryItCode: `const user = { name: "A", age: 20 };
const { name, age } = user;
console.log(name, age);

let users = [];
users.push({ id: 1, name: "A" });
users = users.map(u => u.id === 1 ? { ...u, name: "B" } : u);
console.log(users);
`
},
{
  id: "js-async",
  title: "Promises, Async/Await & Fetch",
  slug: "async-js",
  content: `# Async JavaScript

## Promises
\`\`\`js
fetch(url)
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
\`\`\`

## Async/Await
\`\`\`js
async function getData() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
\`\`\`
`
  ,
  tryItCode: `const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function demo() {
  console.log("Start");
  await wait(200);
  console.log("After 200ms");
}

demo();
`
},
{
  id: "js-dom",
  title: "DOM Manipulation & Query Selectors",
  slug: "dom",
  content: `# DOM Manipulation

## Query Selectors
\`\`\`js
const title = document.querySelector("h1");
const items = document.querySelectorAll(".item");
\`\`\`

## Updating DOM
\`\`\`js
title.textContent = "Updated Title";
title.classList.add("active");
\`\`\`
`
  ,
  tryItCode: `const title = { textContent: "Old Title" };
title.textContent = "Updated Title";
console.log(title.textContent);
`
},
{
  id: "js-modules",
  title: "Modules & ES6+ Features",
  slug: "modules-es6",
  content: `# ES6+ & Modules

## let & const
\`\`\`js
let count = 0;
const MAX = 10;
\`\`\`

## Template Literals
\`\`\`js
const msg = \`Hello \${name}\`;
\`\`\`

## Modules
\`\`\`js
// math.js
export const add = (a, b) => a + b;

// app.js
import { add } from "./math.js";
\`\`\`
`
  ,
  tryItCode: `let count = 0;
const MAX = 10;
const msg = \`Hello \${"Pritam"}\`;

console.log(count, MAX, msg);
`
}

     ]
   },
   {
     id: "main-concepts",
     title: "React Basics",
     slug: "main-concepts",
     subtopics: [
       {
  id: "react-jsx-setup",
  title: "JSX & Project Setup (CRA, Vite, Next Preview)",
  slug: "jsx-project-setup",
  content: `# JSX & Project Setup

## What is JSX?
JSX stands for JavaScript XML. It allows you to write HTML-like syntax inside JavaScript.

\`\`\`jsx
const element = <h1>Hello React</h1>;
\`\`\`

JSX is **not HTML**. It gets compiled to JavaScript.

## JSX Rules
- Must return a single parent element
- Use \`className\` instead of \`class\`
- JavaScript expressions go inside \`{}\`

\`\`\`jsx
const name = "Pritam";
return <h1>Hello {name}</h1>;
\`\`\`

## Project Setup Options

### Create React App (CRA)
Best for beginners, but slower builds.
\`\`\`bash
npx create-react-app my-app
\`\`\`

### Vite (Recommended)
Fast, lightweight, modern.
\`\`\`bash
npm create vite@latest
\`\`\`

### Next.js (Preview)
Used for production-grade apps.
\`\`\`bash
npx create-next-app
\`\`\`

## Folder Structure (Basic)
- src/
  - components/
  - pages/
  - App.jsx
`
  ,
  tryItCode: `const element = "<h1>Hello React</h1>";
const name = "Pritam";
const msg = \`Hello \${name}\`;

console.log(element);
console.log(msg);
`
},
{
  id: "react-components-props",
  title: "Components & Props",
  slug: "components-props",
  content: `# Components & Props

## What is a Component?
A component is a reusable piece of UI.

\`\`\`jsx
function Header() {
  return <h1>Training Handbook</h1>;
}
\`\`\`

## Functional Components
Modern React uses functions instead of classes.

## Props
Props allow data to be passed from parent to child.

\`\`\`jsx
function Welcome(props) {
  return <h2>Hello {props.name}</h2>;
}

<Welcome name="Pritam" />
\`\`\`

## Destructuring Props
\`\`\`jsx
function Welcome({ name }) {
  return <h2>Hello {name}</h2>;
}
\`\`\`

## Props are Read-only
You cannot modify props inside a component.
`
  ,
  tryItCode: `function Welcome(props) {
  return "Hello " + props.name;
}

console.log(Welcome({ name: "Pritam" }));
`
},
{
  id: "react-state-hooks",
  title: "State & Hooks (useState, useEffect)",
  slug: "state-hooks",
  content: `# State & Hooks

## What is State?
State represents data that changes over time.

\`\`\`jsx
import { useState } from "react";

const [count, setCount] = useState(0);
\`\`\`

## Updating State
\`\`\`jsx
<button onClick={() => setCount(count + 1)}>
  Increment
</button>
\`\`\`

## useEffect
Used for side effects like API calls.

\`\`\`jsx
import { useEffect } from "react";

useEffect(() => {
  console.log("Component mounted");
}, []);
\`\`\`

## Common useEffect Scenarios
- API calls
- Event listeners
- Timers
- Syncing props to state
`
  ,
  tryItCode: `let count = 0;
function setCount(next) {
  count = next;
  console.log("count:", count);
}

setCount(count + 1);
`
},
{
  id: "react-events",
  title: "Event Handling in React",
  slug: "event-handling",
  content: `# Event Handling in React

## Handling Events
React events are written in camelCase.

\`\`\`jsx
<button onClick={handleClick}>Click</button>
\`\`\`

## Inline Event Handlers
\`\`\`jsx
<button onClick={() => alert("Clicked")}>
  Click me
</button>
\`\`\`

## Event Object
\`\`\`jsx
function handleChange(e) {
  console.log(e.target.value);
}
\`\`\`

## Prevent Default
\`\`\`jsx
function handleSubmit(e) {
  e.preventDefault();
}
\`\`\`
`
  ,
  tryItCode: `function handleClick() {
  console.log("Clicked");
}

handleClick();
`
},
{
  id: "react-conditional-lists",
  title: "Conditional Rendering & Lists",
  slug: "conditional-lists",
  content: `# Conditional Rendering & Lists

## Conditional Rendering
\`\`\`jsx
{isLoggedIn && <Dashboard />}
\`\`\`

\`\`\`jsx
{status === "loading" ? <Loader /> : <Content />}
\`\`\`

## Rendering Lists
\`\`\`jsx
const users = ["A", "B", "C"];

{users.map(user => (
  <li key={user}>{user}</li>
))}
\`\`\`

## Keys
Keys help React identify list items efficiently.
Always use a unique key.
`
  ,
  tryItCode: `const users = ["A", "B", "C"];
const list = users.map(user => \`User: \${user}\`);
console.log(list);
`
},
{
  id: "react-router",
  title: "React Router Basics",
  slug: "react-router",
  content: `# React Router Basics

## Why Routing?
Single Page Applications need navigation without reloads.

## Installation
\`\`\`bash
npm install react-router-dom
\`\`\`

## Basic Setup
\`\`\`jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/details" element={<Details />} />
  </Routes>
</BrowserRouter>
\`\`\`

## useParams
Used to read dynamic URL values.
`
  ,
  tryItCode: `const path = "/details/123";
const id = path.split("/").pop();
console.log("route id:", id);
`
},
{
  id: "react-state-management",
  title: "Zustand (Context API – Optional)",
  slug: "zustand-context",
  content: `# State Management

## Why State Management?
To share data across multiple components.

## Context API (Basic)
\`\`\`jsx
const AppContext = createContext();
\`\`\`

Used for small apps but can get complex.

## Zustand (Recommended)
Lightweight, simple global state.

\`\`\`js
const useStore = create(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 }))
}));
\`\`\`

Zustand avoids prop drilling and boilerplate.
`
  ,
  tryItCode: `const store = { count: 0 };
const increment = () => { store.count += 1; };
increment();
console.log(store.count);
`
},
{
  id: "react-dev-tools",
  title: "Chrome DevTools & React DevTools",
  slug: "dev-tools",
  content: `# Debugging Tools

## Chrome DevTools
- Inspect elements
- Network tab for API calls
- Console logs

## React DevTools
- Inspect component tree
- View props & state
- Detect unnecessary re-renders

## Why This Matters
Good debugging skills = faster development + fewer bugs.
`
  ,
  tryItCode: `const data = { user: "Pritam", role: "Intern" };
console.log("inspect:", data);
`
},
{
  id: "react-project",
  title: "Project: Simple List + Details Page",
  slug: "react-project",
  content: `# Project: Simple List + Details Page

## Goal
Build a small React app with:
- A list page
- A details page
- Routing between them

## Features
- List of items (users/products/articles)
- Click item → navigate to details page
- URL-based navigation using React Router

## High-Level Steps

### 1. Setup Project
Use Vite or CRA.

### 2. Create Pages
- ListPage.jsx
- DetailsPage.jsx

### 3. Add Routing
Use React Router with dynamic routes:
\`/items/:id\`

### 4. Pass Data
- Use URL params
- Or shared state (Context/Zustand)

### 5. UI Enhancements
- Back button
- Loading state
- Empty state handling

## What This Project Teaches
- Components
- Props
- State
- Routing
- Real-world React structure
`
  ,
  tryItCode: `const items = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
const item = items.find(i => i.id === 2);
console.log(item);
`
}

     ]
   },
   {
     id: "advanced-guides",
     title: "Advanced React",
     slug: "advanced-guides",
     subtopics: [
       {
  id: "advanced-hooks",
  title: "Hooks in Depth (useCallback, useMemo, useReducer, Custom Hooks)",
  slug: "advanced-hooks",
  content: `# Hooks in Depth

## Why Advanced Hooks?
As applications grow, state logic, re-renders, and performance issues become harder to manage.

---

## useCallback
Memoizes a function so it doesn't get recreated on every render.

### Problem
Functions get re-created → unnecessary child re-renders.

### Solution
\`\`\`jsx
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []);
\`\`\`

Use when passing functions to memoized components.

---

## useMemo
Memoizes a computed value.

### Example
\`\`\`jsx
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);
\`\`\`

Use for:
- Expensive calculations
- Derived state

---

## useReducer
Alternative to useState for complex state logic.

### Example
\`\`\`jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    default:
      return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
\`\`\`

Best for:
- Complex state transitions
- Predictable state updates

---

## Custom Hooks
Extract reusable logic into hooks.

### Example
\`\`\`jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue(v => !v);
  return [value, toggle];
}
\`\`\`

Custom hooks improve readability and reuse.
`
  ,
  tryItCode: `let value = false;
const toggle = () => { value = !value; };
toggle();
console.log("toggle:", value);
`
},
{
  id: "performance-optimization",
  title: "Performance Optimization (Lazy Loading, Suspense, React.memo)",
  slug: "performance-optimization",
  content: `# Performance Optimization

## Why Performance Matters?
Slow renders = poor UX and wasted resources.

---

## React.memo
Prevents re-rendering if props haven't changed.

\`\`\`jsx
const Button = React.memo(({ onClick }) => {
  return <button onClick={onClick}>Click</button>;
});
\`\`\`

Best combined with useCallback.

---

## Lazy Loading
Load components only when needed.

\`\`\`jsx
const HeavyComponent = React.lazy(() => import("./HeavyComponent"));
\`\`\`

---

## Suspense
Shows fallback UI while loading.

\`\`\`jsx
<Suspense fallback={<Loader />}>
  <HeavyComponent />
</Suspense>
\`\`\`

---

## When to Optimize
- Large lists
- Heavy calculations
- Frequent re-renders

Premature optimization is worse than no optimization.
`
  ,
  tryItCode: `const expensive = (n) => n * n;
const result = expensive(12);
console.log("result:", result);
`
},
{
  id: "virtualized-lists",
  title: "Virtualized Lists (react-window / react-virtualized)",
  slug: "virtualized-lists",
  content: `# Virtualized Lists

## Problem
Rendering thousands of DOM nodes slows apps.

---

## What is Virtualization?
Only render visible items in the viewport.

---

## react-window (Recommended)
Lightweight and fast.

\`\`\`jsx
import { FixedSizeList as List } from "react-window";

<List
  height={400}
  itemCount={1000}
  itemSize={35}
  width={300}
>
  {({ index, style }) => (
    <div style={style}>Item {index}</div>
  )}
</List>
\`\`\`

---

## When to Use
- Large tables
- Logs
- Infinite scrolling feeds

Virtualization dramatically improves performance.
`
  ,
  tryItCode: `const total = 1000;
const visible = 10;
const start = 20;
const items = Array.from({ length: visible }, (_, i) => start + i);
console.log("visible items:", items);
`
},
{
  id: "prop-drilling",
  title: "Prop Drilling Solutions (Context & Custom Hooks)",
  slug: "prop-drilling",
  content: `# Prop Drilling Solutions

## What is Prop Drilling?
Passing props through multiple layers unnecessarily.

---

## Context API Solution
\`\`\`jsx
const ThemeContext = createContext();

<ThemeContext.Provider value="dark">
  <App />
</ThemeContext.Provider>
\`\`\`

Access anywhere using \`useContext\`.

---

## Custom Hook Wrapper
\`\`\`jsx
function useTheme() {
  return useContext(ThemeContext);
}
\`\`\`

---

## When to Use Context
- Global UI state
- Auth
- Theme

Avoid using Context for high-frequency updates.
`
  ,
  tryItCode: `const theme = "dark";
function useTheme() {
  return theme;
}
console.log("theme:", useTheme());
`
},
{
  id: "error-boundaries",
  title: "Error Boundaries & Suspense Fallback",
  slug: "error-boundaries",
  content: `# Error Boundaries & Suspense Fallback

## What is an Error Boundary?
Catches JavaScript errors in components.

---

## Error Boundary Example
\`\`\`jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong.</h2>;
    }
    return this.props.children;
  }
}
\`\`\`

Wrap risky components.

---

## Suspense Fallback
Handles loading states for async components.

\`\`\`jsx
<Suspense fallback={<Loading />}>
  <Component />
</Suspense>
\`\`\`

---

## Real-World Usage
- API failures
- Lazy-loaded routes
- Fault isolation

Good error handling = professional apps.
`
  ,
  tryItCode: `function risky() {
  throw new Error("Boom");
}

try {
  risky();
} catch (e) {
  console.log("caught:", e.message);
}
`
}

     ]
   },
   {
     id: "api-reference",
     title: "Next.js",
     slug: "api-reference",
     subtopics: [
       {
  id: "next-setup",
  title: "Next.js Project Setup (App Router)",
  slug: "next-setup",
  content: `# Next.js Project Setup (App Router)

## What is Next.js?
Next.js is a React framework that adds:
- File-based routing
- Server-side rendering
- API routes
- Performance optimizations

---

## Creating a Next.js App
\`\`\`bash
npx create-next-app@latest
\`\`\`

Choose:
- App Router → Yes
- TypeScript → Recommended
- Tailwind → Optional

---

## App Router Basics
\`app/\` replaces the old \`pages/\` directory.

\`\`\`
app/
 ├─ layout.tsx
 ├─ page.tsx
 └─ globals.css
\`\`\`

- \`page.tsx\` → route
- \`layout.tsx\` → shared UI
- Server components by default

---

## Why App Router?
- Better performance
- Streaming support
- Server-first architecture
`
  ,
  tryItCode: `const routes = ["app/page.tsx", "app/about/page.tsx"];
console.log("routes:", routes);
`
},
{
  id: "next-routing",
  title: "Pages & File-based Routing (Dynamic Routes)",
  slug: "next-routing",
  content: `# Pages & File-Based Routing

## Static Routes
File structure defines routes.

\`\`\`
app/about/page.tsx → /about
\`\`\`

---

## Dynamic Routes
Use square brackets.

\`\`\`
app/products/[id]/page.tsx → /products/123
\`\`\`

Access params:
\`\`\`tsx
export default function Page({ params }) {
  return <h1>{params.id}</h1>;
}
\`\`\`

---

## Nested Routes
\`\`\`
app/dashboard/settings/page.tsx
\`\`\`

Next.js automatically handles nesting.
`
  ,
  tryItCode: `const path = "app/products/[id]/page.tsx";
const route = path
  .replace("app/", "/")
  .replace("/page.tsx", "")
  .replace("[id]", "123");
console.log("route:", route);
`
},
{
  id: "next-ssr",
  title: "Server-Side Rendering (SSR) with API Call",
  slug: "next-ssr",
  content: `# Server-Side Rendering with API Calls

## What is SSR?
HTML is generated on the server for every request.

---

## Fetching Data on Server
\`\`\`tsx
async function getData() {
  const res = await fetch("https://api.example.com/data", {
    cache: "no-store"
  });
  return res.json();
}

export default async function Page() {
  const data = await getData();
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
\`\`\`

---

## Benefits
- SEO friendly
- Faster first paint
- Secure API calls

---

## When to Use
- Auth-based pages
- Dashboards
- Personalized content
`
  ,
  tryItCode: `async function getData() {
  return { ok: true };
}

getData().then(res => console.log("data:", res));
`
},
{
  id: "next-gateway-auth",
  title: "Gateway Handler & Reauth (Enterprise Web Apps)",
  slug: "gateway-reauth",
  content: `# Gateway Handler & Reauth

## Why Gateway Handling?
Enterprise apps (like IndiaMART) require:
- Token validation
- Session refresh
- Centralized auth logic

---

## Middleware Concept
Next.js middleware runs before requests.

\`\`\`ts
export function middleware(request) {
  const token = request.cookies.get("token");
  if (!token) {
    return NextResponse.redirect("/login");
  }
}
\`\`\`

---

## API Gateway Pattern
- Frontend → Gateway → Backend
- Central place for auth, headers, retries

---

## Re-auth Flow
1. API returns 401
2. Refresh token
3. Retry request
4. Redirect if refresh fails

This pattern is widely used in enterprise apps.
`
  ,
  tryItCode: `const token = null;
if (!token) {
  console.log("redirect to /login");
}
`
},
{
  id: "next-navigation",
  title: "Linking Between Pages & Navigation",
  slug: "navigation",
  content: `# Navigation in Next.js

## Link Component
\`\`\`tsx
import Link from "next/link";

<Link href="/products">Products</Link>
\`\`\`

---

## useRouter
\`\`\`tsx
import { useRouter } from "next/navigation";

const router = useRouter();
router.push("/login");
\`\`\`

---

## Back & Forward Navigation
\`\`\`tsx
router.back();
\`\`\`

Used for:
- Wizards
- Multi-step flows
`
  ,
  tryItCode: `const history = ["/", "/products", "/products/1"];
const back = history[history.length - 2];
console.log("back to:", back);
`
},
{
  id: "next-styling",
  title: "Styling Options (CSS Modules, Tailwind, Inline)",
  slug: "styling",
  content: `# Styling in Next.js

## CSS Modules
\`\`\`css
.container {
  padding: 16px;
}
\`\`\`

\`\`\`tsx
import styles from "./page.module.css";
\`\`\`

---

## Tailwind CSS
Utility-first styling.

\`\`\`tsx
<div className="p-4 text-lg font-bold">
  Hello
</div>
\`\`\`

---

## Inline Styles
\`\`\`tsx
<div style={{ marginTop: 20 }} />
\`\`\`

---

## Recommendation
- Tailwind → Large apps
- CSS Modules → Component isolation
`
  ,
  tryItCode: `const styles = { marginTop: 20 };
console.log("styles:", styles);
`
},
{
  id: "next-project",
  title: "Project: Mini Blog / Product Listing with API",
  slug: "next-project",
  content: `# Project: Mini Blog / Product Listing

## Goal
Build a Next.js app with:
- API data
- Dynamic routing
- SSR
- Navigation

---

## Features
- Product/blog listing page
- Dynamic detail page
- Server-side API fetching
- SEO friendly pages

---

## High-Level Architecture

### 1. Setup App Router
Create project with App Router.

### 2. Pages
- \`/page.tsx\` → listing
- \`/[id]/page.tsx\` → details

### 3. API Integration
Use server-side fetch.

### 4. Navigation
Link list → detail → back

### 5. Enhancements
- Loading UI
- Error handling
- Reusable layout

---

## What This Project Teaches
- App Router mental model
- SSR vs CSR
- File-based routing
- Production-ready patterns
`
  ,
  tryItCode: `const products = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
const route = \"/products/\" + products[0].id;
console.log(\"route:\", route);
`
}

     ]
   },
   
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
