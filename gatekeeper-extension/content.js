console.log("Gatekeeper active");

// intercept fetch (MOST RELIABLE)
const originalFetch = window.fetch;

window.fetch = async function (...args) {

    const url = args[0];

    // only intercept OpenAI / ChatGPT requests
    if (typeof url === "string" && url.includes("conversation")) {

        console.log("ChatGPT API call detected:", url);

        try {
            const cloned = args[1]?.body;

            console.log("Request body:", cloned);

        } catch (e) {}

    }

    return originalFetch.apply(this, args);
};