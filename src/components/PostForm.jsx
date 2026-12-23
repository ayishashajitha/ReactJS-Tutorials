import React, { Component } from 'react';
import axios from 'axios';

class PostForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      userId: '',
      title: '',
      body: '',
      response: null,
      error: '',
      loading: false
    };
  }

  changeHandler = event => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  submitHandler = event => {
    event.preventDefault();

    const { userId, title, body } = this.state;

    this.setState({
      loading: true,
      error: '',
      response: null
    });

    axios
      .post('https://jsonplaceholder.typicode.com/posts', {
        userId: Number(userId),
        title,
        body
      })
      .then(response => {
        this.setState({
          response: response.data,
          loading: false
        });
      })
      .catch(() => {
        this.setState({
          error: 'Unable to submit post.',
          loading: false
        });
      });
  };

  render() {
    const {
      userId,
      title,
      body,
      response,
      error,
      loading
    } = this.state;

    return (
      <div className="http-container">
        <h1>HTTP POST Request</h1>

        <p>Submit a new post using Axios</p>

        <form
          className="http-form"
          onSubmit={this.submitHandler}
        >
          <label htmlFor="userId">User ID</label>

          <input
            id="userId"
            type="number"
            name="userId"
            value={userId}
            onChange={this.changeHandler}
            min="1"
            required
          />

          <label htmlFor="title">Title</label>

          <input
            id="title"
            type="text"
            name="title"
            value={title}
            onChange={this.changeHandler}
            required
          />

          <label htmlFor="body">Body</label>

          <textarea
            id="body"
            name="body"
            value={body}
            onChange={this.changeHandler}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Post'}
          </button>
        </form>

        {response && (
          <div className="http-success">
            <h3>Post Submitted Successfully!</h3>
            <p>Post ID: {response.id}</p>
            <p>Title: {response.title}</p>
          </div>
        )}

        {error && <p className="http-error">{error}</p>}
      </div>
    );
  }
}

export default PostForm;