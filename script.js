let links = document.querySelectorAll('a[href^="#"]');

for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (event) {
        let id = this.getAttribute("href");

        if (id === "#") {
            event.preventDefault();
            return;
        }

        let section = document.querySelector(id);
        if (section) {
            event.preventDefault();
            section.scrollIntoView({ behavior: "smooth" });
        }
    });
}


let faqs = document.querySelectorAll(".faq-item");

for (let i = 0; i < faqs.length; i++) {
    faqs[i].addEventListener("toggle", function () {
        if (this.open) {
            for (let j = 0; j < faqs.length; j++) {
                if (faqs[j] !== this) {
                    faqs[j].open = false;
                }
            }
        }
    });
}


let joinBtns = document.querySelectorAll(".btn-blue");

for (let i = 0; i < joinBtns.length; i++) {
    let oldText = joinBtns[i].textContent;

    joinBtns[i].addEventListener("click", function () {
        let btn = this;
        btn.textContent = "Neeche steps dekhein";

        setTimeout(function () {
            btn.textContent = oldText;
        }, 2000);
    });
}


let footerLinks = document.querySelectorAll(".footer-links a");

for (let i = 0; i < footerLinks.length; i++) {
    footerLinks[i].addEventListener("click", function () {
        for (let j = 0; j < footerLinks.length; j++) {
            footerLinks[j].classList.remove("active");
        }
        this.classList.add("active");
    });
}