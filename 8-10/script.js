// Get all the image elements with the class 'slider-img'
let slides = document.querySelectorAll('.slider-img');
// Initialize the current slide index
let index = 0;

/**
 * Displays the slide at the given index and hides all others.
 * @param {number} i The index of the slide to show.
 */
function showslide(i) {
    // Remove the 'active' class from all slides
    slides.forEach(slide => slide.classList.remove('active'));
    // Add the 'active' class to the slide at the current index
    slides[i].classList.add('active');
}

/**
 * Moves to the next slide, wrapping around to the beginning if at the end.
 */
function nextslide() {
    // Calculate the next index using the modulo operator to wrap around
    index = (index + 1) % slides.length;
    showslide(index);
}

/**
 * Moves to the previous slide, wrapping around to the end if at the beginning.
 * This calculation is corrected from the original image.
 */
function prevslide() {
    // Calculate the previous index.
    // (index - 1) will be -1 if index is 0.
    // Adding slides.length makes it a positive number (e.g., -1 + 5 = 4).
    // The modulo operator then ensures it wraps correctly.
    index = (index - 1 + slides.length) % slides.length;
    showslide(index);
}

// Add event listeners to the buttons
document.getElementById('next-btn').addEventListener('click', nextslide);
document.getElementById('prev-btn').addEventListener('click', prevslide);
