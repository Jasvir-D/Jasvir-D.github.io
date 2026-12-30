// 1. REACTIVE NETWORK TOPOLOGY BACKGROUND
const canvas = document.getElementById("networkBg");
const ctx = canvas.getContext("2d");
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);
let activeColor = "#38bdf8";
let pulseBoost = 1;

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const nodes = Array.from({ length: 55 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  vx: (Math.random() - 0.5) * 0.45,
  vy: (Math.random() - 0.5) * 0.45,
}));

const pointer = { x: -999, y: -999 };
window.addEventListener("mousemove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});

function drawNetwork() {
  ctx.clearRect(0, 0, width, height);
  const scrollShift = window.scrollY * 0.04;

  nodes.forEach((n, i) => {
    n.x += n.vx * pulseBoost;
    n.y += n.vy * pulseBoost;
    if (n.x < 0 || n.x > width) n.vx *= -1;
    if (n.y < 0 || n.y > height) n.vy *= -1;

    const drawY = (n.y + scrollShift) % height;

    for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[j];
      const mDrawY = (m.y + scrollShift) % height;
      const dist = Math.hypot(n.x - m.x, drawY - mDrawY);
      if (dist < 135) {
        ctx.strokeStyle = activeColor;
        ctx.globalAlpha = (1 - dist / 135) * 0.22;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(n.x, drawY);
        ctx.lineTo(m.x, mDrawY);
        ctx.stroke();
      }
    }

    const pDist = Math.hypot(n.x - pointer.x, drawY - pointer.y);
    if (pDist < 170) {
      ctx.strokeStyle = activeColor;
      ctx.globalAlpha = (1 - pDist / 170) * 0.45;
      ctx.beginPath();
      ctx.moveTo(n.x, drawY);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.stroke();
    }

    ctx.fillStyle = activeColor;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc(n.x, drawY, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(drawNetwork);
}
drawNetwork();

// Shift background color as cards scroll into view
const themeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.dataset.theme) {
        activeColor = entry.target.dataset.theme;
      }
    });
  },
  { threshold: 0.45 }
);
document.querySelectorAll("[data-theme]").forEach((el) => themeObserver.observe(el));

// 2. INTERACTIVE CLI SHELL
const terminalOutput = document.getElementById("terminalOutput");
const terminalInput = document.getElementById("terminalInput");

const commands = {
  help: "Modules: <span class='cmd'>whoami</span>, <span class='cmd'>certs</span>, <span class='cmd'>capabilities</span>, <span class='cmd'>projects</span>, <span class='cmd'>contact</span>, <span class='cmd'>open &lt;project&gt;</span> (security, overwatch, terraform, jarvis, superstore, portalkit), <span class='cmd'>theme</span>, <span class='cmd'>clear</span>",
  whoami: "Jasvir Singh — Cloud & Security Architect | Certified Azure Developer (AZ-204) & AI Engineer (AI-102).",
  certs: "• Microsoft Certified: Azure Developer Associate (AZ-204)<br>• Microsoft Certified: Azure AI Engineer Associate (AI-102)<br>• Cloud & DevOps Internship — upGrad",
  capabilities: "01 Multi-Cloud Terraform IaC | 02 Zero-Trust Network Auditing | 03 FastAPI & Azure AI | 04 Executive BI & SQL",
  projects: "1. Security Checkup Tool<br>2. Overwatch Telemetry<br>3. AWS Cloud Automation (Terraform)<br>4. Jarvis Voice Assistant<br>5. Superstore Sales Intelligence ($2.3M)<br>6. PortalKit Studio",
  contact: "Email: developerkid99@gmail.com | GitHub: https://github.com/Jasvir-D",
};

function runCommand(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === "clear") {
    terminalOutput.innerHTML = "";
    return;
  }

  const promptLine = document.createElement("div");
  promptLine.className = "t-line";
  promptLine.innerHTML = `<span class="prompt">$</span> ${cmd}`;
  terminalOutput.appendChild(promptLine);

  const respLine = document.createElement("div");
  respLine.className = "t-line muted";
  respLine.innerHTML = runAction(cmd) || commands[cmd] || `Unknown command '${cmd}'. Type <span class='cmd'>help</span>.`;
  terminalOutput.appendChild(respLine);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    runCommand(terminalInput.value);
    terminalInput.value = "";
  }
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => runCommand(chip.dataset.cmd));
});

// 3. CAPABILITIES STACK LIVE SEARCH FILTER
const skillSearch = document.getElementById("skillSearch");
skillSearch.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  pulseBoost = q ? 2.4 : 1;
  document.querySelectorAll("#capabilitiesDeck .stack-card").forEach((card) => {
    const text = (card.innerText + " " + card.dataset.keywords).toLowerCase();
    card.style.display = text.includes(q) ? "grid" : "none";
  });
});

// 4. PROJECT FILTER TABS
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const filter = tab.dataset.filter;

    document.querySelectorAll("#projectsDeck .stack-card").forEach((card) => {
      card.style.display = filter === "all" || card.dataset.category === filter ? "grid" : "none";
    });
  });
});

