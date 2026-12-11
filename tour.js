const scenes = [
  ['dashboard','Guardian dashboard','Start with the shield.','Open the dashboard and switch on Master Shield. Check the module list to see which protections still need setup.','Master Shield','Check module status'],
  ['launcher','Child launcher','Choose their apps.','Pick the apps your child can open. Turn on Child Launcher to give them a home screen with those choices.','Choose allowed apps','Turn on Child Launcher'],
  ['web','Web filter','Check a site before it opens.','Start the web filter and allow the local VPN connection. Use the domain checker to see whether a site is covered.','Start filter','Check domain'],
  ['dashboard','In-app protection','Look out for unsafe posts.','Enable the accessibility shield in Android settings. As your child scrolls supported apps, MINOR checks for explicit content and can cover it and leave the post.','Enable accessibility','Review the protection feed'],
  ['eye','Eye Care','Give the screen some space.','Start Eye Care and allow camera access. When the phone looks closer than 30 cm, a reminder asks your child to move it back.','Start Eye Care','Move the phone back'],
  ['ear','Ear Care','Keep the volume in check.','Choose a headphone volume ceiling and a listening break interval. Turn on automatic lowering to bring loud audio back to your limit.','Set volume ceiling','Set break reminder'],
  ['time','Screen time','Make time for a break.','Set a daily allowance or choose a limit for one app. MINOR tracks use and steps in when the time runs out.','Set daily allowance','Choose an app limit'],
  ['security','Guardian security','Keep settings in your hands.','Use a guardian PIN to protect your controls. Open Security to review wrong-PIN attempts and see whether device protection is active.','Use a guardian PIN','Review security status']
];
const $ = id => document.getElementById(id);
const label = n => String(n + 1).padStart(2, '0');
const stars = document.querySelector('.stars');
for (let n = 1; n <= 95; n++) {
  const dot = document.createElement('i');
  const size = n % 11 === 0 ? 2 : 1;
  dot.style.cssText = 'left:'+((n*137.51)%100)+'%;top:'+((n*n*1.77)%100)+'%;width:'+size+'px;height:'+size+'px;opacity:'+(0.17+n%5/9)+';animation-delay:-'+n%6+'s';
  stars.append(dot);
}
function picture(scene) {
  const img = document.createElement('img');
  img.src = 'screens/'+scene[0]+'.png';
  img.alt = scene[0]==='dashboard' ? 'MINOR Guardian Dashboard on Android' : scene[1]+' on Android';
  return img;
}
function steps(scene) {
  const group = document.createElement('div');
  group.className = 'steps';
  for (const cue of scene.slice(4)) {
    const item = document.createElement('span');
    item.textContent = cue;
    group.append(item);
  }
  return group;
}
scenes.forEach((scene,n) => {
  const chapter = document.createElement('article');
  chapter.className = 'chapter';
  chapter.innerHTML = '<small>'+label(n)+' / '+scene[1].toUpperCase()+'</small><h3>'+scene[2]+'</h3><p>'+scene[3]+'</p>';
  chapter.append(steps(scene));
  $('chapters').append(chapter);
});
let active = -1;
function syncStage() {
  const chapters = [...document.querySelectorAll('.chapter')];
  const anchor = innerHeight*(innerWidth <= 760 ? .78 : .5);
  let n = 0;
  chapters.forEach((chapter,index) => {
    if (chapter.getBoundingClientRect().top <= anchor) n = index;
  });
  const box = chapters[n].getBoundingClientRect();
  const progress = Math.max(0,Math.min(1,(anchor-box.top)/box.height));
  $('fill').style.transform = 'scaleX('+progress+')';
  const cue = scenes[n][progress < .5 ? 4 : 5];
  if ($('cue').textContent !== cue) $('cue').textContent = cue;
  if (active === n) return;
  active = n;
  const photo = picture(scenes[n]);
  photo.className = 'enter';
  $('screen').replaceChildren(photo);
  $('credit').textContent = label(n)+' / 08  ·  '+scenes[n][1];
}
let scheduled = false;
function requestSync() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => { scheduled = false; syncStage(); });
}
addEventListener('scroll',requestSync,{passive:true});
addEventListener('resize',requestSync);
syncStage();

const film = $('film');
const sceneSeconds = 7;
function filmScene() {
  return Math.min(scenes.length - 1, Math.floor(film.currentTime / sceneSeconds));
}
function updatePlayer() {
  const index = filmScene();
  $('counter').textContent = label(index) + ' / 08';
  $('prev').disabled = index === 0;
  $('next').disabled = index === scenes.length - 1;
}
$('play').onclick = () => {
  $('movie').showModal();
  film.currentTime = 0;
  updatePlayer();
  film.play().catch(() => { /* The native play button remains available. */ });
};
$('close').onclick = () => {
  film.pause();
  $('movie').close();
};
$('movie').onclose = () => film.pause();
film.addEventListener('timeupdate', updatePlayer);
$('prev').onclick = () => { film.currentTime = Math.max(0, filmScene()-1) * sceneSeconds; };
$('next').onclick = () => { film.currentTime = Math.min(scenes.length-1, filmScene()+1) * sceneSeconds; };
