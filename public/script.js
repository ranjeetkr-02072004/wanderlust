let allListings = [];

// Fallback data in case server is not running
const fallbackListings = [
  {
    "id": 1,
    "title": "Beachfront Villa Goa",
    "location": "Anjuna Beach, Goa",
    "price": 3000,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
    "description": "Stunning sea view villa steps from Anjuna Beach",
    "facilities": ["🏊 Private Pool", "🌊 Beach Access", "🚗 Free Parking", "🍳 Kitchen", "📶 WiFi"]
  },
  {
    "id": 2,
    "title": "Backwater Houseboat",
    "location": "Alleppey, Kerala",
    "price": 3000,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    "description": "Traditional Kerala houseboat on serene backwaters",
    "facilities": ["🛥️ Boat Ride", "🍽️ Meals Included", "🎣 Fishing", "❄️ AC", "🛏️ 2 Bedrooms"]
  },
  {
    "id": 3,
    "title": "Beach Resort Andaman",
    "location": "Havelock Island, Andaman",
    "price": 3000,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400",
    "description": "Luxury resort on pristine white sand beaches",
    "facilities": ["🤿 Scuba Diving", "🏖️ Private Beach", "🍹 Bar", "🏋️ Gym", "🧖 Spa"]
  },
  {
    "id": 4,
    "title": "Coastal Cottage Konkan",
    "location": "Tarkarli, Maharashtra",
    "price": 3000,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    "description": "Peaceful cottage near crystal clear Konkan coast",
    "facilities": ["🏄 Water Sports", "🐟 Fresh Seafood", "🌴 Garden", "🔥 Bonfire", "📶 WiFi"]
  },
  {
    "id": 9,
    "title": "Ganga Ghat Heritage Stay",
    "location": "Varanasi, Uttar Pradesh",
    "price": 3000,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1561361058-c24e01238a46?w=400",
    "description": "Spiritual stay on the sacred banks of River Ganga with Ghat views",
    "facilities": ["🛕 Temple Tours", "🪔 Ganga Aarti", "🚣 Boat Ride", "🍱 Sattvic Meals", "📶 WiFi"]
  },
  {
    "id": 10,
    "title": "Kedarnath Pilgrim Lodge",
    "location": "Kedarnath, Uttarakhand",
    "price": 3000,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400",
    "description": "Cozy mountain lodge near the sacred Kedarnath Temple in the Himalayas",
    "facilities": ["🏔️ Mountain View", "🛕 Temple Access", "🔥 Bonfire", "🍲 Hot Meals", "🧘 Meditation"]
  }
];

// Load listings on page load
document.addEventListener('DOMContentLoaded', () => {
    loadListings();
    setupModal();
    setMinDates();
});

async function loadListings() {
    try {
        const response = await fetch('/api/listings');
        if (response.ok) {
            allListings = await response.json();
        } else {
            throw new Error('Server not responding');
        }
    } catch (error) {
        console.log('Using fallback data - server may not be running');
        allListings = fallbackListings;
    }
    displayListings(allListings);
}

function displayListings(listings) {
    const grid = document.getElementById('listingsGrid');
    grid.innerHTML = '';
    
    listings.forEach(listing => {
        const card = createListingCard(listing);
        grid.appendChild(card);
    });
}

function createListingCard(listing) {
    const card = document.createElement('div');
    card.className = 'listing-card';
    card.onclick = () => openBookingModal(listing);
    
    const facilitiesHtml = listing.facilities ? 
        `<div class="listing-facilities">${listing.facilities.slice(0,3).join(' • ')}</div>` : '';
    
    card.innerHTML = `
        <img src="${listing.image}" alt="${listing.title}" class="listing-image">
        <div class="listing-info">
            <div class="listing-title">${listing.title}</div>
            <div class="listing-location">📍 ${listing.location}</div>
            <div class="listing-description">${listing.description}</div>
            ${facilitiesHtml}
            <div class="listing-details">
                <div class="listing-price">₹${listing.price}/night</div>
                <div class="listing-rating">⭐ ${listing.rating}</div>
            </div>
        </div>
    `;
    
    return card;
}

async function searchListings() {
    const searchTerm = document.getElementById('searchInput').value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    
    try {
        const response = await fetch(`/api/listings?search=${encodeURIComponent(searchTerm)}`);
        const filteredListings = await response.json();
        displayListings(filteredListings);
        
        // Scroll to listings section
        document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Error searching listings:', error);
    }
}

function openBookingModal(listing) {
    const modal = document.getElementById('bookingModal');
    const details = document.getElementById('bookingDetails');
    
    details.innerHTML = `
        <h4>${listing.title}</h4>
        <p>📍 ${listing.location}</p>
        <p>💰 ₹${listing.price}/night</p>
        <p>⭐ ${listing.rating}</p>
    `;
    
    document.getElementById('listingId').value = listing.id;
    modal.style.display = 'block';
}

