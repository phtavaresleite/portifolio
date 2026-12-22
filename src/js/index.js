/* Awwwards Ashish Tewari Style Interactions - v2 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Intro Loader
  const loader = document.getElementById("intro-loader");
  const hasLoaded = sessionStorage.getItem("portfolio_loaded");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (loader && !hasLoaded && !prefersReduced) {
    sessionStorage.setItem("portfolio_loaded", "true");
    setTimeout(() => {
      loader.classList.add("fade-out");
      setTimeout(() => loader.remove(), 800);
    }, 1200);
  } else if (loader) {
    loader.remove();
  }

  // 2. Custom Cursor
  const cursor = document.getElementById("cursor");
  if (cursor && !prefersReduced) {
    window.addEventListener("mousemove", (e) => {
      cursor.style.top = `${e.clientY}px`;
      cursor.style.left = `${e.clientX}px`;
    });

    document.querySelectorAll("a, button, .work-panel, .faq-question").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.style.width = "48px";
        cursor.style.height = "48px";
      });
      el.addEventListener("mouseleave", () => {
        cursor.style.width = "24px";
        cursor.style.height = "24px";
      });
    });
  }

  // 3. Header Scroll Hide / Solid
  const header = document.getElementById("header");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      header.classList.add("solid");
    } else {
      header.classList.remove("solid");
    }

    if (currentScroll > lastScroll && currentScroll > 200) {
      header.classList.add("away");
    } else {
      header.classList.remove("away");
    }
    lastScroll = currentScroll;
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
      }
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        const icon = menuToggle.querySelector("i");
        if (icon) icon.className = "fa-solid fa-bars";
      });
    });
  }

  // 4. Split Titles for Mask Animation (.wm / .wd)
  function setupSplitTitles() {
    document.querySelectorAll(".hero-title, .section-title, .footer-title").forEach((el) => {
      if (el.dataset.splitDone) return;
      el.dataset.splitDone = "true";
      const words = el.textContent.split(/\s+/);
      el.innerHTML = "";
      words.forEach((word, idx) => {
        if (!word) return;
        const wm = document.createElement("span");
        wm.className = "wm";
        const wd = document.createElement("span");
        wd.className = "wd";
        wd.style.setProperty("--d", `${idx * 55}ms`);
        wd.textContent = word + " ";
        wm.appendChild(wd);
        el.appendChild(wm);
      });
    });
  }
  setupSplitTitles();

  // 10. Split Footer Name into Letters
  const nameMask = document.getElementById("footer-name-mask");
  if (nameMask) {
    const nameStr = "PAULO TAVARES LEITE";
    nameMask.innerHTML = "";
    [...nameStr].forEach((char, idx) => {
      const span = document.createElement("span");
      span.className = "footer-letter";
      span.style.setProperty("--ld", `${idx * 40}ms`);
      span.textContent = char === " " ? "\u00A0" : char;
      nameMask.appendChild(span);
    });
  }

  // Intersection Observer for Animations (.in-view)
  const observerOptions = { threshold: 0.15 };
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".hero, .works, .services, .process, .faq, .about, .footer").forEach((sec) => {
    observer.observe(sec);
  });

  // 7. Services Dock Image Swapping & Counter
  const serviceRows = document.querySelectorAll(".service-row");
  const dockImgs = document.querySelectorAll(".dock-img");
  const dockCounter = document.getElementById("dock-counter");

  serviceRows.forEach((row, idx) => {
    row.addEventListener("mouseenter", () => {
      dockImgs.forEach((img, i) => {
        if (i === idx) {
          img.classList.add("active");
        } else {
          img.classList.remove("active");
        }
      });
      if (dockCounter) {
        dockCounter.textContent = `0${idx + 1} / 0${serviceRows.length}`;
      }
    });
  });

  // 9. FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains("open");
      
      // Close all
      document.querySelectorAll(".faq-item").forEach((fi) => {
        fi.classList.remove("open");
        const q = fi.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 12. Image Trail on Hover of Works
  const imgTrail = document.getElementById("img-trail");
  const workPanels = document.querySelectorAll(".work-panel");

  if (imgTrail && window.innerWidth >= 900) {
    workPanels.forEach((panel) => {
      const imgBg = panel.querySelector(".work-img-bg");
      const imgSrc = imgBg ? imgBg.src : "";

      panel.addEventListener("mouseenter", () => {
        imgTrail.src = imgSrc;
        imgTrail.style.opacity = "1";
        imgTrail.style.transform = "translate(-50%, -50%) scale(1)";
      });

      panel.addEventListener("mouseleave", () => {
        imgTrail.style.opacity = "0";
        imgTrail.style.transform = "translate(-50%, -50%) scale(0.8)";
      });

      panel.addEventListener("mousemove", (e) => {
        imgTrail.style.top = `${e.clientY}px`;
        imgTrail.style.left = `${e.clientX}px`;
      });
    });
  }

  // i18n PT/EN Toggle
  const translations = {
    en: {
      "nav-work": "Work",
      "nav-services": "Services",
      "nav-process": "Process",
      "nav-faq": "FAQ",
      "nav-about": "About",
      "nav-contact": "Get in touch",
      "hero-status": "Available for work · Freelance & Projects",
      "hero-title": "Building fast modern apps and AI products for founders and teams.",
      "hero-desc": "AI Software Engineer & Web Developer. Crafting robust backend architectures in Python/Django and immersive frontend experiences in React & Next.js.",
      "btn-work": "Explore works",
      "btn-contact": "Get in touch",
      "works-tag": "Selected Works",
      "works-title": "Featured Projects",
      "works-desc": "Engineered with precision, clean code, and high-performance standards.",
      "services-tag": "Expertise",
      "services-title": "What I do",
      "serv-1-title": "AI & Data Engineering",
      "serv-1-desc": "Developing intelligent agents, automated document pipelines, and predictive financial models with Python.",
      "serv-2-title": "Full-Stack Development",
      "serv-2-desc": "Building scalable backend APIs and lightning-fast responsive frontend applications with React & Next.js.",
      "serv-3-title": "UI/UX & Architecture",
      "serv-3-desc": "Designing high-end interfaces and robust system architectures with rigorous attention to detail.",
      "process-tag": "Workflow",
      "process-title": "How I build products",
      "proc-1-title": "Discovery & Scope",
      "proc-1-desc": "Deep analysis of business requirements, technical feasibility, and clean architecture planning.",
      "proc-2-title": "Craft & Engineering",
      "proc-2-desc": "Writing rigorous code with automated tests, high performance, and stellar UI aesthetics.",
      "proc-3-title": "Launch & Scale",
      "proc-3-desc": "Deployment on robust cloud infrastructure with continuous monitoring and zero downtime.",
      "faq-tag": "Questions & Answers",
      "faq-title": "Questions, answered",
      "faq-q1": "What is your main technology stack?",
      "faq-a1": "I specialize in Python, Django, FastAPI, React, Next.js, TypeScript, and Tailwind CSS, focusing on high performance and clean code.",
      "faq-q2": "Are you available for freelance projects?",
      "faq-a2": "Yes, I am currently available for select freelance projects, AI integration work, and full-stack web application development.",
      "faq-q3": "How do we start working together?",
      "faq-a3": "You can reach out directly via WhatsApp or LinkedIn to discuss your project scope, timeline, and goals.",
      "about-tag": "About me",
      "about-title": "Designing and building products with care.",
      "about-desc": "I am Paulo Henrique Tavares Leite, an AI Software Engineer passionate about clean code, high-performance web applications, and intuitive user experiences.",
      "footer-title": "Let's build something amazing together.",
      "footer-rights": "© 2026 Paulo Henrique Tavares Leite. All rights reserved."
    },
    pt: {
      "nav-work": "Trabalhos",
      "nav-services": "Serviços",
      "nav-process": "Processo",
      "nav-faq": "FAQ",
      "nav-about": "Sobre",
      "nav-contact": "Contato",
      "hero-status": "Disponível para projetos · Freelancer & Apps",
      "hero-title": "Construindo apps modernos e rápidos e produtos de IA para fundadores.",
      "hero-desc": "AI Software Engineer & Web Developer. Criando arquiteturas robustas em Python/Django e experiências imersivas em React & Next.js.",
      "btn-work": "Explorar projetos",
      "btn-contact": "Entrar em contato",
      "works-tag": "Trabalhos Selecionados",
      "works-title": "Cases de Sucesso",
      "works-desc": "Desenvolvidos com precisão, código limpo e padrões de alta performance.",
      "services-tag": "Expertise",
      "services-title": "O que eu faço",
      "serv-1-title": "IA & Engenharia de Dados",
      "serv-1-desc": "Desenvolvendo agentes inteligentes, pipelines automatizados de documentos e modelos preditivos em Python.",
      "serv-2-title": "Desenvolvimento Full-Stack",
      "serv-2-desc": "Construindo APIs escaláveis e aplicações frontend ultrarrápidas com React e Next.js.",
      "serv-3-title": "UI/UX & Arquitetura",
      "serv-3-desc": "Projetando interfaces de alto padrão e arquiteturas de sistema robustas com rigorosa atenção aos detalhes.",
      "process-tag": "Workflow",
      "process-title": "Como construo produtos",
      "proc-1-title": "Descoberta & Escopo",
      "proc-1-desc": "Análise profunda de requisitos de negócio, viabilidade técnica e planejamento de arquitetura limpa.",
      "proc-2-title": "Código & Craft",
      "proc-2-desc": "Escrevendo código rigoroso com testes automatizados, alta performance e excelente estética visual.",
      "proc-3-title": "Launch & Escala",
      "proc-3-desc": "Deploy em infraestrutura em nuvem robusta com monitoramento contínuo e estabilidade total.",
      "faq-tag": "Dúvidas Frequentes",
      "faq-title": "Perguntas respondidas",
      "faq-q1": "Qual é a sua stack principal?",
      "faq-a1": "Especializo-me em Python, Django, FastAPI, React, Next.js, TypeScript e Tailwind CSS, com foco em alta performance e código limpo.",
      "faq-q2": "Você está disponível para projetos freelance?",
      "faq-a2": "Sim, estou atualmente disponível para projetos selecionados de freela, integração de IA e desenvolvimento web full-stack.",
      "faq-q3": "Como podemos começar a trabalhar juntos?",
      "faq-a3": "Você pode entrar em contato diretamente via WhatsApp ou LinkedIn para discutirmos o escopo, cronograma e objetivos do seu projeto.",
      "about-tag": "Sobre mim",
      "about-title": "Projetando e construindo produtos com cuidado.",
      "about-desc": "Sou Paulo Henrique Tavares Leite, AI Software Engineer apaixonado por código limpo, aplicações web de alta performance e experiências de usuário intuitivas.",
      "footer-title": "Vamos construir algo incrível juntos.",
      "footer-rights": "© 2026 Paulo Henrique Tavares Leite. Todos os direitos reservados."
    }
  };

  let currentLang = "pt";
  const langToggleBtn = document.getElementById("lang-toggle");

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "pt" : "en";
      setLanguage(currentLang);
    });
  }

  function setLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
    if (langToggleBtn) {
      langToggleBtn.textContent = lang === "en" ? "PT / EN [EN]" : "PT / EN [PT]";
    }
  }

  setLanguage(currentLang);
});
