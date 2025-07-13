// Import modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./model'); // Ensure correct model file

const app = express();
const port = 3005;

// MongoDB Connection
mongoose.connect(
  "mongodb+srv://diyamariyashibu:user@cluster0.wzckxd.mongodb.net/Blood_donation?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => console.log("MongoDB connected successfully"))
.catch((err) => console.error(" MongoDB connection error:", err));

// Middleware
app.use(cors());
app.use(express.json());

// Default route
app.get('/', (req, res) => {
  res.send(' Blood Donation API is running');
});


// ✍️ Register/Signup Route (for users & admin)
app.post('/signup', async (req, res) => {

  const { fullName, email, password, role } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).send("Email already registered");

    const newUser = new User({ fullName, email, password, role });
    await newUser.save();

    res.status(201).send("Signup successful");
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).send("Error signing up");
  }
});


// 🔐 Login Route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).send("User not found");
    if (user.password !== password) return res.status(401).send("Incorrect password");

    // Send minimal info (could expand to token-based auth)
    res.json({
      message: "Login successful",
      fullName: user.fullName,
      role: user.role,
      id: user._id
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).send("Login failed");
  }
});


// 👥 Get All Users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.send(users);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).send({ error: error.message });
  }
});


// 🧪 Search Donors with Filters
app.get('/donors', async (req, res) => {
  try {
    const { district, bloodGroup, willingToDonate } = req.query;
    const filter = {};

    if (district) filter.address = { $regex: district, $options: 'i' };
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (willingToDonate) filter.willingToDonate = willingToDonate;

    const donors = await User.find(filter);
    res.json(donors);
  } catch (error) {
    console.error("Donor search error:", error);
    res.status(500).send({ error: error.message });
  }
});


// ❌ Delete User
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.send("User deleted successfully");
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).send({ error: error.message });
  }
});


// ✏️ Update User
app.put('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.send("User updated successfully");
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).send({ error: error.message });
  }
});


// Start Server
app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});
