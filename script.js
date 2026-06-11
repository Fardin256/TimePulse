'use strict';

const COLOR_TIMES = [
  { name:'🌃 Deep Night',    start: 0, end: 5,  bg1:'#020408', bg2:'#040810', accent:'#4f46e5', progress:'#312e81', text:'#a5b4fc', range:'12 AM – 5 AM' },
  { name:'🌅 Dawn',          start: 5, end: 7,  bg1:'#1a0a1e', bg2:'#2d1044', accent:'#c084fc', progress:'#9333ea', text:'#e9d5ff', range:'5 AM – 7 AM'  },
  { name:'🌄 Sunrise',       start: 7, end: 9,  bg1:'#1c0f00', bg2:'#3d1f00', accent:'#fb923c', progress:'#ea580c', text:'#fed7aa', range:'7 AM – 9 AM'  },
  { name:'🌤 Morning',       start: 9, end:12,  bg1:'#001428', bg2:'#002952', accent:'#38bdf8', progress:'#0284c7', text:'#bae6fd', range:'9 AM – 12 PM' },
  { name:'☀️ Noon',          start:12, end:14,  bg1:'#001a1a', bg2:'#003333', accent:'#34d399', progress:'#059669', text:'#a7f3d0', range:'12 PM – 2 PM' },
  { name:'🌞 Afternoon',     start:14, end:17,  bg1:'#1a1200', bg2:'#332400', accent:'#fbbf24', progress:'#d97706', text:'#fde68a', range:'2 PM – 5 PM'  },
  { name:'🌇 Golden Hour',   start:17, end:19,  bg1:'#1a0800', bg2:'#3d1500', accent:'#f97316', progress:'#ea580c', text:'#fed7aa', range:'5 PM – 7 PM'  },
  { name:'🌆 Dusk',          start:19, end:21,  bg1:'#14001f', bg2:'#280040', accent:'#e879f9', progress:'#a21caf', text:'#f5d0fe', range:'7 PM – 9 PM'  },
  { name:'🌙 Evening',       start:21, end:23,  bg1:'#080010', bg2:'#100020', accent:'#818cf8', progress:'#4338ca', text:'#c7d2fe', range:'9 PM – 11 PM' },
  { name:'🌌 Midnight',      start:23, end:24,  bg1:'#020408', bg2:'#040810', accent:'#4f46e5', progress:'#312e81', text:'#a5b4fc', range:'11 PM – 12 AM'},
];

function getColorTime(hour) {
  return COLOR_TIMES.find(c => hour >= c.start && hour < c.end) || COLOR_TIMES[0];
}

function applyColorTime(ct, minuteFraction) {
  document.body.style.background =
    `radial-gradient(ellipse at 30% 40%, ${ct.bg2} 0%, ${ct.bg1} 70%)`;

  document.documentElement.style.setProperty('--accent', ct.accent);
  document.documentElement.style.setProperty('--accent2', ct.progress);

  const cf = document.getElementById('clockFace');
  if (cf) cf.style.boxShadow = `0 0 40px ${ct.accent}22, inset 0 0 20px ${ct.accent}08`;

  const hm = document.getElementById('clockHM');
  if (hm) hm.style.textShadow = `0 0 30px ${ct.accent}88`;

  const bar  = document.getElementById('colorTimeBar');
  const prog = document.getElementById('ctProgress');
  const lbl  = document.getElementById('ctLabel');
  const rng  = document.getElementById('ctTimeRange');

  if (bar) {
    bar.style.background    = `${ct.bg2}cc`;
    bar.style.borderColor   = `${ct.accent}44`;
  }
  if (lbl) { lbl.textContent = ct.name; lbl.style.color = ct.accent; }
  if (rng) rng.textContent = ct.range;
  if (prog) {
    const slotDuration = (ct.end - ct.start) * 60;
    const elapsed      = minuteFraction - ct.start * 60;
    const pct          = Math.min(100, Math.max(0, (elapsed / slotDuration) * 100));
    prog.style.width      = pct + '%';
    prog.style.background = `linear-gradient(90deg, ${ct.progress}, ${ct.accent})`;
    prog.style.boxShadow  = `0 0 8px ${ct.accent}88`;
  }

  renderCtLegend(ct);

  document.querySelectorAll('.particle').forEach(p => {
    p.style.background = ct.accent;
  });
}

