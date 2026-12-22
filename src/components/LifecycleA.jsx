import React, { Component } from 'react';
import LifecycleB from './LifecycleB';

class LifecycleA extends Component {
  constructor(props) {
    super(props);

    console.log('LifecycleA constructor');

    this.state = {
      name: 'Ayishaa'
    };
  }

  static getDerivedStateFromProps(props, state) {
    console.log('LifecycleA getDerivedStateFromProps');
    return null;
  }

  shouldComponentUpdate() {
    console.log('LifecycleA shouldComponentUpdate');
    return true;
  }

  getSnapshotBeforeUpdate() {
    console.log('LifecycleA getSnapshotBeforeUpdate');
    return null;
  }

  componentDidMount() {
    console.log('LifecycleA componentDidMount');
  }

  componentDidUpdate() {
    console.log('LifecycleA componentDidUpdate');
  }

  changeState = () => {
    this.setState({
      name: 'Codevolution'
    });
  };

  render() {
    console.log('LifecycleA render');

    return (
      <div>
        <h1>Lifecycle A - Parent Component</h1>

        <p>Name: {this.state.name}</p>

        <button onClick={this.changeState}>
          Change State
        </button>

        <LifecycleB name={this.state.name} />
      </div>
    );
  }
}

export default LifecycleA;