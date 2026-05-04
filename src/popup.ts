import TurndownService from "turndown";

interface HtmlResponse {
  html?: string;
  error?: string;
}

const markdownOutput = document.getElementById(
  "markdownOutput"
) as HTMLPreElement;
const copyBtn = document.getElementById("copyBtn") as HTMLButtonElement;
const statusEl = document.getElementById("status") as HTMLDivElement;
const statusText = document.getElementById("statusText") as HTMLSpanElement;
const spinner = document.getElementById("spinner") as HTMLSpanElement;

function setStatus(
  text: string,
  type: "loading" | "error" | "done" = "done"
): void {
  statusText.textContent = text;
  statusEl.className = `status ${type}`;
  spinner.style.display = type === "loading" ? "inline-block" : "none";
}

async function getActiveTabId(): Promise<number | undefined> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab?.id;
}

async function requestHtml(tabId: number): Promise<HtmlResponse> {
  try {
    return await chrome.tabs.sendMessage(tabId, { type: "GET_HTML" });
  } catch (err) {
    const message = String(err);
    if (!message.includes("Receiving end does not exist")) {
      throw err;
    }

    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["content.js"],
    });

    return await chrome.tabs.sendMessage(tabId, { type: "GET_HTML" });
  }
}

async function init(): Promise<void> {
  setStatus("Converting...", "loading");

  const tabId = await getActiveTabId();
  if (tabId == null) {
    setStatus("No active tab found.", "error");
    return;
  }

  let response: HtmlResponse;
  try {
    response = await requestHtml(tabId);
  } catch (err) {
    setStatus(
      "Could not reach content script. Please reload the page and try again.",
      "error"
    );
    console.error(err);
    return;
  }

  if (response.error || !response.html) {
    setStatus(response.error ?? "Failed to retrieve HTML.", "error");
    return;
  }

  const td = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });

  // Remove script/style/noscript tags before converting
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = response.html;
  for (const tag of ["script", "style", "noscript", "svg", "img"]) {
    tempDiv.querySelectorAll(tag).forEach((el) => el.remove());
  }

  const markdown = td.turndown(tempDiv.innerHTML);

  if (!markdown.trim()) {
    setStatus("No readable content found on this page.", "error");
    return;
  }

  markdownOutput.textContent = markdown;
  copyBtn.disabled = false;
  setStatus(`Ready — ${markdown.length.toLocaleString()} characters`, "done");
}

copyBtn.addEventListener("click", async () => {
  const text = markdownOutput.textContent ?? "";
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied!";
    copyBtn.classList.add("copied");
    setTimeout(() => {
      copyBtn.textContent = "Copy";
      copyBtn.classList.remove("copied");
    }, 2000);
  } catch (err) {
    setStatus("Clipboard write failed.", "error");
    console.error(err);
  }
});

init();
