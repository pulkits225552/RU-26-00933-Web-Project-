
// ========================================
// VYOM 2027 - REGISTRATION FORM
// JavaScript functionality
// ========================================

const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");
const dobInput = document.getElementById("dob");

// Prevent selecting a future date of birth.
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dobInput.max = localToday;

// Registration form submission.
registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Check built-in HTML5 form validation.
    if (!registrationForm.checkValidity()) {
        registrationForm.reportValidity();
        return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const category = document.getElementById("category").value;

    // Additional date validation.
    const dateOfBirth = new Date(dobInput.value + "T00:00:00");

    if (Number.isNaN(dateOfBirth.getTime()) || dobInput.value > localToday) {
        formMessage.textContent = "Please enter a valid date of birth.";
        formMessage.className = "form-message error";
        return;
    }

    // Display confirmation.
    formMessage.textContent =
        "Thank you, " + fullName + "! Your VYOM 2027 registration form has been validated successfully. Category: " +
        category + ". This is a demonstration only; your details have not been saved or sent to the organisers.";

    formMessage.className = "form-message success";

    // Keep the message visible and bring it into view.
    formMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

    console.log("VYOM 2027 demo registration validated:", {
        fullName: fullName,
        email: email,
        phone: phone,
        category: category
    });
});

// Clear the confirmation when the form is reset.
registrationForm.addEventListener("reset", function () {

    formMessage.textContent = "";
    formMessage.className = "form-message";

});

// Clear an old message when the participant starts editing again.
registrationForm.addEventListener("input", function () {

    if (formMessage.classList.contains("success") ||
        formMessage.classList.contains("error")) {

        formMessage.textContent = "";
        formMessage.className = "form-message";
    }

});
