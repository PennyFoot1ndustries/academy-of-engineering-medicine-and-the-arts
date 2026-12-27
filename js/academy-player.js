(() => {
 const tracks = [
  [
    "MUSIC/dec-22.m4a",
    "December 22, 2026",
    ""
  ],
  [
    "MUSIC/Long Pause.mp3",
    "Long Pause",
    "PNGs/Long Pause.png"
  ],
  [
    "MUSIC/4-27 Cloud Sound.mp3",
    "Cloud Sound",
    ""
  ],
  [
    "MUSIC/YU3.m4a",
    "YU3",
    ""
  ],
  [
    "MUSIC/01 Giddyup.mp3",
    "Giddyup",
    "PNGs/Giddyup.png"
  ],
  [
    "MUSIC/02 social security number.mp3",
    "Social Security Number",
    "PNGs/Social Security Number.png"
  ],
  [
    "MUSIC/01 this microphone alone.mp3",
    "This Microphone Alone",
    "PNGs/This Microphone Alone.png"
  ]
];
 const box = document.getElementById('simp');
 box.innerHTML = `
 <div class="deck">
 <p id="current" aria-live="polite"></p>
 <audio controls preload="metadata" aria-labelledby="current"></audio>
 <div class="transport">
 <button type="button" id="prev">◀ Previous</button>
 <button type="button" id="shuffle" aria-pressed="false">Shuffle</button>
 <button type="button" id="next">Next ▶</button>
 </div><div role="status"></div></div>
 <ul aria-label="Recordings"></ul>`;
 const audio = box.querySelector('audio');
 const list = box.querySelector('ul');
 const shuffle = box.querySelector('#shuffle');
 const status = box.querySelector('[role=status]');
 let index = 0;
 const rows = tracks.map(([src,title,art],i) => {
   const row = document.createElement('li');
   const button = document.createElement('button');
   button.type = 'button';
   button.innerHTML = '<span class="art" aria-hidden="true">♫</span><span></span><small></small>';
   button.children[1].textContent = title;
   button.lastChild.textContent = i ? '' : '2:36';
   if (art) {
     const img = new Image();
     img.alt = '';
     img.onload = () => button.firstChild.replaceChildren(img);
     img.src = art;
   }
   button.onclick = () => select(i);
   row.append(button);
   list.append(row);
   return row;
 });
 function select(i,play=true) {
   index = i;
   status.textContent = '';
   rows.forEach((row,k) => {
     row.classList.toggle('simp-active', k===i);
     row.firstChild.setAttribute('aria-current',String(k===i));
   });
   box.querySelector('#current').textContent = tracks[i][1];
   audio.src = tracks[i][0];
   if (play) audio.play().catch(err => {
     if (err.name === 'NotAllowedError') status.textContent = 'Press play to start.';
   });
 }
 function advance(ended=false) {
   if (shuffle.getAttribute('aria-pressed')==='true') {
     select((index+1+Math.floor(Math.random()*(tracks.length-1)))%tracks.length);
   } else if (!ended || index+1<tracks.length) select((index+1)%tracks.length);
 }
 audio.onended = () => advance(true);
 audio.onerror = () => status.textContent = 'This recording is unavailable. Try another track.';
 box.querySelector('#prev').onclick = () => select((index+tracks.length-1)%tracks.length);
 box.querySelector('#next').onclick = () => advance();
 shuffle.onclick = () => shuffle.setAttribute('aria-pressed',String(shuffle.getAttribute('aria-pressed')!=='true'));
 select(0,false);
})();