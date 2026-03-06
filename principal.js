
  // Confetti burst on load
  const colors = ['#f472b6','#c084fc','#fb923c','#fbbf24','#34d399','#f9a8d4'];
  function burst(n = 60) {
    for (let i = 0; i < n; i++) {
      const p = document.createElement('div');
      p.classList.add('confetti-piece');
      p.style.left = (20 + Math.random() * 60) + 'vw';
      p.style.top  = '-10px';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.width  = (6 + Math.random() * 8) + 'px';
      p.style.height = (6 + Math.random() * 12) + 'px';
      p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      p.style.animationDuration = (2 + Math.random() * 3) + 's';
      p.style.animationDelay    = (Math.random() * 1) + 's';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 5000);
    }
  }
  setTimeout(burst, 600);

  // Intersection observer for scroll reveals
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.classList.contains('quality-chip')) {
          const chips = document.querySelectorAll('.quality-chip');
          chips.forEach((c, idx) => setTimeout(() => c.classList.add('visible'), idx * 120));
        } else {
          el.classList.add('visible');
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  document.getElementById('msgCard').querySelectorAll
  observer.observe(document.getElementById('msgCard'));
  document.querySelectorAll('.quality-chip').forEach(c => observer.observe(c));