// From lecturer's demo (right button only, left hidden)
var lessThan = document.querySelector(".fa-less-than");
lessThan.style.visibility = "hidden";
var images = document.querySelector(".slide");
var greaterThan = document.querySelector(".fa-greater-than");
var container = document.querySelector("div");
var distance = 0;  // Start at 0 (fixed from demo)

greaterThan.addEventListener("click", function() {
    distance = distance - 60;
    images.style.transform = `translateX(${distance}px)`;
    images.style.transition = "transform 0.5s ease-in";
});

// To complete left button (add this part yourself)
lessThan.style.visibility = "visible";  // Show the left button
lessThan.addEventListener("click", function() {
    distance = distance + 60;  // Reverse direction (add instead of subtract)
    if (distance > 0) distance = 0;  // Don't go past the start
    images.style.transform = `translateX(${distance}px)`;
    images.style.transition = "transform 0.5s ease-in";
});