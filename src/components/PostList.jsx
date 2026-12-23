import React, { Component } from 'react';
import axios from 'axios';

class PostList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      posts: [],
      loading: true,
      error: ''
    };
  }

  componentDidMount() {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        this.setState({
          posts: response.data,
          loading: false
        });
      })
      .catch(() => {
        this.setState({
          error: 'Unable to fetch posts.',
          loading: false
        });
      });
  }

  render() {
    const { posts, loading, error } = this.state;

    return (
      <div className="http-container">
        <h1>HTTP GET Request</h1>

        <p>Fetching posts from an API</p>

        {loading && <p>Loading posts...</p>}

        {error && <p className="http-error">{error}</p>}

        <div className="post-list">
          {posts.slice(0, 10).map(post => (
            <div className="post-card" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default PostList;