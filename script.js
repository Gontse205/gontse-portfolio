/* ---------------------------------------------------------
   ICON RENDERING
--------------------------------------------------------- */
const STROKE_ICONS = {"download": "<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />", "map_pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />", "chevron_right": "<path d=\"m9 18 6-6-6-6\" />", "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />", "code_2": "<path d=\"m18 16 4-4-4-4\" /> <path d=\"m6 8-4 4 4 4\" /> <path d=\"m14.5 4-5 16\" />", "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />", "graduation_cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />", "folder_kanban": "<path d=\"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z\" /> <path d=\"M8 10v4\" /> <path d=\"M12 10v2\" /> <path d=\"M16 10v6\" />", "quote": "<path d=\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" /> <path d=\"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "check_circle_2": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m9 12 2 2 4-4\" />", "clipboard_list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />", "headphones": "<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\" />", "arrow_up_right": "<path d=\"M7 7h10v10\" /> <path d=\"M7 17 17 7\" />", "menu": "<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "message_square": "<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\" />", "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />", "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />", "linkedin": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\" /> <rect width=\"4\" height=\"12\" x=\"2\" y=\"9\" /> <circle cx=\"4\" cy=\"4\" r=\"2\" />", "github": "<path d=\"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4\" /> <path d=\"M9 18c-4.51 2-5-2-7-2\" />"};

const FILL_ICONS = {
  threads: "M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z",
  pinterest: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z",
  zoom: "M5.033 14.649H.743a.74.74 0 0 1-.686-.458.74.74 0 0 1 .16-.808L3.19 10.41H1.06A1.06 1.06 0 0 1 0 9.35h3.957c.301 0 .57.18.686.458a.74.74 0 0 1-.161.808L1.51 13.59h2.464c.585 0 1.06.475 1.06 1.06zM24 11.338c0-1.14-.927-2.066-2.066-2.066-.61 0-1.158.265-1.537.686a2.061 2.061 0 0 0-1.536-.686c-1.14 0-2.066.926-2.066 2.066v3.311a1.06 1.06 0 0 0 1.06-1.06v-2.251a1.004 1.004 0 0 1 2.013 0v2.251c0 .586.474 1.06 1.06 1.06v-3.311a1.004 1.004 0 0 1 2.012 0v2.251c0 .586.475 1.06 1.06 1.06zM16.265 12a2.728 2.728 0 1 1-5.457 0 2.728 2.728 0 0 1 5.457 0zm-1.06 0a1.669 1.669 0 1 0-3.338 0 1.669 1.669 0 0 0 3.338 0zm-4.82 0a2.728 2.728 0 1 1-5.458 0 2.728 2.728 0 0 1 5.457 0zm-1.06 0a1.669 1.669 0 1 0-3.338 0 1.669 1.669 0 0 0 3.338 0z",
  shopify: "M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z",
  googleCalendar: "M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"
};

function renderIcon(el) {
  const name = el.dataset.icon;
  const size = el.dataset.size || 16;
  el.classList.add('inline-flex', 'items-center', 'justify-center');
  if (STROKE_ICONS[name]) {
    el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block">${STROKE_ICONS[name]}</svg>`;
  } else if (FILL_ICONS[name]) {
    el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" style="display:block"><path d="${FILL_ICONS[name]}"/></svg>`;
  }
}

/* ---------------------------------------------------------
   DATA
--------------------------------------------------------- */
const SKILLS = {
  "Administration": { icon: "clipboard_list", color: "#3E5C63", items: ["Calendar Management","Email Management","Scheduling","Data Entry","Document Preparation","Record Management","File Organisation","Time Management","Attention to Detail"] },
  "Customer Service": { icon: "headphones", color: "#B98E4C", items: ["Customer Communication","Client Support","Problem Solving","Conflict Resolution","Professional Communication","Relationship Building"] },
  "Human Resources": { icon: "users", color: "#6E7A52", items: ["Recruitment Support","Interview Coordination","HR Administration","Employee Relations","Confidentiality","Organisational Behaviour"] },
  "Technical": { icon: "code_2", color: "#1E2430", items: ["HTML","CSS","JavaScript","React","Node.js","Git","SQL","Responsive Web Design","API Integration","Microsoft Office","Google Workspace","Canva","Shopify","CRM Systems"] },
  "Soft Skills": { icon: "sparkles", color: "#3E5C63", items: ["Adaptability","Fast Learner","Critical Thinking","Teamwork","Leadership","Communication","Professionalism","Reliability"] }
};

