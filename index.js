const hbIcon = document.getElementById("hamburger-icon");
const linksContainer = document.getElementById("links-container");
const pageLinks = document.querySelectorAll(".link");
const talkButton = document.getElementById("talk-btn");
const contactSection = document.getElementById("contact");
const workButton = document.getElementById("work-btn");
const workSection = document.getElementById("work");
const hiddenProjectCards  = document.querySelectorAll(".project.hidden");
const viewAllButton = document.getElementById("projects-btn");


hbIcon.addEventListener("click", () => {
    linksContainer.classList.toggle("hidden");
    linksContainer.classList.add("animated");
    if (!linksContainer.classList.contains("hidden")) {
        setTimeout(() => {hbIcon.innerHTML = `<i class="fa-solid fa-xmark fa-lg"></i>`}, 600)
    } else {
        hbIcon.innerHTML = `<i class="fa-solid fa-bars fa-xl"></i>`
    }
})

pageLinks.forEach(link => {
    link.addEventListener("click", () => {
        linksContainer.classList.toggle("hidden");
        linksContainer.classList.remove("animated");
        if (!linksContainer.classList.contains("hidden")) {
            hbIcon.innerHTML = `<i class="fa-solid fa-xmark fa-lg"></i>`
        } else {
            hbIcon.innerHTML = `<i class="fa-solid fa-bars fa-xl"></i>`
        }
    })
})

talkButton.addEventListener("click", () => {
    contactSection.scrollIntoView();
    linksContainer.classList.toggle("hidden");
    if (!linksContainer.classList.contains("hidden")) {
        hbIcon.innerHTML = `<i class="fa-solid fa-xmark fa-lg"></i>`
    } else {
        hbIcon.innerHTML = `<i class="fa-solid fa-bars fa-xl"></i>`
    }
})

workButton.addEventListener("click", () => {
    workSection.scrollIntoView();
})

viewAllButton.addEventListener("click", () => {
    for (const card of hiddenProjectCards) {
        card.classList.toggle("hidden");
    }
    if (viewAllButton.innerText === "VIEW LESS") {
        viewAllButton.innerHTML = `VIEW ALL PROJECTS <span class="arrow">&rarr;</span>`
        workSection.scrollIntoView();
    } else {
        viewAllButton.innerText = "VIEW LESS";
    }
})