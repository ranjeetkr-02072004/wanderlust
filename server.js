const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Load listings data
const loadListings = () => {
  try {
    const data = fs.readFileSync('./data/listings.json', 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// API Routes
app.get('/api/listings', (req, res) => {
  const listings = loadListings();
  const { search, location } = req.query;
  
  let filtered = listings;
  if (search) {
    filtered = filtered.filter(listing => 
      listing.title.toLowerCase().includes(search.toLowerCase()) ||
      listing.location.toLowerCase().includes(search.toLowerCase())
    );
  }
  if (location) {
    filtered = filtered.filter(listing => 
      listing.location.toLowerCase().includes(location.toLowerCase())
    );
  }
  
  res.json(filtered);
});

app.post('/api/bookings', (req, res) => {
  const { listingId, checkIn, checkOut, guests } = req.body;
  
  // Simple booking simulation
  const booking = {
    id: Date.now(),
    listingId,
    checkIn,
    checkOut,
    guests,
    status: 'confirmed'
  };
  
  res.json({ success: true, booking });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Wanderlust server running on port ${PORT}`);
});