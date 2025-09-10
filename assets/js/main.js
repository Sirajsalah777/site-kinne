const toggle=document.querySelector('.nav-toggle');
const nav=document.getElementById('nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('booking-form');
if(form){form.addEventListener('submit',async e=>{e.preventDefault();const status=document.getElementById('booking-status');status.textContent='Envoi en cours...';status.style.color='#5c7682';await new Promise(r=>setTimeout(r,900));status.textContent='Demande envoyée. Nous vous recontactons rapidement.';status.style.color='#2bb673';form.reset();});}
