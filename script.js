let count = 0;
let increEl = document.getElementById("counter-el");
let saveEl = document.getElementById("display");

function increment(){
    count++;    
    increEl.textContent = count;
}

function save(){
    let countStr = count + " - ";
    saveEl.textContent += countStr;
    count = 0;
    increEl.textContent = count;
}