function unleafCatalog(){const norm=x=>x.toLowerCase().replace(/[^가-힣a-z0-9]/g,'');const compassEditorialSummaries={"모래의 여자":"곤충을 채집하러 떠난 남자가 모래 구덩이 속 집에 갇혀 한 여자와 모래를 퍼내며 살아간다. 반복되는 노동과 기묘한 상황을 통해 자유와 인간의 존재를 탐구한다.","타타르인의 사막":"젊은 장교가 외딴 요새에 부임해 언젠가 찾아올 전투를 기다린다. 절제된 서술과 황량한 풍경을 통해 기다림과 흘러가는 시간의 의미를 묻는다.","페드로 파라모":"아버지를 찾아 코말라에 도착한 후안 프레시아도는 마을에 얽힌 여러 목소리를 만난다. 파편적인 서술과 현실과 환상의 교차를 통해 기억과 죽음, 권력을 그린다.","찻잔 속 물리학":"차 한 잔과 일상에서 만나는 현상을 통해 물리 법칙을 설명한다. 친숙한 사례를 활용해 과학적 사고와 자연의 원리를 연결하는 교양 과학책이다."};const all=[...books.map(b=>b.isbn?{t:b.t,a:b.a,c:b.c,desc:compassEditorialSummaries[b.t]||b.desc,tags:b.tags,moods:b.moods,len:b.len,genres:b.genres,features:b.features,originalYear:b.originalYear,cautions:b.cautions}:b),...(typeof compassCatalog==='undefined'?[]:compassCatalog)];const unique=[...new Map(all.map(b=>[norm(b.t),b])).values()];return {norm,unique};}
function unleafLibraryGenres(b){const genreRules={"고전문학":"고전|19세기|18세기|17세기","현대문학":"현대문학|현대소설","추리·미스터리":"추리|미스터리|수사|탐정","스릴러·범죄":"스릴러|범죄|살인|암살","SF":"SF|과학소설|우주|로봇|디스토피아","판타지":"판타지|마법|환상소설","로맨스":"로맨스|연애소설|연인의 사랑","역사소설":"역사소설|식민지 시대|전쟁을 배경","성장소설":"성장소설|성장기|성장 과정","호러·괴기":"호러|공포소설|괴기|유령","에세이":"에세이|수필","인문·철학":"철학서|인문서|철학 에세이|비문학.*철학","과학·기술":"과학책|물리학|과학 교양|과학 에세이","역사·사회":"역사서|사회과학|르포|역사 에세이"},classicTitles=new Set(["제인 에어","이방인","백야","외투","거장과 마르가리타","아버지와 아들","안개","설국","달과 6펜스","오만과 편견","죄와 벌","카라마조프가의 형제들","위대한 개츠비","변신","1984","동물농장","타타르인의 사막","페드로 파라모","모래의 여자","스토너","보이지 않는 도시들","눈먼 자들의 도시","인간 실격","마음","나는 고양이로소이다","폭풍의 언덕","데미안","수레바퀴 아래서","노인과 바다","햄릿","돈키호테","전쟁과 평화","안나 카레니나","부활","고라","판","돔 카즈무후"]);const genres=b=>{if(Array.isArray(b.genres))return b.genres;const source=[b.desc,b.plot,b.style,b.t].filter(Boolean).join(' ');const found=Object.keys(genreRules).filter(k=>new RegExp(genreRules[k],'i').test(source));if(b.t==='죽음의 수용소에서')found.push('인문·철학');if(b.t==='찻잔 속 물리학')found.push('과학·기술');if(classicTitles.has(b.t))found.push('고전문학');else if(!found.some(x=>['에세이','인문·철학','과학·기술','역사·사회'].includes(x)))found.push('현대문학');return [...new Set(found)]};const genreAliases={"에세이":"에세이·산문","현대문학":"순수문학","고전문학":"순수문학"};const genreExtra={"실험소설":"실험소설|실험적 서술|비선형 서술","여행·문화":"여행기|기행문|문화 에세이","예술·문화예술":"예술 에세이|미술사|음악사|예술 비평"};const mappedGenres=b=>{const base=genres(b),source=[b.desc,b.plot,b.style].filter(Boolean).join(' ');const mapped=base.filter(x=>!['현대문학','고전문학'].includes(x)).map(x=>genreAliases[x]||x);if(!mapped.some(x=>!['성장소설','역사소설','실험소설'].includes(x))&&base.some(x=>['현대문학','고전문학'].includes(x)))mapped.push('순수문학');for(const [k,v] of Object.entries(genreExtra))if(new RegExp(v).test(source))mapped.push(k);return [...new Set(mapped)]};return b.features?.genre? [...new Set([...b.features.genre.core,...b.features.genre.secondary])]:mappedGenres(b);}

