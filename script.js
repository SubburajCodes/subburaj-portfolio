(function () {
    emailjs.init("XEZPYp4wAdwKPTOo2");
})();

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

const newForm = form.cloneNode(true);
form.parentNode.replaceChild(newForm, form);

const finalForm = document.getElementById("contact-form");
const finalBtn = finalForm.querySelector("button");

let isSending = false;
let lastSentTime = 0;


finalForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const currentTime = new Date().getTime();

    if (currentTime - lastSentTime < 60000) {
        status.innerHTML = "Please wait 1 minute ⏳";
        status.className = "error";
        return;
    }

    if (isSending) return;

    isSending = true;
    finalBtn.disabled = true;
    finalBtn.innerText = "Sending... ⏳";

    emailjs.sendForm(
        "service_5jjwa0k",
        "template_plbgiem",
        this
    )
        .then(() => {
            status.innerHTML = "Message sent successfully ✅";
            status.className = "success";

            finalForm.reset();
            lastSentTime = new Date().getTime();
        })
        .catch((error) => {
            console.log(error);
            status.innerHTML = "Failed ❌";
            status.className = "error";
        })
        .finally(() => {
            isSending = false;
            finalBtn.disabled = false;
            finalBtn.innerText = "Submit";
        });
});


let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');


window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {

            navLinks.forEach(links => {
                links.classList.remove('active');
                let targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if (targetLink) targetLink.classList.add('active');
            });

            sec.classList.add('show-animate');
        } else {
            sec.classList.remove('show-animate');
        }
    });

    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

    let footer = document.querySelector('footer');
    footer.classList.toggle('show-animate', window.innerHeight + window.scrollY >= document.scrollingElement.scrollHeight);
};