function renderCtLegend(active) {
  const el = document.getElementById('ctLegend');
  if (!el) return;
  el.innerHTML = COLOR_TIMES.slice(0, 8).map(c => `
    <div class="ct-legend-item ${c.name === active.name ? 'current' : ''}">
      <div class="ct-legend-dot" style="background:${c.accent}"></div>
      <span>${c.name}</span>
    </div>`).join('');
}

const WEATHER_MOODS = {
  clear:        { icon:'☀️',  name:'Sunny',        mood:'Energetic',  moodColor:'#fbbf24', moodBg:'rgba(251,191,36,0.12)',  desc:'Clear skies — perfect for outdoor plans! The sun boosts serotonin.',       effect:'Sun rays dancing across your screen ✨' },
  partly_cloudy:{ icon:'⛅',  name:'Partly Cloudy', mood:'Calm',       moodColor:'#94a3b8', moodBg:'rgba(148,163,184,0.12)', desc:'A mix of sun and clouds — a balanced, peaceful kind of day.',              effect:'Soft ambient lighting 🌤'  },
  cloudy:       { icon:'☁️',  name:'Cloudy',        mood:'Reflective', moodColor:'#64748b', moodBg:'rgba(100,116,139,0.12)', desc:'Grey skies invite introspection and creativity.',                           effect:'Muted, contemplative tones 🌫' },
  rain:         { icon:'🌧️', name:'Rainy',          mood:'Cozy',       moodColor:'#60a5fa', moodBg:'rgba(96,165,250,0.12)',  desc:'Rain tapping on windows — the perfect excuse to stay in and be cozy.',     effect:'Rain drops falling on your screen 💧' },
  drizzle:      { icon:'🌦️', name:'Drizzle',        mood:'Relaxed',    moodColor:'#7dd3fc', moodBg:'rgba(125,211,252,0.12)', desc:'Light drizzle softens everything — take it slow.',                          effect:'Light rain overlay 🌂' },
  thunderstorm: { icon:'⛈️', name:'Thunderstorm',   mood:'Intense',    moodColor:'#a78bfa', moodBg:'rgba(167,139,250,0.12)', desc:'Electric energy in the air — channel that intensity!',                      effect:'Lightning flash effects ⚡' },
  snow:         { icon:'❄️',  name:'Snowy',          mood:'Serene',     moodColor:'#bae6fd', moodBg:'rgba(186,230,253,0.12)', desc:'A quiet white world — everything slows down beautifully.',                  effect:'Snowflakes drifting down ❄️' },
  mist:         { icon:'🌫️', name:'Misty',          mood:'Mysterious', moodColor:'#cbd5e1', moodBg:'rgba(203,213,225,0.12)', desc:'A veil of mystery — perfect for deep thoughts.',                            effect:'Soft foggy atmosphere 🌁' },
  haze:         { icon:'🌁',  name:'Hazy',           mood:'Dreamy',     moodColor:'#e2e8f0', moodBg:'rgba(226,232,240,0.12)', desc:'Hazy light softens reality — lean into the dreamy mood.',                  effect:'Soft glow overlay 💭' },
  wind:         { icon:'💨',  name:'Windy',          mood:'Dynamic',    moodColor:'#67e8f9', moodBg:'rgba(103,232,249,0.12)', desc:'Gusts of change — feel the energy and stay adaptable.',                    effect:'Wind sweep particles 🍃' },
};

