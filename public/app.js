const list = document.getElementById("notes");
const stats = document.getElementById("stats");

fetch("/api/notes")
  .then((r) => r.json())
  .then((notes) => {
    for (const n of notes) {
      const li = document.createElement("li");
      if (n.done) li.className = "done";
      const dot = document.createElement("i");
      dot.className = "dot";
      const span = document.createElement("span");
      span.textContent = n.title;
      li.append(dot, span);
      list.append(li);
    }
  });

fetch("/api/stats")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`stats ${r.status}`))))
  .then((s) => { stats.textContent = `${s.open} of ${s.total} still open`; })
  .catch((e) => console.error(e));
