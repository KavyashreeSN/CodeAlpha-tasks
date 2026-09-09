const User = require('../models/User');

// Register a new user
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const user = await User.create({ name, email, password });

    // Store user info in session
    req.session.userId = user._id;
    req.session.userName = user.name;

    // Wait for session to save before responding
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.status(201).json({
          success: true,
          message: 'Account created! Please login.',
          user: { id: user._id, name: user.name, email: user.email },
        });
      }

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        user: { id: user._id, name: user.name, email: user.email },
      });
    });
  } catch (error) {
    console.error('Registration error:', error);

    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    if (error.name === 'ValidationError') {
      const msg = Object.values(error.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ success: false, message: msg });
    }

    res.status(500).json({ success: false, message: 'Server error during registration' });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    req.session.userId = user._id;
    req.session.userName = user.name;

    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.status(500).json({ success: false, message: 'Login failed. Please try again.' });
      }

      res.json({
        success: true,
        message: 'Login successful',
        user: { id: user._id, name: user.name, email: user.email },
      });
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

// Logout user
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Could not logout' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: true, message: 'Logged out successfully' });
  });
};

// Get current logged-in user
exports.getMe = (req, res) => {
  if (req.session && req.session.userId) {
    return res.json({
      success: true,
      user: { id: req.session.userId, name: req.session.userName },
    });
  }
  res.json({ success: false, user: null });
};
