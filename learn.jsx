/*1. dependencies vo package hoti h jispe project run krega or dev dependencies hoti h development dependencies jisse development kr paate h
{dependencies are packages required for the app to run.They are needed in production.
dev dependencies are packages needed only during development.Not required in production.}
the very first file run is index.html it is entery point for browser then js file run*/


/* 2. react me component ek building block hota h jo ki jsx return krta h means ek (html + js)
Th nink of components as building blocks of a React application. Each component returns some JSX (JavaScript + HTML) that describes how a part of the UI should appear.
/*function Welcome() {
  return <h1>Hello, Ayushi!</h1>;
}A React component is just a JavaScript function that returns JSX.
But a plain function does not return JSX and is not used for rendering UI.*/


/*3. jsx is javascript xml but in the original documentation there is no fulll form 
jsx is syntax extension for js that let you write html like markup inside the js file  
. Is JSX mandatory for React?
No, JSX is not mandatory. You can write React components using pure JavaScript (React.createElement()), 
but JSX makes the code more readable and concise.
You can use {} to embed JavaScript expressions
*/


//4. Function call in react
/*You often call a function in React when a user does something — like clicking a button.
calling a function "onClick" */
/*
function Hello() { // comopnent
  function sayHello() { //function
    alert('Hello from React!');
  }
  return (
    <div>
      <button onClick={sayHello}>Click Me</button>
    </div>
  );
}
export default Hello;
//4.1calling a function with parameter
<button onClick={() => sayHello('Ayushi')}>Click</button> 
*/

/*5.State
state me koi value change hui to re render kregi component taki Ui me data update hokr visible hojaye
state mutable or dynamic hoti h agr hume use krna h to import krna hoga
In React, state refers to a built-in object that is used to store dynamic data in a component. 
When the state changes,React automatically re-renders the component to reflect those changes in the UI
Local to the component: Each component can have its own state.
Triggers re-render: When you update the state using the special function setState, the component re-renders.
Managed using useState (in functional components).
5.1 Why Use state?
To keep track of user inputs
To store temporary data (like toggles, counters, form values, etc.)
To conditionally render content
//code
import React, { useState } from 'react';
function ToggleText() {
  const [showText, setShowText] = useState(true);
  const [current value of sate = showtext, function to update the value of current state= setshowtext] = useState(true);
  return (
    <div>
      {showText && <p>Hello, I am visible!</p>}
      <button onClick={() => setShowText(!showText)}>
        Toggle Text
      </button>
    </div>
  );
}
export default ToggleText;
*/


/* 6. Hooks
In React, Hooks are special functions that let you “hook into” React features 
(like state, lifecycle, context, etc.) in functional components.
Why Hooks?
Before Hooks, these features were only available in class components. 
Hooks allow you to use them in functional components, making code cleaner and easier to maintain.
jinke start me "use" likha hoga vo hook
| Hook            | Purpose                                                  |
| --------------- | -------------------------------------------------------- |
| `useState()`    | Adds local state to functional components                |
| `useEffect()`   | Performs side effects (like fetching data, timers, etc.) |
| `useContext()`  | Accesses values from React Context                       |
| `useRef()`      | Creates a reference to a DOM element or value            |
| `useMemo()`     | Memoizes expensive calculations                          |
| `useCallback()` | Memoizes functions to avoid unnecessary re-renders       |
| `useReducer()`  | An alternative to `useState` for complex state logic     |
 
Rules of Hooks:
Only call Hooks at the top level (not inside loops, conditions, or nested functions)
Only call Hooks from React functions (components or custom hooks)
import { useState } from "react";
function App(){
  const[fruits, setFruits] = useState("apple")
  const handleFruit = ()=>{
    setFruit("Banana")
  }
      return(
        <div>
          <h1>state in react js</h1>
          <h1>{fruits}</h1>
          <button onClick={handleFruit}> Change fruit</button>
        </div>
      )
}
 fruit is state name and setfruit is update state name */


 /*7. Toggle or hide and show
 In React, a toggle typically means switching between two states — 
 like show/hide, true/false, or light/dark mode.
import { useState } from "react";
function App(){
const[display, setDisplay] = useState(True)
  return (
    <>
    <div className="p-4">
    <button onClick={handleToggle} className="bg-blue-500 text-white px-4 py-2 rounded">
      {isVisible ? "Hide" : "Show"} Text
    </button>
    A button element.

//7.1 onClick={handleToggle} → this means when the button is clicked,
 it calls the function handleToggle(), 
which toggles the state isVisible.
This is a ternary operator {isVisible ? "Hide" : "Show"} (short form of if-else).
If isVisible is true, the button will display:--"Hide Text"
If isVisible is false, it will display:--"Show Text"
  </div>
    </>
  )
}*/