function getWeatherMood(weatherCode, description) {
  const desc = (description || '').toLowerCase();
  if (desc.includes('thunder') || weatherCode >= 200 && weatherCode < 300) return WEATHER_MOODS.thunderstorm;
  if (desc.includes('drizzle') || weatherCode >= 300 && weatherCode < 400) return WEATHER_MOODS.drizzle;
  if (desc.includes('rain')    || weatherCode >= 500 && weatherCode < 600) return WEATHER_MOODS.rain;
  if (desc.includes('snow')    || weatherCode >= 600 && weatherCode < 700) return WEATHER_MOODS.snow;
  if (desc.includes('mist') || desc.includes('fog'))                        return WEATHER_MOODS.mist;
  if (desc.includes('haze') || desc.includes('smoke'))                      return WEATHER_MOODS.haze;
  if (desc.includes('wind') || desc.includes('squall'))                     return WEATHER_MOODS.wind;
  if (desc.includes('cloud') && desc.includes('few'))                       return WEATHER_MOODS.partly_cloudy;
  if (desc.includes('cloud') || weatherCode >= 800 && weatherCode < 900)   return WEATHER_MOODS.cloudy;
  if (weatherCode === 800 || desc.includes('clear'))                        return WEATHER_MOODS.clear;
  return WEATHER_MOODS.partly_cloudy;
}

function applyWeatherMood(mood, extra = {}) {
  const icon  = document.getElementById('weatherIcon');
  const name  = document.getElementById('weatherName');
  const temp  = document.getElementById('weatherTemp');
  const badge = document.getElementById('weatherMoodBadge');
  const desc  = document.getElementById('weatherDesc');
  const det   = document.getElementById('weatherDetails');
  const eff   = document.getElementById('weatherEffectLabel');
  const card  = document.getElementById('weatherCard');

  if (icon)  icon.textContent  = mood.icon;
  if (name)  name.textContent  = mood.name + (extra.city ? ` · ${extra.city}` : '');
  if (temp)  temp.textContent  = extra.temp ? `${extra.temp}°C  feels like ${extra.feels}°C` : '';
  if (badge) {
    badge.textContent = mood.mood;
    badge.style.color       = mood.moodColor;
    badge.style.borderColor = mood.moodColor + '55';
    badge.style.background  = mood.moodBg;
  }
  if (desc)  desc.textContent = mood.desc;
  if (eff)   eff.textContent  = '🎨 Visual effect: ' + mood.effect;
  if (card)  card.style.boxShadow = `0 0 30px ${mood.moodColor}22`;

  if (det && extra.humidity != null) {
    det.innerHTML = [
      `💧 Humidity: ${extra.humidity}%`,
      `💨 Wind: ${extra.wind} m/s`,
      extra.visibility ? `👁 Visibility: ${extra.visibility} km` : '',
    ].filter(Boolean).map(s => `<div class="weather-detail-chip">${s}</div>`).join('');
  }

  startWeatherEffect(mood);
}

let weatherEffectInterval = null;
function startWeatherEffect(mood) {
  clearWeatherEffect();
  const overlay = document.getElementById('weatherOverlay');
  if (!overlay) return;
  overlay.innerHTML = '';

  if (mood.name === 'Rainy' || mood.name === 'Drizzle') {
    const count = mood.name === 'Rainy' ? 60 : 25;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('div');
      drop.className = 'rain-drop';
      const h = 10 + Math.random() * 20;
      drop.style.cssText = `
        left:${Math.random()*100}%;
        height:${h}px;
        opacity:${0.3 + Math.random()*0.5};
        animation-duration:${0.5 + Math.random()*0.8}s;
        animation-delay:${Math.random()*2}s;
      `;
      overlay.appendChild(drop);
    }
  } else if (mood.name === 'Snowy') {
    for (let i = 0; i < 35; i++) {
      const flake = document.createElement('div');
      flake.className = 'snow-flake';
      flake.textContent = ['❄','✦','*','·'][Math.floor(Math.random()*4)];
      flake.style.cssText = `
        left:${Math.random()*100}%;
        font-size:${8+Math.random()*16}px;
        opacity:${0.4+Math.random()*0.5};
        animation-duration:${3+Math.random()*6}s;
        animation-delay:${Math.random()*5}s;
      `;
      overlay.appendChild(flake);
    }
  } else if (mood.name === 'Sunny') {
    for (let i = 0; i < 12; i++) {
      const ray = document.createElement('div');
      ray.className = 'sun-ray';
      const angle = (i / 12) * 360;
      const len   = 80 + Math.random() * 120;
      ray.style.cssText = `
        width:2px; height:${len}px;
        top:15%; left:50%;
        transform: rotate(${angle}deg) translateY(-${len}px);
        transform-origin: bottom center;
        animation-duration:${2+Math.random()*2}s;
        animation-delay:${Math.random()*2}s;
      `;
      overlay.appendChild(ray);
    }
  } else if (mood.name === 'Thunderstorm') {
    weatherEffectInterval = setInterval(() => {
      overlay.style.background = 'rgba(200,180,255,0.08)';
      setTimeout(() => overlay.style.background = '', 100);
    }, 2000 + Math.random() * 3000);
  }
}

