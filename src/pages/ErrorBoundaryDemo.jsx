import { useState } from "react";

import BuggyComponent
  from "../components/BuggyComponent";


function ErrorBoundaryDemo() {

  const [showBug, setShowBug] =
    useState(false);


  return (
    <div className="demo-page">

      <div className="demo-card">

        <h1>
          Error Boundary Demo
        </h1>


        <p className="description">
          This page demonstrates how an
          Error Boundary protects the UI
          from rendering errors.
        </p>


        <div className="normal-content">

          <h2>
            Application is working
          </h2>

          <p>
            This content is displayed
            normally.
          </p>

        </div>


        {!showBug && (

          <button
            className="danger-button"
            onClick={() =>
              setShowBug(true)
            }
          >
            Trigger Rendering Error
          </button>

        )}


        {showBug && (

          <BuggyComponent />

        )}

      </div>

    </div>
  );
}


export default ErrorBoundaryDemo;