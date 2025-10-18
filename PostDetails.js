import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/posts';

function PostDetails() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams(); 

    useEffect(() => {
        axios.get(`${API_URL}/${id}`)
            .then(response => {
                setPost(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching post details:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div>Loading post...</div>;
    if (!post) return <div>Post not found.</div>;

    return (
        <div className="post-detail-container">
            <h1>{post.title}</h1>
            <p className="post-meta">
                Published on: {new Date(post.createdAt).toLocaleDateString()}
            </p>
            <div className="post-content">
                <p>{post.content}</p>
            </div>
        </div>
    );
}

export default PostDetails;