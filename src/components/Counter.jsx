import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0
    };
  }

  increment() {
    this.setState(
      (prevState) => ({
        count: prevState.count + 1
      }),
      () => {
        console.log('Updated Count:', this.state.count);
      }
    );
  }

  incrementFive() {
    for (let i = 0; i < 5; i++) {
      this.setState(prevState => ({
        count: prevState.count + 1
      }));
    }
  }

 render() {
  const { count } = this.state;

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => this.increment()}>
        Increment
      </button>

      <button onClick={() => this.incrementFive()}>
        Increment 5
      </button>
    </div>
  );
}