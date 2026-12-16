// The selected DVD and the current screen are the two main states.
let activeDVD = null;
let view = 'idle';
const screen = document.querySelector('#screen');
const shelf = document.querySelector('#shelf');
const eject = document.querySelector('#eject');
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(text, action) {
  const node = element('button', text);
  node.addEventListener('click', action);
  return node;
}
function image(project, className) {
  const node = element('img', '', className);
  node.src = project.image;
  node.alt = className ? project.title : '';
  return node;
}
// Update the television and player whenever the state changes.
function render() {
  const content = element('div', '', view === 'idle' ? 'idle' : 'content');
  if (view === 'about') {
    content.append(element('small','ARTIST PROFILE'), element('h2',profile.name), element('p',profile.bio));
    if (profile.email) { const link = element('a',profile.email); link.href = 'mailto:' + profile.email; content.append(link); }
    content.append(button('Back', () => changeView(activeDVD ? 'menu' : 'idle')));
  } else if (!activeDVD) {
    content.append(element('small','AV / DVD'),element('div','◎','disc-icon'),element('h2','NO DISC'),element('p','Select a DVD from the collection below.'));
  } else {
    content.append(element('small','DISC '+activeDVD.id+' / '+activeDVD.category),element('h2',activeDVD.title));
    if (view === 'play') {
      if (activeDVD.image) content.append(image(activeDVD,'artwork'));
      content.append(element('p',activeDVD.description),button('DVD menu',()=>changeView('menu')));
    } else content.append(button('▶ Play project',()=>changeView('play')));
  }
  screen.replaceChildren(content);
  document.querySelector('#display').textContent = activeDVD ? 'DISC '+activeDVD.id : 'NO DISC';
  eject.disabled = !activeDVD;
  shelf.querySelectorAll('button').forEach((node,i)=>node.setAttribute('aria-pressed',String(projects[i]===activeDVD)));
}
function changeView(next) { view = next; render(); }
// Build one DVD case for each entry in projects.js.
projects.forEach(project => {
  const cover = button('',()=>{ activeDVD=project; changeView('menu'); screen.scrollIntoView({block:'nearest'}); });
  cover.className='case'; cover.style.setProperty('--cover',project.color);
  const art=element('span',project.image?'':'◎','cover-art');
  if(project.image) art.append(image(project));
  cover.append(element('small','ARCHIVE / '+project.id),art,element('strong',project.title),element('small',project.category),element('span','DVD VIDEO','dvd-label'));
  shelf.append(cover);
});
eject.addEventListener('click',()=>{activeDVD=null;changeView('idle');});
document.querySelector('#about').addEventListener('click',()=>{changeView('about');screen.scrollIntoView({block:'nearest'});});
document.querySelector('#brand').addEventListener('click',()=>changeView(activeDVD?'menu':'idle'));
render();