function clearWeatherEffect() {
  if (weatherEffectInterval) { clearInterval(weatherEffectInterval); weatherEffectInterval = null; }
  const overlay = document.getElementById('weatherOverlay');
  if (overlay) { overlay.innerHTML = ''; overlay.style.background = ''; }
}

async function fetchWeather() {
  try {
    const pos = await new Promise((res, rej) =>
      navigator.geolocation.getCurrentPosition(res, rej, { timeout: 8000 })
    );
    const { latitude: lat, longitude: lon } = pos.coords;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m,apparent_temperature,visibility&timezone=auto`;
    const res  = await fetch(url);
    const data = await res.json();
    const cw   = data.current_weather;

    const code  = cw.weathercode;
    const desc  = wmoToDesc(code);
    const mood  = getWeatherMood(code, desc);

    const now     = new Date();
    const hourIdx = now.getHours();
    const temp    = Math.round(data.hourly.temperature_2m[hourIdx]);
    const feels   = Math.round(data.hourly.apparent_temperature?.[hourIdx] ?? temp);
    const humid   = data.hourly.relativehumidity_2m?.[hourIdx];
    const vis     = data.hourly.visibility?.[hourIdx] ? Math.round(data.hourly.visibility[hourIdx] / 1000) : null;

    let city = '';
    try {
      const geoRes  = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const geoData = await geoRes.json();
      city = geoData.address.city || geoData.address.town || geoData.address.village || '';
    } catch {}

    applyWeatherMood(mood, {
      temp, feels, humidity: humid, wind: Math.round(cw.windspeed / 3.6),
      visibility: vis, city
    });

  } catch (err) {
    simulateWeatherByTime();
  }
}

function simulateWeatherByTime() {
  const h    = new Date().getHours();
  let mood;
  if (h >= 6 && h < 10)       mood = WEATHER_MOODS.clear;
  else if (h >= 10 && h < 14) mood = WEATHER_MOODS.partly_cloudy;
  else if (h >= 14 && h < 17) mood = WEATHER_MOODS.cloudy;
  else if (h >= 17 && h < 20) mood = WEATHER_MOODS.clear;
  else                         mood = WEATHER_MOODS.mist;

  const name = document.getElementById('weatherName');
  const desc = document.getElementById('weatherDesc');
  if (name) name.textContent = mood.name + ' (simulated)';
  if (desc) desc.textContent = mood.desc + '\n\n(Enable location for live weather)';
  applyWeatherMood(mood, {});
}

function wmoToDesc(code) {
  if (code === 0)                      return 'clear sky';
  if (code <= 2)                       return 'few clouds';
  if (code === 3)                      return 'overcast clouds';
  if (code >= 45 && code <= 48)        return 'fog';
  if (code >= 51 && code <= 57)        return 'drizzle';
  if (code >= 61 && code <= 67)        return 'rain';
  if (code >= 71 && code <= 77)        return 'snow';
  if (code >= 80 && code <= 82)        return 'rain shower';
  if (code >= 95 && code <= 99)        return 'thunderstorm';
  return 'cloudy';
}

const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function updateClock() {
  const now  = new Date();
  const h24  = now.getHours();
  const min  = now.getMinutes();
  const sec  = now.getSeconds();
  const h12  = h24 % 12 || 12;
  const ampm = h24 < 12 ? 'AM' : 'PM';

  const pad = n => String(n).padStart(2,'0');
  document.getElementById('clockHM').textContent  = `${pad(h12)}:${pad(min)}`;
  document.getElementById('clockSec').textContent = pad(sec);
  document.getElementById('clockAMPM').textContent= ampm;
  document.getElementById('clockDate').textContent=
    `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
  document.getElementById('clockDay').textContent =
    `Week ${getWeekNumber(now)} · Day ${getDayOfYear(now)} of 365`;

  const minuteFraction = h24 * 60 + min + sec / 60;
  const ct = getColorTime(h24);
  applyColorTime(ct, minuteFraction);
}

function getWeekNumber(d) {
  const s = new Date(d.getFullYear(), 0, 1);
  return Math.ceil(((d - s) / 86400000 + s.getDay() + 1) / 7);
}
function getDayOfYear(d) {
  return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
}

let swMs = 0, swInterval = null, swRunning = false;
let lapTimes = [], lapStart = 0;

function swFormat(ms) {
  const cs  = Math.floor((ms % 1000) / 10);
  const s   = Math.floor(ms / 1000) % 60;
  const m   = Math.floor(ms / 60000) % 60;
  const h   = Math.floor(ms / 3600000);
  const pad = n => String(n).padStart(2,'0');
  return h > 0
    ? `${pad(h)}:${pad(m)}:${pad(s)}.${pad(cs)}`
    : `${pad(m)}:${pad(s)}.${pad(cs)}`;
}

function swRender() {
  document.getElementById('swDisplay').textContent = swFormat(swMs);
}

document.getElementById('swStartBtn').addEventListener('click', () => {
  if (!swRunning) {
    swRunning  = true;
    lapStart   = swMs;
    const start = Date.now() - swMs;
    swInterval  = setInterval(() => { swMs = Date.now() - start; swRender(); }, 30);
    document.getElementById('swStartBtn').textContent = 'Stop';
    document.getElementById('swStartBtn').style.background = 'linear-gradient(135deg,#ef4444,#dc2626)';
    document.getElementById('swLapBtn').disabled   = false;
    document.getElementById('swResetBtn').disabled = false;
  } else {
    swRunning = false;
    clearInterval(swInterval);
    document.getElementById('swStartBtn').textContent = 'Start';
    document.getElementById('swStartBtn').style.background = '';
    document.getElementById('swLapBtn').disabled = true;
  }
});

document.getElementById('swLapBtn').addEventListener('click', () => {
  const lapTime = swMs - lapStart;
  lapStart = swMs;
  lapTimes.push(lapTime);
  renderLaps();
});

document.getElementById('swResetBtn').addEventListener('click', () => {
  clearInterval(swInterval);
  swMs = 0; swRunning = false; lapTimes = []; lapStart = 0;
  swRender();
  document.getElementById('swStartBtn').textContent = 'Start';
  document.getElementById('swStartBtn').style.background = '';
  document.getElementById('swLapBtn').disabled   = true;
  document.getElementById('swResetBtn').disabled = true;
  document.getElementById('swLaps').innerHTML    = '';
});

function renderLaps() {
  if (!lapTimes.length) return;
  const best  = Math.min(...lapTimes);
  const worst = Math.max(...lapTimes);
  const el    = document.getElementById('swLaps');
  el.innerHTML = [...lapTimes].reverse().map((t, ri) => {
    const i   = lapTimes.length - ri;
    const isBest  = t === best  && lapTimes.length > 1;
    const isWorst = t === worst && lapTimes.length > 1;
    return `<div class="lap-item ${isBest?'best':''} ${isWorst?'worst':''}">
      <span class="lap-num">Lap ${i}</span>
      <span class="lap-time">${swFormat(t)}</span>
      ${isBest  ? '<span class="lap-tag">Best</span>'  : ''}
      ${isWorst ? '<span class="lap-tag">Slow</span>' : ''}
    </div>`;
  }).join('');
}

const RING_CIRC = 2 * Math.PI * 95; // ~596.9
let timerTotal = 0, timerLeft = 0, timerInterval = null, timerRunning = false;

function timerFormat(s) {
  const h   = Math.floor(s / 3600);
  const m   = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = n => String(n).padStart(2,'0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

function timerRender() {
  document.getElementById('timerDisplay').textContent = timerFormat(timerLeft);
  const fill = document.getElementById('timerRingFill');
  if (timerTotal > 0) {
    const pct    = timerLeft / timerTotal;
    const offset = RING_CIRC * (1 - pct);
    fill.style.strokeDashoffset = offset;
    fill.style.stroke = pct > 0.5 ? '#6366f1' : pct > 0.2 ? '#f59e0b' : '#ef4444';
  } else {
    fill.style.strokeDashoffset = RING_CIRC;
  }
}

function getTimerInput() {
  const h = parseInt(document.getElementById('th').value) || 0;
  const m = parseInt(document.getElementById('tm').value) || 0;
  const s = parseInt(document.getElementById('ts').value) || 0;
  return h * 3600 + m * 60 + s;
}

document.getElementById('timerStartBtn').addEventListener('click', () => {
  if (!timerRunning) {
    if (timerLeft === 0) {
      timerTotal = getTimerInput();
      timerLeft  = timerTotal;
    }
    if (timerLeft === 0) return;
    timerRunning = true;
    document.getElementById('timerSet').style.opacity = '0.4';
    document.getElementById('timerSet').style.pointerEvents = 'none';
    document.getElementById('timerStartBtn').textContent = 'Pause';
    document.getElementById('timerStartBtn').style.background = 'linear-gradient(135deg,#f59e0b,#d97706)';
    document.getElementById('timerResetBtn').disabled = false;
    timerInterval = setInterval(() => {
      timerLeft--;
      timerRender();
      if (timerLeft <= 0) {
        clearInterval(timerInterval);
        timerRunning = false;
        timerDone();
      }
    }, 1000);
  } else {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timerStartBtn').textContent = 'Resume';
    document.getElementById('timerStartBtn').style.background = 'linear-gradient(135deg,#10b981,#059669)';
  }
  timerRender();
});

document.getElementById('timerResetBtn').addEventListener('click', () => {
  clearInterval(timerInterval);
  timerRunning = false; timerLeft = 0; timerTotal = 0;
  document.getElementById('timerStartBtn').textContent = 'Start';
  document.getElementById('timerStartBtn').style.background = '';
  document.getElementById('timerResetBtn').disabled = true;
  document.getElementById('timerSet').style.opacity = '1';
  document.getElementById('timerSet').style.pointerEvents = '';
  document.getElementById('th').value = '00';
  document.getElementById('tm').value = '00';
  document.getElementById('ts').value = '00';
  timerRender();
});

function timerDone() {
  const timerSound = new Audio('iphone_alarm.mp3'); // ← your file name here
  timerSound.volume = 0.8;
  timerSound.loop = false;
  timerSound.play().catch(() => {});
  document.getElementById('timerStartBtn').textContent = 'Start';
  document.getElementById('timerStartBtn').style.background = '';
  document.getElementById('timerSet').style.opacity = '1';
  document.getElementById('timerSet').style.pointerEvents = '';
  let flashes = 0;
  const flashInt = setInterval(() => {
    const fill = document.getElementById('timerRingFill');
    fill.style.stroke = flashes % 2 === 0 ? '#34d399' : '#ef4444';
    if (++flashes >= 8) { clearInterval(flashInt); fill.style.stroke = '#6366f1'; }
  }, 300);
}

document.querySelectorAll('.t-arrow').forEach(btn => {
  btn.addEventListener('click', () => {
    const field = btn.dataset.field;
    const dir   = btn.dataset.dir === 'down' ? -1 : 1;
    const input = document.getElementById(field);
    let val     = parseInt(input.value) || 0;
    const max   = field === 'th' ? 23 : 59;
    val = Math.min(max, Math.max(0, val + dir));
    input.value = String(val).padStart(2,'0');
  });
});

['th','tm','ts'].forEach(id => {
  document.getElementById(id).addEventListener('blur', function() {
    let v = parseInt(this.value) || 0;
    const max = id === 'th' ? 23 : 59;
    this.value = String(Math.min(max, Math.max(0, v))).padStart(2,'0');
  });
});

timerRender();

let alarms = JSON.parse(localStorage.getItem('alarms') || '[]');
let alarmCheckInterval = null;
let alarmAudio = null;

function saveAlarms() {
  localStorage.setItem('alarms', JSON.stringify(alarms));
}

function renderAlarms() {
  const el  = document.getElementById('alarmList');
  const DAY_NAMES = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  if (!alarms.length) {
    el.innerHTML = `<div style="text-align:center;color:var(--muted);padding:24px;font-size:14px">No alarms set</div>`;
    return;
  }
  el.innerHTML = alarms.map((a, i) => {
    const [h, m] = a.time.split(':').map(Number);
    const ampm   = h < 12 ? 'AM' : 'PM';
    const h12    = (h % 12 || 12);
    const daysStr= a.days.length
      ? a.days.map(d => DAY_NAMES[d]).join(' ')
      : 'Once';
    return `
    <div class="alarm-item ${a.on ? '' : 'off'}" data-i="${i}">
      <div style="flex:1">
        <div class="alarm-item-time">${String(h12).padStart(2,'0')}:${String(m).padStart(2,'0')} <span style="font-size:16px;color:var(--muted)">${ampm}</span></div>
        <div class="alarm-item-label">${a.label || 'Alarm'} · ${daysStr}</div>
      </div>
      <button class="alarm-toggle" data-toggle="${i}"></button>
      <button class="alarm-delete" data-delete="${i}">🗑</button>
    </div>`;
  }).join('');

  el.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = +btn.dataset.toggle;
      alarms[i].on = !alarms[i].on;
      saveAlarms(); renderAlarms();
    });
  });
  el.querySelectorAll('[data-delete]').forEach(btn => {
    btn.addEventListener('click', () => {
      alarms.splice(+btn.dataset.delete, 1);
      saveAlarms(); renderAlarms();
    });
  });
}