function setupModal() {
    const bookingModal = document.getElementById('bookingModal');
    const paymentModal = document.getElementById('paymentModal');
    const closeBtn = document.querySelector('.close');
    const closePaymentBtn = document.querySelector('.close-payment');
    const form = document.getElementById('bookingForm');
    
    closeBtn.onclick = () => bookingModal.style.display = 'none';
    closePaymentBtn.onclick = () => {
        paymentModal.style.display = 'none';
        resetPaymentForm();
    };
    
    window.onclick = (event) => {
        if (event.target === bookingModal) {
            bookingModal.style.display = 'none';
        }
        if (event.target === paymentModal) {
            paymentModal.style.display = 'none';
            resetPaymentForm();
        }
    };
    
    form.onsubmit = async (e) => {
        e.preventDefault();
        await submitBooking();
    };
}

let currentBooking = {};
let totalPrice = 0;

async function submitBooking() {
    const checkIn = document.getElementById('bookingCheckIn').value;
    const checkOut = document.getElementById('bookingCheckOut').value;
    const guests = document.getElementById('bookingGuests').value;
    const listingId = document.getElementById('listingId').value;
    
    if (!checkIn || !checkOut) {
        alert('Please select check-in and check-out dates');
        return;
    }
    
    const listing = allListings.find(l => l.id == listingId);
    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    totalPrice = listing.price * nights;
    
    currentBooking = {
        listingId,
        listingTitle: listing.title,
        checkIn,
        checkOut,
        guests,
        nights,
        pricePerNight: listing.price,
        totalPrice
    };
    
    document.getElementById('bookingModal').style.display = 'none';
    openPaymentModal();
}

function openPaymentModal() {
    const modal = document.getElementById('paymentModal');
    const summary = document.getElementById('paymentSummary');
    
    summary.innerHTML = `
        <div class="booking-summary">
            <h4>${currentBooking.listingTitle}</h4>
            <p>📅 ${currentBooking.checkIn} to ${currentBooking.checkOut}</p>
            <p>🌙 ${currentBooking.nights} nights × ₹${currentBooking.pricePerNight}</p>
            <p>👥 ${currentBooking.guests} guests</p>
            <hr>
            <h3>Total: ₹${currentBooking.totalPrice}</h3>
        </div>
    `;
    
    modal.style.display = 'block';
}

function selectPayment(method) {
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.checked = radio.value === method;
    });
    
    const paymentForm = document.getElementById('paymentForm');
    const cardForm = document.getElementById('cardForm');
    const upiForm = document.getElementById('upiForm');
    const payBtn = document.getElementById('payNowBtn');
    
    const YOUR_UPI_ID = 'ranjeet9572264579-3@oksbi';

    paymentForm.style.display = 'block';
    cardForm.style.display = method === 'card' ? 'block' : 'none';
    payBtn.style.display = method !== 'gpay' ? 'block' : 'none';

    if (method === 'upi') {
        upiForm.style.display = 'block';
        upiForm.innerHTML = `
            <div style="background:#f0f7ff;padding:12px;border-radius:8px;text-align:center;">
                <p style="font-size:13px;color:#555;">Pay directly to:</p>
                <p style="font-size:18px;font-weight:bold;">🏦 ${YOUR_UPI_ID}</p>
                <p style="font-size:13px;color:#555;">Amount: <strong>₹${currentBooking.totalPrice}</strong></p>
                <button onclick="launchUPI('${YOUR_UPI_ID}')" style="margin-top:8px;background:#5f259f;color:white;border:none;padding:10px 20px;border-radius:6px;cursor:pointer;">
                    Open UPI App
                </button>
            </div>
        `;
    } else {
        upiForm.style.display = 'none';
    }

    if (method === 'gpay') {
        initGooglePay();
    }
}

function initGooglePay() {
    const paymentForm = document.getElementById('paymentForm');
    paymentForm.innerHTML = `
        <div class="gpay-container">
            <div class="gpay-info">
                <p><strong>📱 Pay to: 9572264579@oksbi</strong></p>
                <p>Wanderlust Travel Services</p>
            </div>
            <div class="gpay-button" onclick="launchGooglePay()">
                <img src="https://developers.google.com/pay/api/web/guides/brand-guidelines/google-pay-mark.png" 
                     alt="Google Pay" style="height: 40px;">
                <span>Pay ₹${currentBooking.totalPrice}</span>
            </div>
        </div>
    `;
}

