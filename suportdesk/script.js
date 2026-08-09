const customers = [
  { id: "C-101", name: "Maya Brooks", company: "Vivid Support", email: "maya.brooks@vividsupport.co", phone: "+27 82 345 6779", joined: "2026-03-10", notes: "Primary account contact for onboarding and service updates." },
  { id: "C-102", name: "Noah Patel", company: "Peak Logistics", email: "noah.patel@peaklogistics.ai", phone: "+27 74 998 1123", joined: "2026-04-02", notes: "Requests fast response windows for urgent ticket resolution." },
  { id: "C-103", name: "Zara Chen", company: "Bright Retail", email: "zara.chen@brightretail.co.za", phone: "+27 71 332 4450", joined: "2026-05-15", notes: "Prefers chat updates and weekly summary reports." },
  { id: "C-104", name: "Ethan Naidu", company: "HealthSync", email: "ethan.naidu@healthsync.health", phone: "+27 73 550 8876", joined: "2026-06-21", notes: "Standard support contact for appointment coordination." }
];

const tickets = [
  { id: "TKT-301", customerId: "C-101", subject: "Login issue after password reset", description: "Customer cannot access the portal after resetting their password. Error says session expired.", priority: "High", status: "New", created: "2026-08-02", assigned: "Ava Thompson" },
  { id: "TKT-302", customerId: "C-102", subject: "Billing notification missing", description: "No invoice was generated for the most recent support subscription renewal.", priority: "Medium", status: "In Progress", created: "2026-07-29", assigned: "Alex Rivera" },
  { id: "TKT-303", customerId: "C-103", subject: "Training video requested", description: "Customer wants a short training walkthrough for new agents.", priority: "Low", status: "Waiting for Customer", created: "2026-07-25", assigned: "Sofia Miller" },
  { id: "TKT-304", customerId: "C-104", subject: "Appointment reminder not received", description: "Scheduled appointment reminders did not arrive for the customer.", priority: "Urgent", status: "In Progress", created: "2026-08-04", assigned: "Ava Thompson" },
  { id: "TKT-305", customerId: "C-101", subject: "Feature request: daily summary email", description: "Customer would like a daily summary report of service requests.", priority: "Medium", status: "Resolved", created: "2026-07-18", assigned: "Alex Rivera" }
];

const appointments = [
  { id: "APT-501", customerId: "C-101", title: "Onboarding review", datetime: "2026-08-12T10:30", duration: "45 mins", location: "Zoom", staff: "Ava Thompson" },
  { id: "APT-502", customerId: "C-103", title: "Retail campaign planning", datetime: "2026-08-13T14:00", duration: "30 mins", location: "Teams", staff: "Ava Thompson" },
  { id: "APT-503", customerId: "C-104", title: "Support process check-in", datetime: "2026-08-15T09:00", duration: "30 mins", location: "Office", staff: "Ava Thompson" }
];

const state = {
  customerSearch: "",
  ticketSearch: "",
  ticketStatusFilter: "All",
  ticketPriorityFilter: "All"
};

const dom = {
  metricOpenTickets: document.getElementById("metricOpenTickets"),
  metricResolvedTickets: document.getElementById("metricResolvedTickets"),
  metricUpcomingAppointments: document.getElementById("metricUpcomingAppointments"),
  metricHighPriority: document.getElementById("metricHighPriority"),
  metricCustomerCount: document.getElementById("metricCustomerCount"),
  customerSearchInput: document.getElementById("customerSearchInput"),
  ticketSearchInput: document.getElementById("ticketSearchInput"),
  ticketStatusFilter: document.getElementById("ticketStatusFilter"),
  ticketPriorityFilter: document.getElementById("ticketPriorityFilter"),
  customerTableBody: document.getElementById("customerTableBody"),
  customerProfileCard: document.getElementById("customerProfileCard"),
  selectedCustomerName: document.getElementById("selectedCustomerName"),
  appointmentList: document.getElementById("appointmentList"),
  nextAppointmentTitle: document.getElementById("nextAppointmentTitle"),
  nextAppointmentDate: document.getElementById("nextAppointmentDate"),
  nextAppointmentStaff: document.getElementById("nextAppointmentStaff"),
  ticketTableBody: document.getElementById("ticketTableBody"),
  ticketCustomerInput: document.getElementById("ticketCustomerInput"),
  appointmentCustomerInput: document.getElementById("appointmentCustomerInput")
};

const modals = {
  overlay: document.getElementById("modalOverlay"),
  customerModal: document.getElementById("customerModal"),
  ticketModal: document.getElementById("ticketModal"),
  appointmentModal: document.getElementById("appointmentModal")
};

