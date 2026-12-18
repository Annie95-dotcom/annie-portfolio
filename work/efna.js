const cover = document.querySelector('#ef-cover');
const detail = document.querySelector('#ef-detail');
const next = document.querySelector('#ef-next');
let review = false;
function render() {
  detail.hidden = review || cover.value !== 'Yes';
  next.disabled = !cover.value;
  cover.disabled = review;
  document.querySelector('#ef-progress').value = review ? 2 : 1;
  document.querySelector('#ef-stage').textContent = review ? 'Step 2 of 2 · Review · ' + (cover.value === 'Yes' ? document.querySelector('#ef-type').value + ' cover recorded' : 'No existing cover') : 'Step 1 of 2 · Coverage';
  next.textContent = review ? 'Back to coverage' : 'Review';
}
cover.onchange = render;
next.onclick = () => { review = !review; render(); };
