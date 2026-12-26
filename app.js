const $ = id => document.getElementById(id);
const STORAGE_KEY = 'aniflare_saved_notes_v1';
let saved = [];
try {
  const stored = localStorage.getItem(STORAGE_KEY);
  saved = stored ? JSON.parse(stored) : [];
  if (!Array.isArray(saved)) saved = [];
} catch (_) { saved = []; }

function renderNotes() {
  const area = $('notes');
  if (!area) return;
  area.textContent = saved.length
    ? saved.map(item => item.label + ': ' + item.value).join('\n\n')
    : 'Your saved notes will appear here.';
}
function add(label, value) {
  const clean = (value || '').trim();
  if (!clean) { alert('Please enter some text first.'); return; }
  saved.unshift({label, value: clean, savedAt: new Date().toISOString()});
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    renderNotes();
    alert(label + ' saved on this device.');
  } catch (_) {
    saved.shift();
    alert('Could not save. Please check available phone storage.');
  }
}
$('sample').onclick = () => {
  $('prompt').value = 'Cinematic Japanese anime scene on a modern city rooftop at night. Aarav, Rehan, and Kabir look up at a gigantic glowing crimson red moon. Dramatic red moonlight, detailed skyline, consistent character designs, 16:9, no text, no watermark.';
  $('characters').value = 'Aarav — calm but determined; Rehan — thoughtful and brave; Kabir — serious and observant. Keep their face, hairstyle and outfits consistent across scenes.';
};
$('savePrompt').onclick = () => add('Scene prompt', $('prompt').value);
$('saveDialogue').onclick = () => add('Dialogue', $('dialogue').value);
$('saveCharacters').onclick = () => add('Characters', $('characters').value);
$('image').onchange = event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  $('preview').textContent = '';
  const image = document.createElement('img');
  image.alt = 'Selected scene preview';
  image.src = URL.createObjectURL(file);
  $('preview').appendChild(image);
};

// Device/browser speech preview. This does not create or download an audio file.
function previewDeviceVoice() {
  const text = $('voiceText').value.trim();
  const status = $('voiceStatus');
  if (!text) {
    status.textContent = 'Pehle dialogue likho.';
    return;
  }
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    status.textContent = 'Is browser mein speech preview supported nahi hai.';
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const lang = $('voiceLanguage').value;
  utterance.lang = lang;
  const voices = window.speechSynthesis.getVoices();
  const matching = voices.find(v => v.lang && v.lang.toLowerCase() === lang.toLowerCase())
    || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang.slice(0,2).toLowerCase()));
  if (matching) utterance.voice = matching;
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.onstart = () => { status.textContent = $('voiceCharacter').value + ' ka dialogue play ho raha hai.'; };
  utterance.onend = () => { status.textContent = 'Preview complete.'; };
  utterance.onerror = () => { status.textContent = 'Voice preview nahi chal paya. Phone ki text-to-speech settings check karo.'; };
  window.speechSynthesis.speak(utterance);
}
$('previewVoice').onclick = previewDeviceVoice;
$('stopVoice').onclick = () => {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  $('voiceStatus').textContent = 'Voice stopped.';
};
$('copyVoiceToDialogue').onclick = () => {
  const text = $('voiceText').value.trim();
  if (!text) { $('voiceStatus').textContent = 'Pehle dialogue likho.'; return; }
  $('dialogue').value = $('voiceCharacter').value + ': ' + text;
  $('voiceStatus').textContent = 'Dialogue existing Dialogue box mein add ho gaya.';
};
renderNotes();
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {};
}
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
