import React, { Component } from 'react';

class RegularComponent extends Component {
  renderCount = 0;

  render() {
    this.renderCount++;

    return (
      <div className="component-card regular-card">
        <div className="card-icon">⚡</div>

        <span className="card-badge regular-badge">
          STANDARD COMPONENT
        </span>

        <h2>Regular Component</h2>

        <p className="card-description">
          Re-renders whenever the parent updates.
        </p>

        <div className="stat-box">
          <span>Received Prop</span>
          <strong>{this.props.name}</strong>
        </div>

        <div className="stat-box">
          <span>Render Count</span>
          <strong className="regular-count">
            {this.renderCount}
          </strong>
        </div>
      </div>
    );
  }
}

export default RegularComponent;