const input = document.getElementById('inputRate');
const split = document.getElementById('bioSplit');
const format = new Intl.NumberFormat('en-IN');
const el = id => document.getElementById(id);
function update() {
  const rate = Number(input.value);
  const allocation = Number(split.value) / 100;
  const captured = Math.round(rate * .92);
  const bio = Math.round(captured * allocation * .99);
  const liquid = captured - bio;
  const revenue = Math.round((bio * 11 + liquid * 5.5) * 24);
  const profit = Math.round(revenue - rate * 2.75 * 24);
  el('inputValue').innerHTML = `${rate} <small>kg/hr</small>`;
  el('splitValue').innerHTML = `${Math.round(allocation * 100)} <small>%</small>`;
  el('plantInput').textContent = rate;
  el('capturedRate').textContent = captured;
  el('bioOutput').textContent = bio;
  el('liquidOutput').textContent = liquid;
  el('metricCaptured').innerHTML = `${captured} <small>kg/hr</small>`;
  el('metricRevenue').textContent = `₹${format.format(revenue)}`;
  el('metricProfit').textContent = `₹${format.format(profit)}`;
  el('metricAvoided').innerHTML = `${(captured * 24 / 1000).toFixed(2)} <small>t/day</small>`;
  document.querySelector('.tank i').style.height = `${Math.max(22, Math.min(88, 25 + (liquid / Math.max(captured, 1)) * 70))}%`;
}
input.addEventListener('input', update); split.addEventListener('input', update);
el('resetSim').addEventListener('click', () => { input.value = 200; split.value = 60; update(); });
update();
