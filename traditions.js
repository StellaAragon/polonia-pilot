/* Family traditions are optional, device-local choices, not learning favourites. */
(() => {
 const src={
  christmas:'https://culture.pl/en/article/polish-christmas-eve-traditions',
  food:'https://culture.pl/en/article/the-12-dishes-of-polish-christmas',
  easter:'https://culture.pl/en/article/polish-easter-traditions',
  easterfood:'https://culture.pl/en/article/10-traditional-dishes-of-polish-easter',
  folk:'https://zpe.gov.pl/a/sztuka-ludowa-kalendarz-swiat---oprawa-plastyczna-wybranych-obrzedow-i-zwyczajow-ludowych/D1HtoZKxV',
  wedding:'https://culture.pl/en/article/a-foreigners-guide-to-polish-weddings',
  andrzejki:'https://culture.pl/en/article/predicting-your-future-husband-the-polish-tradition-of-andrzejki',
  unesco:'https://www.gov.pl/web/dyplomacja/obchody-wigilii-barborka-i-tradycje-pasterskie-na-liscie-niematerialnego-dziedzictwa-unesco',
  corpus:'https://hit.policja.gov.pl/hit/aktualnosci/219474%2CBoze-Cialo.html'
 };
 // id, Polish title, Russian title, Polish explanation, Russian explanation, source
 const sections=[
 ['Boże Narodzenie','Рождество',[
 ['wigilia','Wigilia','Сочельник','24 grudnia rodziny spotykają się przy uroczystej kolacji. Menu i zwyczaje zależą od domu i regionu.','24 декабря семьи собираются за праздничным ужином. Меню и обычаи различаются от семьи к семье.','christmas'],
 ['star','Pierwsza gwiazdka','Первая звезда','W niektórych domach kolację zaczyna się, gdy na niebie pojawi się pierwsza gwiazda.','В некоторых семьях ужин начинают после появления первой звезды.','christmas'],
 ['wafer','Dzielenie się opłatkiem','Облатка и пожелания','Przed wieczerzą bliscy dzielą się opłatkiem i składają sobie życzenia.','Перед ужином близкие делятся тонкой облаткой и обмениваются пожеланиями.','christmas'],
 ['empty','Dodatkowe nakrycie','Свободное место за столом','Na stole zostawia się dodatkowe nakrycie dla niespodziewanego gościa.','За столом оставляют прибор для неожиданного гостя.','christmas'],
 ['hay','Sianko pod obrusem','Сено под скатертью','Sianko przypomina o narodzeniu Jezusa w stajence.','Сено напоминает о рождении Иисуса в хлеву.','christmas'],
 ['twelve','Dwanaście potraw','Двенадцать блюд','Tradycyjna wieczerza jest często bezmięsna i składa się z dwunastu potraw, ale nie ma jednego obowiązkowego menu.','Ужин часто включает двенадцать блюд без мяса, но единого обязательного меню нет.','food'],
 ['carpscale','Łuska karpia','Чешуйка карпа','Niektórzy wkładają łuskę karpia do portfela na szczęście. To ludowy zwyczaj, nie nakaz religijny.','Некоторые кладут чешуйку карпа в кошелёк на удачу. Это народный обычай, а не религиозное правило.','christmas'],
 ['tree','Choinka','Рождественская ёлка','Rodzina ubiera choinkę, wiesza bombki i przygotowuje prezenty.','Семья украшает ёлку, вешает шары и готовит подарки.','christmas'],
 ['carols','Kolędowanie','Рождественские песни','Wspólne śpiewanie kolęd to sposób świętowania narodzin Jezusa.','Совместное пение колядок — один из способов праздновать Рождество.','christmas'],
 ['pasterka','Pasterka','Рождественская месса','W nocy z 24 na 25 grudnia wiele osób uczestniczy w uroczystej mszy zwanej pasterką.','В ночь с 24 на 25 декабря многие посещают рождественскую мессу, называемую пастеркой.','christmas'],
 ['advent','Adwent','Адвент','Adwent to okres przygotowania do Bożego Narodzenia. Niektórzy chodzą na roraty lub zapalają świece na wieńcu adwentowym.','Адвент — время подготовки к Рождеству. Некоторые посещают рораты или зажигают свечи на адвентском венке.','folk'],
 ['mikolaj','Mikołajki','День святого Николая','6 grudnia dzieci często otrzymują drobne upominki, czasem w bucie lub pod poduszką.','6 декабря дети часто получают небольшие подарки, иногда в обуви или под подушкой.',''],
 ['kings','Trzech Króli','Богоявление','6 stycznia obchodzone jest święto Objawienia Pańskiego. W wielu miejscowościach odbywają się orszaki Trzech Króli.','6 января отмечают Богоявление. Во многих городах проходят шествия Трёх королей.','']
 ]],
 ['Wielkanoc','Пасха',[
 ['palms','Niedziela Palmowa','Вербное воскресенье','Tydzień przed Wielkanocą w kościołach święci się palmy, często wykonane z gałązek i suszonych kwiatów.','За неделю до Пасхи в костёлах освящают пальмы из веточек и сухоцветов.','easter'],
 ['eggs','Pisanki','Писанки','Jajka maluje się, barwi i zdobi na święta. Wzory oraz techniki różnią się regionalnie.','Яйца красят и украшают к празднику. Узоры и техники отличаются по регионам.','easter'],
 ['basket','Święconka','Освящение пасхальной корзины','W Wielką Sobotę wiele rodzin zanosi do kościoła koszyk z jajkami, chlebem, solą i innymi pokarmami.','В Великую субботу многие несут в костёл корзинку с яйцами, хлебом, солью и другими продуктами.','easter'],
 ['breakfast','Śniadanie wielkanocne','Пасхальный завтрак','W niedzielę rodzina spotyka się przy świątecznym stole i dzieli się jajkiem.','В воскресенье семья собирается за праздничным столом и делится яйцом.','easter'],
 ['easterfood','Potrawy wielkanocne','Пасхальные блюда','Na stole często pojawiają się żurek, biała kiełbasa, jajka, mazurek i babka.','Часто подают журек, белую колбасу, яйца, мазурек и пасхальную бабку.','easterfood'],
 ['water','Śmigus-dyngus','Обливание водой','W Poniedziałek Wielkanocny ludzie żartobliwie oblewają się wodą. Dziś warto pamiętać o zgodzie innych.','В Пасхальный понедельник принято шутливо обливать друг друга водой, учитывая согласие окружающих.','easter']
 ]],
 ['Rok obrzędowy','Календарные обычаи',[
 ['fat','Tłusty czwartek','Жирный четверг','W ostatni czwartek przed Wielkim Postem popularne są pączki i faworki.','В последний четверг перед Великим постом едят пончики и хворост.','folk'],
 ['ash','Środa Popielcowa','Пепельная среда','W obrzędzie katolickim posypanie głowy popiołem przypomina o przemijaniu i rozpoczyna Wielki Post.','В католическом обряде посыпание головы пеплом напоминает о быстротечности жизни. Начинается Великий пост.','folk'],
 ['marzanna','Topienie Marzanny','Проводы зимы','Wiosną w niektórych miejscach przygotowuje się słomianą kukłę Marzanny jako symbol pożegnania zimy.','Весной в некоторых местностях делают соломенную Маржанну — символ прощания с зимой.','folk'],
 ['corpus','Boże Ciało','Праздник Тела Христова','W katolickiej tradycji odbywają się procesje do czterech ołtarzy, często z kwiatami i dekoracjami.','В католической традиции проходят процессии к четырём алтарям, часто с цветами и украшениями.','corpus'],
 ['sobotka','Noc Świętojańska','Иванова ночь','W czerwcu w tradycjach sobótkowych spotyka się ogniska, wianki i opowieści o kwiecie paproci.','В июне с обычаями Собутки связаны костры, венки и легенды о цветке папоротника.','folk'],
 ['harvest','Dożynki','Праздник урожая','Po żniwach dziękuje się za plony. Symbolem jest wieniec upleciony ze zbóż.','После жатвы благодарят за урожай. Символ праздника — венок из колосьев.','folk'],
 ['allsaints','Wszystkich Świętych','День всех святых','1 listopada wiele rodzin odwiedza cmentarze, przynosi kwiaty i zapala znicze.','1 ноября многие посещают кладбища, приносят цветы и зажигают лампады.','folk'],
 ['souls','Zaduszki','День поминовения умерших','2 listopada katolicy wspominają zmarłych. Zaduszki nie są tym samym co dawny obrzęd Dziadów.','2 ноября католики поминают умерших. Задушки отличаются от древнего обряда Дзяды.','folk'],
 ['andrzejki','Andrzejki','Анджейки','Wieczorem 29 listopada urządza się zabawy, na przykład wróżenie z wosku. Dziś to zwykle rozrywka.','Вечером 29 ноября устраивают забавы, например гадание на воске. Сегодня это обычно развлечение.','andrzejki']
 ]],
 ['Rodzina i regiony','Семья и регионы',[
 ['nameday','Imieniny','Именины','Niektórzy świętują dzień swojego imienia, zapraszają bliskich i przyjmują życzenia.','Некоторые отмечают день своего имени, приглашают близких и принимают поздравления.',''],
 ['bread','Chleb i sól','Хлеб и соль','Podczas niektórych wesel rodzice witają młodą parę chlebem i solą jako znakiem gościnności i pomyślności.','На некоторых свадьбах родители встречают молодожёнов хлебом и солью в знак гостеприимства и благополучия.','wedding'],
 ['wedding','Wesele','Свадебный праздник','Na weselu rodzina i przyjaciele spotykają się przy muzyce i tańcach. Oczepiny są jedną z tradycyjnych zabaw.','На свадьбе родственники и друзья встречаются за музыкой и танцами. Очепины — одна из традиционных свадебных забав.','wedding'],
 ['familyfood','Rodzinne przepisy','Семейные рецепты','Przepisy, wspólne gotowanie i opowieści przy stole mogą łączyć pokolenia.','Рецепты, совместное приготовление еды и рассказы за столом могут объединять поколения.',''],
 ['memory','Pamięć o przodkach','Память о предках','Niektóre rodziny zachowują fotografie, listy, dokumenty i wspomnienia przekazywane dzieciom.','Некоторые семьи хранят фотографии, письма, документы и воспоминания, передаваемые детям.',''],
 ['barborka','Barbórka','День шахтёров','4 grudnia społeczności górnicze świętują dzień św. Barbary. Tradycje górnicze wpisano na listę UNESCO 2 grudnia 2026 r.','4 декабря шахтёрские сообщества отмечают день святой Варвары. Шахтёрские традиции вошли в список ЮНЕСКО 2 декабря 2026 года.','unesco'],
 ['redyk','Redyk','Сезонный перегон овец','W tradycji pasterskiej stada wędrują sezonowo na pastwiska i z powrotem. Polski redyk objęto rozszerzeniem wpisu UNESCO dotyczącego transhumancji w 2026 r.','В пастушеской традиции стада сезонно перегоняют на пастбища и обратно. В 2026 году расширенная запись ЮНЕСКО о перегонном животноводстве охватила польский redyk.','unesco']
 ]]
 ];
 const dishes=[
 ['barszcz','Barszcz czerwony z uszkami','Красный борщ с ушками','Ugotuj wywar z buraków i podaj z małymi pierożkami z grzybami.','Приготовьте свекольный отвар и подайте с маленькими варениками с грибами.'],
 ['pierogi','Pierogi z kapustą i grzybami','Вареники с капустой и грибами','Farsz z kiszonej kapusty, grzybów i cebuli zamknij w cieście i ugotuj.','Начинку из квашеной капусты, грибов и лука заверните в тесто и отварите.'],
 ['karp','Karp smażony','Жареный карп','Porcje karpia oprósz mąką i usmaż na oleju.','Порции карпа обваляйте в муке и обжарьте на растительном масле.'],
 ['herring','Śledzie w oleju z cebulą','Сельдь в масле с луком','Kawałki śledzia przełóż cebulą i zalej olejem.','Кусочки сельди переложите луком и залейте маслом.'],
 ['ryba','Ryba po grecku','Рыба по-гречески','Rybę podaj z duszoną marchewką, cebulą, selerem i pomidorami.','Подайте рыбу с тушёной морковью, луком, сельдереем и томатами.'],
 ['golabki','Gołąbki z kaszą gryczaną i grzybami','Голубцы с гречкой и грибами','Ugotowaną kaszę z grzybami zawiń w liście kapusty i duś.','Гречку с грибами заверните в капустные листья и потушите.'],
 ['kapusta','Kapusta z grzybami','Капуста с грибами','Kiszoną kapustę duś z suszonymi grzybami i cebulą.','Квашеную капусту потушите с сушёными грибами и луком.'],
 ['kluski','Kluski z makiem','Лапша с маком','Ugotowane kluski wymieszaj z makiem, miodem i bakaliami.','Отварную лапшу смешайте с маком, мёдом, орехами и сухофруктами.'],
 ['salad','Sałatka jarzynowa','Овощной салат','Ugotowane warzywa, jajka, ogórki kiszone i groszek połącz z majonezem.','Варёные овощи, яйца, солёные огурцы и горошек соедините майонезом.'],
 ['mushroom','Wigilijna zupa grzybowa','Рождественский грибной суп','Ugotuj zupę z leśnych grzybów na wywarze warzywnym, podaj z makaronem.','Сварите суп из лесных грибов на овощном бульоне, подайте с лапшой.'],
 ['kompot','Kompot z suszu','Компот из сухофруктов','Suszone jabłka, gruszki i śliwki ugotuj z wodą, opcjonalnie z cynamonem.','Сушёные яблоки, груши и сливы сварите в воде, при желании добавьте корицу.'],
 ['makowiec','Makowiec','Маковый рулет','Ciasto drożdżowe zwiń z masą makową i upiecz.','Дрожжевое тесто сверните с маковой начинкой и испеките.']
 ].map(x=>[...x,'food']);
 const all=sections.flatMap(s=>s[2]).concat(dishes);
 const key='polonia.familyTraditions.v1';
 let selected=new Set();
 try{const data=JSON.parse(localStorage.getItem(key));if(Array.isArray(data))selected=new Set(data.filter(id=>all.some(x=>x[0]===id)))}catch{}
 const star=([id,pl,ru])=>'<button class="family-trad-star" type="button" data-trad-star="'+id+'" aria-pressed="'+selected.has(id)+'" aria-label="'+E((selected.has(id)?'Убрать из семейных традиций: ':'Отметить как семейную традицию: ')+ru)+'">'+(selected.has(id)?'★':'☆')+'</button>';
 const source=k=>src[k]?'<a class="encName" target="_blank" rel="noopener noreferrer" href="'+src[k]+'">Источник ↗</a>':'';
 const legacy=()=>list37(5,encItems[5][3],true);
 function row(x,old){
  const [id,pl,ru,p,r,ref]=x;
  const prev=old.find(a=>a[0]===pl);
  const extra=prev?'<details><summary>Рассказ и перевод</summary>'+[[prev[1],prev[2]],[prev[3],prev[4]]].map(([a,b])=>'<p lang="pl">'+E(a)+'</p><p class="mu">'+E(b)+'</p>').join('')+'<div class="bar41"><span>В мои темы для обучения</span>'+star43(register43(prev))+'</div></details>':'';
  return '<div class="family-trad-row" data-trad-row="'+id+'"><details><summary>'+ (prev?.[5]?'<span class="family-trad-thumb">'+prev[5]+'</span>':'')+'<span><b lang="pl">'+E(pl)+'</b><small>'+E(ru)+'</small></span></summary><div class="family-trad-body"><p lang="pl">'+E(p)+'</p><details><summary>Перевод</summary><p>'+E(r)+'</p></details><div class="bar41"><button type="button" data-trad-speak="'+id+'">▶ Послушать</button>'+source(ref)+'</div>'+extra+'</div></details>'+star(x)+'</div>';
 }
 let only=false;
 function summary(){
  const choices=all.filter(x=>selected.has(x[0]));
  return '<div class="family-trad-picked"><small>Выбрано: '+choices.length+'</small>'+ (choices.length?'<ul>'+choices.map(x=>'<li><span lang="pl">'+E(x[1])+'</span> · '+E(x[2])+'</li>').join('')+'</ul>':'<p class="mu">Пока ничего не выбрано. Это необязательно.</p>')+'</div>';
 }
 function panel(){
  const old=legacy(), used=new Set(all.map(x=>x[1]));
  return '<h1>Tradycje <small class="mu">· Традиции</small></h1><div class="c family-trad-intro"><b>Какие традиции есть в вашей семье?</b><p>Отметьте звёздочкой те обычаи, которые действительно есть или были в вашей семье. Можно ничего не выбирать. Отметки остаются в браузере на этом устройстве.</p><div class="bar41"><button type="button" data-trad-filter aria-pressed="'+only+'">'+(only?'Все традиции':'★ Мои традиции · '+selected.size)+'</button><button type="button" data-trad-profile>Моя страница →</button></div></div><div id="family-trad-list">'+sections.map(([pl,ru,items],i)=>{
   const visible=items.filter(x=>!only||selected.has(x[0]));
   const food=dishes.filter(x=>!only||selected.has(x[0]));
   if(!visible.length&&!(i===0&&food.length))return '';
   return '<details class="c family-trad-group" '+(i===0||only?'open':'')+'><summary><b lang="pl">'+pl+'</b><small>'+ru+' · '+(visible.length+(i===0?food.length:0))+'</small></summary>'+ (i===0?'<p class="mu">1 декабря 2026 года традиции сочельника Польши, Литвы и Украины внесены в список нематериального наследия ЮНЕСКО. '+source('unesco')+'</p>':'')+visible.map(x=>row(x,old)).join('')+(i===0&&food.length?'<details class="family-trad-food" '+(only?'open':'')+'><summary><b>Potrawy wigilijne · 12 блюд</b></summary><p class="mu">Пример меню, а не обязательный список. Короткие способы приготовления.</p>'+food.map(x=>row(x,[])).join('')+'</details>':'')+'</details>';
  }).join('')+(only?'':old.filter(a=>!used.has(a[0])).map(story37).join(''))+'</div><div class="bar41"><button type="button" data-kop="open" data-id="Święta">Беседы о праздниках →</button></div>';
 }
 const orig=W.encyclopedia;
 W.encyclopedia=(...a)=>encId===5?panel():orig(...a);
 const questions=[
 ['Czym się Pan/Pani zajmuje?','Кем вы работаете? Чем занимаетесь?','Pracuję jako… / Zajmuję się…'],
 ['Gdzie Pan/Pani dorastał(a)?','Где вы выросли? Что помните о детстве?','W dzieciństwie mieszkałem/mieszkałam…'],
 ['Co Pan/Pani wie o swoich przodkach?','Что вы знаете о родителях, бабушках, дедушках и польских предках?','Moi przodkowie…'],
 ['Jakie tradycje są w Pana/Pani rodzinie?','Какие традиции есть в вашей семье сейчас?','W mojej rodzinie…'],
 ['Jakie zwyczaje pamięta Pan/Pani z dzieciństwa?','Какие традиции родственников вы помните из детства?','Pamiętam, że w dzieciństwie…'],
 ['Jak obchodzono święta w Pana/Pani domu?','Как дома отмечали Рождество, Пасху и другие праздники?','W naszym domu…'],
 ['Jakie potrawy przygotowywano na święta?','Какие блюда готовили в вашей семье? Кто передал рецепты?','Na święta przygotowywaliśmy…'],
 ['Czy w rodzinie mówiło się po polsku?','Говорили ли в семье по-польски? Какие слова, песни или истории вы помните?','W mojej rodzinie…'],
 ['Jakie pamiątki rodzinne Pan/Pani zachował(a)?','Какие фотографии, письма или семейные истории сохранились?','W mojej rodzinie zachowały się…'],
 ['Dlaczego chce Pan/Pani poznawać polską kulturę?','Почему вам важно изучать польскую культуру?','Chcę poznawać polską kulturę, ponieważ…']
 ];
 function hints(){return '<details class="family-trad-hints"><summary><b>Вопросы-подсказки для рассказа</b></summary><p class="mu">Отвечайте только на то, что хотите рассказать. Если обычаи не сохранились, можно честно сказать об этом.</p>'+questions.map(([pl,ru,start],i)=>'<details class="family-trad-prompt"><summary>'+E(ru)+'</summary><p lang="pl">'+E(pl)+'</p><p class="mu" lang="pl">'+E(start)+'</p><button type="button" data-trad-question="'+i+'">▶ Вопрос</button><label><span class="mu">Ваш ответ на русском (необязательно)</span><textarea rows="2" data-trad-answer aria-label="'+E(ru)+'"></textarea></label><button type="button" data-trad-append>Добавить ответ в рассказ</button><span class="mu" role="status" data-trad-status></span></details>').join('')+'</details>'}
 const story=storyPage;
 storyPage=(...a)=>story(...a).replace('<button onclick="bioQuestions()">',hints()+'<button onclick="bioQuestions()">');
 const family=W.family47;
 W.family47=(...a)=>family(...a).replace('<details open class="c album47">','<details class="c family-trad-profile"><summary><b>★ Традиции моей семьи · '+selected.size+'</b></summary>'+summary()+'<p class="mu">Используйте список, чтобы вспомнить, как отмечали праздники и чему вас учили родные. Не нужно приписывать семье незнакомые обычаи.</p><button type="button" data-trad-open>Выбрать традиции →</button></details><details open class="c album47">');
 const styles=document.createElement('style');styles.textContent=`
 .family-trad-intro p{margin:.5em 0;font-size:.92em}.family-trad-group{margin:10px 0;padding:12px}.family-trad-group>summary,.family-trad-food>summary{cursor:pointer;padding:4px 0}.family-trad-group>summary small,.family-trad-row small{display:block;color:var(--mu,#707078);font-size:.78em;font-weight:400}.family-trad-row{display:grid;grid-template-columns:minmax(0,1fr) 44px;align-items:start;gap:4px;border-top:1px solid var(--ln);padding:7px 0}.family-trad-row>details>summary{display:flex;align-items:center;gap:9px;cursor:pointer;min-height:44px;overflow-wrap:anywhere}.family-trad-row>details>summary::-webkit-details-marker{display:none}.family-trad-row>details>summary:after{content:'›';margin-left:auto;color:var(--mu,#707078)}.family-trad-row>details[open]>summary:after{content:'⌄'}.family-trad-star{padding:0!important;min-width:44px;min-height:44px;font-size:29px!important;line-height:1;color:#bf1034;background:transparent!important;border:1px solid transparent!important}.family-trad-star[aria-pressed=true]{background:#f8e2e7!important;border-radius:12px}.family-trad-thumb{width:46px;height:46px;flex-shrink:0;overflow:hidden;border-radius:8px}.family-trad-thumb>span{width:100%;height:100%}.family-trad-body{padding:0 4px 8px;font-size:.94em}.family-trad-body p{margin:.5em 0}.family-trad-food{border-top:1px solid var(--ln);padding-top:10px}.family-trad-picked ul{padding-left:22px;font-size:.9em}.family-trad-hints,.family-trad-prompt{margin:8px 0;padding:8px 0;border-top:1px solid var(--ln)}.family-trad-prompt textarea{box-sizing:border-box;width:100%;max-width:100%;font-size:16px}.family-trad-prompt label{display:block;margin-top:6px}
 `;document.head.appendChild(styles);
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-trad-star')){
   const id=b.dataset.tradStar,next=new Set(selected);
   next.has(id)?next.delete(id):next.add(id);
   try{localStorage.setItem(key,JSON.stringify([...next]));selected=next}catch{toast('Не удалось сохранить отметку на устройстве');return}
   if(only){R(1);return}
   b.outerHTML=star(all.find(x=>x[0]===id));const f=document.querySelector('[data-trad-filter]');if(f)f.textContent='★ Мои традиции · '+selected.size;
  }else if(b.hasAttribute('data-trad-filter')){only=!only;R(1)}
  else if(b.hasAttribute('data-trad-open')){only=false;showEnc(5)}
  else if(b.hasAttribute('data-trad-profile')){go('family47')}
  else if(b.hasAttribute('data-trad-speak')){const x=all.find(x=>x[0]===b.dataset.tradSpeak);if(x)sp(x[1]+'. '+x[3])}
  else if(b.hasAttribute('data-trad-question'))sp(questions[+b.dataset.tradQuestion][0].replace('Pan/Pani','Pan lub Pani'));
  else if(b.hasAttribute('data-trad-append')){
   const box=b.closest('.family-trad-prompt'),input=box.querySelector('[data-trad-answer]'),status=box.querySelector('[data-trad-status]');
   const val=input.value.trim();if(!val){status.textContent='Сначала напишите свой ответ.';return}
   const target=document.getElementById('story-ru'),next=[target?.value.trim(),val].filter(Boolean).join('\n\n');
   storyInput('ru',next);if(target)target.value=next;input.value='';status.textContent='Добавлено в черновик рассказа.';
  }
 });
})();
