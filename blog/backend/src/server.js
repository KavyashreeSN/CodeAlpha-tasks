import bcrypt from 'bcryptjs'
import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-change-me'
app.use(cors())
app.use(express.json())

const userSchema = new mongoose.Schema({ name: { type: String, required: true, trim: true }, email: { type: String, required: true, unique: true, lowercase: true, trim: true }, password: { type: String, required: true } }, { timestamps: true })
const postSchema = new mongoose.Schema({ title: { type: String, required: true, trim: true }, content: { type: String, required: true }, author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true } }, { timestamps: true })
const commentSchema = new mongoose.Schema({ content: { type: String, required: true, trim: true }, author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true } }, { timestamps: true })
const User = mongoose.model('User', userSchema)
const Post = mongoose.model('Post', postSchema)
const Comment = mongoose.model('Comment', commentSchema)
const tokenFor = (user) => jwt.sign({ id: user._id.toString() }, JWT_SECRET, { expiresIn: '7d' })
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email })

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) return res.status(401).json({ message: 'Authentication required.' })
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = await User.findById(payload.id)
    if (!req.user) return res.status(401).json({ message: 'User no longer exists.' })
    next()
  } catch { res.status(401).json({ message: 'Invalid or expired token.' }) }
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password || password.length < 6) return res.status(400).json({ message: 'Name, email, and a password of 6+ characters are required.' })
    if (await User.findOne({ email })) return res.status(409).json({ message: 'An account with this email already exists.' })
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) })
    res.status(201).json({ token: tokenFor(user), user: publicUser(user) })
  } catch (error) { res.status(500).json({ message: error.message }) }
})
app.post('/api/auth/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email })
    if (!user || !(await bcrypt.compare(req.body.password || '', user.password))) return res.status(401).json({ message: 'Email or password is incorrect.' })
    res.json({ token: tokenFor(user), user: publicUser(user) })
  } catch (error) { res.status(500).json({ message: error.message }) }
})
app.get('/api/posts', async (_req, res) => {
  try { res.json(await Post.find().populate('author', 'name').sort({ createdAt: -1 })) } catch (error) { res.status(500).json({ message: error.message }) }
})
app.get('/api/posts/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name')
    if (!post) return res.status(404).json({ message: 'Post not found.' })
    const comments = await Comment.find({ post: post._id }).populate('author', 'name').sort({ createdAt: -1 })
    res.json({ post, comments })
  } catch (error) { res.status(500).json({ message: error.message }) }
})
app.post('/api/posts', auth, async (req, res) => {
  try { res.status(201).json(await (await Post.create({ ...req.body, author: req.user._id })).populate('author', 'name')) } catch (error) { res.status(400).json({ message: error.message }) }
})
app.put('/api/posts/:id', auth, async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, author: req.user._id })
    if (!post) return res.status(404).json({ message: 'Post not found or you are not the author.' })
    post.title = req.body.title
    post.content = req.body.content
    await post.save()
    res.json(await post.populate('author', 'name'))
  } catch (error) { res.status(400).json({ message: error.message }) }
})
app.delete('/api/posts/:id', auth, async (req, res) => {
  try {
    const post = await Post.findOneAndDelete({ _id: req.params.id, author: req.user._id })
    if (!post) return res.status(404).json({ message: 'Post not found or you are not the author.' })
    await Comment.deleteMany({ post: post._id })
    res.json({ message: 'Post deleted.' })
  } catch (error) { res.status(400).json({ message: error.message }) }
})
app.post('/api/posts/:id/comments', auth, async (req, res) => {
  try {
    if (!req.body.content?.trim()) return res.status(400).json({ message: 'Comment cannot be empty.' })
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found.' })
    res.status(201).json(await (await Comment.create({ content: req.body.content, post: post._id, author: req.user._id })).populate('author', 'name'))
  } catch (error) { res.status(400).json({ message: error.message }) }
})
app.delete('/api/comments/:id', auth, async (req, res) => {
  try {
    const comment = await Comment.findOneAndDelete({ _id: req.params.id, author: req.user._id })
    if (!comment) return res.status(404).json({ message: 'Comment not found or you are not the author.' })
    res.json({ message: 'Comment deleted.' })
  } catch (error) { res.status(400).json({ message: error.message }) }
})

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blog_platform').then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))).catch((error) => { console.error('MongoDB connection failed:', error.message); process.exit(1) })
