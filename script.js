document.addEventListener("DOMContentLoaded", () => {
    const body = document.querySelector("body");
    const viewResumeBtn = body.querySelector(".section-1 .subSection label");
    const resumeCont = body.querySelector(".section-1 .subSection .resumeCont");
    const resume = body.querySelector(".section-1 .subSection .resume");
    const resumeCheck = body.querySelector(".section-1 .subSection #res");
    let exp = body.querySelector("#exp");
    let currentYear = body.querySelector("#currentYear");
    const aboutMe = body.querySelector(".section-2");
    const expSection = body.querySelector(".section-3");
    const loader = body.querySelector(".loader");
    const subBody = body.querySelector(".sub-body");
    const viewResume = body.querySelector("main .section-3 .subSection-2 .resume");
    const burgerMenu = body.querySelector("header .initials-cont label");
    const menuCheck = body.querySelector("header #menu ");
    const menuCont = body.querySelector("header .menu-cont");
    const moodCheck = body.querySelector("header .mood-cont #mood");
    const moodImg = body.querySelector("header .mood-cont .mode img");
    const bg1 = body.querySelector(".bg-1");
    const bg2 = body.querySelector(".bg-2");
    const bg3 = body.querySelector("#experience");
    const main = body.querySelector("main");
    const infoImgs = body.querySelectorAll(".section-1 .subSection2 .infoCont .info img");

    // dynamic years config
    // for years of experience
    let year = new Date().getFullYear();
    let expYear = year - 2023;
    exp.textContent = expYear;
    // for footer
    currentYear.textContent = year;

    // page loading
    window.addEventListener("load", () => {
        loader.style.display = "none";
        subBody.style.display = "block";
    })

    let theme;
    if (localStorage.getItem("theme")) {
        moodCheck.checked = true;
        moodImg.src = "images/yellow-sun.png";
        bg1.style.backgroundColor = "rgb(0, 0, 70)";
        bg2.style.backgroundColor = "rgb(0, 0, 70)";
        bg3.style.backgroundColor = "rgb(0, 0, 70)";
        main.style.color = "white";
        body.style.backgroundColor = "rgb(0, 0, 70)";
        main.style.backgroundColor = "rgb(0, 0, 70)";
        infoImgs.forEach(el => el.style.backgroundColor = "white");
    }

    body.addEventListener("click", () => {
        if (menuCheck.checked == true) {
            menuCheck.click();
        }
    })
    menuCont.addEventListener("click", (e) => {
        e.stopPropagation();
    })

    moodCheck.addEventListener("change", () => {
        if (moodCheck.checked == true) {
            moodImg.src = "images/yellow-sun.png";
            theme = "dark";
            localStorage.setItem("theme", "dark");
        }
        else {
            moodImg.src = "images/purple-moon.png";
            theme = "light";
            localStorage.removeItem("theme");
        }
        switch (theme) {
            case "dark":
                bg1.style.backgroundColor = "rgb(0, 0, 70)";
                bg2.style.backgroundColor = "rgb(0, 0, 70)";
                bg3.style.backgroundColor = "rgb(0, 0, 70)";
                main.style.color = "white";
                body.style.backgroundColor = "rgb(0, 0, 70)";
                main.style.backgroundColor = "rgb(0, 0, 70)";
                infoImgs.forEach(el => el.style.backgroundColor = "white");
                break;
            case "light":
                bg1.style.backgroundColor = "var(--bg-color1)";
                main.style.color = "black";
                main.style.backgroundColor = "white";
                bg2.style.backgroundColor = "white";
                bg3.style.backgroundColor = "var(--bg-color1)";
                infoImgs.forEach(el => el.style.backgroundColor = "transparent");
                break;
        }
    })

    // view resume after clicking the section3 "view full resume" el
    viewResume.addEventListener("click", () => {
        resumeCheck.click();
    })

    // view resume logic
    resumeCont.addEventListener("click", () => {
        if (resumeCheck.checked == true) {
            resumeCheck.click();
        }
    })
    resume.addEventListener("click", (e) => {
        e.stopPropagation();
    })
    // event handler for frezzing and unfreezing page
    resumeCheck.addEventListener("change", () => {
        if (resumeCheck.checked == true) {
            body.style.overflowY = "hidden";
        } else if (resumeCheck.checked == false) {
            body.style.overflowY = "auto";
        }
    })

    // use intersection observer to add class
    let observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            let target = entry.target;

            if (entry.isIntersecting) {
                target.classList.add("slide-up");
            }
        })
    })
    observer.observe(aboutMe);
    observer.observe(expSection);
})