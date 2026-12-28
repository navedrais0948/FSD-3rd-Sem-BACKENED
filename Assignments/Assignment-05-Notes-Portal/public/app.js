const notesList = document.getElementById("notesList");
const notesHeading = document.getElementById("notesHeading");
const banner = document.getElementById("banner");
const previewCard = document.getElementById("previewCard");
const previewTitle = document.getElementById("previewTitle");
const previewContent = document.getElementById("previewContent");
const closePreview = document.getElementById("closePreview");

function showError(message) {
  banner.textContent = message;
  banner.hidden = false;
}

closePreview.addEventListener("click", () => {
  previewCard.hidden = true;
});

async function openPreview(file) {
  banner.hidden = true;
  try {
    const res = await fetch(`/api/notes/${encodeURIComponent(file)}`);
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Unable to preview note.");
    previewTitle.textContent = `${json.title} (${json.file})`;
    previewContent.textContent = json.content;
    previewCard.hidden = false;
    previewCard.scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    showError(err.message);
  }
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function loadNotes() {
  try {
    const res = await fetch("/api/notes");
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load notes.");

    notesHeading.textContent = `Available Notes (${json.count})`;
    notesList.innerHTML = "";

    if (json.data.length === 0) {
      const empty = document.createElement("p");
      empty.className = "meta";
      empty.textContent = "No notes available yet.";
      notesList.appendChild(empty);
      return;
    }

    for (const note of json.data) {
      const card = document.createElement("article");
      card.className = "note-card";

      const title = document.createElement("h3");
      title.textContent = note.title;

      const fileInfo = document.createElement("p");
      fileInfo.className = "meta";
      fileInfo.textContent = `${note.file} • ${formatSize(note.sizeBytes)}`;

      const actions = document.createElement("div");
      actions.className = "note-actions";

      const previewBtn = document.createElement("button");
      previewBtn.type = "button";
      previewBtn.className = "btn-preview";
      previewBtn.textContent = "Preview";
      previewBtn.addEventListener("click", () => openPreview(note.file));

      const link = document.createElement("a");
      link.className = "btn-download";
      link.href = `/download/${encodeURIComponent(note.file)}`;
      link.textContent = "Download";

      actions.append(previewBtn, link);
      card.append(title, fileInfo, actions);
      notesList.appendChild(card);
    }
  } catch (err) {
    showError(err.message);
  }
}

loadNotes();
