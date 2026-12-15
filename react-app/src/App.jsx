/*when you run the app, this is what you will see on the screen because this is the content of the App component. multiple elements can be returned from a component, but they must be wrapped in a single parent element. */
// function App() {
//   return <p>Hello, Vite + React!</p><p>Welcome to your new React app!</p>;
//  }

// In this case, we are using a React fragment (<>...</>) to wrap the two <p> elements. so the final code would look like this:
function App() {
  return (
    <>
      <h1 className="text-center">Hello, Vite + React!</h1>
    </>
  );
}

export default App;
