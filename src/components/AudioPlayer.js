export class AudioPlayer {
 constructor(host,src){
  host.innerHTML=`<section class="audio-player" aria-label="Teaching and Joy narration"><div class="audio-caption"><span class="tiny-label">LISTEN & READ</span><span>Teaching & Joy narration · synthetic · US voice</span></div><audio preload="metadata" src="${src}"></audio><div class="audio-controls"><button class="audio-play" aria-label="Play narration">Play</button><button class="audio-stop" aria-label="Stop narration">Stop</button><output class="audio-time">0:00 / --:--</output><input class="audio-seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Seek narration"><label class="volume-label">Volume<input class="audio-volume" type="range" min="0" max="1" value="0.8" step="0.05" aria-label="Volume"></label><select class="audio-speed" aria-label="Playback speed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option></select></div><div class="audio-error" role="status"></div></section>`;
  const a=this.audio=host.querySelector('audio'),play=host.querySelector('.audio-play'),seek=host.querySelector('.audio-seek'),time=host.querySelector('.audio-time');a.volume=.8;
  const fmt=n=>Number.isFinite(n)?`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`:'--:--';
  const update=()=>{time.textContent=`${fmt(a.currentTime)} / ${fmt(a.duration)}`;seek.value=Number.isFinite(a.duration)&&a.duration?String(a.currentTime/a.duration*100):'0';play.textContent=a.paused?(a.currentTime>0?'Resume':'Play'):'Pause';};
  play.onclick=async()=>{try{if(a.paused)await a.play();else a.pause();}catch{host.querySelector('.audio-error').textContent='Playback failed. Check that the local audio file is available.';}};
  host.querySelector('.audio-stop').onclick=()=>{a.pause();a.currentTime=0;update();};
  seek.oninput=()=>{if(Number.isFinite(a.duration))a.currentTime=Number(seek.value)/100*a.duration;};
  host.querySelector('.audio-volume').oninput=e=>a.volume=Number(e.target.value);
  host.querySelector('.audio-speed').onchange=e=>a.playbackRate=Number(e.target.value);
  for(const event of ['loadedmetadata','durationchange','timeupdate','play','pause','ended'])a.addEventListener(event,update);
  a.onerror=()=>host.querySelector('.audio-error').textContent='The narration file could not be loaded.';
 }
 destroy(){this.audio.pause();this.audio.removeAttribute('src');this.audio.load();}
}
