document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const notice = document.getElementById("formNotice");
  const recipient = "namikazevenkat@gmail.com";

  form.addEventListener("submit", event => {
    event.preventDefault();
    notice.textContent = "";
    notice.className = "form-notice";

    const name = form.elements.name;
    const email = form.elements.email;
    const subject = form.elements.subject;
    const message = form.elements.message;

    [name, email, subject, message].forEach(field => field.classList.remove("is-invalid"));
    let valid = true;

    if (!name.value.trim()) { name.classList.add("is-invalid"); valid = false; }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())) { email.classList.add("is-invalid"); valid = false; }
    if (!subject.value.trim()) { subject.classList.add("is-invalid"); valid = false; }
    if (message.value.trim().length < 10) { message.classList.add("is-invalid"); valid = false; }

    if (!valid) {
      notice.textContent = "Please correct the highlighted fields and try again.";
      notice.classList.add("notice-error");
      return;
    }

    const gmailUrl = new URL("https://mail.google.com/mail/");
    gmailUrl.searchParams.set("view", "cm");
    gmailUrl.searchParams.set("fs", "1");
    gmailUrl.searchParams.set("to", recipient);
    gmailUrl.searchParams.set("su", subject.value.trim());
    gmailUrl.searchParams.set("body", `Name: ${name.value.trim()}\\nEmail: ${email.value.trim()}\\n\\n${message.value.trim()}`);
    window.open(gmailUrl.toString(), "_blank", "noopener,noreferrer");

    notice.textContent = "A Gmail draft should open in a new tab. Review the details and press Send. This form does not send or store messages itself.";
    notice.classList.add("notice-success");
    form.reset();
  });
});