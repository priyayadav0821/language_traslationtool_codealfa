const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const translateButton = document.getElementById("translateButton");
const statusMessage = document.getElementById("statusMessage");
const charCount = document.getElementById("charCount");
const resultLanguage = document.getElementById("resultLanguage");
const copyButton = document.getElementById("copyButton");
const speakButton = document.getElementById("speakButton");

function selectedLanguageName(selectElement) {
  return selectElement.options[selectElement.selectedIndex].text;
}

function updateCounter() {
  const bytes = new TextEncoder().encode(inputText.value).length;
  charCount.textContent = `${bytes} / 500 bytes`;
  charCount.style.color = bytes > 500 ? "#c04444" : "";
}

function showStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = `status ${type}`;
}

async function translateText() {
  const text = inputText.value.trim();
  const from = sourceLanguage.value;
  const to = targetLanguage.value;
  const byteLength = new TextEncoder().encode(text).length;

  if (!text) {
    showStatus("Please enter some text to translate.", "error");
    inputText.focus();
    return;
  }
  if (byteLength > 500) {
    showStatus("Please shorten your text. The API allows up to 500 bytes per request.", "error");
    return;
  }
  if (from === to) {
    outputText.textContent = text;
    outputText.classList.add("has-result");
    resultLanguage.textContent = selectedLanguageName(targetLanguage);
    copyButton.disabled = false;
    speakButton.disabled = false;
    showStatus("Source and target languages are the same.", "success");
    return;
  }

  translateButton.disabled = true;
  translateButton.querySelector("span:first-child").textContent = "Translating...";
  showStatus("Connecting to the translation service...");

  try {
    const params = new URLSearchParams({
      q: text,
      langpair: `${from}|${to}`
    });
    const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`);
    if (!response.ok) throw new Error(`Network error (${response.status}). Please try again.`);

    const data = await response.json();
    if (data.quotaFinished) throw new Error("The free daily translation limit has been reached. Please try again tomorrow.");
    if (data.responseStatus !== 200) {
      throw new Error(data.responseDetails || "The translation service could not process this text.");
    }

    const translated = data.responseData?.translatedText;
    if (!translated) throw new Error("No translation was returned. Please try a different text.");

    outputText.textContent = translated;
    outputText.classList.add("has-result");
    resultLanguage.textContent = selectedLanguageName(targetLanguage);
    copyButton.disabled = false;
    speakButton.disabled = false;
    showStatus("Translation completed successfully.", "success");
  } catch (error) {
    showStatus(error.message || "Something went wrong. Check your internet connection and try again.", "error");
  } finally {
    translateButton.disabled = false;
    translateButton.querySelector("span:first-child").textContent = "Translate text";
  }
}

translateButton.addEventListener("click", translateText);
inputText.addEventListener("input", updateCounter);

document.getElementById("clearButton").addEventListener("click", () => {
  inputText.value = "";
  outputText.textContent = "Your translated text will appear here.";
  outputText.classList.remove("has-result");
  copyButton.disabled = true;
  speakButton.disabled = true;
  updateCounter();
  showStatus("Text cleared.");
});

document.getElementById("swapButton").addEventListener("click", () => {
  const previousSource = sourceLanguage.value;
  sourceLanguage.value = targetLanguage.value;
  targetLanguage.value = previousSource;

  const previousInput = inputText.value;
  inputText.value = outputText.classList.contains("has-result") ? outputText.textContent : previousInput;
  outputText.textContent = "Your translated text will appear here.";
  outputText.classList.remove("has-result");
  copyButton.disabled = true;
  speakButton.disabled = true;
  resultLanguage.textContent = selectedLanguageName(targetLanguage);
  updateCounter();
  showStatus("Languages swapped.");
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(outputText.textContent);
    showStatus("Translation copied to clipboard.", "success");
  } catch {
    showStatus("Copy was blocked by the browser. Select the result and copy it manually.", "error");
  }
});

speakButton.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    showStatus("Text-to-speech is not supported by this browser.", "error");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(outputText.textContent);
  utterance.lang = targetLanguage.value;
  window.speechSynthesis.speak(utterance);
});

targetLanguage.addEventListener("change", () => {
  resultLanguage.textContent = selectedLanguageName(targetLanguage);
});

updateCounter();
