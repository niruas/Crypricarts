let scrollContainer = document.querySelector(".wrapper");
let bkbtn = document.getElementById("bkbtn");
let frbtn = document.getElementById("frbtn");
let screenWidth = window.innerWidth;

// Calculate the scroll amount in vw (e.g., 80% of the viewport width)
if ( screenWidth < 510) {
    function getScrollAmount() {
        return window.innerWidth * 0.68; // 80% of the viewport width
    }
} 
else {
    function getScrollAmount() {
        return window.innerWidth * 0.88; // 80% of the viewport width
    }
}

scrollContainer.addEventListener("wheel", (evt) => {
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltaY;
});

frbtn.addEventListener("click", ()=>{
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft += getScrollAmount();
});

bkbtn.addEventListener("click", ()=>{
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft -= getScrollAmount();
});

// Update scroll amount when the viewport is resized
window.addEventListener("resize", () => {
    // Optionally, recalculate or apply any resizing logic here
});


//details slider

//1

let scrollContainer1 = document.querySelector(".inclu-items");
let bkbtn1 = document.getElementById("back1");
let frbtn1 = document.getElementById("forward1");
function getScrollAmount2() {
    return window.innerWidth * 0.8; // 80% of the viewport width
}


frbtn1.addEventListener("click", ()=>{
    scrollContainer1.style.scrollBehavior = "smooth";
    scrollContainer1.scrollLeft += getScrollAmount2();
});

bkbtn1.addEventListener("click", ()=>{
    scrollContainer1.style.scrollBehavior = "smooth";
    scrollContainer1.scrollLeft -= getScrollAmount2();
});

//2

let scrollContainer2 = document.querySelector(".inclu2");
let bkbtn2 = document.getElementById("back2");
let frbtn2 = document.getElementById("forward2");

frbtn2.addEventListener("click", ()=>{
    scrollContainer2.style.scrollBehavior = "smooth";
    scrollContainer2.scrollLeft += getScrollAmount2();
});

bkbtn2.addEventListener("click", ()=>{
    scrollContainer2.style.scrollBehavior = "smooth";
    scrollContainer2.scrollLeft -= getScrollAmount2();
});

//3

let scrollContainer3 = document.querySelector(".inclu3");
let bkbtn3 = document.getElementById("back3");
let frbtn3 = document.getElementById("forward3");

frbtn3.addEventListener("click", ()=>{
    scrollContainer3.style.scrollBehavior = "smooth";
    scrollContainer3.scrollLeft += getScrollAmount2();
});

bkbtn3.addEventListener("click", ()=>{
    scrollContainer3.style.scrollBehavior = "smooth";
    scrollContainer3.scrollLeft -= getScrollAmount2();
});

//4

let scrollContainer4 = document.querySelector(".inclu4");
let bkbtn4 = document.getElementById("back4");
let frbtn4 = document.getElementById("forward4");

frbtn4.addEventListener("click", ()=>{
    scrollContainer4.style.scrollBehavior = "smooth";
    scrollContainer4.scrollLeft += getScrollAmount2();
});

bkbtn4.addEventListener("click", ()=>{
    scrollContainer4.style.scrollBehavior = "smooth";
    scrollContainer4.scrollLeft -= getScrollAmount2();
});

//5

let scrollContainer5 = document.querySelector(".inclu5");
let bkbtn5 = document.getElementById("back5");
let frbtn5 = document.getElementById("forward5");

frbtn5.addEventListener("click", ()=>{
    scrollContainer5.style.scrollBehavior = "smooth";
    scrollContainer5.scrollLeft += getScrollAmount2();
});

bkbtn5.addEventListener("click", ()=>{
    scrollContainer5.style.scrollBehavior = "smooth";
    scrollContainer5.scrollLeft -= getScrollAmount2();
});

//6

let scrollContainer6 = document.querySelector(".inclu6");
let bkbtn6 = document.getElementById("back6");
let frbtn6 = document.getElementById("forward6");

frbtn6.addEventListener("click", ()=>{
    scrollContainer6.style.scrollBehavior = "smooth";
    scrollContainer6.scrollLeft += getScrollAmount2();
});

bkbtn6.addEventListener("click", ()=>{
    scrollContainer6.style.scrollBehavior = "smooth";
    scrollContainer6.scrollLeft -= getScrollAmount2();
});
