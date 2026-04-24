
    // ===== Mobile menu toggle
    const menuBtn = document.querySelector('.menu-toggle');
    const navLinks = document.getElementById('navLinks');
    menuBtn?.addEventListener('click', ()=> navLinks.classList.toggle('show'));

    // Close menu on link click (mobile)
    navLinks?.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> navLinks.classList.remove('show')));

    // ===== Theme toggle (persist to localStorage)
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem('theme');
    if(saved === 'light'){ root.classList.add('light'); }
    themeToggle?.addEventListener('click', ()=>{
      root.classList.toggle('light');
      localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
    });

    // ===== Reveal on scroll
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el=> io.observe(el));

    // ===== Footer year
    document.getElementById('year').textContent = new Date().getFullYear();

    // ===== Simple contact: open mail client with prefill + basic validation
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    form?.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if(!name || !email || !subject || !message){
        status.textContent = 'Please fill all fields.'; status.style.color = 'tomato'; return;
      }
      const mailto = `mailto:shahid@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n\n${message}`)}`;
      window.location.href = mailto;
      status.textContent = 'Opening your email app…'; status.style.color = 'var(--muted)';
      form.reset();
    });
 
