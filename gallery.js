'use strict';
// Local catalogue for file:// viewing, copied from works.json.
const works = [
  {
    "slug": "two-angels",
    "name": "Two Angels",
    "year": "2024",
    "size": "70 × 70 cm",
    "medium": "Oil on canvas",
    "note": "A quiet embrace disguised as a single winged figure. Two beings complete one another, their shared wings making flight possible.",
    "group": "In the villa",
    "image": "assets/two-angels.webp"
  },
  {
    "slug": "protection",
    "name": "Protection",
    "year": "2024",
    "size": "120 × 80 cm",
    "medium": "Oil on canvas",
    "note": "In warm ochre and gold, two figures merge. A winged presence holds another close, giving shape to the felt experience of protection.",
    "group": "In the villa",
    "image": "assets/protection.webp"
  },
  {
    "slug": "thought",
    "name": "Thought",
    "year": "2026",
    "size": "80 × 120 cm",
    "medium": "Oil on canvas",
    "note": "A woman appears beneath the coils of a dragon, her thoughts made almost tangible against a surface that resembles an ancient wall.",
    "group": "In the villa",
    "image": "assets/thought.webp"
  },
  {
    "slug": "blossom",
    "name": "Blossom",
    "year": "2025",
    "size": "110 × 80 cm",
    "medium": "Oil on canvas",
    "note": "A human profile dissolves into branches and leaves. Painted without preliminary design, the work holds the moment when a form emerges from the act of painting.",
    "group": "In the villa",
    "image": "assets/blossom.webp"
  },
  {
    "slug": "winter-blooming",
    "name": "Winter Blooming",
    "year": "2025",
    "size": "90 × 120 cm",
    "medium": "Oil on canvas",
    "note": "A face emerges through lilac and blue foliage, caught between winter and flowering. The image grows out of an intuitive painting process.",
    "group": "In the villa",
    "image": "assets/winter-blooming.webp"
  },
  {
    "slug": "id-ego-superego",
    "name": "The Id, Ego, and Superego",
    "year": "2025",
    "size": "70 × 70 cm",
    "medium": "Acrylic on canvas",
    "note": "Three faces overlap within a single orange field, bringing division and integration into the same gesture.",
    "group": "In the villa",
    "image": "assets/id-ego-superego.webp"
  },
  {
    "slug": "the-touch",
    "name": "The Touch",
    "year": "2025",
    "size": "70 × 70 cm",
    "medium": "Oil on canvas",
    "note": "Two faces draw close. In a restricted palette of fire and ochre, the painting leaves only the encounter: closeness, contact, union.",
    "group": "In the villa",
    "image": "assets/the-touch.webp"
  },
  {
    "slug": "intimacy",
    "name": "Intimacy",
    "year": "2024",
    "size": "70 × 70 cm",
    "medium": "Oil on canvas",
    "note": "Two figures meet at close range. A raised hand becomes at once a gesture of touch and a possible boundary.",
    "group": "In the villa",
    "image": "assets/intimacy.webp"
  },
  {
    "slug": "ardhanarishvara",
    "name": "Ardhanarishvara",
    "year": "2025",
    "size": "120 × 80 cm",
    "medium": "Oil on canvas",
    "note": "Drawing on the joined form of Shiva and Shakti, this winged figure changes character between shadow and light.",
    "group": "Selected works",
    "image": "assets/ardhanarishvara.webp"
  },
  {
    "slug": "dancing-angel",
    "name": "Dancing Angel",
    "year": "2025",
    "size": "30 × 30 cm",
    "medium": "Oil on canvas",
    "note": "An embrace becomes a movement forward, a dance through uncertainty.",
    "group": "Selected works",
    "image": "assets/dancing-angel.webp"
  },
  {
    "slug": "dancing-valkyrie",
    "name": "Dancing Valkyrie",
    "year": "2025",
    "size": "40 × 60 cm",
    "medium": "Oil on canvas",
    "note": "A winged figure strides through darkness, connecting mythological traditions through a swift painterly gesture.",
    "group": "Selected works",
    "image": "assets/dancing-valkyrie.webp"
  },
  {
    "slug": "buddha",
    "name": "Buddha",
    "year": "2025",
    "size": "200 × 200 cm",
    "medium": "Acrylic on canvas",
    "note": "A meditating figure merges with vertical streams of colour, suggesting stillness within transformation.",
    "group": "Selected works",
    "image": "assets/buddha.webp"
  },
  {
    "slug": "she",
    "name": "She",
    "year": "2025",
    "size": "80 × 60 cm",
    "medium": "Oil on canvas",
    "note": "An icon-like gaze interrupted by disquiet; stillness and rupture are held in the same image.",
    "group": "Selected works",
    "image": "assets/she.webp"
  },
  {
    "slug": "meditation-fire",
    "name": "Meditation (Fire)",
    "year": "2025",
    "size": "200 × 200 cm",
    "medium": "Acrylic on canvas",
    "note": "Part of a monumental triptych in which a seated figure dissolves into the element of fire.",
    "group": "Selected works",
    "image": "assets/meditation-fire.webp"
  },
  {
    "slug": "meditation-flower",
    "name": "Meditation (Flower)",
    "year": "2025",
    "size": "200 × 200 cm",
    "medium": "Acrylic on canvas",
    "note": "The body becomes entangled with growth and foliage in the second panel of the Meditation triptych.",
    "group": "Selected works",
    "image": "assets/meditation-flower.webp"
  },
  {
    "slug": "meditation-water",
    "name": "Meditation (Water)",
    "year": "2025",
    "size": "200 × 200 cm",
    "medium": "Acrylic on canvas",
    "note": "The final panel submerges the meditating body in a field of cerulean and ice blue.",
    "group": "Selected works",
    "image": "assets/meditation-water.webp"
  }
];
const $ = id => document.getElementById(id);
const viewer = $('viewer'), cinema = $('cinema'), movie = cinema.querySelector('video'), voice = $('note');
// A file URL cannot reliably read sibling .vtt files in Chromium.
// Hosted pages use normal VTT URLs. Local pages use embedded, identical copies.
const localTracks = JSON.parse($('local-captions').textContent);
for (const track of movie.querySelectorAll('track')) {
  const data = localTracks[track.srclang];
  track.src = location.protocol === 'file:' && data
    ? URL.createObjectURL(new Blob([data], {type:'text/vtt;charset=utf-8'}))
    : track.dataset.src;
}
const bySlug = new Map(works.map(w => [w.slug, w]));
const inVilla = w => w.group === 'In the villa';
const onColour = ['colour', 'Luna on painting a kiss'];
const onIntuition = ['intuition', 'Luna on painting without a sketch'];
const notes = {
  'two-angels': ['two-angels', 'Luna on a childhood memory'],
  'protection': ['protection', 'Luna on what angels feel'],
  'intimacy': ['selection', 'Luna on choosing the works for the villa'],
  'thought': ['thought', 'Luna on the dragon in Thought'],
  'id-ego-superego': onColour,
  'the-touch': onColour,
  'winter-blooming': onIntuition,
  'blossom': onIntuition
};
const number = n => String(n).padStart(2, '0');
let active, group, index, origin, fromHash;

