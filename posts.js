const express = require('express');
const router = express.Router();
const Post = require('../models/Post');



// GET all posts (R - Read All)
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 }); // Sort by newest first
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// CREATE a new post (C - Create)
router.post('/', async (req, res) => {
    const post = new Post({
        title: req.body.title,
        content: req.body.content,
    });
    try {
        const newPost = await post.save();
        res.status(201).json(newPost);
    } catch (err) {
        // 400 means client error (e.g., missing title/content)
        res.status(400).json({ message: err.message });
    }
});

// GET a single post (R - Read One)
router.get('/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (post == null) {
            return res.status(404).json({ message: 'Cannot find post' });
        }
        res.json(post);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;