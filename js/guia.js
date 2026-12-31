"use strict";
const toggle = document.querySelector(".site-nav__toggle"), drawer = document.querySelector("#mobile-nav");
function menu(open) {
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open ? "Cerrar menú" : "Abrir menú");
  drawer.classList.toggle("is-open",open);
}
toggle.addEventListener("click",()=>menu(toggle.getAttribute("aria-expanded")!=="true"));
document.addEventListener("keydown",e=>{if(e.key==="Escape" && drawer.classList.contains("is-open")){menu(false);toggle.focus()}});
const sitios = ["Salida Tarata · Alto de la Alianza","La Bombonera · Ciudad Nueva","Cenepa · Gregorio Albarracín","Mercado 1.º de Mayo · Leguía","La Bombonera · Ciudad Nueva","Cenepa · Gregorio Albarracín","Salida Tarata · Alto de la Alianza"];
function localTime(){
 const now=new Date();
 const day=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"America/Lima"}).format(now));
 const feria=document.querySelector("#cachina-val");
 if(feria && day>=0)feria.textContent=sitios[day];
 document.querySelectorAll("[data-day]").forEach(a=>{if(+a.dataset.day===day)a.setAttribute("aria-current","date");else a.removeAttribute("aria-current")});
 document.querySelectorAll("[data-clock]").forEach(c=>c.textContent=new Intl.DateTimeFormat("es-PE",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:c.dataset.clock}).format(now));
}
if(document.querySelector("[data-clock],#cachina-val")){localTime();setInterval(localTime,15000)}
