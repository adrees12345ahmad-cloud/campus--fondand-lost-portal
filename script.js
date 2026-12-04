// Basic JavaScript code for the Campus Lost & Found Portal

document.addEventListener("DOMContentLoaded", function() {
    console.log("Campus Lost & Found Portal successfully loaded!");

    // Handles form submission feedback if a form is present on the page
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", function(event) {
            console.log("Form submitted successfully!");
        });
    }
});