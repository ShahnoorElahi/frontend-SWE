let slides=document.querySelectorAll('.slider img');
let index = 0;

function showslide(i){
    slides.forEach(slide=>slide.classList.remove('active'));
    slides[i].classList.add('active');
}
function nextslide(){
    index=(index+1)%slides.length;
    showslide(index);
}
function prevslide(){
    index=(index-1+slides.length)%slides.length;
    showslide(index);
}