function launchGooglePay() {
    const gpayUrl = `upi://pay?pa=9572264579@oksbi&pn=Wanderlust&am=${currentBooking.totalPrice}&cu=INR&tn=Booking-${Date.now()}`;
    
    alert(`📱 GPay Payment\n\nPay to: 9572264579@oksbi\nAmount: ₹${currentBooking.totalPrice}\nFor: ${currentBooking.listingTitle}\n\nOpening GPay...`);
    
    // Try to open GPay app
    window.location.href = gpayUrl;
    
    setTimeout(() => {
        const confirm = window.confirm('Payment completed? Click OK if payment was successful.');
        if (confirm) {
            processPayment('gpay');
        }
    }, 3000);
}

function launchUPI(upiId) {
    const upiUrl = `upi://pay?pa=${upiId}&pn=Wanderlust&am=${currentBooking.totalPrice}&cu=INR&tn=Booking-${Date.now()}`;
    window.location.href = upiUrl;
    setTimeout(() => {
        if (confirm('Payment done? Click OK to confirm booking.')) {
            processPayment('upi');
        }
    }, 3000);
}

function processPayment(method = null) {
    const selectedMethod = method || document.querySelector('input[name="payment"]:checked')?.value;
    
    if (!selectedMethod) {
        alert('Please select a payment method');
        return;
    }
    
    // Simulate payment processing
    const payBtn = document.getElementById('payNowBtn');
    payBtn.textContent = 'Processing...';
    payBtn.disabled = true;
    
    setTimeout(() => {
        completeBooking(selectedMethod);
    }, 3000);
}

async function completeBooking(paymentMethod) {
    try {
        const bookingData = {
            ...currentBooking,
            paymentMethod,
            paymentStatus: 'completed',
            bookingId: 'WL' + Date.now()
        };
        
        // Send to server
        const response = await fetch('/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });
        
        document.getElementById('paymentModal').style.display = 'none';
        
        alert(`🎉 Payment Successful!\n\nBooking ID: ${bookingData.bookingId}\nAmount: ₹${currentBooking.totalPrice}\nMethod: ${paymentMethod.toUpperCase()}`);
        
        // Reset forms
        document.getElementById('bookingForm').reset();
        resetPaymentForm();
        
    } catch (error) {
        console.error('Booking error:', error);
        alert('Booking failed. Please try again.');
    }
}

function resetPaymentForm() {
    document.getElementById('paymentForm').style.display = 'none';
    document.getElementById('payNowBtn').style.display = 'none';
    document.getElementById('payNowBtn').textContent = 'Pay Now';
    document.getElementById('payNowBtn').disabled = false;
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.checked = false;
    });
}

function emergencyCall() {
    const confirmed = confirm('🚨 EMERGENCY HELP\n\nChoose an option:\n• Click OK to call Emergency (112)\n• Click Cancel to call Ambulance (108)');
    window.location.href = confirmed ? 'tel:112' : 'tel:108';
}

function showMedical() {
    document.getElementById('medicalModal').style.display = 'block';
    document.querySelector('.close-medical').onclick = () =>
        document.getElementById('medicalModal').style.display = 'none';
}

function showBikeRental() {
    document.getElementById('bikeModal').style.display = 'block';
    document.querySelector('.close-bike').onclick = () =>
        document.getElementById('bikeModal').style.display = 'none';
}

function rentBike(bikeName, pricePerDay) {
    alert(`🏍️ ${bikeName} rental request submitted!\n₹${pricePerDay}/day\n\nOur team will contact you shortly.`);
}

function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkIn').min = today;
    document.getElementById('checkOut').min = today;
    document.getElementById('bookingCheckIn').min = today;
    document.getElementById('bookingCheckOut').min = today;
}

// Update checkout min date and calculate total when dates change
document.addEventListener('DOMContentLoaded', () => {
    const checkInInput = document.getElementById('bookingCheckIn');
    const checkOutInput = document.getElementById('bookingCheckOut');
    
    function updateTotal() {
        const checkIn = checkInInput.value;
        const checkOut = checkOutInput.value;
        const listingId = document.getElementById('listingId').value;
        
        if (checkIn && checkOut && listingId) {
            const listing = allListings.find(l => l.id == listingId);
            const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
            const total = listing.price * nights;
            
            document.getElementById('totalAmount').innerHTML = `
                <div class="price-breakdown">
                    <p>${nights} nights × ₹${listing.price} = <strong>₹${total}</strong></p>
                </div>
            `;
        }
    }
    
    checkInInput.addEventListener('change', function() {
        checkOutInput.min = this.value;
        if (checkOutInput.value && checkOutInput.value <= this.value) {
            checkOutInput.value = '';
        }
        updateTotal();
    });
    
    checkOutInput.addEventListener('change', updateTotal);
});