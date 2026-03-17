let recognition = null;
let finalTranscript = "";
let liveTranscript = "";

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const downloadBtn = document.getElementById("downloadBtn");
const transcriptBox = document.getElementById("transcriptBox");
const summaryBox = document.getElementById("summaryBox");
const statusPill = document.getElementById("statusPill");

startBtn.addEventListener("click", startMeeting);
stopBtn.addEventListener("click", stopMeeting);
downloadBtn.addEventListener("click", downloadNotes);

async function startMeeting() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    setStatus("Speech recognition not supported in this browser", "error");
    return;
  }

  summaryBox.value = "";
  transcriptBox.value = "";
  finalTranscript = "";
  liveTranscript = "";
  setStatus("Starting…", "working");

  startBtn.disabled = true;
  stopBtn.disabled = false;
  downloadBtn.disabled = true;
  setStatus("Recording", "live");

  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const text = event.results[i][0].transcript.trim();
      if (!text) {
        continue;
      }
      if (event.results[i].isFinal) {
        finalTranscript = `${finalTranscript}${text}\n`;
      } else {
        interim += `${text} `;
      }
    }
    liveTranscript = interim.trim();
    transcriptBox.value = `${finalTranscript}${liveTranscript}`.trim();
    transcriptBox.scrollTop = transcriptBox.scrollHeight;
  };

  recognition.onerror = (event) => {
    setStatus(`Recognition error: ${event.error}`, "error");
  };

  recognition.onend = () => {
    if (!startBtn.disabled && stopBtn.disabled) {
      return;
    }
    if (stopBtn.disabled) {
      return;
    }
    recognition.start();
  };

  recognition.start();
}

async function stopMeeting() {
  stopBtn.disabled = true;
  setStatus("Stopping…", "working");
  if (recognition) {
    recognition.onend = null;
    recognition.stop();
  }
  const transcript = `${finalTranscript}${liveTranscript}`.trim();
  transcriptBox.value = transcript;
  summaryBox.value = buildSummary(transcript);
  setStatus("Finished", "done");
  startBtn.disabled = false;
  downloadBtn.disabled = false;
}

function setStatus(text, kind) {
  statusPill.textContent = text;
  statusPill.className = `status ${kind}`;
}

function buildSummary(transcript) {
  if (!transcript.trim()) {
    return "";
  }

  const sentences = transcript
    .replace(/\n+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  const summarySentences = sentences.slice(0, 3);
  const decisions = extractMatches(sentences, /(decide|decision|agreed|we will|approved)/i);
  const actions = extractMatches(sentences, /(action item|follow up|next step|todo|to do|send|share|prepare|review)/i);
  const questions = extractMatches(sentences, /(question|unclear|need to check|not sure|follow-up|open issue)/i);

  return [
    "Summary",
    summarySentences.length ? bulletize(summarySentences) : "- No summary available",
    "",
    "Decisions",
    decisions.length ? bulletize(decisions) : "- No clear decisions detected",
    "",
    "Action Items",
    actions.length ? bulletize(actions) : "- No clear action items detected",
    "",
    "Open Questions",
    questions.length ? bulletize(questions) : "- No open questions detected",
  ].join("\n");
}

function extractMatches(sentences, pattern) {
  return dedupe(sentences.filter((sentence) => pattern.test(sentence)).slice(0, 5));
}

function dedupe(items) {
  return [...new Set(items)];
}

function bulletize(items) {
  return items.map((item) => `- ${item}`).join("\n");
}

function downloadNotes() {
  const content = [
    "Transcript",
    transcriptBox.value.trim() || "(empty)",
    "",
    "Summary",
    summaryBox.value.trim() || "(empty)",
  ].join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `meeting-notes-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.txt`;
  anchor.click();
  URL.revokeObjectURL(url);
}
