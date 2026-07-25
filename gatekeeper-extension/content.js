console.log("Gatekeeper content script loaded");

window.addEventListener("message", (event) => {
  if (event.source !== window) return;
  if (event.data?.type !== "GATEKEEPER_PROMPT") return;

  const prompt = event.data.prompt;
  if (!prompt) return;

  console.log("Captured prompt:", prompt);

  fetch("http://127.0.0.1:8000/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  })
    .then((res) => res.json())
    .then((data) => console.log("Gatekeeper result:", data))
    .catch((err) => console.error("Gatekeeper fetch failed:", err));
});