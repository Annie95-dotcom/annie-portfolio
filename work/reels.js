(()=>{
const id=document.querySelector('main').dataset.case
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
