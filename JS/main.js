// THIS CODE IS FOR CHANGING THE BORDER OF THE HEADER WHEN SCROLLING
// Keeping track of the timeout so we can clear it later
var scrollTimeout;

// When the user scrolls, do this  
window.addEventListener('scroll', function() {
  // getting the header element  
  var header = document.getElementsByClassName('top_banner')[0];
 
  // Adding a silver border bottom   (only when scrolling)
  header.style.borderBottom = '1px solid #ccc'; 

  // Clear any existing timeout 
  clearTimeout(scrollTimeout);

  scrollTimeout = setTimeout(function() {
    header.style.borderBottom = 'none';
  }, 200);
});

// THE CODE BELOW IS TO SHOW THE ACTIVE PAGE ON THE WEBSITE 
document.addEventListener('DOMContentLoaded', () => {
    // Get the current URL of the page
    const currentLocation = location.href;
    
    // Select all the <a> tags within the navigation bar
    const menuItem = document.querySelectorAll('nav ul li a');
    
    // Get the total number of menu items
    const menuLength = menuItem.length;
    
    // Loop through each menu item
    for (let i = 0; i < menuLength; i++) {
        // Check if the href attribute of the menu item matches the current URL
        if (menuItem[i].href === currentLocation) {
            // If it matches, add the 'active' class to the menu item
            menuItem[i].className = "active";
        }
    }
});

// START: FORM VALIDATION
document.addEventListener("DOMContentLoaded", function() {
    // Select the form element
    var form = document.querySelector("form");

    // Adding an event listener to the form for the submit event
    form.addEventListener("submit", function(event) {
        // Variable to track form validity
        var valid = true;

        // form field values
        var name = document.getElementById("name").value;
        var surname = document.getElementById("surname").value;
        var email = document.getElementById("email").value;
        var message = document.getElementById("message").value;

        // Clear previous error messages
        clearErrors();

        // name validation
        if (!name || !validateName(name)) {
            showError("name", "First Name is required and should contain only letters.");
            valid = false;
        }

        //surname validation
        if (!surname || !validateName(surname)) {
            showError("surname", "Last Name is required and should contain only letters.");
            valid = false;
        }

        // email validation
        if (!email || !validateEmail(email)) {
            showError("email", "A valid Email is required.");
            valid = false;
        }

        // message validation
        if (!message) {
            showError("message", "Message cannot be empty.");
            valid = false;
        }

        // If the form is valid, show thank-you message, reset form, and redirect
        if (valid) {
            // Show thank-you message
            alert("Thank you for getting in touch!");

            // Clear all form fields
            form.reset();

             
        } else {
            // Prevent form submission if not valid
            event.preventDefault();
        }
    });

    // Function to validate email format
    function validateEmail(email) {
        // Regular expression for validating email format
        var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // Function to validate that a name contains only letters
    function validateName(name) {
        var regex = /^[A-Za-z]+$/;
        return regex.test(name);
    }

    // Function to display an error message for a specific field
    function showError(id, message) {
        var field = document.getElementById(id);
        var error = document.createElement("span");
        error.className = "error-message"; // Assigning it for styling 
        error.textContent = message;  
        field.parentElement.appendChild(error);  
    }

    // Function to clear all error messages from the form
    function clearErrors() {
        var errors = document.querySelectorAll(".error-message");
        
        errors.forEach(function(error) {
            error.remove();
        });
    }
});
// END: FORM VALIDATION
