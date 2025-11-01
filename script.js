// small helpers
const el = (s)=>document.querySelector(s);
const els = (s)=>Array.from(document.querySelectorAll(s));

// show current year
window.addEventListener('load', ()=> {
  document.getElementById('year').textContent = new Date().getFullYear();
  revealOnScroll();
  animateSkillBars();
});

// reveal cards / thumbs when in view
function revealOnScroll(){
  const items = [...els('.card'), ...els('.thumb')];
  items.forEach((it,i)=>{
    const r = it.getBoundingClientRect();
    if(r.top < window.innerHeight - 60){
      setTimeout(()=> it.classList.add('inview'), 120*i);
    }
  });
}

// Skill bars animation
function animateSkillBars(){
  const bars = els('.bar-level');
  bars.forEach(b => {
    const target = b.getAttribute('data-width') || b.dataset.width || '80%';
    // animate when visible
    const rect = b.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50){
      b.style.width = target;
    } else {
      // set on scroll
      const onScroll = ()=>{
        const r2 = b.getBoundingClientRect();
        if(r2.top < window.innerHeight - 50){
          b.style.width = target;
          window.removeEventListener('scroll', onScroll);
        }
      }
      window.addEventListener('scroll', onScroll);
    }
  });
}

// call on scroll
window.addEventListener('scroll', ()=>{
  revealOnScroll();
  animateSkillBars();
});

// THUMB click -> open modal video
const modal = el('#video-modal');
const modalVideo = el('#modal-video');
const modalClose = el('#modal-close');

els('.thumb').forEach(t=>{
  t.addEventListener('click', ()=>{
    const src = t.dataset.video;
    if(!src) return;
    modalVideo.src = src;
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden','false');
    modalVideo.play();
  });
});

modalClose && modalClose.addEventListener('click', ()=>{
  modalVideo.pause();
  modalVideo.currentTime = 0;
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden','true');
});

modal.addEventListener('click', (e)=>{
  if(e.target === modal) modalClose.click();
});

// === Scroll animation for video thumbnails ===
const thumbs = document.querySelectorAll('.thumb');

function showThumbs() {
  const triggerBottom = window.innerHeight * 0.8;
  thumbs.forEach(thumb => {
    const thumbTop = thumb.getBoundingClientRect().top;
    if (thumbTop < triggerBottom) {
      thumb.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', showThumbs);
showThumbs(); // Run once on load
