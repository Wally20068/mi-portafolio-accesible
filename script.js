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
// Toggle Ver más / Ver menos en tarjetas
document.querySelectorAll(".card-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("aria-controls");
    const panel = document.getElementById(id);
    const open = btn.getAttribute("aria-expanded") === "true";

    btn.setAttribute("aria-expanded", String(!open));
    btn.textContent = open ? "Ver más" : "Ver menos";

    if (open) { panel.setAttribute("hidden", ""); }
    else { panel.removeAttribute("hidden"); }
  });
});
