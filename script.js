const stations=[
  {name:"SomaFM Groove Salad",url:"https://ice5.somafm.com/groovesalad-128-mp3"},
  {name:"SomaFM Groove Salad Alt",url:"https://ice3.somafm.com/groovesalad-128-mp3"},
  {name:"Groove Salad Classic",url:"https://ice5.somafm.com/gsclassic-128-mp3"}
];
let stationIndex=0,isPlaying=false,timerSeconds=25*60,timerInterval=null,sessionCount=0;
const els={audio:document.getElementById("radioPlayer"),play:document.getElementById("playBtn"),station:document.getElementById("stationName"),status:document.getElementById("streamStatus"),stationBtn:document.getElementById("stationBtn"),volume:document.getElementById("volumeSlider"),volumeValue:document.getElementById("volumeValue"),timer:document.getElementById("timerDisplay"),start:document.getElementById("startTimerBtn"),pause:document.getElementById("pauseTimerBtn"),reset:document.getElementById("resetTimerBtn"),mood:document.getElementById("moodText"),sessionStatus:document.getElementById("sessionStatus"),sessionCount:document.getElementById("sessionCount"),pin:document.getElementById("pinBtn")};
function loadStation(){const s=stations[stationIndex];els.station.textContent=s.name;els.audio.src=s.url;els.audio.volume=Number(els.volume.value)/100;els.status.textContent="Ready"}
async function togglePlay(){try{if(isPlaying){els.audio.pause();isPlaying=false;els.play.textContent="▶";els.status.textContent="Paused";els.mood.textContent="Quiet studio mode."}else{await els.audio.play();isPlaying=true;els.play.textContent="Ⅱ";els.status.textContent="Streaming";els.mood.textContent="Chill signal received. Time to create."}}catch(e){console.warn(e);els.status.textContent="Stream blocked or unavailable";els.mood.textContent="Try Switch, or replace stream URL in script.js.";isPlaying=false;els.play.textContent="▶"}}
function formatTime(t){return `${Math.floor(t/60).toString().padStart(2,"0")}:${(t%60).toString().padStart(2,"0")}`}
function renderTimer(){els.timer.textContent=formatTime(timerSeconds)}
function startTimer(){if(timerInterval)return;els.sessionStatus.textContent="Focus";els.mood.textContent="Gentle focus session in progress.";timerInterval=setInterval(()=>{timerSeconds--;renderTimer();if(timerSeconds<=0){clearInterval(timerInterval);timerInterval=null;sessionCount++;els.sessionCount.textContent=sessionCount;els.sessionStatus.textContent="Break";els.mood.textContent="Session complete. Take a soft little break.";timerSeconds=5*60;renderTimer()}},1000)}
function pauseTimer(){clearInterval(timerInterval);timerInterval=null;els.mood.textContent="Timer paused. The studio is still cozy."}
function resetTimer(){clearInterval(timerInterval);timerInterval=null;timerSeconds=25*60;els.sessionStatus.textContent="Focus";els.mood.textContent="Ready for a gentle focus session.";renderTimer()}
els.play.addEventListener("click",togglePlay);
els.stationBtn.addEventListener("click",()=>{const was=isPlaying;if(isPlaying){els.audio.pause();isPlaying=false}stationIndex=(stationIndex+1)%stations.length;loadStation();els.play.textContent="▶";els.status.textContent="Ready";if(was)togglePlay()});
els.volume.addEventListener("input",()=>{const v=Number(els.volume.value);els.audio.volume=v/100;els.volumeValue.textContent=`${v}%`});
els.start.addEventListener("click",startTimer);els.pause.addEventListener("click",pauseTimer);els.reset.addEventListener("click",resetTimer);
document.getElementById("closeBtn").addEventListener("click",()=>window.studioWidget?.close());
document.getElementById("minBtn").addEventListener("click",()=>window.studioWidget?.minimize());
els.pin.addEventListener("click",async()=>{const pinned=await window.studioWidget?.togglePin();els.pin.textContent=pinned?"📍":"📌"});
els.audio.addEventListener("error",()=>{els.status.textContent="Stream unavailable";els.mood.textContent="Try Switch, or replace the stream URL.";isPlaying=false;els.play.textContent="▶"});
loadStation();renderTimer();