function getCustomerById(id) {
  return customers.find(customer => customer.id === id) || null;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function formatDateTime(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

function createStatusChip(status) {
  const span = document.createElement("span");
  span.className = "status-chip";
  switch (status) {
    case "New": span.classList.add("status-new"); break;
    case "In Progress": span.classList.add("status-progress"); break;
    case "Waiting for Customer": span.classList.add("status-waiting"); break;
    case "Resolved": span.classList.add("status-resolved"); break;
    default: span.classList.add("status-new");
  }
  span.textContent = status;
  return span;
}

function createPriorityChip(priority) {
  const span = document.createElement("span");
  span.className = "status-chip";
  switch (priority) {
    case "Low": span.classList.add("priority-low"); break;
    case "Medium": span.classList.add("priority-medium"); break;
    case "High": span.classList.add("priority-high"); break;
    case "Urgent": span.classList.add("priority-urgent"); break;
    default: span.classList.add("priority-low");
  }
  span.textContent = priority;
  return span;
}

function renderDashboard() {
  const openTickets = tickets.filter(ticket => ticket.status !== "Resolved").length;
  const resolvedTickets = tickets.filter(ticket => ticket.status === "Resolved").length;
  const highPriority = tickets.filter(ticket => ticket.priority === "High" || ticket.priority === "Urgent").length;
  const now = new Date();
  const upcomingAppointments = appointments.filter(appointment => new Date(appointment.datetime) >= now).length;

  dom.metricOpenTickets.textContent = openTickets;
  dom.metricResolvedTickets.textContent = resolvedTickets;
  dom.metricUpcomingAppointments.textContent = upcomingAppointments;
  dom.metricHighPriority.textContent = highPriority;
  dom.metricCustomerCount.textContent = customers.length;

  const nextAppointment = appointments
    .filter(appointment => new Date(appointment.datetime) >= now)
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime))[0];

  if (nextAppointment) {
    dom.nextAppointmentTitle.textContent = nextAppointment.title;
    dom.nextAppointmentDate.textContent = formatDateTime(nextAppointment.datetime);
    dom.nextAppointmentStaff.textContent = `${nextAppointment.staff} · ${getCustomerById(nextAppointment.customerId)?.name || "Unknown"}`;
  } else {
    dom.nextAppointmentTitle.textContent = "No scheduled appointments";
    dom.nextAppointmentDate.textContent = "N/A";
    dom.nextAppointmentStaff.textContent = "N/A";
  }
}