const TOOLS = [
  { name: "Google Calendar", icon: "googleCalendar", color: "#4285F4" },
  { name: "Zoom", icon: "zoom", color: "#0B5CFF" },
  { name: "Microsoft Teams", icon: "message_square", color: "#6264A7" },
  { name: "Canva", icon: "palette", color: "#00C4CC" },
  { name: "Pinterest", icon: "pinterest", color: "#BD081C" },
  { name: "Threads", icon: "threads", color: "#1E2430" },
  { name: "Shopify", icon: "shopify", color: "#95BF47" },
  { name: "CRM Systems", icon: "users", color: "#6E7A52" }
];

const SNAPSHOT = [
  ["Currently Studying", "Human Resource Management"],
  ["Background", "Psychology"],
  ["Certification", "Full Stack Development (FNB App Academy)"],
  ["Location", "South Africa"],
  ["Seeking", "Long-term remote roles"]
];

const TECH_PROJECTS = ["Full Stack Web Application", "React Project", "Portfolio Website", "JavaScript Application"];
const PRO_PROJECTS = ["Administrative Systems", "Customer Support Improvements", "HR Assignments", "Social Media Content Planning"];

const WHY_HIRE = [
  { icon: "users", label: "HR Knowledge", color: "#6E7A52" },
  { icon: "sparkles", label: "Psychology Background", color: "#B98E4C" },
  { icon: "code_2", label: "Full Stack Development", color: "#3E5C63" },
  { icon: "clipboard_list", label: "Administration", color: "#1E2430" },
  { icon: "headphones", label: "Customer Service Mindset", color: "#6E7A52" },
  { icon: "mail", label: "Clear Communication", color: "#B98E4C" },
  { icon: "award", label: "Adaptability", color: "#3E5C63" },
  { icon: "check_circle_2", label: "Attention to Detail", color: "#1E2430" }
];

/* ---------------------------------------------------------
   RENDER
--------------------------------------------------------- */
document.getElementById('footerYear').textContent = '© ' + new Date().getFullYear() + ' Gontse Mokondo';

// snapshot card
document.getElementById('snapshotList').innerHTML = SNAPSHOT.map(([k, v]) => `
  <div>
    <span class="text-[11px] uppercase tracking-[0.14em] text-[#3E5C63] font-mono">${k}</span>
    <p class="mt-0.5 text-sm text-[#1E2430]/80">${v}</p>
  </div>
`).join('');

// skills tabs
const tabsEl = document.getElementById('skillTabs');
const itemsEl = document.getElementById('skillItems');
const tabLabelEl = document.getElementById('skillTabLabel');
let activeTab = "Administration";

function renderTabs() {
  tabsEl.innerHTML = Object.entries(SKILLS).map(([key, val]) => `
    <button data-tab="${key}" class="tab-btn flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${activeTab === key ? 'border-[#1E2430] bg-[#1E2430] text-[#FAF7F1]' : 'border-[#1E2430]/15 bg-white/60 text-[#1E2430]/70'}">
      <span data-icon="${val.icon}" data-size="15"></span>${key}
    </button>
  `).join('');
  tabsEl.querySelectorAll('[data-icon]').forEach(renderIcon);
  tabsEl.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
    activeTab = btn.dataset.tab;
    renderTabs();
    renderTabContent();
  }));
}

