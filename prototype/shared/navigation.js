let previousView = 'overview';
function showView(id) {
  const current = [...document.querySelectorAll('.view,#overview')].find((el) => !el.classList.contains('hidden'))?.id;
  if (current && current !== id) previousView = current;
  if (id !== 'usecase' && id !== 'business-rules') window.businessRulesApi?.close?.();
  if (id !== 'ia') document.querySelector('#ia-side')?.setAttribute('hidden', '');
  document.querySelectorAll('.view,#overview').forEach((el) => el.classList.toggle('hidden', el.id !== id));
  if (id === 'flow') {
    const frame = document.querySelector('#flow iframe');
    if (frame && !frame.getAttribute('src')) loadPrototypeFlow(frame);
  }
  document.querySelectorAll('.nav button').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === id));
  if (id === 'usecase') window.businessRulesApi?.close?.();
  window.scrollTo(0, 0);
}
window.goBackView = () => showView(previousView);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav button').forEach((btn) => {
    btn.addEventListener('click', () => showView(btn.dataset.view));
  });
  document.querySelectorAll('.uc-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.uc-item').forEach((item) => item.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  const ucSearch = document.querySelector('.uc-list input');
  ucSearch?.addEventListener('input', () => {
    const query = ucSearch.value.toLowerCase();
    document.querySelectorAll('.uc-item').forEach((btn) => {
      btn.style.display = btn.textContent.toLowerCase().includes(query) ? 'block' : 'none';
    });
  });
});
