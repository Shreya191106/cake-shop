document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const responseEl = document.getElementById("formResponse");

  responseEl.textContent = "";
  responseEl.style.color = "";

  if (!name || !email || !message) {
    responseEl.textContent = "Please fill in all fields.";
    responseEl.style.color = "red";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/contact", { // ← Explicit full URL to avoid CORS issues
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();

    if (res.ok) {
      responseEl.textContent = data.message || "Message sent successfully!";
      responseEl.style.color = "green";
      this.reset();
    } else {
      responseEl.textContent = data.error || "Failed to send message.";
      responseEl.style.color = "red";
    }
  } catch (error) {
    responseEl.textContent = "Network error. Please try again.";
    responseEl.style.color = "red";
    console.error("Form submission error:", error);
  }
});
