// --- FILTER LOGIC ---

// Get the country dropdown element
const countryFilter = document.getElementById('country-filter');

// Get the course dropdown element
const courseFilter = document.getElementById('course-filter');

// Get ALL the agency card elements. 
const agencyCards = document.querySelectorAll('.agency-card');

// This function will run every time a filter is changed.
function filterAgencies() {
    // Get the currently selected value from each dropdown.
    const selectedCountry = countryFilter.value;
    const selectedCourse = courseFilter.value;

    // Loop through every single agency card one by one.
    agencyCards.forEach(card => {
        // Get the data attributes from the current card.
        const cardCountry = card.dataset.country;
        const cardCourses = card.dataset.courses;

        // Check if the card matches the selected filters
        const countryMatch = (selectedCountry === 'all') || (cardCountry === selectedCountry);
        const courseMatch = (selectedCourse === 'all') || (cardCourses.includes(selectedCourse));

        // If BOTH filters match, then show the card.
        if (countryMatch && courseMatch) {
            card.style.display = 'flex'; 
        } 
        // Otherwise, hide the card.
        else {
            card.style.display = 'none';
        }
    });
}

// Add event listeners to the dropdowns to run the filter function on change.
countryFilter.addEventListener('change', filterAgencies);
courseFilter.addEventListener('change', filterAgencies);


// --- CONTACT MODAL LOGIC ---

// Get all the necessary HTML elements for the modal
const contactModal = document.getElementById('contact-modal');
const contactLink = document.getElementById('contact-link');
const contactCloseButton = contactModal.querySelector('.close-button');


// When the user clicks on the "Contact" link, show the modal
contactLink.addEventListener('click', function() {
  contactModal.style.display = 'block';
});

// When the user clicks on the 'x' (close button), hide the modal
contactCloseButton.addEventListener('click', function() {
  contactModal.style.display = 'none';
});

// Also, when the user clicks anywhere outside of the modal content, close it
window.addEventListener('click', function(event) {
  if (event.target == contactModal) {
    contactModal.style.display = 'none';
  }
});


// --- LOGIC FOR THE ABOUT MODAL (NEWLY ADDED) ---

// Get the necessary HTML elements for the 'About' modal
const aboutModal = document.getElementById('about-modal');
const aboutLink = document.getElementById('about-link');
const aboutCloseButton = aboutModal.querySelector('.close-button'); // Get the close button INSIDE the about modal

// When the user clicks on the "About" link, show the modal
aboutLink.addEventListener('click', function() {
  aboutModal.style.display = 'block';
});

// When the user clicks on the 'x' (close button), hide the modal
aboutCloseButton.addEventListener('click', function() {
  aboutModal.style.display = 'none';
});

// Also, when the user clicks anywhere outside of the modal content, close it
window.addEventListener('click', function(event) {
  if (event.target == aboutModal) {
    aboutModal.style.display = 'none';
  }
});