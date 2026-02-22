
var playBtn = document.getElementById("play")
var stopBtn = document.getElementById("stop")
var prevBtn = document.getElementById("prev")
var nextBtn = document.getElementById("next")

// console.log(prevBtn);

var images = document.images;
// console.log(images[3]);
var index = 0;
var topImage = 5;

prevBtn.addEventListener("click", previous)
nextBtn.addEventListener("click", next)
playBtn.addEventListener("click", play)
stopBtn.addEventListener("click", stop)




function previous() {
    if (index == 0)
        index = images.length - 1;
    else
        index--;

    images[index].style.cssText = `z-index: ${topImage};`
    topImage++;
    // console.log(images[index]);
}

function next() {
    if (index == images.length - 1)
        index = 0;
    else
        index++;

    images[index].style.cssText = `z-index: ${topImage};`
    topImage++;
    // console.log(images[index]);
}

var clear;
function play() {
    clear = setInterval(next, 1000)
}

function stop() {
    clearInterval(clear)
}
