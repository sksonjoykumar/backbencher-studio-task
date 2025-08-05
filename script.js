const toggleBtn = document.getElementById('navbarToggle');
const navLinks = document.getElementById('navbarLinks');

// Ensure nav is hidden initially
navLinks.classList.remove('show');
toggleBtn.innerHTML = '&#9776;'; 

toggleBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');

  // Update icon
  if (navLinks.classList.contains('show')) {
    toggleBtn.innerHTML = '&#10005;'; 
  } else {
    toggleBtn.innerHTML = '&#9776;'; 
  }
});
