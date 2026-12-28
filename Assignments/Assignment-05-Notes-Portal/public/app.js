const notesList = document.getElementById("notesList");
const notesHeading = document.getElementById("notesHeading");
const banner = document.getElementById("banner");

function showError(message) {
  banner.textContent = message;
  banner.hidden = false;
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

      const link = document.createElement("a");
      link.className = "btn-download";
      link.href = `/download/${encodeURIComponent(note.file)}`;
      link.textContent = "Download Note";

      card.append(title, fileInfo, link);
      notesList.appendChild(card);
    }
  } catch (err) {
    showError(err.message);
  }
}

loadNotes();
