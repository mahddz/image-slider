// Slide number element
var slideNumberElement = document.getElementById("slide-number")
//prev and next
var nextButton = document.getElementById("next")
var prevButton = document.getElementById("prev")
//set current slide
var currentSlide = 1;

//get slider items
var sliderImages = Array.from(document.querySelectorAll(".slide-container img"))

//get number of slide
var slideNumber = sliderImages.length
console.log(slideNumber)
//next slide button
nextButton.onclick = function () {
    nextSlide();
}

// prev slide button
prevButton.onclick = function () {
    prevSlide();
}

// indecator and ul element
var indecatorElement = document.createElement("ul")

//set id ul
indecatorElement.setAttribute('id', 'indecator-ul')

for (var i = 1; i <= slideNumber; i++) {
    var indecatorItem = document.createElement("li")

    indecatorItem.setAttribute("data-index", i)

    indecatorItem.appendChild(document.createTextNode(i))

    indecatorElement.appendChild(indecatorItem)
}

document.getElementById("indecators").appendChild(indecatorElement)


var indecatorCreateUl = document.getElementById("indecator-ul")

var indecatorBullets = Array.from(document.querySelectorAll('#indecator-ul li'))

for (let i = 0; i < indecatorBullets.length; i++) {
    
    indecatorBullets[i].onclick = function(){
        currentSlide = parseInt(this.getAttribute("data-index"))
        theChecker();
    }
    
}

//call the function theChecker
theChecker();

//next slide function
function nextSlide() {
    if (nextButton.classList.contains('disabled')) {

    } else {
        currentSlide++;
        theChecker();
    }

}

//prev slide function
function prevSlide() {
    if (prevButton.classList.contains('disabled')){}
        else {
            currentSlide--;
            theChecker();
    }

}

function theChecker() {
    slideNumberElement.textContent = `${currentSlide}/${slideNumber}`;
    removeAllActive();
    //set the active class on the image slide
    sliderImages[currentSlide - 1].classList.add('active');

    //set the active class in the li 
    indecatorCreateUl.children[currentSlide - 1].classList.add("active");
    if (currentSlide === 1) {
        prevButton.classList.add('disabled')
    } else {
        prevButton.classList.remove('disabled')
    }

    if (currentSlide === slideNumber) {
        nextButton.classList.add('disabled')
    } else {
        nextButton.classList.remove('disabled')
    }

}

function removeAllActive() {
    sliderImages.forEach(img => {

        img.classList.remove('active')

    });

    indecatorBullets.forEach(li => {
        li.classList.remove('active')


    })
}





































