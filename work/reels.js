(()=>{
const id=document.querySelector('main').dataset.case
const hero=document.getElementById('hero')
const images={grow:'ELEVATE adviser portal home',gala:'Bloom floral reception projection',nomad:'Nomad rail identity',quantum:'Informal conversation between sessions'}
if(images[id])hero.innerHTML='<img class="cover" alt="'+images[id]+'" src="../assets/'+id+'/hero.webp">'
const parts=document.querySelectorAll('#sections .case-section')
const tiles=ns=>ns.map(n=>'<img loading="lazy" alt="" src="../assets/univers/u'+n+'.png">').join('')
if(id==='univers'){
 hero.replaceChildren()
 parts[1].insertAdjacentHTML('afterend','<figure class="samples chile" aria-label="Chilean glacier, mountain lake and vineyard in the Univers letters">'+tiles([6,7,8])+'</figure>')
 parts[2].insertAdjacentHTML('afterend','<figure class="samples coast" aria-label="Oahu reef and red lettering">'+tiles([2,3])+'</figure>')
}
if(id==='gala')parts[0].insertAdjacentHTML('afterend','<figure style="margin:0"><img class="cover" loading="lazy" src="../assets/gala/plan.webp" alt="Bloom ballroom and reception layout"><figcaption>Bloom · Reception, stage and seating plan</figcaption></figure>')
if(id==='nomad') document.getElementById('sections').insertAdjacentHTML('beforeend',"<section class=\"case-section\"><h2>Inside the train cabin</h2><div><p>The welcome kit brought the Nomad identity into the guest\u2019s personal space. The small monogram on the fabric and notebook gave the pieces a family resemblance without crowding the printed welcome letter.</p></div></section><div class=\"sampleset\"><figure><img loading=\"lazy\" src=\"../assets/cabin.webp\" alt=\"Nomad \u00b7 Cabin welcome detail\"><figcaption>Nomad \u00b7 Cabin welcome detail</figcaption></figure></div>");
if(id==='univers') document.getElementById('sections').insertAdjacentHTML('beforeend',"<section class=\"case-section\"><h2>From inbox to arrival</h2><div><p>I carried the destination identity from the email masthead to lift-lobby signage and the photowall. The lettering had to read across a room. On the Santiago welcome stationery, the type and image hierarchy worked at reading distance.</p></div></section><div class=\"sampleset\"><figure><img loading=\"lazy\" src=\"../assets/edm.webp\" alt=\"Email masthead \u00b7 Artwork detail\"><figcaption>Email masthead \u00b7 Artwork detail</figcaption></figure><figure><img loading=\"lazy\" src=\"../assets/lobby.webp\" alt=\"Hawaii \u00b7 Venue signage detail\"><figcaption>Hawaii \u00b7 Venue signage detail</figcaption></figure><figure><img loading=\"lazy\" src=\"../assets/santiago.webp\" alt=\"Santiago \u00b7 Welcome stationery detail\"><figcaption>Santiago \u00b7 Welcome stationery detail</figcaption></figure></div>");
const stories = {"univers": "<section><h2>Designing for the destination</h2><p>In Hawaii, my role spanned itinerary design and showrunning. A welcome l\u016b\u02bbau introduced the destination, and a North Shore food truck night brought local food culture into the programme. During the music festival I ran the show and called the live cues. In Chile, we brought wineries from different regions together for a Chilean festival. The gala photographs show the evening performances.</p><div class=\"event-grid\"><figure><img loading=\"lazy\" src=\"../assets/event-0.webp\" alt=\"Hawaii \u00b7 Stage choreography\"><figcaption>Hawaii \u00b7 Stage choreography</figcaption></figure><figure><img loading=\"lazy\" src=\"../assets/event-1.webp\" alt=\"Hawaii \u00b7 Live DJ set\"><figcaption>Hawaii \u00b7 Live DJ set</figcaption></figure><figure><img loading=\"lazy\" src=\"../assets/event-2.webp\" alt=\"Hawaii \u00b7 Outdoor letter installation\"><figcaption>Hawaii \u00b7 Outdoor letter installation</figcaption></figure><figure><img loading=\"lazy\" src=\"../assets/event-3.webp\" alt=\"Hawaii \u00b7 Live band\"><figcaption>Hawaii \u00b7 Live band</figcaption></figure><figure><img loading=\"lazy\" src=\"../assets/event-6.webp\" alt=\"Chile \u00b7 Gala performance\"><figcaption>Chile \u00b7 Gala performance</figcaption></figure><figure><img loading=\"lazy\" src=\"../assets/event-7.webp\" alt=\"Chile \u00b7 Gala performance\"><figcaption>Chile \u00b7 Gala performance</figcaption></figure></div></section>", "nomad": "<section><h2>Small quests aboard Rovos Rail</h2><p>Long stretches aboard Rovos Rail left guests time between activities. The Field Challenge turned that time into small quests: explore the carriages on foot, collect drink stamps or share a moment from the journey. Guests submitted proof at the gift shop, where the top three in each challenge could collect a reward the next day.</p><div class=\"event-grid\"><figure><img loading=\"lazy\" src=\"../assets/event-4.webp\" alt=\"Nomad \u00b7 Field Challenge\"><figcaption>Nomad \u00b7 Field Challenge</figcaption></figure></div></section>", "gala": "<section><h2>Bloom on stage</h2><p>The evening moved from the floral reception into a live stage performance with illuminated costumes.</p><div class=\"event-grid\"><figure><img loading=\"lazy\" src=\"../assets/event-5.webp\" alt=\"Bloom \u00b7 LED performance\"><figcaption>Bloom \u00b7 LED performance</figcaption></figure></div></section>"};
if(stories[id])document.querySelector("#sections").insertAdjacentHTML("beforeend",stories[id]);
const titles=['','Chile · Arrival','Chile · Rafting','Chile · Evening programme','Chile · Cultural performances','Chile · City tour','Hawaii · North Shore','Hawaii · After dark','Hawaii · Cultural activities','Hawaii · Food and music','Hawaii · Outdoor stage','Nomad · Rovos Rail','Nomad · Heritage','Nomad · Safari','Nomad · Celebration','Unimaginable · 2025']
const list={univers:[1,2,3,4,5,6,7,8,9,10],nomad:[11,12,13,14],gala:[15]}[id]
if(!list)return
const block=document.createElement('section')
block.className='films'
block.innerHTML='<div><p class="eyebrow">EVENT FILM'+(list.length>1?'S':'')+'</p><h2>In the room</h2><p>Filmed and edited by the event production team.</p><div class="choices">'+list.map(n=>'<button type="button" data-num="'+n+'">'+titles[n]+'</button>').join('')+'</div></div><video controls playsinline preload="none"></video>'
document.getElementById('sections').append(block)
const player=block.querySelector('video')
function select(n,play){
 block.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.num==n))
 player.className=n===10||n===15?'wide':'tall'
 player.setAttribute('aria-label',titles[n])
 player.src='../reels/'+n+'.mp4'
 if(play)player.play().catch(()=>{})
}
block.querySelectorAll('button').forEach(b=>b.onclick=()=>select(+b.dataset.num,true))
select(list[0],false)
})()
