function decisionMap(key,title,root,items,end=''){
 const cells=items.map(([h,b])=>`<div class="node"><b>${h}</b><span>${b}</span></div>`).join('');
 return `<section class="map ${key}"><h3>${title}</h3>${root?'<div class="root">'+root+'</div>':''}<div class="nodes" style="--cols:${items.length}">${cells}</div>${end?'<div class="root">'+end+'</div>':''}</section>`;
}
const charts={
 grow:()=>decisionMap('grow','Where should each visitor start?','GROW with Singlife',[
 ['Prospective clients','Corporate website → understand the business and explore its offering.'],
 ['Financial advisers','ELEVATE → find a course, an event or a relevant insight.'],
 ['Brand teams','Brand portal → check guidance on type, imagery and tone of voice.']]),
 univers:()=>decisionMap('univers','How much choice does the itinerary need?','One convention identity · two programme structures',[
 ['Chile · 2025','Two groups rotate through the programme. A choice between Valparaíso and rafting gives guests a say in their day.'],
 ['Hawaii · 2026','Two waves of guests choose from four tracks. The itinerary needs to make each option easy to compare.']]),
 nomad:()=>decisionMap('nomad','What does a guest need at each stop?','',[
 ['Before departure','Briefing materials introduce the route and set expectations.'],
 ['On arrival','Welcome cards carry the same typography and tone into the physical experience.'],
 ['On the journey','A notebook gives guests a place to record the trip. Menus bring the identity to the table.']]),
 gala:()=>decisionMap('gala','How does Bloom change over the evening?','',[
 ['Arrival','Floral projections turn the reception curtains into a backdrop for guests.'],
 ['Recognition','The flowers frame the award titles, keeping the names in focus.'],
 ['Performance','LED costumes move the light off the screens and onto the dancers.']]),
 quantum:()=>decisionMap('quantum','Where should the audience look?','',[
 ['Opening address','Speaker + slides → repeat the presentation on a side screen for people seated further away.'],
 ['Fireside chat','Panel + topic → keep one discussion title behind the speakers so the conversation takes centre stage.'],
 ['Foyer activation','Car + eligibility board → put the campaign details beside the display so guests can check them on the spot.']]),
 propel:()=>decisionMap('propel','When should the prototype interrupt an adviser?','Check the case as the adviser works',[
 ['Block','A required detail is missing. Show what needs fixing before the adviser proceeds.'],
 ['Warn','Flag a possible inconsistency in context so the adviser can check it.'],
 ['Review','Surface the item in the review summary so the adviser can revisit it.']]),
 fffa:()=>decisionMap('fffa','Where do the two supply routes meet?','',[
 ['Purchased stock','Supplier → purchase order → goods received'],
 ['Donated stock','Donor → consolidated intake → programme allocation']],'Shared records for stock movements and delivery status')
};
const slot=document.querySelector('[data-diagram]');
if(slot)slot.innerHTML=charts[slot.dataset.diagram]();