for (const w of works) {
  const card = document.createElement('a');
  card.className = 'card';
  card.href = '#' + w.slug;
  card.innerHTML = '<div class="artwork"><img loading="lazy" alt=""></div><span class="card-title"></span><span class="card-meta"></span>';
  card.querySelector('img').src = w.image;
  card.querySelector('.card-title').textContent = w.name;
  card.querySelector('.card-meta').textContent = w.year + ' / ' + w.size;
  if (notes[w.slug]) {
    const badge = document.createElement('span');
    badge.className = 'badge label';
    badge.textContent = 'Listen';
    card.firstChild.append(badge);
  }
  $(inVilla(w) ? 'works' : 'selected').append(card);
}

function renderArtwork(w) {
  active = w;
  group = works.filter(other => other.group === w.group);
  index = group.indexOf(w);
  $('counter').textContent = number(index + 1) + ' / ' + number(group.length);
  $('group').textContent = w.group + ' / ' + w.year;
  $('art').src = $('full').href = w.image;
  $('art').alt = w.name + ' by Luna Selezman';
  $('work-title').textContent = w.name;
  $('meta').textContent = w.medium + ' / ' + w.size;
  $('description').textContent = w.note;
  $('enquire').href = 'https://t.me/lunaelenaskarlet?text=' + encodeURIComponent('Hello, I would like to enquire about the painting “' + w.name + '”.');
  $('enquire-bali').href = 'https://wa.me/6281383010559?text=' + encodeURIComponent('Hello Olen, I would like to ask about “' + w.name + '” by Luna Selezman.');
  const recording = notes[w.slug];
  $('voice').hidden = !recording;
  if (recording) {
    $('voice').querySelector('label').textContent = recording[1];
    voice.src = 'assets/' + recording[0] + '.m4a';
  } else {
    voice.removeAttribute('src');
  }
  voice.load();
  viewer.scrollTop = 0;
}

