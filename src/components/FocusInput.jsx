import React, { Component } from 'react';
import Input from './Input';

class FocusInput extends Component {
  constructor(props) {
    super(props);

    this.componentRef = React.createRef();
  }

  clickHandler = () => {
    this.componentRef.current.focusInput();
  };

  render() {
    return (
      <div className="focus-container">
        <h1>Refs with Class Components</h1>

        <div className="focus-box">
          <h2>Focus Input Example</h2>

          <Input ref={this.componentRef} />

          <button onClick={this.clickHandler}>
            Focus Input
          </button>
        </div>
      </div>
    );
  }
}

export default FocusInput;