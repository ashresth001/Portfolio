const video1= document.getElementById('projectvideo1');
const video2= document.getElementById('projectvideo2');
const video3= document.getElementById('projectvideo3');
const hoverSign= document.querySelector(".hover-sign");

/*slidebar elements */
const slidebar =document.querySelector('.slidebar');
const menu = document.querySelector('.menu-icon');
const close=document.querySelector('.close-icon');
const videoList = [video1, video2, video3];

videoList.forEach(function(video){
    video.addEventListner("mouseover", function(){
        video.play();
        hoverSign.classList.add('active')
    })
    video.addEventListner("mouseout",  function(){
        video.pause();
        video.currentTime =0;
        hoverSign.classList.remove('active')
    })
})

// sliderbar elements //
menu.addEventListner("click", function(){
    slidebar.classList.remove("close-slidebar")
    slidebar.classList.add("open-slidebar")
})

close.addEventListner("click", function(){
    slidebar.classList.remove("open-slidebar")
    slidebar.classList.add("close-slidebar")
})