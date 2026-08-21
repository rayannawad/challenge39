import ErrorBoundary from "./components/ErrorBoundary";

import ErrorBoundaryDemo
  from "./pages/ErrorBoundaryDemo";


function App() {

  return (
    <ErrorBoundary>

      <ErrorBoundaryDemo />

    </ErrorBoundary>
  );

}


export default App;