/* 8 Props
In React, props (short for "properties") are a way to pass data from one component to another,
typically from a parent component to a child component.
What Are Props?
Props are read-only.
They allow component reusability by making components dynamic and customizable.
Props are passed into a component as an object.
How to use props ?
1. passing props
function App() {
  return <Greeting name="Ayushi" />;
}
2. recieving Props
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
------
// What is happening overall?
App component renders the Greeting component and passes a prop: name="Ayushi".
Greeting component receives that prop via props and displays:
➤ Hello, Ayushi!
------
}
3. Multiple props 
function App() {
  return <Profile name="Ayushi" age={22} />;
}
function Profile({ name, age }) {
  return (
    <p>
      Name: {name}, Age: {age}
    </p>
  );
}
4. 
passing function to props
function App() {
  const sayHello = () => alert("Hello!");

  return <Button handleClick={sayHello} />;
}
function Button({ handleClick }) {
  return <button onClick={handleClick}>Click Me</button>;
}
   OR
    
To Handle User Interaction and Events
We can also pass functions as props to handle events like clicks, form submissions, etc.
function Parent() {
  const handleClick = () => alert("Button clicked!");
  return <Button onClick={handleClick} />;
}
function Button({ onClick }) {
  return <button onClick={onClick}>Click Me</button>;
}

*/
/*
Get input
function InputExample() {
  const [inputValue, setInputValue] = useState('');
  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
  return (
    <div>
      <input 
        type="text" 
        value={inputValue} 
        onChange={handleChange} 
        placeholder="Enter something..." 
      />
      <p>You typed: {inputValue}</p>
    </div>
  );
}
export default InputExample;
const [inputValue, setInputValue] = useState('');
Declares a state variable called inputValue.a 
Initializes it to an empty string ''.
onChange={handleChange}
This function runs every time the user types in the input box.
It updates the state using setInputValue.
value={inputValue}
Binds the input field to the inputValue state.
This makes it a controlled input.
<p>You typed: {inputValue}</p>
Displays the current input value in real-tim
 */


// 9 VDOM
// VDOM stands for Virtual Document Object Model — 
// a lightweight JavaScript copy of the real DOM that React uses to update the UI efficiently.
// Why Virtual DOM?
// Directly updating the real DOM is slow. So React:
// Creates a Virtual DOM (a JS object that represents the UI).
// Makes changes to the Virtual DOM first.
// Compares the new Virtual DOM with the previous one using a diffing algorithm.
// Applies only the differences (minimal updates) to the real DOM.

/*10 React Fibre
React Fiber is the reimplementation of React's core algorithm introduced with React 16.
It’s how React handles reconciliation (i.e., how it updates the UI efficiently when your data changes).
In Simple Terms:
Think of Fiber as the brain of React that:
Breaks the UI rendering work into small chunks (units of work).
Pauses and resumes rendering when needed.
Makes UI updates more responsive and smooth.
 Why was Fiber introduced?
React’s old algorithm (Stack Reconciler) worked in a synchronous and blocking way. 
It couldn’t stop in the middle of work to handle more urgent updates. Fiber was introduced to solve that.
key features are ability to pause, abort or reuse work as new update; 
the ability to assign priority to different of updates
fibre jo nyi algo likhi thi usme agr list ki performance ko improve krna h to har ek itereation p keys ka use krna hi pdega
What is reconcillition ?
the algo react use to differntiate one tree with another to determine which part need to be update
 */


