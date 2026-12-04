function sendMsg(){
  let n = document.getElementById("name").value;
  let e = document.getElementById("email").value;
  let m = document.getElementById("msg").value;
  if(!n || !e || !m){ document.getElementById("done").innerText = "⚠️ Please fill all fields!"; return; }
  document.getElementById("done").innerText = "✅ Thank You " + n + "! Your message has been sent. I will reply soon.";
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("msg").value = "";
}
let aboutCard = document.getElementById("aboutCard");
if(aboutCard){
  aboutCard.addEventListener("click", function(){ this.classList.toggle("flipped"); });
}
let heroTilt = document.getElementById("heroTilt");
if(heroTilt){
  heroTilt.addEventListener("mousemove", function(e){
    let r = this.getBoundingClientRect();
    let x = (e.clientX - r.left) / r.width - 0.5;
    let y = (e.clientY - r.top) / r.height - 0.5;
    this.style.transform = "perspective(900px) rotateY(" + (x*18) + "deg) rotateX(" + (-y*14) + "deg) scale(1.03)";
  });
  heroTilt.addEventListener("mouseleave", function(){
    this.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)";
  });
}
