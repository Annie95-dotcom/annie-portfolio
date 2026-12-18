(() => {
  const root = document.querySelector('.deskbox');
  const steps = [...document.querySelectorAll('.route li')];
  const state = {step: 0, priority: '', budget: '', option: '', complete: false};
  function display() {
    steps.forEach((item,i) => i === state.step ? item.setAttribute('aria-current','step') : item.removeAttribute('aria-current'));
    const title = ['Cases for my action','Prepare the conversation','Compare two approaches','Review the case'][state.step];
    const screens = [
      '<p><strong>Sample household A</strong> · Follow-up due</p><p>The client has two priorities to discuss. Record the available monthly budget and choose which need to explore first.</p>',
      '<label>Monthly budget discussed <select id="budget" required><option value="">Select a range</option><option>Under $250</option><option>$250–500</option><option>Above $500</option></select></label><label>Priority to explore <select id="priority" required><option value="">Select a priority</option><option>Income protection</option><option>Retirement planning</option></select></label>',
      '<p>Discussion focus · <strong>'+state.priority+'</strong><br>Budget recorded · '+state.budget+'</p><label><input type="radio" name="option" required value="Review existing arrangements"> Review existing arrangements first</label><label><input type="radio" name="option" required value="Explore additional options"> Explore additional options first</label><p>Record which approach the client wants to discuss. Both paths retain the budget and priority.</p>',
      '<p>Client priority · <strong>'+state.priority+'</strong><br>Monthly budget · '+state.budget+'<br>Next conversation · '+state.option+'</p><p>'+ (state.complete?'Discussion summary saved. The follow-up is ready for review.':'Check the details together before saving the discussion summary.')+'</p>'
    ];
    root.innerHTML='<small>ILLUSTRATIVE CASE · '+(state.step+1)+' / 4</small><h3 tabindex="-1">'+title+'</h3><form>'+screens[state.step]+'<button type="submit">'+(state.complete?'Restart example':['Open case →','Compare approaches →','Review summary →','Save summary'][state.step])+'</button>'+(state.step&&!state.complete?'<button type="button" data-back>Back</button>':'')+'</form>';
    if(state.step===1) for(const k of ['budget','priority']) root.querySelector('#'+k).value=state[k];
    if(state.step===2) root.querySelectorAll('input').forEach(el=>el.checked=el.value===state.option);
    const back=root.querySelector('[data-back]');
    if(back) back.onclick=()=>{state.step--;renderAndFocus()};
    root.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      if(state.step===1){state.budget=root.querySelector('#budget').value;state.priority=root.querySelector('#priority').value}
      if(state.step===2) state.option=root.querySelector('input:checked').value;
      if(state.complete) Object.assign(state,{step:0,priority:'',budget:'',option:'',complete:false});
      else if(state.step===3) state.complete=true;
      else state.step++;
      renderAndFocus();
    };
  }
  function renderAndFocus(){display();root.querySelector('h3').focus()}
  display();
})();
