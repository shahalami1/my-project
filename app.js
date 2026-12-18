// New Car Battery — price data and page logic.
// Edit VEHICLES to change prices. Prices are fitted starting prices in AUD.

const PHONE = { display: '0422 771 992', tel: '+61422771992' };

const VEHICLES = [
  { id: 'car', label: 'Car',            examples: 'Hatchbacks, sedans, small wagons', from: 199 },
  { id: 'suv', label: 'SUV',            examples: 'Mid and large SUVs',               from: 249 },
  { id: '4wd', label: '4WD / ute',      examples: '4WDs, dual-cab utes, diesels',     from: 299 },
  { id: 'efb', label: 'EFB stop-start', examples: 'Entry-level stop-start vehicles',  from: 300 },
  { id: 'agm', label: 'AGM stop-start', examples: 'Premium stop-start, most European cars', from: 350 },
];

function priceFor(id) {
  return VEHICLES.find((v) => v.id === id) || null;
}

function formatPrice(n) {
  return '$' + n;
}

if (typeof module !== 'undefined') {
  module.exports = { PHONE, VEHICLES, priceFor, formatPrice };
}

// ---- Page ----
if (typeof document !== 'undefined') {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const list = document.getElementById('prices');
  VEHICLES.forEach((v) => {
    const amount = el('p', 'price-amount');
    amount.append(el('small', null, 'from'), formatPrice(v.from));
    const li = el('li');
    li.append(el('h3', 'price-name', v.label), el('p', 'price-for', v.examples), amount);
    list.append(li);
  });
}
