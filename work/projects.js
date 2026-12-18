const projects={
univers:{title:'Univers — Chile & Hawaii',category:'BRAND IDENTITY / EXPERIENCE DESIGN',deck:'Univers is a destination convention for advisers. My work connected the itinerary, guest communications and on-site identity across Chile and Hawaii. In Hawaii, I also ran the music festival and called the live cues.',role:'Experiential Designer · Distribution',status:'Delivered · 2025–2026',disciplines:'Strategy · Programming · Communications',color:'media-univers',sections:[['What stays the same?','The red letters and black ground stay fixed. Photographs inside the letterforms change with the destination. Guests can recognise Univers before they read the location.'],['Chile · 2025','Glaciers, mountain lakes and vineyard rows each occupy a different letter. That mix of landscapes introduces the range of the trip. The guest booklet then helps people find their group and choose between rafting and Valparaíso.'],['Hawaii · 2026','A single aerial reef photograph stretches across two letters, trading the separate views of Chile for a continuous sweep of blue. The identity ties four activity tracks together across two departures.'],['Designing across touchpoints','Briefing decks, guest communications, travel collateral, event graphics and spatial mockups connect what guests expect before departure with what they encounter on site.']]},
gala:{color:'media-gala',title:'Awards Gala',category:'CREATIVE DIRECTION / LIVE EXPERIENCE',deck:'Bloom and Unimaginable were awards nights celebrating adviser achievements. My work connected the reception, stage visuals and live programme so guests experienced each evening as one event.',role:'Experiential design · Production collaboration',status:'Delivered · 2025 and 2026',disciplines:'Visual identity · Spatial design · Live production'},
nomad:{title:'Nomad',category:'EXPERIENTIAL DESIGN / BRAND EXPERIENCE',deck:'Nomad was a rail incentive trip for advisers. I designed the guest touchpoints and onboard challenges that gave travellers something to explore together between scheduled activities.',role:'Experiential Designer · Distribution',status:'Selected experiential design work',disciplines:'Brand experience · Guest journey · Collateral',color:'media-univers',sections:[['A distinct proposition','Nomad pairs an understated visual identity with the idea of curated discovery. Its editorial typography, earthy palette and destination photography set a different tone from Univers.'],['From concept to experience','The identity extends into programme briefings, pre-trip communications, notebooks, welcome materials, menus and activity collateral. Each touchpoint serves a practical guest need while reinforcing the experience.'],['Designing for continuity','Consistent typography, imagery and tone tie the pre-departure journey to on-site materials, making the experience recognisable without relying on a single hero visual.']]},
quantum:{title:'Quantum',category:'CONFERENCE / EXPERIENCE DESIGN',deck:'Quantum is a quarterly conference series for advisers. I designed the programme and on-site activities to give participants opportunities to learn and talk between presentations.',role:'Experiential Designer',status:'Delivered',disciplines:'Programme design · Creative direction · Vendor management · On-site activation',color:'media-quantum',sections:[['Shaping the programme','With the speakers selected by the wider team, my role was to shape the flow of the conference. The programme moved between presentations, a fireside chat and time for attendees to talk informally.'],['Changing the focus on stage','The opening address paired presentation slides with a large session title. For the fireside chat, the screen carried a single discussion topic behind the seated panel, keeping the focus on the conversation.'],['Bringing the campaign into the foyer','The wider team set the campaign direction. I led the on-site activation and managed vendors. A display vehicle sat alongside the lucky draw details so attendees could view the car and check eligibility in the same place.']]},
nano:{title:'Nano',category:'EARLIER WORK',deck:'',role:'Selected work',status:'Archive',disciplines:'Design'},
pef:{title:'PayEatFwd',category:'EARLIER WORK',deck:'',role:'Selected work',status:'Archive',disciplines:'Design'},
spot:{title:'SPOT',category:'EARLIER WORK',deck:'',role:'Selected work',status:'Archive',disciplines:'Design'},
build:{title:'Built to Work',category:'EARLIER WORK',deck:'',role:'Selected work',status:'Archive',disciplines:'Design'},
};
const id=new URLSearchParams(location.search).get('id');
if(id==='fffa'||id==='propel') location.replace(id+'.html');
const p=Object.hasOwn(projects,id)?projects[id]:null;
if(!p) location.replace('../#work');else if(id==='propel'||id==='fffa'){}
else {
 const el=k=>document.getElementById(k);
 document.title=p.title+' — Annie Png';
 document.querySelector('main').dataset.case=id;
 for(const k of ['title','category','deck','role','status','disciplines'])el(k).textContent=p[k];
 const covers={grow:'Corporate · ELEVATE · Brand',nomad:'South Africa',gala:'Bloom & Unimaginable',quantum:'Stage to foyer'};
 if(covers[id])el('hero').innerHTML='<div class="media art-cover '+p.color+'" data-asset="'+id+'/"><strong>'+covers[id]+'</strong></div>';
 const story=(h,b)=>`<section class="case-section"><h2>${h}</h2><div><p>${b}</p></div></section>`;
 const part=i=>story(...p.sections[i]);
 const chart=()=>charts[id]();
 const layouts={
 grow:()=>part(0)+chart()+part(1)+part(2)+part(3)+part(4),
 univers:()=>part(0)+part(1)+part(2)+chart()+part(3),
 nomad:()=>part(0)+chart()+part(1),
 gala:()=>story('Bloom · 2026','The ballroom plan shows the relationship between the reception area, guest tables and stage. At the entrance, projected flowers stretched across the curtains. Inside, the same floral motif framed the opening lion dance.')+chart()+story('Unimaginable · 2025','The previous edition used digital graphics and sharp changes in light to frame the live performances. The two editions show how the same awards format can take on a different character each year.'),
 quantum:()=>story('My role','I owned programme flow, creative direction, vendor coordination and on-site activation. The wider team set the campaign strategy and selected speakers.')+chart()+part(1)+part(2)+story('Room to talk','The opening address gave advisers the business updates. A seated discussion shifted the pace, and the break gave guests time to pick up those conversations with one another.')
 };
 if(layouts[id]){
 el('sections').innerHTML=layouts[id]();
 }else{
 el('status').textContent='Archive';el('role').textContent='Selected work';
 const archive={
 nano:['How do residents participate?', 'Community platform', [['Discover','Browse community activities.'],['Join','Register for an event.'],['Return','Track missions and rewards.']]],
 pef:['Who needs to coordinate a food handover?', '', [['Providers','Make surplus food available.'],['Recipients','Request a suitable donation.'],['Volunteers','Coordinate collection and delivery.']]],
 spot:['What does a participant need to know?', 'Workforce participation', [['Tasks','What needs doing?'],['Training','When is the next session?']]],
 build:['How does a workflow become software?', '', [['Process','Map the task and who is responsible.'],['Architecture','Identify shared records and system dependencies.'],['Implementation','Connect the interface to the underlying operations.']]]
 };
 el('sections').innerHTML=decisionMap(id,...archive[id]);
 }
}