/*11
React Router is a standard library for routing in React applications. 
It enables navigation between different components (pages) without refreshing the page.
React Router helps you navigate between pages in a React app — just like switching pages on a website, but without refreshing the whole page.
<Link to="/about">About</Link>  // No reload, super smooth ✅
| Concept         | Meaning                                  |
| --------------- | ---------------------------------------- |
| `BrowserRouter` | Wraps your entire app                    |
| `Route`         | Says which component shows for which URL |
| `Link`          | Creates clickable navigation links       |
| `useNavigate()` | Helps redirect using JavaScript          |
| `Outlet`        | Shows nested routes                      |

*/

/* 12

 **What is Context API in React?**

The **Context API** is a feature in React that allows us to **share data across multiple components** 
without having to pass it manually through props at every level.
It helps avoid something called **"prop drilling"**, where we have to pass props from parent → child → grandchild, even if only the grandchild needs it.

**Why do we need Context API?**
Normally, if we want to send data from a top-level component to a deeply nested component, 
we pass it through props step-by-step. This becomes messy and hard to manage.

Context API solves this problem by:
* Creating a **central place to store data**
* Allowing any component in the tree to **access this data directly**
 **How does Context API work?**

There are 3 main steps:

1. **Create Context**
   We use `createContext()` to create a context object.

2. **Provide Context**
   We wrap our component tree using `<Context.Provider>` and pass the value we want to share.

3. **Consume Context**
   Any child component can use `useContext(ContextName)` to access the shared value.

 **Code Example**

```jsx
// 1. Create context
const MyContext = createContext();

// 2. Provide context
<MyContext.Provider value="Hello">
   <ChildComponent />
</MyContext.Provider>

// 3. Use context
const value = useContext(MyContext);
```
 Real-Life Example

Think of Context like a **school notice board**. 
Instead of telling each student individually about an announcement, 
you just put it on the board (Context). Now every student (component) can read it directly — no need to pass it around.

When should we use Context API?
* When you have **global data** like:
  * Theme (dark/light mode)
  * Logged-in user info
  * Language setting
  * Cart data in shopping apps
  
 Advantages
* Reduces prop drilling
* Keeps code cleaner and more organized
* Makes data sharing easy and fast

Limitation
* Not meant for **frequently changing data** (like real-time updates)
* Can lead to unnecessary re-renders if not managed properly

> "Context API is a built-in way in React to share global data with multiple components efficiently, 
without manually passing props at every level. It improves code clarity and is best used for themes, 
auth data, and settings across the app."

*/


/*13.
What is Dynamic Routing?

> Dynamic routing lets you create pages that change based on **URL parameters**.
 Real-Life Example
You’re building a blog website:
* `/post/1` → shows post with ID 1
* `/post/2` → shows post with ID 2

You don’t want to create separate files for every post — instead, you use **one component** and load the data dynamically using the URL!
Step-by-Step: Dynamic Routing with React Router

Step 1: Create a Route with a Dynamic Parameter

```jsx
// App.js
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Post from './Post';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/post/:id" element={<Post />} />
      </Routes>
    </BrowserRouter>
  );
}
```
 Step 2: Use `useParams()` to Access URL Data

```jsx
// Post.js
import { useParams } from 'react-router-dom';

function Post() {
  const { id } = useParams(); // get the dynamic part from the URL

  return (
    <div>
      <h2>Showing post number: {id}</h2>
    </div>
  );
}

export default Post;
```
 Try Visiting

* `/post/1` → shows `Showing post number: 1`
* `/post/hello` → shows `Showing post number: hello`
* It changes **based on the URL**
 Where is it Used?

* Blog post pages (`/blog/:id`)
* Product details (`/product/:id`)
* User profiles (`/user/:username`)
* Anything that changes with URL!

 Bonus: Simulate Fetching Data

```jsx
function Post() {
  const { id } = useParams();
  const fakePosts = {
    1: "My first blog post",
    2: "Learning React is fun!",
    3: "Context API explained",
  };

  return (
    <div>
      <h2>{fakePosts[id] || "Post not found"}</h2>
    </div>
  );
}
```
 Summary

| Term          | Meaning                              |
| ------------- | ------------------------------------ |
| `:id`         | Dynamic part of the route            |
| `useParams()` | Hook to access dynamic data from URL |
| Reusability   | Same component for multiple URLs     |

*/