function renderCustomers() {
  const filter = state.customerSearch.trim().toLowerCase();
  const filteredCustomers = customers.filter(customer => {
    return [customer.name, customer.company, customer.email].some(value => value.toLowerCase().includes(filter));
  });

  dom.customerTableBody.innerHTML = filteredCustomers.map(customer => {
    return `
      <tr class="group transition hover:bg-slate-900/90">
        <td class="px-4 py-4 text-slate-100">${customer.name}</td>
        <td class="px-4 py-4 text-slate-400">${customer.company}</td>
        <td class="px-4 py-4 text-slate-400">${customer.email}</td>
        <td class="px-4 py-4 text-slate-400">${customer.phone}</td>
        <td class="px-4 py-4 text-slate-400">${formatDate(customer.joined)}</td>
        <td class="px-4 py-4">
          <div class="flex flex-wrap gap-2">
            <button data-id="${customer.id}" data-action="view-customer" class="rounded-2xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500 hover:text-white">View</button>
            <button data-id="${customer.id}" data-action="edit-customer" class="rounded-2xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500 hover:text-white">Edit</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  if (!filteredCustomers.length) {
    dom.customerTableBody.innerHTML = `
      <tr>
        <td class="px-4 py-8 text-slate-500" colspan="6">No customers match your search.</td>
      </tr>
    `;
  }
}

function setCustomerProfile(customer) {
  if (!customer) {
    dom.selectedCustomerName.textContent = "No customer selected";
    dom.customerProfileCard.innerHTML = `<p>Select a customer row to review profile details and history.</p>`;
    return;
  }

  dom.selectedCustomerName.textContent = customer.name;
  dom.customerProfileCard.innerHTML = `
    <div class="space-y-3 rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
      <div>
        <p class="text-sm uppercase tracking-[0.22em] text-slate-400">Contact information</p>
        <p class="mt-2 text-sm text-slate-200">${customer.email}</p>
        <p class="text-sm text-slate-200">${customer.phone}</p>
      </div>
      <div>
        <p class="text-sm uppercase tracking-[0.22em] text-slate-400">Company</p>
        <p class="mt-2 text-sm text-slate-200">${customer.company}</p>
      </div>
      <div>
        <p class="text-sm uppercase tracking-[0.22em] text-slate-400">Joined</p>
        <p class="mt-2 text-sm text-slate-200">${formatDate(customer.joined)}</p>
      </div>
      <div>
        <p class="text-sm uppercase tracking-[0.22em] text-slate-400">Notes</p>
        <p class="mt-2 text-sm leading-6 text-slate-300">${customer.notes}</p>
      </div>
    </div>
  `;
}

function renderTickets() {
  const search = state.ticketSearch.trim().toLowerCase();
  const filtered = tickets.filter(ticket => {
    const customerName = getCustomerById(ticket.customerId)?.name.toLowerCase() || "";
    return [ticket.id.toLowerCase(), ticket.subject.toLowerCase(), customerName].some(value => value.includes(search))
      && (state.ticketStatusFilter === "All" || ticket.status === state.ticketStatusFilter)
      && (state.ticketPriorityFilter === "All" || ticket.priority === state.ticketPriorityFilter);
  });

  dom.ticketTableBody.innerHTML = filtered.map(ticket => {
    const customer = getCustomerById(ticket.customerId);
    return `
      <tr class="transition hover:bg-slate-900/80">
        <td class="px-4 py-4 text-slate-200">${ticket.id}</td>
        <td class="px-4 py-4 text-slate-200">${customer?.name || "Unknown"}</td>
        <td class="px-4 py-4 text-slate-400">${ticket.subject}</td>
        <td class="px-4 py-4">${createPriorityChip(ticket.priority).outerHTML}</td>
        <td class="px-4 py-4">${createStatusChip(ticket.status).outerHTML}</td>
        <td class="px-4 py-4 text-slate-400">${formatDate(ticket.created)}</td>
        <td class="px-4 py-4 text-slate-400">${ticket.assigned}</td>
        <td class="px-4 py-4">
          <button data-id="${ticket.id}" data-action="edit-ticket" class="rounded-2xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500 hover:text-white">Edit</button>
        </td>
      </tr>
    `;
  }).join("");

  if (!filtered.length) {
    dom.ticketTableBody.innerHTML = `
      <tr>
        <td class="px-4 py-8 text-slate-500" colspan="8">No tickets match your search and filters.</td>
      </tr>
    `;
  }
}

function renderAppointments() {
  const now = new Date();
  const upcoming = appointments
    .filter(appointment => new Date(appointment.datetime) >= now)
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime));

  dom.appointmentList.innerHTML = upcoming.map(appointment => {
    const customer = getCustomerById(appointment.customerId);
    return `
      <div class="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-sm">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-sm font-semibold text-white">${appointment.title}</p>
            <p class="mt-1 text-sm text-slate-400">${customer?.name || "Unknown customer"} · ${appointment.location}</p>
          </div>
          <div class="text-right text-sm text-slate-400">
            <p>${formatDateTime(appointment.datetime)}</p>
            <p class="mt-1">${appointment.duration}</p>
          </div>
        </div>
        <div class="mt-4 flex flex-wrap gap-2">
          <span class="rounded-full border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-slate-300">${appointment.staff}</span>
          <button data-id="${appointment.id}" data-action="edit-appointment" class="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500 hover:text-white">Edit</button>
          <button data-id="${appointment.id}" data-action="cancel-appointment" class="rounded-full border border-rose-500/60 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20">Cancel</button>
        </div>
      </div>
    `;
  }).join("");

  if (!upcoming.length) {
    dom.appointmentList.innerHTML = `<p class="text-sm text-slate-500">No upcoming appointments are scheduled.</p>`;
  }
}

function fillCustomerSelects() {
  const options = customers.map(customer => `<option value="${customer.id}">${customer.name} — ${customer.company}</option>`).join("");
  dom.ticketCustomerInput.innerHTML = options;
  dom.appointmentCustomerInput.innerHTML = options;
}

function generateId(prefix) {
  return `${prefix}-${Math.floor(Math.random() * 900) + 100}`;
}

function openModal(modal) {
  document.body.classList.add("modal-open");
  modals.overlay.classList.remove("hidden");
  modal.classList.remove("hidden");
}

function closeModal(modal) {
  document.body.classList.remove("modal-open");
  modals.overlay.classList.add("hidden");
  modal.classList.add("hidden");
}

function openNewCustomerModal() {
  document.getElementById("customerIdInput").value = "";
  document.getElementById("customerNameInput").value = "";
  document.getElementById("customerCompanyInput").value = "";
  document.getElementById("customerEmailInput").value = "";
  document.getElementById("customerPhoneInput").value = "";
  document.getElementById("customerNotesInput").value = "";
  openModal(modals.customerModal);
}

function openEditCustomerModal(customerId) {
  const customer = getCustomerById(customerId);
  if (!customer) return;
  document.getElementById("customerIdInput").value = customer.id;
  document.getElementById("customerNameInput").value = customer.name;
  document.getElementById("customerCompanyInput").value = customer.company;
  document.getElementById("customerEmailInput").value = customer.email;
  document.getElementById("customerPhoneInput").value = customer.phone;
  document.getElementById("customerNotesInput").value = customer.notes;
  openModal(modals.customerModal);
}

function openTicketModal() {
  document.getElementById("ticketIdInput").value = "";
  document.getElementById("ticketCustomerInput").value = customers[0]?.id || "";
  document.getElementById("ticketSubjectInput").value = "";
  document.getElementById("ticketDescriptionInput").value = "";
  document.getElementById("ticketPriorityInput").value = "Medium";
  document.getElementById("ticketStatusInput").value = "New";
  document.getElementById("ticketStaffInput").value = "Alex Rivera";
  document.getElementById("ticketDateInput").value = new Date().toISOString().slice(0, 10);
  openModal(modals.ticketModal);
}

function openEditTicketModal(ticketId) {
  const ticket = tickets.find(item => item.id === ticketId);
  if (!ticket) return;
  document.getElementById("ticketIdInput").value = ticket.id;
  document.getElementById("ticketCustomerInput").value = ticket.customerId;
  document.getElementById("ticketSubjectInput").value = ticket.subject;
  document.getElementById("ticketDescriptionInput").value = ticket.description;
  document.getElementById("ticketPriorityInput").value = ticket.priority;
  document.getElementById("ticketStatusInput").value = ticket.status;
  document.getElementById("ticketStaffInput").value = ticket.assigned;
  document.getElementById("ticketDateInput").value = ticket.created;
  openModal(modals.ticketModal);
}

function openAppointmentModal() {
  document.getElementById("appointmentIdInput").value = "";
  document.getElementById("appointmentCustomerInput").value = customers[0]?.id || "";
  document.getElementById("appointmentTitleInput").value = "";
  document.getElementById("appointmentDateTimeInput").value = new Date().toISOString().slice(0, 16);
  document.getElementById("appointmentLocationInput").value = "Video call";
  document.getElementById("appointmentDurationInput").value = "30 mins";
  document.getElementById("appointmentStaffInput").value = "Ava Thompson";
  openModal(modals.appointmentModal);
}

function openEditAppointmentModal(appointmentId) {
  const appointment = appointments.find(item => item.id === appointmentId);
  if (!appointment) return;
  document.getElementById("appointmentIdInput").value = appointment.id;
  document.getElementById("appointmentCustomerInput").value = appointment.customerId;
  document.getElementById("appointmentTitleInput").value = appointment.title;
  document.getElementById("appointmentDateTimeInput").value = appointment.datetime;
  document.getElementById("appointmentLocationInput").value = appointment.location;
  document.getElementById("appointmentDurationInput").value = appointment.duration;
  document.getElementById("appointmentStaffInput").value = appointment.staff;
  openModal(modals.appointmentModal);
}

function removeAppointment(appointmentId) {
  const index = appointments.findIndex(item => item.id === appointmentId);
  if (index !== -1) {
    appointments.splice(index, 1);
    renderAll();
  }
}

function renderAll() {
  renderDashboard();
  renderCustomers();
  renderTickets();
  renderAppointments();
  fillCustomerSelects();
}

function handleCustomerFormSubmit(event) {
  event.preventDefault();
  const id = document.getElementById("customerIdInput").value;
  const name = document.getElementById("customerNameInput").value.trim();
  const company = document.getElementById("customerCompanyInput").value.trim();
  const email = document.getElementById("customerEmailInput").value.trim();
  const phone = document.getElementById("customerPhoneInput").value.trim();
  const notes = document.getElementById("customerNotesInput").value.trim();

  if (!name || !email || !phone) return;

  if (id) {
    const customer = getCustomerById(id);
    Object.assign(customer, { name, company, email, phone, notes });
  } else {
    customers.push({ id: generateId("C"), name, company, email, phone, joined: new Date().toISOString().slice(0, 10), notes });
  }

  closeModal(modals.customerModal);
  renderAll();
}

function handleTicketFormSubmit(event) {
  event.preventDefault();
  const id = document.getElementById("ticketIdInput").value;
  const customerId = document.getElementById("ticketCustomerInput").value;
  const subject = document.getElementById("ticketSubjectInput").value.trim();
  const description = document.getElementById("ticketDescriptionInput").value.trim();
  const priority = document.getElementById("ticketPriorityInput").value;
  const status = document.getElementById("ticketStatusInput").value;
  const assigned = document.getElementById("ticketStaffInput").value.trim();
  const created = document.getElementById("ticketDateInput").value;

  if (!customerId || !subject || !status || !assigned || !created) return;

  if (id) {
    const ticket = tickets.find(item => item.id === id);
    Object.assign(ticket, { customerId, subject, description, priority, status, assigned, created });
  } else {
    tickets.push({ id: generateId("TKT"), customerId, subject, description, priority, status, assigned, created });
  }

  closeModal(modals.ticketModal);
  renderAll();
}

function handleAppointmentFormSubmit(event) {
  event.preventDefault();
  const id = document.getElementById("appointmentIdInput").value;
  const customerId = document.getElementById("appointmentCustomerInput").value;
  const title = document.getElementById("appointmentTitleInput").value.trim();
  const datetime = document.getElementById("appointmentDateTimeInput").value;
  const location = document.getElementById("appointmentLocationInput").value.trim();
  const duration = document.getElementById("appointmentDurationInput").value.trim();
  const staff = document.getElementById("appointmentStaffInput").value.trim();

  if (!customerId || !title || !datetime || !location || !staff) return;

  if (id) {
    const appointment = appointments.find(item => item.id === id);
    Object.assign(appointment, { customerId, title, datetime, location, duration, staff });
  } else {
    appointments.push({ id: generateId("APT"), customerId, title, datetime, location, duration, staff });
  }

  closeModal(modals.appointmentModal);
  renderAll();
}

function handleTableActions(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "view-customer") {
    const customer = getCustomerById(id);
    setCustomerProfile(customer);
  }

  if (action === "edit-customer") {
    openEditCustomerModal(id);
  }

  if (action === "edit-ticket") {
    openEditTicketModal(id);
  }

  if (action === "edit-appointment") {
    openEditAppointmentModal(id);
  }

  if (action === "cancel-appointment") {
    removeAppointment(id);
  }
}

function attachEventListeners() {
  document.getElementById("mobileMenuButton").addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.toggle("hidden");
  });

  document.getElementById("newCustomerButton").addEventListener("click", openNewCustomerModal);
  document.getElementById("openCustomerModalButton").addEventListener("click", openNewCustomerModal);
  document.getElementById("openTicketModalButton").addEventListener("click", openTicketModal);
  document.getElementById("newAppointmentButton").addEventListener("click", openAppointmentModal);
  document.getElementById("openAppointmentModalButton").addEventListener("click", openAppointmentModal);

  document.getElementById("closeCustomerModal").addEventListener("click", () => closeModal(modals.customerModal));
  document.getElementById("cancelCustomerButton").addEventListener("click", () => closeModal(modals.customerModal));
  document.getElementById("closeTicketModal").addEventListener("click", () => closeModal(modals.ticketModal));
  document.getElementById("cancelTicketButton").addEventListener("click", () => closeModal(modals.ticketModal));
  document.getElementById("closeAppointmentModal").addEventListener("click", () => closeModal(modals.appointmentModal));
  document.getElementById("cancelAppointmentButton").addEventListener("click", () => closeModal(modals.appointmentModal));

  modals.overlay.addEventListener("click", () => {
    closeModal(modals.customerModal);
    closeModal(modals.ticketModal);
    closeModal(modals.appointmentModal);
  });

  document.getElementById("customerForm").addEventListener("submit", handleCustomerFormSubmit);
  document.getElementById("ticketForm").addEventListener("submit", handleTicketFormSubmit);
  document.getElementById("appointmentForm").addEventListener("submit", handleAppointmentFormSubmit);

  dom.customerSearchInput.addEventListener("input", event => {
    state.customerSearch = event.target.value;
    renderCustomers();
  });

  dom.ticketSearchInput.addEventListener("input", event => {
    state.ticketSearch = event.target.value;
    renderTickets();
  });

  dom.ticketStatusFilter.addEventListener("change", event => {
    state.ticketStatusFilter = event.target.value;
    renderTickets();
  });

  dom.ticketPriorityFilter.addEventListener("change", event => {
    state.ticketPriorityFilter = event.target.value;
    renderTickets();
  });

  document.addEventListener("click", handleTableActions);
}

function init() {
  fillCustomerSelects();
  renderAll();
  setCustomerProfile(null);
  attachEventListeners();
}

init();
