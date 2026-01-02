/* E-ARENA BOOKING FUNCTION */

function bookGame() {
    alert("Your gaming session has been booked successfully!");
}


/* CONTACT FORM VALIDATION */

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields before submitting.");
        return false;
    }

    alert("Thank you! Your message has been sent successfully.");
    return true;
}


/* book slot function */

function bookSlot() {
    let name = document.getElementById("username").value;
    let activity = document.getElementById("activity").value;
    let time = document.getElementById("time").value;

    if (name === "" || activity === "" || time === "") {
        alert("Please fill all booking details.");
        return false;
    }

    alert("Booking successful!\n\nName: " + name +
        "\nActivity: " + activity +
        "\nTime: " + time);
    return true;
}