const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});
document.getElementById("whatsappBtn").addEventListener("click", function () {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!name || !phone || !service || !date || !time) {
    alert("Please fill all fields before sending.");
    return;
  }

  const message = `New Booking Request:
Name: ${name}
Phone: ${phone}
Service: ${service}
Date: ${date}
Time: ${time}`;

  const whatsappNumber = 966598977510; 

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

document.getElementById("emailBtn").addEventListener("click", function () {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!name || !phone || !service || !date || !time) {
    alert("Please fill all fields before sending.");
    return;
  }

  const subject = "New Barber Booking Request";
  const body = `New Booking Request:

Name: ${name}
Phone: ${phone}
Service: ${service}
Date: ${date}
Time: ${time}`;

  const mailto = `mailto:YOUR_EMAIL_HERE?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});

// Open modal
document.getElementById("openBooking").addEventListener("click", function () {
  document.getElementById("bookingModal").style.display = "flex";
});

// Close modal
document.querySelector(".close").addEventListener("click", function () {
  document.getElementById("bookingModal").style.display = "none";
});

// Close when clicking outside the modal box
window.addEventListener("click", function (e) {
  const modal = document.getElementById("bookingModal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
});