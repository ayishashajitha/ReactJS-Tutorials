import React, { Component } from 'react';

class LifecycleB extends Component {
  constructor(props) {
    super(props);

    console.log('LifecycleB constructor');

    this.state = {};
  }

  static getDerivedStateFromProps(props, state) {
    console.log('LifecycleB getDerivedStateFromProps');
    return null;
  }

  componentDidMount() {
    console.log('LifecycleB componentDidMount');
  }

  render() {
    console.log('LifecycleB render');

    return <h2>Lifecycle B - Child Component</h2>;
  }
}

export default LifecycleB;