const increase = document.getElementById("increase");
const content = document.getElementById("count");

let number = 0;

increase.addEventListener("click", function () {
    //content.textContent = `${number} + 1`;
    //content.classList.add("fade-element");
    number ++;
    content.textContent = number;
    
   //content.classList.add("visible");
});
