// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');
// require('dotenv').config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// // Connect DB
// connectDB();
// app.get("/",(req,res)=>{
//     res.send("OK")
// })
// // Routes
// app.use('/api/users', require('./routes/userRoutes'));
// app.use('/api/admins', require('./routes/adminRoutes'));
// app.use('/api/bookings', require('./routes/bookingRoutes'));
// app.use('/api/owners', require('./routes/ownerRoutes'));
// app.use('/api/turfs', require('./routes/turfRoutes')); // or wherever you saved it


// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();
const path = require('path');


// Initialize Express App
const app = express();
app.use(express.json());
app.use(cors());

// Connect DB
connectDB();

// Basic Route
app.get("/", (req, res) => {
    res.send("OK");
});

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/admins', require('./routes/adminRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/owners', require('./routes/ownerRoutes'));
app.use('/api/turfs', require('./routes/turfRoutes')); // or wherever you saved it
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Create HTTP server and bind Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // You can restrict this to your frontend URL
        methods: ["GET", "POST"]
    }
});

// Socket.IO connection logic
io.on("connection", (socket) => {
    console.log("User connected: ", socket.id);

    socket.on("chat message", (msg) => {
        io.emit("chat message", msg); // Broadcast to all users
    });

    socket.on("disconnect", () => {
        console.log("User disconnected: ", socket.id);
    });
});

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
