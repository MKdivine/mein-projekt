const increase = document.querySelector(".increase");
const decrease = document.querySelector(".decrease");
const reset = document.querySelector(".reset");
const content = document.querySelector(".count");
const box = document.querySelector(".app");

let number = 0;


increase.addEventListener("click",  () => {

    content.textContent = `${number} + 1`;
    content.classList.add("fade-element");
    number++;
    
    setTimeout(() => {
            
            content.classList.add("visible");
            content.textContent = number;
        }, 1000);

})

decrease.addEventListener("click",  () => {

    content.textContent = `${number} - 1`;
    content.classList.add("fade-element");
    number--;
    setTimeout(() => {
        content.classList.add("visible");
        content.textContent = number;
    }, 1000);
    
    if (number < 0 ) {
    content.textContent = "not allowed";
      setTimeout(() => {
        content.classList.add("visible");
        content.textContent = 0;
    }, 1000);
}
})

reset.addEventListener("click",  () => {

    content.textContent = `Reset`;
    content.classList.add("fade-element");
    number = 0;
    setTimeout(() => {
        content.classList.add("visible");
        content.textContent = number;
    }, 1000);
   
})