function sync() {
  const slug = location.hash.slice(1);
  const work = bySlug.get(slug);
  const show = slug === 'film' ? cinema : work ? viewer : null;
  movie.pause();
  voice.pause();
  if (show !== viewer && voice.hasAttribute('src')) { voice.removeAttribute('src'); voice.load(); }
  for (const panel of [viewer, cinema]) {
    if (panel.open && panel !== show) panel.close();
  }
  if (show) {
    if (work) renderArtwork(work);
    if (!show.open) show.showModal();
    document.title = work ? work.name + ' — Luna Selezman' : 'Exhibition film — Art as Part of Living';
  } else {
    document.title = 'Art as Part of Living — Luna Selezman';
    if (origin && !slug) origin.focus({preventScroll:true});
    origin = null;
  }
}
function replaceHash(hash) {
  try {
    history.replaceState(null, '', hash);
    sync();
  } catch (_) {
    location.replace(hash);
  }
}
function dismiss() {
  if (origin) {
    const button = origin;
    replaceHash(fromHash || '#top');
    button.focus({preventScroll:true});
  } else {
    if (viewer.open && active && !inVilla(active)) $('more').open = true;
    const target = viewer.open ? (inVilla(active) ? '#collection' : '#more') : '#top';
    replaceHash(target);
    document.querySelector(target).scrollIntoView();
  }
}
function changeWork(delta) {
  const w = group[(index + delta + group.length) % group.length];
  replaceHash('#' + w.slug);
}
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
  const a = event.target.closest('a[href^="#"]');
  if (!a) return;
  const key = a.hash.slice(1);
  if (cinema.open && key === 'collection') {
    event.preventDefault();
    replaceHash('#collection');
    $('collection').scrollIntoView();
    return;
  }
  if (key !== 'film' && !bySlug.has(key)) return;
  if (viewer.open || cinema.open) {
    event.preventDefault();
    replaceHash(a.hash);
  } else {
    origin = a;
    fromHash = location.hash;
  }
});
for (const panel of [viewer, cinema]) {
  panel.querySelector('.dismiss').addEventListener('click', dismiss);
  panel.addEventListener('cancel', event => {event.preventDefault(); dismiss()});
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismiss();
  });
}
$('prev').onclick = () => changeWork(-1);
$('next').onclick = () => changeWork(1);
viewer.addEventListener('keydown', event => {
  if (event.target === voice || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    changeWork(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
window.addEventListener('hashchange', sync);
sync();