function renderTabContent() {
  const active = SKILLS[activeTab];
  tabLabelEl.style.backgroundColor = active.color;
  tabLabelEl.textContent = activeTab;
  itemsEl.innerHTML = active.items.map(item => `
    <span class="rounded-full border border-[#1E2430]/10 px-3.5 py-1.5 text-sm text-[#1E2430]/75" style="background-color:#F1F1EE">${item}</span>
  `).join('');
}

renderTabs();
renderTabContent();

// tools grid
document.getElementById('toolsGrid').innerHTML = TOOLS.map(t => `
  <div class="flex items-center gap-2.5 rounded-xl border border-[#1E2430]/10 bg-white/70 px-4 py-3">
    <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style="background-color:${t.color}1A; color:${t.color}">
      <span data-icon="${t.icon}" data-size="16"></span>
    </div>
    <span class="text-sm text-[#1E2430]/75">${t.name}</span>
  </div>
`).join('');

// projects
const PROJECT_LIST = [
  {
    title: '🌐 Personal Portfolio',
    label: 'HTML + CSS + JavaScript',
    description: 'A personal portfolio website with responsive layout, polished visuals, and clear project presentation. Like the current one you are viewing.',
    link: './index.html',
    linkText: 'Open portfolio →'
  },

  {
    title: '📱 Social Media Content Planning',
    label: 'Canva + Content + Organisation',
    description: 'A five-page portfolio case study showing content strategy, calendar planning, post concepts, and coordination workflows.',
    link: './social-media-planning/index.html',
    linkText: 'Open case study →'
  },
  {
    title: 'Remuneration Calculator',
    label: 'Remuneration + HR + JavaScript',
    description: 'A calculator application that helps model remuneration scenarios, benefits, and HR cost planning.',
    link: './remuneration-calculator/index.html',
    linkText: 'Open calculator →'
  },
  {
    title: 'SupportDesk',
    label: 'HTML + CSS + JavaScript',
    description: 'A customer support and scheduling dashboard with ticket management, appointment planning, and customer oversight.',
    link: './supportdesk/index.html',
    linkText: 'View project →'
  }
];

document.getElementById('projectsGrid').innerHTML = PROJECT_LIST.map(project => `
  <article class="reveal project-card rounded-2xl border border-[#1E2430]/10 bg-white/80 p-6 shadow-sm" data-reveal>
    <div class="flex items-center justify-between gap-3">
      <span class="text-xs uppercase tracking-[0.18em] text-[#111827]">Project</span>
      <span class="text-xs text-[#111827]">${project.label}</span>
    </div>
    <h3 class="mt-4 text-xl font-semibold text-[#111827]">${project.title}</h3>
    <p class="mt-3 text-sm leading-relaxed text-[#111827]">${project.description}</p>
    <a href="${project.link}" class="mt-5 inline-flex text-sm font-semibold text-[#111827] transition hover:text-[#1F2937]">${project.linkText}</a>
  </article>
`).join('');

// why hire me
document.getElementById('whyHireGrid').innerHTML = WHY_HIRE.map(v => `
  <div class="reveal flex h-full flex-col items-start gap-3 rounded-2xl border border-[#1E2430]/10 bg-white/70 p-5" data-reveal>
    <div class="flex h-9 w-9 items-center justify-center rounded-lg" style="background-color:${v.color}1A; color:${v.color}">
      <span data-icon="${v.icon}" data-size="17"></span>
    </div>
    <p class="text-sm font-medium text-[#1E2430]">${v.label}</p>
  </div>
`).join('');

// render all icons now present in the DOM
document.querySelectorAll('[data-icon]').forEach(renderIcon);

/* ---------------------------------------------------------
   INTERACTIONS
--------------------------------------------------------- */
document.getElementById('navToggle').addEventListener('click', () => {
  const nav = document.getElementById('mobileNav');
  nav.classList.toggle('hidden');
  nav.classList.toggle('flex');
});
document.querySelectorAll('#mobileNav a').forEach(a => a.addEventListener('click', () => {
  document.getElementById('mobileNav').classList.add('hidden');
  document.getElementById('mobileNav').classList.remove('flex');
}));

// scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
