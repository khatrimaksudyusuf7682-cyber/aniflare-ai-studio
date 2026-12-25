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
    ? saved.map(item => item.label + ': ' + item.value).join('\\n\\n')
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
renderNotes();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
