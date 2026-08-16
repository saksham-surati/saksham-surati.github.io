const aboutText = document.getElementById("about-text");
const originalText = "Hello there! My name is Saksham Surati. I am a BCA student at Naranlala College of Professional and Applied Science. I am passionate about learning web development and enjoy building websites while improving my programming skills. I am currently learning ASP.Net Core technology and working step by step toward becoming a professional ASP.NET Core Web Developer. My goal is to build modern, user-friendly web applications and continue growing as a developer through real-world projects and continuous learning.";
aboutText.textContent = "";
let index = 0;


function typeText(){
        if(index < originalText.length){
            aboutText.textContent += originalText[index];
            index++;
        }
        else{
        clearInterval(typing);
        skillsCard.classList.add("animate-card");

        badges.forEach(function(badge){
    badge.classList.add("animate-badge");
    
        });

        setTimeout(function(){
            projectsCard.classList.add("animate-card");
        setTimeout(function(){ 
            contactCard.classList.add("animate-card");
        }, 1200); 
       
        }, 2600);
    }
   
}
const skillsCard = document.getElementById("skill-card");
const badges = document.querySelectorAll(".skills-card li");
const projectsCard = document.querySelector(".projects-card");
const contactCard = document.querySelector(".contact-card");

let typing = setInterval(typeText, 25);

