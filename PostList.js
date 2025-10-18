import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/posts'; // Matches your server endpoint

function PostList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch posts from the backend API
        axios.get(API_URL)
            .then(response => {
                setPosts(response.data);
                setLoading(false);
            })
            .catch(error => {
                // Log the error and still stop loading, so the component can render
                console.error("Error fetching posts:", error);
                setLoading(false);
            });
    }, []); // Empty dependency array means this runs once on component mount

    if (loading) return <div>Loading posts...</div>;
    
    // Display a message if no posts are found
    if (posts.length === 0) return <div>No posts found. Start by creating one!</div>;

    return (
        <div className="post-list-container">
            <h2>All Blog Posts</h2>
            {posts.map(post => (
                <div key={post._id} className="post-summary">
                    <h3>
                        {/* Link to the individual post details page */}
                        <Link to={`/posts/${post._id}`}>{post.title}</Link>
                    </h3>
                    <p className="post-date">
                        Published on: {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                    {/* Display a snippet of the content */}
                    <p>{post.content.substring(0, 150)}{post.content.length > 150 ? '...' : ''}</p>
                </div>
            ))}
        </div>
    );
}

export default PostList;