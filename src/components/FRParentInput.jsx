import React, { Component } from 'react';
import FRInput from './FRInput';

class FRParentInput extends Component {
  constructor(props) {
    super(props);

    this.inputRef = React.createRef();
  }

  clickHandler = () => {
    this.inputRef.current.focus();
  };

  render() {
    return (
      <div className="focus-container">
        <h1>Forwarding Refs Tutorial</h1>

        <div className="focus-box">
          <h2>Focus Input Example</h2>

          <FRInput ref={this.inputRef} />

          <button onClick={this.clickHandler}>
            Focus Input
          </button>
        </div>
      </div>
    );
  }
}

export default FRParentInput;