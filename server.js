require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleWare/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

// Routes for testing purposes
// app.get('/', (req, res) => {
//   res.status(200).send('API is running...');
// });
// app.get('/api/users', (req, res) => {
//   res.send('User route is working').status(200);
// });
// app.get('/api/books', (req, res) => {
//   res.send('Book route is working').status(200);
// });
// app.get('/api/auth', (req, res) => {
//   res.send('Auth route is working').status(200);
// });
// app.get('/api/admin', (req, res) => {
//   res.send('Admin route is working').status(200);
// });


// app.post('/api/auth/login', (req, res) => {
//   res.send('Login route is working').status(200);
// });
// app.post('/api/auth/register', (req, res) => {
//   res.send('Register route is working').status(200);
// });
// app.post('/api/admin/create-admin', (req, res) => {
//   res.send('Create admin route is working').status(200);
// });
// app.post('/api/books', (req, res) => {
//   res.send('Create book route is working').status(200);
// });

// app.delete('/api/books', (req, res) => {
//   res.send('Delete books by id route is working').status(200);
// });
// app.put('/api/books/:id', (req, res) => {
//   res.send('Update book route is working').status(200);
// });
// app.delete('/api/users/:id', (req, res) => {
//   res.send('Delete user route is working').status(200);
// });



app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

// app.use(notFound);
// app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on Port http://localhost:${PORT}`);
});
