const express = require('express');
const Post = require('../models/post');
const auth = require('../middleware/auth');

const router = express.Router();


// Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Create post (protected)
router.post('/', auth, async (req, res) => {
  const { title, content } = req.body;
  try {
    const newPost = new Post({ title, content, author: 'Anonymous', userId: req.user.id }); // Author can be username if fetched
    await newPost.save();
    res.json(newPost);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Update post (protected, owner only)
router.put('/:id', auth, async (req, res) => {
  const { title, content } = req.body;
  try {
    let post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: 'Post not found' });
    if (post.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'User not authorized' });

    post.title = title;
    post.content = content;
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Delete post (protected, owner only)
router.delete('/:id', auth, async (req, res) => {
  try {
    let post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: 'Post not found' });
    if (post.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'User not authorized' });

    await post.remove();
    res.json({ msg: 'Post removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;