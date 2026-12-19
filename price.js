const service = document.querySelector('#service');
const hours = document.querySelector('#hours');
const amount = document.querySelector('#amount');
function updatePrice() {
  const total = Number(service.value) * Number(hours.value) + 49;
  amount.textContent = '₹' + total.toLocaleString('en-IN');
}
service.addEventListener('change', updatePrice);
hours.addEventListener('change', updatePrice);
updatePrice();
document.querySelector('.calc').hidden = false;

function openSection() {
  const section = document.getElementById(location.hash.slice(1));
  if (section && section.tagName === 'DETAILS') section.open = true;
}
window.addEventListener('hashchange', openSection);
openSection();
