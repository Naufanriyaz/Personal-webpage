document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contact-form");

  if (!form) {
    console.log("Form not found ❌");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = form.from_name.value.trim();
    let email = form.from_email.value.trim();
    let subject = form.subject.value.trim();
    let message = form.message.value.trim();

    // ✅ Validation
    if (!name || !email || !subject || !message) {
      alert("⚠️ Please fill all fields");
      return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("⚠️ Enter valid email");
      return;
    }

    // ✅ Show loading (optional)
    form.querySelector(".loading").style.display = "block";

    emailjs.send("service_go895bm", "template_wcvkr9h", {
      from_name: name,
      from_email: email,
      subject: subject,
      message: message
    })
    .then(function () {
      form.querySelector(".loading").style.display = "none";
      form.querySelector(".sent-message").style.display = "block";
      form.reset();
    })
    .catch(function (error) {
      form.querySelector(".loading").style.display = "none";
      form.querySelector(".error-message").innerText = "Failed: " + error.text;
      form.querySelector(".error-message").style.display = "block";
      console.log(error);
    });

  });

});