import React, { Component } from 'react';

class HoverCounter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0
    };
  }

  incrementCount = () => {
    this.setState(prevState => ({
      count: prevState.count + 1
    }));
  };

  render() {
    return (
      <div className="rp-card">
        <h2>Hover Counter</h2>
        <h1>{this.state.count}</h1>

        <div
          className="rp-hover"
          onMouseEnter={this.incrementCount}
        >
          Hover Here
        </div>
      </div>
    );
  }
}

export default HoverCounter;