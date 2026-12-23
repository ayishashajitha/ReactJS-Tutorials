import React, { Component } from 'react';
import withCounter from './withCounter';

class HoverCounter extends Component {
  render() {
    const { count, incrementCount, name } = this.props;

    return (
      <div className="counter-box">
        <h2>Hover Counter</h2>

        <p>Hello {name}!</p>

        <h1>{count}</h1>

        <div
          className="hover-area"
          onMouseEnter={incrementCount}
        >
          Hover Here
        </div>
      </div>
    );
  }
}

export default withCounter(HoverCounter, 2);