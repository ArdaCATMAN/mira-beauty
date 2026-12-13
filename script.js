
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menuButton&&nav){
  menuButton.addEventListener("click",()=>{
    const opened=nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(opened));
    menuButton.textContent=opened?"×":"☰";
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.textContent="☰";
  }));
}
const dateInput=document.querySelector("#date");
if(dateInput){
  const now=new Date();
  const today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().split("T")[0];
  dateInput.min=today;
}
const appointmentForm=document.querySelector("#appointmentForm");
if(appointmentForm){
  appointmentForm.addEventListener("submit",event=>{
    event.preventDefault();
    const get=id=>document.getElementById(id).value.trim();
    const message=[
      "Merhaba, randevu talebinde bulunmak istiyorum.",
      "",
      "Ad Soyad: "+get("name"),
      "Telefon: "+get("phone"),
      "Hizmet: "+get("service"),
      "Tarih: "+get("date"),
      "Saat: "+get("time"),
      "Not: "+(get("note")||"Yok")
    ].join("\\n");
    const whatsappNumber="905416178581";
    window.open("https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent(message),"_blank","noopener");
  });
}
