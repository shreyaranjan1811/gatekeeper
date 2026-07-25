console.log("Gatekeeper interceptor loaded");

const originalFetch = window.fetch;

window.fetch = async function (...args) {
  const url = args[0];

  if (typeof url === "string" && url.includes("conversation")) {
    let promptText = null;
    try {
      const body = JSON.parse(args[1]?.body);
      promptText = body?.messages?.[0]?.content?.parts?.[0] || null;
    } catch (e) {
      // body wasn't JSON or shape didn't match, skip
    }

    if (promptText) {
      window.postMessage({ type: "GATEKEEPER_PROMPT", prompt: promptText }, "*");
    }
  }

  return originalFetch.apply(this, args);
};