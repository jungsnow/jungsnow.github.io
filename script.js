const whisper = document.querySelector("#whisper");
const dots = document.querySelectorAll(".dot");
const copyButton = document.querySelector("[data-copy]");

const showWhisper = (message) => {
  if (!whisper) return;
  whisper.textContent = message;
  whisper.classList.add("show");
  window.clearTimeout(showWhisper.timeout);
  showWhisper.timeout = window.setTimeout(() => {
    whisper.classList.remove("show");
  }, 2200);
};

if (dots.length) {
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const message = dot.getAttribute("data-whisper");
      if (message) showWhisper(message);
    });
  });
}

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const email = copyButton.getAttribute("data-copy");
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      showWhisper("email copied");
    } catch (err) {
      showWhisper("copy failed");
    }
  });
}
