
// DARK AND LIGHT MODE
const modeBtn = document.getElementById("mode-btn");

// Check the saved theme
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    modeBtn.textContent = "🌙";
}

// Change theme when clicking the button
modeBtn.onclick = function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        modeBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");

    } else {

        modeBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");

    }
};


// ACTIVE NAVIGATION LINKS
const links = document.querySelectorAll("nav a");

window.onscroll = function() {

    let currentSection = "home";

    for (let i = 0; i < links.length; i++) {

        const section = document.querySelector(
            links[i].getAttribute("href")
        );

        if (section && window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    }

    for (let i = 0; i < links.length; i++) {

        links[i].classList.remove("active");

        if (links[i].getAttribute("href") === "#" + currentSection) {
            links[i].classList.add("active");
        }
    }
};


// CONTACT FORM
const myForm = document.getElementById("my-form");
const status = document.getElementById("status");

myForm.onsubmit = function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        status.textContent = "Please fill in all fields.";
        status.className = "status error";

        return;
    }

    // Prepare email subject
    const subject = "Message from " + name;

    // Prepare email message
    const body =
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message;

    // Create email link
    const mailLink =
        "mailto:agnatiwos123@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    status.textContent =
        "Your email application should open to send the message.";

    status.className = "status success";

    // Open email application
    window.location.href = mailLink;

};
