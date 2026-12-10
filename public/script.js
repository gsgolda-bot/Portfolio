// ===================== ✏️ EDIT YOUR PROJECTS HERE =====================
// Copy a { ... } block to add more. (After Day 2, these come from MongoDB.)
const backupProjects = [
  {
    title: "MediMind",
    type: "IoT · Hackathon",
    description: "Smart IoT medicine dispenser built at Blaze a Trail 3.0. Sends timed reminders and logs doses to improve medication adherence. Selected for startup incubation.",
    techStack: "NodeMCU ESP8266, Blynk IoT, Arduino, Google Sheets",
    githubLink: "https://github.com/gsgolda-bot/MediMind.git",
    liveLink: ""
  },
  {
    title: "LPG Leak Detector",
    type: "IoT · Mini Project",
    description: "Smart leakage detection system that senses LPG, triggers an alarm and sends alerts for household and industrial safety.",
    techStack: "Arduino, MQ-2 Gas Sensor, C++",
    githubLink: "https://github.com/gsgolda-bot/LPG-gas-detector.git",
    liveLink: ""
  },
  {
    title: "4-bit ALU",
    type: "VLSI · Verilog learnings",
    description: "Designed and simulated a 4-bit ALU in Verilog HDL covering core arithmetic and logic operations.",
    techStack: "Verilog HDL, EDA Playground",
    githubLink: "https://github.com/gsgolda-bot/4-bit-ALU-Verilog.git",
    liveLink: ""
  },
  {
    title: "Personal Portfolio",
    type: "Full Stack · Intern",
    description: "This website: a full stack portfolio with a Node.js and Express backend and a MongoDB database for projects and messages.",
    techStack: "HTML, CSS, JavaScript, Node.js, Express, MongoDB",
    githubLink: "https://github.com/your-username/portfolio",
    liveLink: ""
  }
];
// =====================================================================

// ----- helpers -----
const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "#";

// ----- navbar -----
const nav = document.getElementById("nav");
const menu = document.getElementById("menu");
function toggleMenu() { menu.classList.toggle("open"); }
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 40));

// ----- projects -----
const projectList = document.getElementById("project-list");

function showProjects(list) {
  projectList.innerHTML = list.map((p, i) => {
    const tags = (Array.isArray(p.techStack) ? p.techStack : String(p.techStack || "").split(","))
      .map(t => t.trim()).filter(Boolean);
    return `
      <article class="project">
        <span class="label">${String(i + 1).padStart(2, "0")} / ${esc(p.type || "Project")}</span>
        <h3>${esc(p.title)}</h3>
        <p class="desc">${esc(p.description)}</p>
        <div class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="links">
          <a href="${safeUrl(p.githubLink)}" target="_blank" rel="noopener">View on GitHub ↗</a>
          ${p.liveLink ? `<a href="${safeUrl(p.liveLink)}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
        </div>
      </article>`;
  }).join("");
}

async function loadProjects() {
  try {
    const res = await fetch("/api/projects");
    const data = await res.json();
    showProjects(Array.isArray(data) && data.length ? data : backupProjects);
  } catch (err) {
    showProjects(backupProjects);
  }
}
loadProjects();

// ----- scroll reveal (smooth fade-in) -----
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ----- contact form -----
const form = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");
const sendBtn = document.getElementById("send-btn");

form.addEventListener("submit", async e => {
  e.preventDefault();
  sendBtn.disabled = true;
  statusMsg.textContent = "Sending...";
  const body = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (res.ok) {
      statusMsg.textContent = "✅ Message sent! I'll get back to you soon.";
      form.reset();
    } else {
      statusMsg.textContent = "❌ Something went wrong. Please try again.";
    }
  } catch (err) {
    statusMsg.textContent = "⚠️ Backend not connected yet (we set it up in Day 2).";
  }
  sendBtn.disabled = false;
});