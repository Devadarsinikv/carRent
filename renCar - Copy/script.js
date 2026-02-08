document.querySelector(".whatsapp").addEventListener("click", () => {
    window.open("https://wa.me/919999999999");
});

document.querySelector(".call").addEventListener("click", () => {
    alert("Calling DrivePedia Support...");
});



function rentNow(car, price) {
    localStorage.setItem("carName", car);
    localStorage.setItem("carPrice", price);
    window.location.href = "booking.html";
}
// ADD THIS BELOW (extra only)
 