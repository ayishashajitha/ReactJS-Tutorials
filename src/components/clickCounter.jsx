import React, { Component } from 'react';
import withCounter from './withCounter';

class ClickCounter extends Component {
  render() {
    const { count, incrementCount, name } = this.props;

    return (
      <div className="counter-box">
        <h2>Click Counter</h2>

        <p>Hello {name}!</p>

        <h1>{count}</h1>

        <button onClick={incrementCount}>
          Click Me
        </button>
      </div>
    );
  }
}

export default withCounter(ClickCounter, 5);