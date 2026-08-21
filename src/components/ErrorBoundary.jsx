import React from "react";


class ErrorBoundary
  extends React.Component {

  constructor(props) {

    super(props);

    this.state = {
      hasError: false,
      error: null,
    };

  }


  static getDerivedStateFromError(
    error
  ) {

    return {
      hasError: true,
      error,
    };

  }


  componentDidCatch(
    error,
    errorInfo
  ) {

    console.error(
      "Error Boundary caught an error:",
      error
    );

    console.error(
      "Error information:",
      errorInfo
    );

  }


  handleRetry = () => {

    /*
      Reset the Error Boundary.
    */

    this.setState({
      hasError: false,
      error: null,
    });

  };


  render() {

    if (this.state.hasError) {

      return (
        <div className="error-boundary">

          <div className="error-boundary-card">

            <div className="error-icon">
              ⚠️
            </div>


            <h1>
              Something went wrong
            </h1>


            <p>
              An unexpected error occurred
              while displaying this part of
              the application.
            </p>


            <button
              onClick={
                this.handleRetry
              }
            >
              Try Again
            </button>

          </div>

        </div>
      );

    }


    return this.props.children;

  }

}


export default ErrorBoundary;