const scrollIndicator = document.getElementById("scroll");

const totalScrollHeight = document.body.scrollHeight - window.innerHeight;

function updateScrollIndicator(){
    const scrollpercentage = (window.scrollY/totalScrollHeight)*100;
    scrollIndicator.style.width=scrollpercentage +"%";
}
window.addEventListener("scroll",updateScrollIndicator);

updateScrollIndicator();