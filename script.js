document
.getElementById("bookingForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;

    let date = document.getElementById("date").value;

    let time = document.getElementById("time").value;

    document.getElementById("confirmationMessage")
    .innerHTML =
    "Thank you " + name +
    "! Your table has been booked for " +
    date + " at " + time + ".";

    document.getElementById("bookingForm").reset();

});