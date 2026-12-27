/* Player is created only on request. This module never reads the personal album. */
(() => {
 const films=window.KINO, videos=window.HISTORIA_VIDEO;
 const prefix='polonia.media.v1.';
 function read(key){
  try{return JSON.parse(localStorage.getItem(prefix+key))||{}}catch{return {}}
 }
 function save(key,changes){
  try{localStorage.setItem(prefix+key,JSON.stringify({...read(key),...changes}));return true}
  catch{toast('Не удалось сохранить отметку на этом устройстве.');return false}
 }
 const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[^a-zа-яё0-9]+/gi,' ').trim();
 const ext=(url,title)=>'<a href="'+E(url)+'" target="_blank" rel="noopener noreferrer">'+E(title)+' ↗</a>';
 const tick=(id,key,label)=>'<label class="pol-check"><input type="checkbox" data-store="'+id+'" data-field="'+key+'" '+(read(id)[key]?'checked':'')+'>'+label+'</label>';
 const time=n=>[Math.floor(n/3600)||null,Math.floor(n/60)%60,n%60].filter(v=>v!==null).map((v,i)=>i?String(v).padStart(2,'0'):v).join(':');
 const player=(v,kind='')=>`<article><b>${kind?kind+' · ':''}${E(v.title)}</b><small>${E(v.channel)} · ${time(v.seconds)}</small>
 ${v.description?'<p>'+E(v.description)+'</p>':''}<div class="bar41"><button type="button" data-video="${v.id}" aria-expanded="false">▶ Смотреть</button>${ext(v.url,'YouTube')}</div><div class="screen41"></div>
 ${tick(v.id,'seen',kind?kind+' · просмотрено':'Просмотрено')}</article>`;
 function stop(root=document){
  root.querySelectorAll('[data-video][aria-expanded=true]').forEach(el=>{
   el.parentElement.nextElementSibling.replaceChildren();
   el.textContent='▶ Смотреть';el.setAttribute('aria-expanded','false')
  })
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest?.('[data-video]');
  if(!el)return;
  const close=el.getAttribute('aria-expanded')==='true';
  stop(); if(close)return;
  stopVoice52();stop41();if(playing)playing.pause();
  const f=document.createElement('iframe');
  f.title=el.closest('article').querySelector('b').textContent;
  f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
  f.referrerPolicy='strict-origin-when-cross-origin';
  f.src='https://www.youtube-nocookie.com/embed/'+el.dataset.video+'?autoplay=1&playsinline=1&rel=0';
  el.textContent='■ Закрыть';el.setAttribute('aria-expanded','true');
  el.parentElement.nextElementSibling.append(f)
 });
 document.addEventListener('toggle',e=>{if(e.target.matches('details:not([open])'))stop(e.target)},true);
 const stopMusic=stop41;
 stop41=()=>{stop();stopMusic()};
 const speech=sp;
 sp=function(...args){stop();return speech(...args)};
 const topic=card=>{
  const b=card.querySelector('summary b'),date=b.querySelector('small');
  const n=parseInt(b.textContent);
  return String(n)+(date&&[1385,1569,1918,1939,1989].includes(n)?'e':'')
 };
 const old=window.filter37;
 window.filter37=el=>{
  const cards=[...document.querySelectorAll('.rulers40 .moreStory')];
  if(!cards.length)return old(el);
  const q=norm(el.value);
  let n=0;
  cards.forEach(c=>{c.hidden=!norm(c.dataset.original+' '+(c.querySelector('.pol-media')?.textContent||'')).includes(q);if(c.hidden)stop(c);else n++});
  el.nextElementSibling.textContent=n?'Рассказов · '+n:'Ничего не найдено'
 };
 function enhance(){
  document.querySelectorAll('.rulers40 .moreStory:not([data-topic])').forEach(card=>{
   const k=topic(card);card.dataset.topic=k;card.dataset.original=card.textContent;
   const vs=videos.filter(v=>v.topic===k),fs=films.filter(f=>f.topic===k);
   if(vs.length)card.insertAdjacentHTML('beforeend','<section class="pol-media"><h3>Видеоматериалы / <span lang="pl">Materiały wideo</span></h3>'+vs.map(v=>player(v)).join('')+'</section>');
   if(fs.length)card.insertAdjacentHTML('beforeend','<div class="bar41"><button data-films="'+k+'">Kino · По теме ('+fs.length+')</button></div>')
  })
 }
 const render=R;
 R=function(...a){const r=render(...a);enhance();return r};
 const genres={F:'Filmy',S:'Seriale',A:'Bajki i animacje',K:'Filmy historyczne',D:'Filmy dokumentalne',C:'Komedie',T:'Programy telewizyjne',L:'Klasyka polskiego kina'};
 const filters={genre:'',level:'',list:'',q:'',topic:''};
 const opts=(k,obj,title)=>'<select aria-label="'+title+'" data-filter="'+k+'"><option value="">'+title+'</option>'+Object.entries(obj).map(([key,v])=>'<option value="'+key+'" '+(filters[k]===key?'selected':'')+'>'+v+'</option>').join('')+'</select>';
 const series=f=>f.genres.some(x=>'AST'.includes(x));
 const progress=(f,state)=>['season','episode'].map((field,i)=>`<label>${i?'Серия':'Сезон'}<input data-store="${f.id}" data-field="${field}" type="number" inputmode="numeric" min="1" max="9999" value="${Number(state[field])||''}"></label>`).join('');
 function card(f){
  const state=read(f.id),serial=series(f),audio=f.cast==='bez dialogów',provider=f.url?new URL(f.url).hostname.replace(/^www\./,''):'';
  const sub=x=>x===true?'есть':'уточнить';
  const access=provider.includes('netflix')?'Подписка Netflix':provider.includes('youtube')?'Канал студии':provider.includes('canalplus')?'Проверьте пакет CANAL+ и наличие записи':'Возможны вход или оплата';
  return `<details class="c pol-card" data-film="${f.id}"><summary><b lang="pl">${E(f.title)}</b>
  <small>${f.year} · ${f.level}${audio?' · без диалогов':''} · ${genres[f.genres[0]]}<span data-status></span></small></summary>
  <p lang="pl">${E(f.pl)}</p><p>${E(f.ru)}</p>
  <small>${f.genres.map(g=>genres[g]).join(' · ')} ${f.era?'<br>'+E(f.era):''}
  ${f.minutes?' · ≈ '+f.minutes+' мин'+(serial?' за выпуск':''):''}
  ${f.director?'<br>Режиссура · '+E(f.director):''}${f.cast&&!audio?'<br>В кадре или за кадром · '+E(f.cast):''}
  <br>Возраст · ${f.age||'уточнить'} · Субтитры PL · ${sub(f.subPL)} / RU · ${sub(f.subRU)}</small>
  <div class="bar41">${f.url?ext(f.url,(provider.includes('youtube')?'Oglądaj / Смотреть выпуск':'Oglądaj / Смотреть')+' · '+provider):ext(f.search,'Поиск в TVP VOD')+' · Показ не подтверждён'}</div>
  ${f.url?'<small>'+access+'. Доступ, дорожки и возрастная маркировка зависят от страны.'+(f.limited?' В регионе проверки показ недоступен.':'')+'</small>':''}
  ${f.clip?'<div class="pol-media">'+player(f.clip,f.clipKind)+'</div>':''}
  ${serial?'<p>Где остановились</p><div class="pol-row">'+progress(f,state)+'</div>':''}
  <div class="bar41">${tick(f.id,'fav','★ Избранное')}${tick(f.id,'seen',serial?'Просмотрено целиком':'Просмотрено')}</div>
  <div class="bar41">${f.topic?'<button data-history="'+f.topic+'">Historia →</button>':''}<button data-discuss="${f.id}">Обсудить с консулом</button></div>
  <details><summary>Практика польского</summary>${f.lesson?'<p>'+E(f.lesson)+'</p>':''}<p lang="pl">${audio?'Co robi bohater? Nazwij trzy czynności.':f.genres.includes('D')?'Kto opowiada o wydarzeniach? Co potwierdza te słowa?':f.genres.includes('C')?'Co jest tu przesadą? Dlaczego ta scena śmieszy?':'Kto podejmuje ważną decyzję i dlaczego?'}</p><p>${f.genres.includes('D')?'Отделите слова очевидца от выводов режиссёра.':f.genres.includes('C')?'Сатира преувеличивает. Найдите пример и объясните шутку.':f.topic?'Сверьте эпоху и события с Historia. Диалоги и судьбы героев могут быть вымышленными.':'Перескажите один эпизод своими словами.'}</p></details></details>`
 }
 function apply(){
  let n=0;
  document.querySelectorAll('details[data-film]').forEach(el=>{
   const f=films.find(x=>x.id===el.dataset.film),s=read(f.id);
   el.querySelector('[data-status]').textContent=(s.fav?' ★':'')+(s.seen?' ✓':'')+(s.episode?' · '+(s.season||1)+'×'+s.episode:'');
   el.hidden=!!((filters.genre&&!f.genres.includes(filters.genre))||(filters.level&&f.level!==filters.level)||(filters.list&&(filters.list==='new'?s.seen:!s[filters.list]))||(filters.topic&&filters.topic!==f.topic)||!norm([f.title,f.pl,f.ru,f.director,f.cast,f.era,f.alias].join(' ')).includes(norm(filters.q)));
   if(el.hidden)stop(el);else n++
  });
  const label=document.getElementById('pol-count');if(label)label.textContent='В подборке · '+n
 }
 function clear(){Object.keys(filters).forEach(k=>filters[k]='')}
 W.watch51=()=>page51('Kino i telewizja',`<input class="pol-filter" type="search" data-filter="q" placeholder="Фильм, актёр или тема" aria-label="Поиск кино" value="${E(filters.q)}">
  <div class="pol-row">${opts('genre',genres,'Все жанры')}${opts('level',Object.fromEntries(['A1','A2','B1','B2','C1','C2'].map(a=>[a,a])),'Все уровни')}${opts('list',{fav:'★ Избранное',seen:'Просмотрено',new:'Ещё не смотрел'},'Все записи')}<button data-reset>Сбросить фильтры</button></div>
  <p class="mu"><span id="pol-count" aria-live="polite"></span> · ${filters.topic?'По теме Historia · ':''}Уровни ориентировочные</p>${films.map(card).join('')}`);
 const rr=R;R=function(...args){const result=rr(...args);if(tab==='watch51')apply();return result};
 document.addEventListener('input',e=>{const k=e.target.dataset.filter;if(k){filters[k]=e.target.value;apply()}});
 document.addEventListener('change',e=>{
  const el=e.target,{store,field}=el.dataset;if(!store)return;
  if(!el.checkValidity()){el.reportValidity();return}
  if(!save(store,{[field]:el.type==='checkbox'?el.checked:Number(el.value)||null})){if(el.type==='checkbox')el.checked=!el.checked;return}
  apply()
 });
 function history(k){
  showEnc(8);
  const card=document.querySelector('.rulers40 [data-topic="'+k+'"]');
  if(card){card.open=true;card.scrollIntoView()}
 }
 document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.hasAttribute('data-reset')){clear();R(1)}
  if(t.dataset.films){clear();filters.topic=t.dataset.films;go('watch51')}
  if(t.dataset.history)history(t.dataset.history);
  if(t.getAttribute('onclick')?.includes('watch51'))clear()
 },true);
 window.polMedia={read,save,ext,norm,history,clear};
})();
