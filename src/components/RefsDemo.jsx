import React, { Component } from 'react';

class RefsDemo extends Component {
  constructor(props) {
    super(props);

    this.inputRef = React.createRef();

    this.state = {
      message: ''
    };
  }

  componentDidMount() {
    this.inputRef.current.focus();
  }

  clickHandler = () => {
    const name = this.inputRef.current.value;

    this.setState({
      message: `Hello ${name}!`
    });
  };

  render() {
    return (
      <div className="refs-container">
        <h1>React Refs Tutorial</h1>

        <div className="refs-box">
         
          <p>Enter your name:</p>

          <input
            type="text"
            ref={this.inputRef}
            placeholder="Enter your name"
          />

          <br />

          <button onClick={this.clickHandler}>
            Show Name
          </button>

          <h3>{this.state.message}</h3>
        </div>
      </div>
    );
  }
}

export default RefsDemo;
