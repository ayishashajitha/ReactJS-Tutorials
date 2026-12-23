import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, info) {
    console.log('Error caught:', error);
    console.log('Error details:', info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-card">
          <h2>Something went wrong!</h2>
          <p>This component could not be loaded.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;