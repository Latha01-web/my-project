document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to RS Makeovers About Us Page!");
    alert("Welcome to RS Makeovers! Enhance your beauty with premium services.");
});

document.getElementById("appointmentForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    let isValid = true;
    const inputs = this.querySelectorAll("input, select");

    inputs.forEach(input => {
        const errorMessage = input.nextElementSibling;
        if (input.type !== "checkbox" && input.value.trim() === "") {
            errorMessage.textContent = "This field is required";
            errorMessage.style.display = "block";
            isValid = false;
        } else {
            errorMessage.style.display = "none";
        }
    });

    if (!document.getElementById("terms").checked) {
        alert("Please accept the terms and conditions.");
        return;
    }

    if (!isValid) return;

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        service: document.getElementById("service").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value
    };

    try {
        const res = await fetch("http://localhost:5000/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
            alert("✅ Your appointment has been successfully booked!\n📅 Date: " + data.date + 
                  "\n⏰ Time: " + data.time + "\n📍 Service: " + data.service);
            this.reset();
        } else {
            alert("❌ Failed to book appointment: " + result.error);
        }
    } catch (error) {
        alert("❌ Could not connect to server. Please try again later.");
        console.error(error);
    }
});
