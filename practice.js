/* Oral practice based on reported topics. Never persist answers, audio or family details. */
(() => {
 const {read,save,norm,ext}=polMedia;
 const {questions,reports,checked}=POLONIA_KB;
 const state=q=>read('oral.'+q.id);
 const bank=questions.map(q=>{
  const base=MQ.concat(EQ).find(x=>x.id===q.id);
  return base?{...q,pl:base.pl,ru:base.ru,personal:true}:q
 });
 const lookup=id=>bank.find(q=>q.id===id);
 const chains=[['kom','grave','heart'],['gre','poem','san'],['nob','quo','tri'],['nob','lech','ship'],['dir','movies'],['king','fam','parts','kos','uprise','ind'],['nov','dziady'],['nov','adv','E5'],['M6','M7','boots'],['cities','wawel','legend'],['lech','pres']];
 const linked={tri:['potop','ogniem i mieczem'],dir:['ida','katyn','zimna wojna'],movies:['katyn','ida'],katyn:['katyn'],wars:['miasto 44'],wawel:['pan tadeusz'],poem:['pan tadeusz']};
 const filters={city:'',group:'',level:'',mode:'',query:'',topic:''};
 const reset=()=>Object.keys(filters).forEach(k=>filters[k]='');
 const groups=Object.fromEntries([...new Set(bank.map(q=>q.group))].map(x=>[x,x]));
 const select=(key,title,values)=>'<select aria-label="'+title+'" data-kfilter="'+key+'"><option value="">'+title+'</option>'+Object.entries(values).map(([v,s])=>'<option value="'+v+'" '+(filters[key]===v?'selected':'')+'>'+E(s)+'</option>').join('')+'</select>';
 function matches(q){
  const f=filters,s=state(q);
  return (!f.city||q.city.includes(f.city))&&(!f.group||f.group===q.group)&&(!f.level||q.level===f.level)&&(!f.topic||q.topic===f.topic)&&(!f.mode||s[f.mode])&&norm([q.pl,q.ru,q.short,q.more,q.hint,q.group,...q.city.map(c=>reports[c])].join(' ')).includes(norm(f.query))
 }
 const button=(op,id,label)=>'<button type="button" data-kop="'+op+'" data-id="'+id+'">'+E(label)+'</button>';
 function answer(q){
  const fs=KINO.filter(f=>linked[q.id]?.includes(norm(f.title)));
  return '<p lang="pl"><b>'+E(q.short)+'</b></p><p lang="pl">'+E(q.more)+'</p><p>'+E(q.hint)+'</p>'+
    (q.variant?'<details><summary>Другой вариант вопроса</summary><p lang="pl">'+E(q.variant)+'</p></details>':'')+
    '<div class="bar41">'+(q.related?.some(id=>QBY(id))?button('quiz',q.id,'Тест по теме'):'')+(q.topic?'<button data-history="'+q.topic+'">Historia →</button>':'')+fs.map(f=>button('film',f.id,f.title+' →')).join('')+(q.group==='Muzyka'?button('music','','Muzyka →'):'')+'</div>'+
    (q.sources.length?'<small>К ответу · '+q.sources.map(u=>ext(u,new URL(u).hostname.replace(/^www\./,''))).join(' · ')+'</small>':'')
 }
 function card(q){
  const s=state(q);
  return '<details class="c pol-card" data-kcard="'+q.id+'"><summary><small>'+E(q.group)+' · '+q.level+(s.weak?' · Повторить':s.good?' · Закреплено':'')+'</small><b lang="pl">'+E(q.pl)+'</b></summary><p>'+E(q.ru)+'</p><div class="bar41">'+button('play',q.id,'Послушать')+button('fav',q.id,s.fav?'★ В избранном':'☆ В избранное')+button('start',q.id,'Ответить →')+'</div>'+answer(q)+'<small>'+(q.reportedAs==='pytanie'?'Вопрос в пересказе':'Практика по теме отчёта')+' · '+q.city.map(c=>reports[c]).join(' / ')+'</small></details>'
 }
 function refresh(){
  const el=document.querySelector('#oralList');if(!el)return;
  const list=bank.filter(matches);
  el.innerHTML=list.map(card).join('')||'<p>Нет вопросов. Измените фильтры.</p>';
  document.querySelector('#oralCount').textContent='Вопросов · '+list.length;
  document.querySelector('[data-kop="session"]').disabled=!list.length
 }
 SUBT.knowledge=SUBT.interview='learn';
 W.knowledge=()=>'<h1>Rozmowa z konsulem</h1><p class="mu">Темы из двух рассказов участников. Вопросы и уточнения составлены для тренировки. Даты и результаты встреч не указаны.</p>'+
 '<input class="pol-filter" type="search" placeholder="Поиск по словам · PL / RU" aria-label="Поиск" data-kfilter="query" value="'+E(filters.query)+'"><div class="pol-row">'+select('city','Оба города',reports)+select('group','Все темы',groups)+select('level','Уровень',{A2:'A2',B1:'B1'})+select('mode','Все вопросы',{fav:'★ Избранное',weak:'Повторить',good:'Закреплено'})+'</div><div class="bar41"><span id="oralCount" aria-live="polite"></span>'+button('reset','',filters.topic?'Все периоды':'Сбросить')+'</div><button class="p" data-kop="session">Собеседование по подборке</button><div id="oralList"></div>';
 let run;
 const spoken=q=>q.variant&&state(q).attempts%2?q.variant:q.pl;
 const current=()=>run.list[run.pos];
 function start(list){
  if(!list.length)return;
  run={list,pos:0,weak:[],good:0};
  go('interview')
 }
 W.interview=()=>{
  if(!run)return '<h1>Rozmowa</h1>'+button('open','','К вопросам');
  const q=current();
  if(!q)return '<h1>Итоги самопроверки</h1><div class="c">Уверенных ответов · '+run.good+' из '+run.list.length+'<p>Повторить · '+run.weak.length+'</p>'+(run.weak.length?button('repeat','','Пройти трудные вопросы'):'')+'</div>'+button('open','','К вопросам');
  return '<h1>Rozmowa</h1><div class="c pol-card"><small>'+E(q.group)+' · '+(run.pos+1)+' / '+run.list.length+'</small><h2 lang="pl">'+E(spoken(q))+'</h2><div class="bar41">'+button('say','','Послушать')+'</div><details><summary>Перевод вопроса</summary><p>'+E(q.ru)+'</p></details><p class="mu">Ответьте вслух или запишите ответ для себя. Текст не сохраняется.</p><textarea rows="3" lang="pl" autocomplete="off" aria-label="Ответ на польском"></textarea><details><summary>'+(q.personal?'Как построить ответ':'Сверить ответ')+'</summary>'+answer(q)+'</details><p>Как вы оцениваете свой ответ?</p><div class="bar41">'+button('weak','','Повторить')+button('good','','Ответил уверенно →')+'</div></div>'
 };
 function track(q,good){
  if(!q)return;
  const s=state(q);
  save('oral.'+q.id,{weak:!good,good,attempts:(s.attempts||0)+1});
  if(good)run.good++;else run.weak.push(q);
  run.pos++;R()
 }
 function follow(q){
  const ids=chains.filter(c=>c.includes(q.id)).flatMap(c=>c.slice(c.indexOf(q.id)+1));
  return [q,...[...new Set(ids)].map(lookup).filter(x=>!filters.city||x.city.includes(filters.city))]
 }
 function discuss(f){
  const base={group:f.title,sources:[],topic:f.topic,personal:true};
  const q={...base,id:'film-'+f.id,pl:'O czym opowiada „'+f.title+'”?',ru:'О чём это произведение?',short:f.pl,more:'Która scena najlepiej to pokazuje?',hint:f.ru};
  const satire=f.genres.includes('C'),doc=f.genres.includes('D');
  const second={...base,id:q.id+'-context',pl:satire?'Co zostało wyolbrzymione i dlaczego?':doc?'Jakie źródła pokazano w filmie?':f.topic?'Co jest faktem historycznym, a co fikcją?':'Co robi główny bohater i dlaczego?',ru:satire?'Что преувеличено и зачем?':doc?'Какие источники показаны в фильме?':f.topic?'Где исторический факт, а где вымысел?':'Что и почему делает главный герой?',short:'Moim zdaniem…',more:'Na przykład…',hint:'Приведите пример из увиденного.'};
  start([q,second,...bank.filter(x=>linked[x.id]?.includes(norm(f.title))||(f.topic&&x.topic===f.topic)).slice(0,2)])
 }
 document.addEventListener('input',e=>{
  const k=e.target.dataset.kfilter;if(!k)return;
  filters[k]=e.target.value;refresh()
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const {kop,id,discuss:movie}=b.dataset;
  if(movie)return discuss(KINO.find(f=>f.id===movie));
  if(!kop)return;
  const q=lookup(id);
  switch(kop){
   case 'open':reset();filters.topic=id||'';if(id in groups){filters.group=id;filters.topic=''}go('knowledge');break;
   case 'reset':reset();R(1);break;
   case 'play':sp(q.pl);break;
   case 'say':sp(spoken(current()));break;
   case 'fav':if(save('oral.'+id,{fav:!state(q).fav})){if(filters.mode==='fav')refresh();else b.textContent=state(q).fav?'★ В избранном':'☆ В избранное'}break;
   case 'start':start(follow(q));break;
   case 'session':start(bank.filter(matches).sort((a,b)=>Number(!!state(b).weak)-Number(!!state(a).weak)));break;
   case 'weak':case 'good':track(current(),kop==='good');break;
   case 'repeat':start(run.weak);break;
   case 'quiz':runQuiz(q.related.map(id=>QBY(id)).filter(Boolean),'По теме · '+q.group,'drill');break;
   case 'music':go('music');break;
   case 'film':polMedia.clear();go('watch51');const el=document.querySelector('[data-film="'+id+'"]');if(el){el.open=true;el.scrollIntoView()}break
  }
 });
 for(const [key,id] of Object.entries({ex:'',tests45:'',say:'',music:'Muzyka',family47:'Rodzina',lessons45:''})){
  const old=W[key];if(!old)continue;
  W[key]=(...a)=>{
   const html=old(...a);
   if(key==='ex'&&(S.ex.cur||ui.exr))return html;
   return html.replace('</h1>','</h1><div class="bar41">'+button('open',id,'Вопросы собеседования →')+'</div>')
  }
 }
 const render=R;
 R=function(...a){
  const result=render(...a);
  if(tab==='knowledge')refresh();
  document.querySelectorAll('.moreStory[data-topic]').forEach(c=>{
   if(bank.some(q=>q.topic===c.dataset.topic)&&!c.querySelector('[data-kop]'))
    c.insertAdjacentHTML('beforeend','<div class="bar41">'+button('open',c.dataset.topic,'Вопросы собеседования →')+'</div>')
  });
  return result
 }
})();
