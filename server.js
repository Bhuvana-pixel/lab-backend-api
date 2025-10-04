const express = require('express'); 
const mongoose = require('mongoose'); 
const bodyParser = require('body-parser'); 
const cors = require('cors'); 

const app = express(); 
app.use(cors()); 
app.use(bodyParser.json()); 

// ✅ Replace <db_password> with your actual MongoDB password
mongoose.connect('mongodb+srv://devops_2:123@bhuvaneswari.rzbbphn.mongodb.net/?retryWrites=true&w=majority&appName=Bhuvaneswari', { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
}) 
.then(() => console.log("✅ MongoDB Atlas Connected")) 
.catch(err => console.log("❌ Connection Error:", err)); 

// Routes
const itemRoutes = require('./routes/itemRoutes'); 
app.use('/api/items', itemRoutes); 

// Server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
