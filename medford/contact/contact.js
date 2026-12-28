/* The contact form: POST /api/contact { name, email, topic, message, website }. The site's Worker
   (deploy/worker.js) emails it to the project. "website" is a hidden field a person never fills. */
(() => {
  "use strict";
  const form = document.getElementById("contact");
  if (!form) return;
  const note = form.querySelector(".ct__note");
  const btn = form.querySelector("button");
  const email = form.elements.email;
  const message = form.elements.message;
  const idle = note.textContent;
  const say = (kind, text) => {
    form.classList.remove("is-done", "is-error", "is-sending");
    if (kind) form.classList.add(kind);
    note.textContent = text;
  };

  for (const el of [email, message]) {
    el.addEventListener("input", () => {
      el.removeAttribute("aria-invalid");
      if (form.classList.contains("is-error")) say("", idle);
    });
  }

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!email.checkValidity() || !email.value.trim()) {
      email.setAttribute("aria-invalid", "true");
      say("is-error", "That email address looks incomplete. We need it to answer you.");
      email.focus();
      return;
    }
    if (message.value.trim().length < 10) {
      message.setAttribute("aria-invalid", "true");
      say("is-error", "Write a sentence or two, so we know how to help.");
      message.focus();
      return;
    }
    say("is-sending", "Sending…");
    btn.disabled = true;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.elements.name.value.trim(),
          email: email.value.trim(),
          topic: form.elements.topic.value,
          message: message.value.trim(),
          website: form.elements.website.value,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      say("is-done", "Sent. We will answer at the address you gave.");
      form.reset();
    } catch {
      say("is-error", "That didn't send. Try again in a minute, or open an issue on GitHub.");
    } finally {
      btn.disabled = false;
    }
  });
})();
