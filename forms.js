// Opens the right form when someone arrives from a link like get-involved.html#start-a-chapter
function openLinkedForm() {
  const section = location.hash && document.getElementById(location.hash.slice(1));
  const details = section && section.querySelector("details");
  if (details) {
    details.open = true;
    section.scrollIntoView();
  }
}
addEventListener("hashchange", openLinkedForm);
openLinkedForm();

// Turns the answers into an email. This site doesn't store or send anything itself.
for (const form of document.querySelectorAll("form[data-subject]")) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = [...new FormData(form)]
      .filter(([, value]) => value.trim())
      .map(([name, value]) => `${name}: ${value.trim()}`)
      .join("\n");
    const subject = `MemoryBridge: ${form.dataset.subject}`;

    const done = form.querySelector(".done");
    done.querySelector("pre").textContent = `${subject}\n\n${answers}`;
    done.hidden = false;
    location.href = `${form.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(answers.replaceAll("\n", "\r\n"))}`;
  });

  const copy = form.querySelector(".copy");
  copy.addEventListener("click", async () => {
    const answers = form.querySelector("pre");
    try {
      await navigator.clipboard.writeText(answers.textContent);
      copy.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(answers); // Copying was blocked, so select the text instead
      copy.textContent = "Press Cmd+C or Ctrl+C to copy";
    }
    setTimeout(() => (copy.textContent = "Copy my answers"), 3000);
  });
}
