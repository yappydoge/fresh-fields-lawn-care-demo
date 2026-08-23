const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Thanks! We'll contact you soon.");
});