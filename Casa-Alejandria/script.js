const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
},{threshold:.15});
revealItems.forEach(el=>observer.observe(el));

const steps = [...document.querySelectorAll(".scroll-step")];
const title = document.getElementById("show-title");
const copy = document.getElementById("show-copy");
const image = document.getElementById("show-image");

const showObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting) return;
    const step = entry.target;
    title.textContent = step.dataset.title;
    copy.textContent = step.dataset.copy;
    image.style.opacity = "0";
    image.style.transform = "scale(.96)";
    setTimeout(()=>{
      image.style.opacity = "1";
      image.style.transform = "scale(1)";
    },120);
  });
},{threshold:.6});
steps.forEach(step=>showObserver.observe(step));