document.querySelectorAll('.day-btn').forEach(btn => {
  btn.addEventListener('click', () => btn.classList.toggle('on'));
});

document.getElementById('addAlarmBtn').addEventListener('click', () => {
  const time  = document.getElementById('alarmTimeInput').value;
  if (!time) return;
  const label = document.getElementById('alarmLabelInput').value.trim();
  const days  = [...document.querySelectorAll('.day-btn.on')].map(b => +b.dataset.day);
  alarms.push({ time, label, days, on: true });
  saveAlarms(); renderAlarms();
  document.getElementById('alarmTimeInput').value  = '';
  document.getElementById('alarmLabelInput').value = '';
  document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('on'));
});

function checkAlarms() {
  if (!alarms.length) return;
  const now  = new Date();
  const h    = now.getHours();
  const m    = now.getMinutes();
  const s    = now.getSeconds();
  const day  = now.getDay();
  if (s !== 0) return; 

  alarms.forEach(a => {
    if (!a.on) return;
    const [ah, am] = a.time.split(':').map(Number);
    if (ah !== h || am !== m) return;
    if (a.days.length && !a.days.includes(day)) return;
    ringAlarm(a);
    if (!a.days.length) { a.on = false; saveAlarms(); renderAlarms(); }
  });
}

function ringAlarm(a) {
  const overlay = document.getElementById('alarmRingOverlay');
  document.getElementById('alarmRingTime').textContent  = a.time;
  document.getElementById('alarmRingLabel').textContent = a.label || 'Alarm';
  overlay.classList.add('show');

alarmAudio = new Audio('alarm_clock.mp3'); 
alarmAudio.loop = true;                     
alarmAudio.volume = 0.8;                   
alarmAudio.play().catch(() => {});
}

document.getElementById('dismissAlarmBtn').addEventListener('click', () => {
  document.getElementById('alarmRingOverlay').classList.remove('show');
  if (alarmAudio) { alarmAudio.pause(); alarmAudio.currentTime = 0; alarmAudio = null; }
});

renderAlarms();
alarmCheckInterval = setInterval(checkAlarms, 1000);

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 2 + Math.random() * 20;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background: #6366f1;
      animation-duration:${8+Math.random()*12}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }
}

createParticles();
updateClock();
setInterval(updateClock, 1000);

fetchWeather();
setInterval(fetchWeather, 15 * 60 * 1000);