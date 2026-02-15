// DOM Elements
const restaurantList = document.getElementById('restaurantList');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

let restaurants = []; // Store fetched data

// Fetch Data from JSON
async function fetchData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        restaurants = data;
        renderRestaurants(restaurants);
    } catch (error) {
        console.error('Error fetching data:', error);
        restaurantList.innerHTML = '<p class="error">Failed to load restaurants. Please try again later.</p>';
    }
}

// Render Restaurant Cards
function renderRestaurants(data) {
    restaurantList.innerHTML = ''; // Clear existing content

    if (data.length === 0) {
        restaurantList.innerHTML = '<p class="no-results">No restaurants found matching your criteria.</p>';
        return;
    }

    data.forEach(restaurant => {
        const card = document.createElement('div');
        card.classList.add('card');

        // Generate Star icons manually or just use text

        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" class="card-image">
            <div class="card-info">
                <div class="card-header">
                    <h3>${restaurant.name}</h3>
                    <div class="rating-container">
                        ${restaurant.isVeg ? '<span class="veg-icon"><i class="fa-solid fa-circle"></i></span>' : '<span class="non-veg-icon"><i class="fa-solid fa-play fa-rotate-270"></i></span>'}
                        <div class="rating">
                            ${restaurant.rating} <i class="fa-solid fa-star"></i>
                        </div>
                    </div>
                </div>
                <p class="cuisine">${restaurant.cuisine}</p>
                <div class="card-footer">
                    <span class="delivery-time"><i class="fa-regular fa-clock"></i> ${restaurant.deliveryTime}</span>
                    <span class="cost-for-two">${restaurant.priceForTwo}</span>
                </div>
                <button class="order-btn">Order Now</button>
            </div>
        `;

        restaurantList.appendChild(card);
    });
}

// Filter Functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        if (filterValue === 'all') {
            renderRestaurants(restaurants);
        } else {
            const filteredData = restaurants.filter(restaurant =>
                restaurant.cuisine.includes(filterValue)
            );
            renderRestaurants(filteredData);
        }
    });
});

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    const filteredData = restaurants.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchTerm) ||
        restaurant.cuisine.toLowerCase().includes(searchTerm)
    );

    renderRestaurants(filteredData);
});

// Initialize
fetchData();
detectLocation();

// Location Detection
function detectLocation() {
    const locationInput = document.querySelector('.location-input');

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchCityName(latitude, longitude);
            },
            (error) => {
                console.error("Error detecting location:", error);
                locationInput.value = "Unable to detect location";
                // Fallback to a default or allow manual entry
                setTimeout(() => {
                    locationInput.value = "New Delhi, India"; // Default fallback
                }, 2000);
            }
        );
    } else {
        locationInput.value = "Geolocation not supported";
    }
}

async function fetchCityName(lat, lng) {
    const locationInput = document.querySelector('.location-input');
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
        const data = await response.json();
        const city = data.address.city || data.address.town || data.address.village || "Unknown Location";
        const state = data.address.state;
        locationInput.value = `${city}, ${state}`;
    } catch (error) {
        console.error("Error fetching city name:", error);
        locationInput.value = "Location Detected";
    }
}

// Modal Elements
const authModal = document.getElementById('authModal');
const loginBtn = document.querySelector('.login-btn');
const signupBtn = document.querySelector('.signup-btn');
const closeModal = document.getElementById('closeModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const modalTitle = document.getElementById('modalTitle');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');

// Open Modal
function openModal(isLogin = true) {
    authModal.classList.add('active');
    if (isLogin) {
        showLoginForm();
    } else {
        showSignupForm();
    }
}

// Close Modal
function closeModalFunc() {
    authModal.classList.remove('active');
    // severe reset logic if it exists
    if (typeof resetLoginForm === 'function') {
        setTimeout(resetLoginForm, 300); // Wait for animation
    }
}

// Show Login Form
function showLoginForm() {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
    modalTitle.textContent = 'Log in';
}

// Show Signup Form
function showSignupForm() {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    modalTitle.textContent = 'Sign up';
}

// Event Listeners
loginBtn.addEventListener('click', () => openModal(true));
signupBtn.addEventListener('click', () => openModal(false));
closeModal.addEventListener('click', closeModalFunc);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        closeModalFunc();
    }
});

// Switch between forms
switchToSignup.addEventListener('click', showSignupForm);
switchToLogin.addEventListener('click', showLoginForm);

// User Profile Elements
const authButtons = document.getElementById('authButtons');
const userProfile = document.getElementById('userProfile');
const userNameDisplay = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');

// Mobile OTP Login Elements
const mobileNumberInput = document.getElementById('mobileNumber');
const otpSection = document.getElementById('otpSection');
const otpInput = document.getElementById('otpInput');
const sendOtpBtn = document.getElementById('sendOtpBtn');
const verifyOtpBtn = document.getElementById('verifyOtpBtn');
const mobileInputGroup = document.getElementById('mobileInputGroup');

// Handle Send OTP
if (sendOtpBtn) {
    sendOtpBtn.addEventListener('click', () => {
        const mobile = mobileNumberInput.value;
        if (mobile.length === 10 && /^\d+$/.test(mobile)) {
            alert(`OTP Sent to ${mobile}: 1234`); // Simulation
            otpSection.classList.remove('hidden');
            otpSection.style.display = 'block'; // Ensure visibility
            sendOtpBtn.classList.add('hidden');
            sendOtpBtn.style.display = 'none';
            verifyOtpBtn.classList.remove('hidden');
            verifyOtpBtn.style.display = 'block';
            mobileNumberInput.disabled = true;
        } else {
            alert("Please enter a valid 10-digit mobile number.");
        }
    });
}

// Handle Login (Verify OTP)
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // If we are in OTP mode
    if (!verifyOtpBtn.classList.contains('hidden') && verifyOtpBtn.style.display !== 'none') {
        const otp = otpInput.value;
        if (otp === '1234') {
            const mobile = mobileNumberInput.value;
            updateUserProfile("User " + mobile); // Use mobile as name
            closeModalFunc();
            // Reset form for next time
            setTimeout(() => {
                resetLoginForm();
            }, 500);
        } else {
            alert("Invalid OTP. Please enter 1234.");
        }
    }
});

function resetLoginForm() {
    mobileNumberInput.value = '';
    otpInput.value = '';
    mobileNumberInput.disabled = false;
    otpSection.classList.add('hidden');
    otpSection.style.display = 'none';
    sendOtpBtn.classList.remove('hidden');
    sendOtpBtn.style.display = 'block';
    verifyOtpBtn.classList.add('hidden');
    verifyOtpBtn.style.display = 'none';
}

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = signupForm.querySelector('input[type="text"]').value;
    updateUserProfile(name);
    closeModalFunc();
});

// Update UI with User Profile
function updateUserProfile(name) {
    userNameDisplay.textContent = name;
    authButtons.style.display = 'none';
    userProfile.style.display = 'flex';

    // Optional: Save to local storage
    localStorage.setItem('hungryUser', name);
}

// Logout Functionality
logoutBtn.addEventListener('click', () => {
    authButtons.style.display = 'block';
    userProfile.style.display = 'none';
    localStorage.removeItem('hungryUser');
});

// Check for logged in user on load
window.addEventListener('load', () => {
    const savedUser = localStorage.getItem('hungryUser');
    if (savedUser) {
        updateUserProfile(savedUser);
    }
});


// Tracking Modal Elements
const trackingModal = document.getElementById('trackingModal');
const closeTrackingModal = document.getElementById('closeTrackingModal');
const steps = document.querySelectorAll('.step');

// Order Modal Elements (Enhanced)
const orderModal = document.getElementById('orderModal');
const closeOrderModal = document.getElementById('closeOrderModal');
const continueBtn = document.getElementById('continueBtn');
const orderImage = document.getElementById('orderImage');
const orderName = document.getElementById('orderName');

// Open Order Modal with Details
function openOrderModal(restaurant) {
    orderImage.src = restaurant.image;
    orderName.textContent = restaurant.name;
    orderModal.classList.add('active');
}

// Open Tracking Modal
function openTrackingModal() {
    closeOrderModalFunc(); // Close order modal first
    trackingModal.classList.add('active');
    simulateTracking();
}

// Close Tracking Modal
function closeTrackingModalFunc() {
    trackingModal.classList.remove('active');
}

// Simulate Tracking Progress
function simulateTracking() {
    // Reset steps
    steps.forEach(step => step.classList.remove('active'));
    steps[0].classList.add('active'); // Order Placed always active initially

    let currentStep = 0;
    const interval = setInterval(() => {
        currentStep++;
        if (currentStep < steps.length) {
            steps[currentStep].classList.add('active');
        } else {
            clearInterval(interval);
        }
    }, 3000); // Update every 3 seconds for demo
}

// Close Order Modal Function
function closeOrderModalFunc() {
    orderModal.classList.remove('active');
}

// Event delegation for "Order Now" buttons
restaurantList.addEventListener('click', (e) => {
    if (e.target.classList.contains('order-btn')) {
        // Check if user is logged in
        if (localStorage.getItem('hungryUser')) {
            // Find restaurant data
            const card = e.target.closest('.card');
            const name = card.querySelector('h3').textContent;
            // Find correct restaurant object
            const restaurant = restaurants.find(r => r.name === name);

            if (restaurant) {
                openOrderModal(restaurant);
            }
        } else {
            alert("Please log in to place an order.");
            openModal(true); // Open login modal
        }
    }
});

// Event Listeners for Order and Tracking Modals
closeOrderModal.addEventListener('click', closeOrderModalFunc);
if (continueBtn) {
    continueBtn.addEventListener('click', openTrackingModal);
}
closeTrackingModal.addEventListener('click', closeTrackingModalFunc);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        closeModalFunc();
    }
    if (e.target === orderModal) {
        closeOrderModalFunc();
    }
    if (e.target === trackingModal) {
        closeTrackingModalFunc();
    }
});

// Initialize Call Features safely
document.addEventListener('DOMContentLoaded', () => {
    // Calling Modal Elements
    const callingModal = document.getElementById('callingModal');
    const endCallBtn = document.getElementById('endCallBtn');
    const callDriverBtn = document.getElementById('callDriverBtn');

    // Open Calling Modal
    function openCallingModal() {
        if (callingModal) callingModal.classList.add('active');
    }

    // Close Calling Modal
    function closeCallingModalFunc() {
        if (callingModal) callingModal.classList.remove('active');
    }

    // Call Button Logic
    if (callDriverBtn) {
        callDriverBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log("Call button clicked"); // Debug
            openCallingModal();

            // Simulate call ending after 5 seconds
            setTimeout(() => {
                closeCallingModalFunc();
            }, 5000);
        });
    }

    // End Call Button
    if (endCallBtn) {
        endCallBtn.addEventListener('click', closeCallingModalFunc);
    }
});

// Close modal when clicking outside (Global listener)
window.addEventListener('click', (e) => {
    // Re-select modals inside listener to be safe or assuming they are global
    const authModal = document.getElementById('authModal');
    const orderModal = document.getElementById('orderModal');
    const trackingModal = document.getElementById('trackingModal');
    const callingModal = document.getElementById('callingModal');

    if (e.target === authModal) {
        authModal.classList.remove('active');
    }
    if (e.target === orderModal) {
        orderModal.classList.remove('active');
    }
    if (e.target === trackingModal) {
        trackingModal.classList.remove('active');
    }
    // Don't close calling modal on outside click
});
