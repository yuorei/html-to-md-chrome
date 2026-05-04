// content.ts – injected into every page
// Listens for GET_HTML messages from the popup and returns the main content HTML

declare global {
  interface Window {
    __htmlToMdCpContentScriptLoaded?: boolean;
  }
}

if (!window.__htmlToMdCpContentScriptLoaded) {
  window.__htmlToMdCpContentScriptLoaded = true;

  chrome.runtime.onMessage.addListener(
    (
      message: { type: string },
      _sender: chrome.runtime.MessageSender,
      sendResponse: (response: { html: string } | { error: string }) => void
    ) => {
      if (message.type === "GET_HTML") {
        try {
          // Prefer a semantic page container. A single <article> is usually a
          // detail page, but multiple articles are commonly cards in a larger
          // page and should not truncate the extraction to the first card.
          const mainEl = document.querySelector("main");
          const articles = document.querySelectorAll("article");
          const contentEl =
            mainEl ??
            (articles.length === 1 ? articles[0] : null) ??
            document.body;

          sendResponse({ html: contentEl.innerHTML });
        } catch (err) {
          sendResponse({ error: String(err) });
        }
        return true; // keep message channel open for async response
      }
    }
  );
}

export {};
