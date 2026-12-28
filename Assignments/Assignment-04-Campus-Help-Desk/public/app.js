const requestForm = document.getElementById("requestForm");
const requestList = document.getElementById("requestList");
const listTitle = document.getElementById("listTitle");
const statusFilter = document.getElementById("statusFilter");
const banner = document.getElementById("banner");

const STATUSES = ["Open", "In Progress", "Resolved", "Closed"];

function showBanner(type, text) {
  banner.className = `banner ${type}`;
  banner.textContent = text;
  banner.hidden = false;
}

async function fetchRequests() {
  const status = statusFilter.value;
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const res = await fetch(`/api/requests${query}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Failed to load requests.");
  renderRequests(json.data);
}

// Render using safe DOM textContent (avoids XSS from user input)
function renderRequests(items) {
  listTitle.textContent = `Support Requests (${items.length})`;
  requestList.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No help desk requests found.";
    requestList.appendChild(empty);
    return;
  }

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "ticket";

    const top = document.createElement("div");
    top.className = "ticket-top";

    const title = document.createElement("strong");
    title.textContent = `#${item.id} — ${item.studentName} (${item.rollNumber})`;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.category;

    top.append(title, badge);

    const desc = document.createElement("p");
    desc.className = "muted";
    desc.textContent = item.description;

    const actions = document.createElement("div");
    actions.className = "ticket-actions";

    const select = document.createElement("select");
    for (const st of STATUSES) {
      const opt = document.createElement("option");
      opt.value = st;
      opt.textContent = st;
      if (st === item.status) opt.selected = true;
      select.appendChild(opt);
    }
    select.addEventListener("change", async () => {
      try {
        const res = await fetch(`/api/requests/${item.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: select.value }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to update status.");
        showBanner("success", json.message);
        await fetchRequests();
      } catch (err) {
        showBanner("error", err.message);
      }
    });

    const delBtn = document.createElement("button");
    delBtn.className = "btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", async () => {
      try {
        const res = await fetch(`/api/requests/${item.id}`, { method: "DELETE" });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to delete request.");
        showBanner("success", json.message);
        await fetchRequests();
      } catch (err) {
        showBanner("error", err.message);
      }
    });

    actions.append(select, delBtn);
    card.append(top, desc, actions);
    requestList.appendChild(card);
  }
}

requestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    studentName: document.getElementById("studentName").value,
    rollNumber: document.getElementById("rollNumber").value,
    category: document.getElementById("category").value,
    description: document.getElementById("description").value,
  };

  try {
    const res = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Submission failed.");
    showBanner("success", json.message);
    requestForm.reset();
    await fetchRequests();
  } catch (err) {
    showBanner("error", err.message);
  }
});

statusFilter.addEventListener("change", () => {
  fetchRequests().catch((err) => showBanner("error", err.message));
});

fetchRequests().catch((err) => showBanner("error", err.message));
