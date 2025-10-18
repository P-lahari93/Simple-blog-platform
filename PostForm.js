import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/posts';

function PostForm() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        
        axios.post(API_URL, { title, content })
            .then(response => {
                console.log('Post created:', response.data);
                // Redirect to the homepage after creation
                navigate('/');
            })
            .catch(error => {
                console.error("Error creating post:", error);
                alert("Failed to create post. See console for details.");
            });
    };
    
    return (
        <div className="post-form-container">
            <h2>Create New Post</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="title">Title:</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="content">Content:</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows="10"
                        required
                    />
                </div>
                <button type="submit" className="submit-button">Publish Post</button>
            </form>
        </div>
    );
}

export default PostForm;