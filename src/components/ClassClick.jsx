import React, { Component } from 'react';

class ClassClick extends Component {
  constructor(props) {
    super(props);

    this.state = {
      message: ''
    };
  }

  clickHandler = () => {
    this.setState({
      message: 'Class Button Clicked!!!'
    });
  };

  render() {
    return (
      <div>
        <h2>Class Component</h2>

        <button onClick={this.clickHandler}>
          Click Me
        </button>

        <h3>{this.state.message}</h3>
      </div>
    );
  }
}

export default ClassClick;