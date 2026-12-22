import React, { Component } from 'react';

class UserGreeting extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isLoggedIn: false
    };
  }

  render() {
    return (
      <div>
        <h2>
          {this.state.isLoggedIn
            ? 'Welcome Shajj!'
            : 'Welcome Guest!'}
        </h2>

        <button
          onClick={() =>
            this.setState({
              isLoggedIn: !this.state.isLoggedIn
            })
          }
        >
          {this.state.isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>
    );
  }
}

export default UserGreeting;