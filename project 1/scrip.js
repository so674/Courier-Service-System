// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Smooth Scroll to Sections
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Login/Register Modal
// ---------- AUTH MODAL ----------
const authModal = document.getElementById("auth-modal");
const loginLink = document.getElementById("login-link");
const closeBtn = document.querySelector(".close");
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

// open modal
loginLink.addEventListener("click", (e) => {
  e.preventDefault();
  authModal.style.display = "flex";
});

// close modal
closeBtn.addEventListener("click", () => {
  authModal.style.display = "none";
});

// close if clicking outside content
window.addEventListener("click", (e) => {
  if (e.target === authModal) authModal.style.display = "none";
});

// switch tabs
loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.style.display = "block";
  registerForm.style.display = "none";
});

registerTab.addEventListener("click", () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.style.display = "block";
  loginForm.style.display = "none";
});

// disable real form submissions for now
loginForm.addEventListener("submit", (e) => e.preventDefault());
registerForm.addEventListener("submit", (e) => e.preventDefault());


// Handle Forms (Simulated - In real app, send to backend)
document.getElementById('track-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const trackingId = document.getElementById('tracking-id').value;
    const result = document.getElementById('track-result');
    if (trackingId) {
        result.innerHTML = `<p>Package ${trackingId} is <strong>in transit</strong> to New York. Estimated delivery: Tomorrow.</p>`;
    }
});

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login successful! (Simulated)');
    modal.style.display = 'none';
});

document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Registration successful! (Simulated)');
    modal.style.display = 'none';
});

document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! (Simulated)');
});

function showRoute() {
    const destination = document.getElementById("destination").value;
    if (destination) {
        // Kolkata HQ coordinates
        const sourceLat = 22.559100427973338;
        const sourceLng = 88.48610469773122;

        // Open Google Maps directions in new tab
        const url = `https://www.google.com/maps/dir/?api=1&origin=${sourceLat},${sourceLng}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
        window.open(url, "_blank");
    } else {
        alert("Please select a destination!");
    }
}

// Function for Both Buttons: Opens Directions to Your HQ (Kolkata UEM)
// function openDirections() {
//     // Kolkata HQ coords (from your map)
//     const lat = 22.559100427973338;
//     const lng = 88.48610469773122;
    
//     // Build and open Google Maps URL (driving mode, new tab)
//     const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
//     window.open(url, '_blank');  // Opens in new tab
// }
