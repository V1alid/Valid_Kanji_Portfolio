document.getElementById('yr').textContent = new Date().getFullYear();

// mouse glow effect
const mouseGlow = document.querySelector('.mouse-glow');
if (mouseGlow) {
  document.addEventListener('mousemove', (e) => {
    mouseGlow.style.left = e.clientX + 'px';
    mouseGlow.style.top = e.clientY + 'px';
  });
}

// typing animation
const typingEl = document.querySelector('.typing-text');
if (typingEl) {
  const text = typingEl.getAttribute('data-text');
  typingEl.textContent = '';
  let i = 0;
  const type = () => {
    if (i < text.length) {
      typingEl.textContent += text.charAt(i);
      i++;
      setTimeout(type, 80);
    }
  };
  setTimeout(type, 500);
}

// reveal on scroll
const els = document.querySelectorAll('.section, .tl, .card, .stat');
els.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
els.forEach(el => io.observe(el));

// active link
const links = document.querySelectorAll('.nav__links a');
const sections = [...document.querySelectorAll('main section[id]')];
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  let cur = sections[0]?.id;
  for (const s of sections) { if (s.offsetTop <= y) cur = s.id; }
  links.forEach(l => l.style.color = l.getAttribute('href') === '#' + cur ? 'var(--ink)' : '');
});

// GitHub API integration
async function fetchGitHubStats() {
  try {
    const response = await fetch('https://api.github.com/users/V1alid');
    const data = await response.json();
    
    // Add GitHub stats to hero section
    const statsContainer = document.querySelector('.stats');
    if (statsContainer && data.public_repos !== undefined) {
      const reposStat = document.createElement('div');
      reposStat.className = 'stat';
      reposStat.innerHTML = `<div class="stat__n">${data.public_repos}+</div><div class="stat__l">Public repositories</div>`;
      statsContainer.appendChild(reposStat);
    }
  } catch (error) {
    console.log('GitHub API fetch failed:', error);
  }
}

fetchGitHubStats();

// animated counter
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      
      const updateCounter = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.ceil(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + '+';
        }
      };
      
      updateCounter();
      counterObserver.unobserve(counter);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// skill bars animation
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.getAttribute('data-width');
      fill.style.width = width;
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });

skillFills.forEach(fill => skillObserver.observe(fill));
