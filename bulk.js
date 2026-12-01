content.textContent = `${number + 1}`;
    content.classList.add("fade-element");
    number++;

    box.addEventListener("transitionend", () => {
        content.classList.remove("fade-element");
        content.classList.add("visible");
        content.textContent = number;
    });