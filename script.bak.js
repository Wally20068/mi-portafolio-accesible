document.getElementById("year").textContent = new Date().getFullYear();

const btn = document.getElementById("menuButton");
const nav = document.getElementById("siteNav");

function toggleMenu(){
  const expanded = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open");
}
btn.addEventListener("click", toggleMenu);

document.addEventListener("keydown",(e)=>{
  if(e.key==="Escape" && nav.classList.contains("open")){
    toggleMenu(); btn.focus();
  }
});
