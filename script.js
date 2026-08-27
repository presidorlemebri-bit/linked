// ========================================
// COUNTDOWN
// ========================================

const target = new Date();

target.setDate(
    target.getDate() + 45
);


function updateCountdown() {

    const now = new Date();

    const difference =
        Math.max(
            0,
            target - now
        );


    const days =
        Math.floor(
            difference / 86400000
        );


    const hours =
        Math.floor(
            difference / 3600000
        ) % 24;


    const minutes =
        Math.floor(
            difference / 60000
        ) % 60;


    const seconds =
        Math.floor(
            difference / 1000
        ) % 60;


    const values = [
        days,
        hours,
        minutes,
        seconds
    ];


    const countdownItems =
        document.querySelectorAll(
            "#countdown span"
        );


    countdownItems.forEach(
        (element, index) => {

            element.firstChild.textContent =
                String(values[index])
                .padStart(2, "0");

        }
    );

}


updateCountdown();

setInterval(
    updateCountdown,
    1000
);


// ========================================
// REGISTRATION FORM
// ========================================

const registrationForm =
    document.getElementById(
        "registerForm"
    );


const message =
    document.getElementById(
        "formMessage"
    );


registrationForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        message.textContent =
            "Thanks! Your registration details have been received in this demo.";


        registrationForm.reset();

    }
);


// ========================================
// NAVIGATION ACTIVE EFFECT
// ========================================

const sections =
    document.querySelectorAll(
        "section"
    );


const navLinks =
    document.querySelectorAll(
        ".navbar nav a"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(
            section => {

                const sectionTop =
                    section.offsetTop - 150;


                if (
                    window.scrollY >=
                    sectionTop
                ) {

                    current =
                        section.getAttribute(
                            "id"
                        );

                }

            }
        );


        navLinks.forEach(
            link => {

                link.classList.remove(
                    "active"
                );


                if (
                    link.getAttribute("href")
                    === `#${current}`
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            }
        );

    }
);