(function(){
const root=document.getElementById('library');if(!root)return;
const $lib=id=>document.getElementById(id),{unique}=unleafCatalog(),collator=new Intl.Collator('ko',{numeric:true}),size=20;
const fields=b=>[...new Set([...(b.tags||[]),...(b.moods||[]),...Object.entries(b.features||{}).filter(([k])=>k!=='genre').flatMap(([,v])=>[...(v.core||[]),...(v.secondary||[])])])];
const data=unique.map(b=>({b,genres:unleafLibraryGenres(b),keywords:fields(b),year:Number(b.originalYear||b.publicationYear)||null}));
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const choices=(id,values)=>{const el=$lib(id);for(const v of [...new Set(values)].filter(Boolean).sort(collator.compare)){const o=document.createElement('option');o.value=v;o.textContent=v;el.appendChild(o)}};
choices('libraryGenre',data.flatMap(x=>x.genres));choices('libraryCountry',data.map(x=>x.b.c));
let page=0,randomOrder=new Map();
function shuffle(){const items=[...data];for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}randomOrder=new Map(items.map((x,i)=>[x,i]));}
shuffle();
$lib('librarySort').value='random';
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase().trim();
function render(){
const q=norm($lib('librarySearch').value).split(/\s+/).filter(Boolean),genre=$lib('libraryGenre').value,country=$lib('libraryCountry').value,era=$lib('libraryEra').value,len=$lib('libraryLength').value,order=$lib('librarySort').value;
let items=data.filter(x=>{const b=x.b,y=x.year,hay=norm([b.t,b.a,b.c,b.desc,...x.keywords,...x.genres].join(' '));return q.every(v=>hay.includes(v))&&(!genre||x.genres.includes(genre))&&(!country||b.c===country)&&(!len||b.len===len)&&(!era||(era==='unknown'?!y:!!y&&(era==='classic'?y<1900:era==='modern'?y>=1900&&y<2000:y>=2000)))});
items.sort((x,y)=>order==='random'?randomOrder.get(x)-randomOrder.get(y):order==='author'?collator.compare(x.b.a,y.b.a)||collator.compare(x.b.t,y.b.t):collator.compare(x.b.t,y.b.t));
const pages=Math.max(1,Math.ceil(items.length/size));page=Math.max(0,Math.min(page,pages-1));
$lib('libraryCount').textContent='전체 '+data.length+'권 · 검색 결과 '+items.length+'권';
$lib('libraryList').innerHTML=items.slice(page*size,(page+1)*size).map(x=>{const b=x.b;const chips=[...new Set([...(b.tags||[]),...(b.moods||[]),...(b.features?.topic?.core||[]),...(b.features?.experience?.core||[])])];return '<article class="library-book"><p class="tag">'+escape(x.genres.join(' · '))+'</p><h3>'+escape(b.t)+'</h3><p class="muted">'+escape([b.a,b.c,x.year].filter(Boolean).join(' · '))+'</p><p class="library-desc">'+escape(b.desc)+'</p><div class="library-chips">'+chips.map(t=>'<button type="button" data-library-keyword="'+escape(t)+'">'+escape(t)+'</button>').join('')+'</div></article>'}).join('')||'<p class="muted">검색 조건에 맞는 책이 없습니다.</p>';
$lib('libraryPage').textContent=(page+1)+' / '+pages;$lib('libraryPrev').disabled=page===0;$lib('libraryNext').disabled=page>=pages-1;
}
function resetPage(){page=0;render()}
$lib('librarySearch').addEventListener('input',resetPage);
for(const id of ['libraryGenre','libraryCountry','libraryEra','libraryLength'])$lib(id).addEventListener('change',resetPage);
$lib('librarySort').addEventListener('change',()=>{if($lib('librarySort').value==='random')shuffle();resetPage()});
$lib('libraryShuffle').addEventListener('click',()=>{$lib('librarySort').value='random';shuffle();resetPage()});
$lib('libraryReset').addEventListener('click',()=>{for(const id of ['librarySearch','libraryGenre','libraryCountry','libraryEra','libraryLength'])$lib(id).value='';$lib('librarySort').value='random';resetPage()});
$lib('libraryList').addEventListener('click',e=>{const b=e.target.closest('[data-library-keyword]');if(b){$lib('librarySearch').value=b.dataset.libraryKeyword;resetPage();$lib('librarySearch').scrollIntoView({block:'center',behavior:'smooth'})}});
function turn(n){page+=n;render();$lib('libraryCount').scrollIntoView({block:'start',behavior:'smooth'})}
$lib('libraryPrev').addEventListener('click',()=>turn(-1));$lib('libraryNext').addEventListener('click',()=>turn(1));render();
})();
