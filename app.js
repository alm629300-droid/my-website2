function initTheme(){
  const t = localStorage.getItem("mb_theme");
  if(t) document.documentElement.setAttribute("data-theme", t);

  const btn = document.getElementById("themeBtn");
  if(btn){
    btn.addEventListener("click", ()=>{
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "light" ? "" : "light";
      if(next){
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("mb_theme", next);
      }else{
        document.documentElement.removeAttribute("data-theme");
        localStorage.removeItem("mb_theme");
      }
    });
  }
}

function animateCounters(){
  const els = document.querySelectorAll("[data-count]");
  if(!els.length) return;

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.getAttribute("data-count")) || 0;
      const start = 0;
      const duration = 900;
      const t0 = performance.now();

      function tick(now){
        const p = Math.min(1, (now - t0) / duration);
        const val = Math.floor(start + (target - start) * p);
        el.textContent = String(val);
        if(p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.35 });

  els.forEach(el=> observer.observe(el));
}

function initContactForm(){
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");
  if(!form) return;

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // Demo: تقدر تربطه بواتساب أو Email/API
    if(msg){
      msg.textContent = "✅ تم الإرسال (Demo). ابعتلي على واتساب لو تحب أسرع.";
    }

    const wa = "201234567890"; // غيّر رقمك
    const text = encodeURIComponent(
      `طلب تواصل:\nالاسم: ${data.name}\nالمنصة: ${data.platform}\nالواتساب: ${data.phone}\nالرسالة: ${data.message || ""}`
    );
    window.open(`https://wa.me/${wa}?text=${text}`, "_blank");
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  document.getElementById("year").textContent = new Date().getFullYear();
  initTheme();
  animateCounters();
  initContactForm();
});