// 5. ARCHITECTURE DEEP-DIVE MODAL
const projectDetails = {
  "security-checkup": {
    category: "Network & Device Security",
    title: "Security Checkup Tool",
    desc: "Hybrid local-agent network auditing application designed to bypass browser sandboxing safely while scanning local subnets.",
    highlights: [
      "Local Python + FastAPI agent bound strictly to 127.0.0.1 with strict origin validation.",
      "Active subnet discovery via ping sweeps, ARP inspection, reverse DNS, and mDNS.",
      "Detects hidden IP cameras (RTSP/ONVIF), rogue Wi-Fi evil twins, and BLE trackers (AirTag/Tile/SmartTag).",
      "Automated risk scoring engine flagging unencrypted camera feeds, Telnet, FTP, and exposed RDP.",
    ],
    link: "https://github.com/Jasvir-D/security-checkup",
  },
  overwatch: {
    category: "Observability & Operations",
    title: "Overwatch Telemetry",
    desc: "Real-time system and network monitoring platform built to track host health and surface operational anomalies.",
    highlights: [
      "Low-overhead Python telemetry collectors tracking CPU, memory, and socket activity.",
      "Automated threshold alerting for rapid incident response.",
      "Streamlined dark-mode operational console for live visibility.",
    ],
    link: "https://github.com/Jasvir-D",
  },
  terraform: {
    category: "Cloud & Infrastructure as Code",
    title: "AWS Cloud Automation",
    desc: "Declarative Terraform Infrastructure as Code deployment automating repeatable, hardened AWS cloud environments.",
    highlights: [
      "Provisioned custom VPCs, public/private subnets, route tables, and security groups.",
      "Automated EC2 compute instances and encrypted S3 bucket lifecycle policies.",
      "Enforced least-privilege IAM roles and reusable Terraform variable modules.",
    ],
    link: "https://github.com/Jasvir-D/Terraform",
  },
  jarvis: {
    category: "AI & Cognitive Automation",
    title: "Jarvis Voice Assistant",
    desc: "Voice-driven Python automation assistant connecting natural speech input with OS-level workflows.",
    highlights: [
      "Real-time speech-to-text command parsing and intent classification.",
      "Automates application launches, web queries, and routine system operations.",
      "Modular command handler architecture for easy skill expansion.",
    ],
    link: "https://github.com/Jasvir-D/jarvis-voice-assistant",
  },
  superstore: {
    category: "Enterprise BI & SQL Analytics",
    title: "Superstore Sales Intelligence",
    desc: "Retail profitability study uncovering margin erosion hidden behind aggressive discounting campaigns.",
    highlights: [
      "Analyzed $2.3M in multi-year retail sales across regions, customer segments, and categories.",
      "Identified ~$135K in profit losses directly linked to discount thresholds.",
      "Built interactive executive KPI dashboards for actionable pricing adjustments.",
    ],
    link: "https://github.com/Jasvir-D/superstore-sales-dashboard",
  },
  portalkit: {
    category: "Privacy-First Web Tools",
    title: "PortalKit Studio",
    desc: "Browser-based toolkit that helps people meet document portal rules without uploading their files.",
    highlights: [
      "16 tools for visa, exam, ID and PDF tasks.",
      "Processing runs on the user's device with HTML5 Canvas, pdf-lib, pdf.js and JSZip.",
      "Installable, offline-capable PWA deployed on Cloudflare Workers.",
    ],
    link: "https://github.com/Jasvir-D/portalkit-showcase",
  },
};

const modal = document.getElementById("projectModal");
document.querySelectorAll(".inspect-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const key = e.target.closest(".stack-card").dataset.project;
    const data = projectDetails[key];
    document.getElementById("modalCategory").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDesc").textContent = data.desc;
    document.getElementById("modalLink").href = data.link;
    document.getElementById("modalHighlights").innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");
    modal.classList.add("open");
  });
});

document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

// 6. THEME, MOBILE MENU AND TERMINAL ACTIONS
const themeBtn = document.getElementById("themeBtn");
function setTheme(mode) {
  document.documentElement.dataset.mode = mode;
  themeBtn.textContent = mode === "light" ? "🌙" : "☀️";
  try { localStorage.setItem("mode", mode); } catch (e) {}
}
function toggleTheme() {
  setTheme(document.documentElement.dataset.mode === "light" ? "dark" : "light");
}
themeBtn.addEventListener("click", toggleTheme);
let savedMode = "dark";
try { savedMode = localStorage.getItem("mode") || "dark"; } catch (e) {}
setTheme(savedMode);

const menuBtn = document.getElementById("menuBtn");
const siteNav = document.getElementById("siteNav");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", siteNav.classList.toggle("open"));
});
siteNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

function runAction(cmd) {
  if (cmd === "theme") {
    toggleTheme();
    return "Theme switched.";
  }
  if (!cmd.startsWith("open ")) return "";
  let key = cmd.slice(5).trim();
  if (key === "security") key = "security-checkup";
  if (!Object.prototype.hasOwnProperty.call(projectDetails, key)) return "";
  document.querySelector(`#projectsDeck [data-project="${key}"] .inspect-btn`).click();
  return `Opening ${projectDetails[key].title}...`;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.remove("open");
});

// 7. SCROLL REVEAL, COUNT-UP AND CARD TILT
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el) {
  const original = el.textContent;
  const match = original.match(/\d+(\.\d+)?/);
  if (!match || match[0] === "0") return;
  const target = parseFloat(match[0]);
  const decimals = (match[0].split(".")[1] || "").length;
  const start = performance.now();
  (function step(now) {
    const t = Math.min(Math.max((now - start) / 1100, 0), 1);
    el.textContent = t < 1 ? original.replace(match[0], (target * (1 - Math.pow(1 - t, 3))).toFixed(decimals)) : original;
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

if (!calm && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("shown");
        entry.target.querySelectorAll(".bi-stat strong, .kpi-val, .pulse-metrics strong").forEach(countUp);
        reveal.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".stack-card, .cred-card, .section-header").forEach((el) => {
    el.classList.add("reveal");
    reveal.observe(el);
  });

  if (window.matchMedia("(hover: hover) and (min-width: 901px)").matches) {
    document.querySelectorAll(".stack-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1400px) rotateX(${-y * 2.5}deg) rotateY(${x * 2.5}deg)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });
  }
}
