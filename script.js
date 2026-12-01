const increase = document.getElementById("increase");
const content = document.getElementById("count");

let number = 0;

increase.addEventListener("click", function () {

    content.textContent = `${number} + 1`;
    content.classList.add("fade-element");
    number++;
    if (content.classList.contains("fade-element")) {
        setTimeout(() => {
            content.classList.remove("fade-element");
            content.textContent = number;
        }, 500);
    }
})



//Fertig, wenn die Zahl bei jedem Klick sichtbar aus- und wieder einblendet, nicht nur beim ersten. Hinweis: Eine Transition braucht einen Vorher- und einen Nachher-Zustand. Bei dir werden beide Klassen im selben Moment gesetzt, und ab dem zweiten Klick sind sie schon vorhanden. Begriffe zum Nachschlagen: classList.remove, classList.toggle, setTimeout, transitionend.