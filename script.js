const slides = [

{
title:"Desarrollo de Software",
description:"Creamos aplicaciones web y sistemas empresariales para digitalizar procesos.",
image:"images/desarrollo.jpg"
},

{
title:"Programación de PLC",
description:"Programamos PLC industriales para automatizar maquinaria y procesos productivos.",
image:"images/PLC.jpg"
},

{
title:"Automatización Industrial",
description:"Integramos sensores, controladores y sistemas de monitoreo para optimizar producción.",
image:"images/automatizacion.jpg"
}

]

let currentSlide = 0

function changeSlide(){

const hero = document.querySelector(".hero")
const title = document.getElementById("hero-title")
const description = document.getElementById("hero-description")

hero.style.backgroundImage = `url('${slides[currentSlide].image}')`

title.textContent = slides[currentSlide].title
description.textContent = slides[currentSlide].description

currentSlide++

if(currentSlide >= slides.length){
currentSlide = 0
}

}

changeSlide()

setInterval(changeSlide,5000)