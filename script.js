const skills = [
  ["Python", "Automation, analytics, and machine learning workflows."],
  ["Machine Learning", "Predictive modeling and applied AI experiments."],
  ["REST APIs", "Connecting services into practical workflows."],
  ["n8n Workflows", "Trigger-based automation and process design."],
  ["IoT Systems", "Sensor-based monitoring and real-time alerts."],
  ["Computer Vision", "Image processing and visual intelligence basics."],
  ["SQL + Power BI", "Data exploration, reporting, and dashboards."],
  ["TensorFlow", "Model-building toolkit for AI projects."],
];

const projects = [
  {
    number: "01",
    title: "AI-Driven WhatsApp Automation & Chat Analysis Platform",
    summary:
      "Built an AI-powered automation system for intelligent WhatsApp message handling, task execution, API-triggered workflows, and chat insight extraction.",
    tech: ["Python", "APIs", "Automation", "AI Processing", "Workflow Engines"],
  },
  {
    number: "02",
    title: "IoT-Based Smart Waste Management System",
    summary:
      "Developed an automatic waste monitoring system using ultrasonic sensors, real-time smartphone alerts, and practical IoT architecture.",
    tech: ["IoT", "Sensors", "Realtime Alerts", "Monitoring"],
  },
  {
    number: "03",
    title: "AI-Powered Hydroponics Analytics & Management System",
    summary:
      "Created an AI-driven system to predict plant growth, detect plant health, analyze sensor readings, and improve hydroponic monitoring.",
    tech: ["Machine Learning", "Sensor Data", "Analytics", "Optimization"],
  },
];

const timeline = [
  ["2026", "AI Automation Systems", "Focused on workflow automation, AI processing modules, and operational response systems."],
  ["2025", "Hydroponics Analytics", "Applied machine learning to environmental data for plant growth and health insights."],
  ["2025", "Smart Waste IoT", "Built sensor-based monitoring and alerting for waste collection workflows."],
  ["2024", "Smart IDEAthon Organizer", "Coordinated networking and event operations with industry delegates."],
  ["2023-2027", "B.Tech Computer Science", "GITAM Deemed to be University, Bengaluru. Current CGPA: 8.83."],
];

function renderSkills() {
  document.querySelector("#skillGrid").innerHTML = skills
    .map(
      ([name, description]) => `
        <article class="skill-card reveal">
          <span class="skill-tag">${name}</span>
          <p>${description}</p>
        </article>
      `,
    )
    .join("");
}

function renderProjects() {
  document.querySelector("#projectGrid").innerHTML = projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <span class="project-number">${project.number}</span>
          <div>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <div class="tech-list">${project.tech.map((item) => `<span>${item}</span>`).join("")}</div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderTimeline() {
  document.querySelector("#timeline").innerHTML = timeline
    .map(
      ([year, title, body]) => `
        <article class="timeline-item reveal">
          <span class="timeline-year">${year}</span>
          <div>
            <h3>${title}</h3>
            <p>${body}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.16 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initPortraitMotion() {
  const portrait = document.querySelector(".portrait-card");
  const wrap = document.querySelector(".portrait-wrap");
  if (!portrait || !wrap) return;

  wrap.addEventListener("pointermove", (event) => {
    const rect = wrap.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-2px)`;
  });

  wrap.addEventListener("pointerleave", () => {
    portrait.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

function initSectionIndex() {
  const sectionsMeta = [
    ["home", "01", "Home"],
    ["about", "02", "About"],
    ["skills", "03", "Skills"],
    ["projects", "04", "Projects"],
    ["experience", "05", "Path"],
    ["contact", "06", "Contact"],
  ];
  const guide = document.querySelector(".avatar-guide");
  const guideNumber = document.querySelector("#guideNumber");
  const guideLabel = document.querySelector("#guideLabel");
  const sections = sectionsMeta
    .map(([id, number, label]) => {
      const element = document.querySelector(`#${id}`);
      return element ? { id, number, label, element } : null;
    })
    .filter(Boolean);

  function update() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    document.documentElement.style.setProperty("--scroll-progress", `${progress}%`);

    const current =
      sections
        .map((section) => ({
          ...section,
          distance: Math.abs(section.element.getBoundingClientRect().top - window.innerHeight * 0.32),
        }))
        .sort((a, b) => a.distance - b.distance)[0] || sections[0];

    if (current && guideNumber && guideLabel) {
      guideNumber.textContent = current.number;
      guideLabel.textContent = current.label;
    }

    if (guide && window.innerWidth > 700) {
      const sway = Math.sin(scrollTop / 180) * 5;
      const tilt = Math.sin(scrollTop / 260) * 4;
      guide.style.setProperty("--guide-sway", `${sway}px`);
      guide.style.rotate = `0 1 0 ${tilt}deg`;
    } else if (guide) {
      guide.style.rotate = "none";
    }
  }

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function initAmbientCanvas() {
  const canvas = document.querySelector("#ambientCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dots = [];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.width = Math.floor(window.innerWidth * ratio);
    height = canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    const count = Math.min(54, Math.max(28, Math.floor(window.innerWidth / 28)));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22 * ratio,
      vy: (Math.random() - 0.5) * 0.22 * ratio,
      r: (Math.random() * 1.4 + 0.8) * ratio,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(125, 211, 252, 0.5)";
    ctx.strokeStyle = "rgba(125, 211, 252, 0.08)";

    dots.forEach((dot, index) => {
      dot.x += dot.vx;
      dot.y += dot.vy;
      if (dot.x < 0 || dot.x > width) dot.vx *= -1;
      if (dot.y < 0 || dot.y > height) dot.vy *= -1;

      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
      ctx.fill();

      for (let nextIndex = index + 1; nextIndex < dots.length; nextIndex += 1) {
        const next = dots[nextIndex];
        const distance = Math.hypot(dot.x - next.x, dot.y - next.y);
        if (distance < 150) {
          ctx.globalAlpha = 1 - distance / 150;
          ctx.beginPath();
          ctx.moveTo(dot.x, dot.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

if (document.querySelector("#skillGrid")) {
  renderSkills();
  renderProjects();
  renderTimeline();
}
if (document.querySelector(".reveal")) initReveals();
if (document.querySelector(".portrait-wrap")) initPortraitMotion();
if (document.querySelector(".avatar-guide")) initSectionIndex();
if (document.querySelector("#ambientCanvas")) initAmbientCanvas();
