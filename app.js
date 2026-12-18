// New Car Battery — price picker data and page logic.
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

  // Vehicle choices
  const choices = document.getElementById('choices');
  VEHICLES.forEach((v, i) => {
    const label = el('label', 'choice');
    const input = el('input');
    input.type = 'radio';
    input.name = 'vehicle';
    input.value = v.id;
    if (i === 0) input.checked = true;
    label.append(input, el('span', 'choice-name', v.label));
    choices.append(label);
  });

  // Result
  const out = document.getElementById('result');
  const show = (id) => {
    const v = priceFor(id);
    if (!v) return;
    const call = el('a', 'btn', 'Call ' + PHONE.display);
    call.href = 'tel:' + PHONE.tel;
    const text = el('a', 'btn-quiet', 'Or send a text');
    text.href = 'sms:' + PHONE.tel;

    const price = el('p', 'result-price');
    price.append(el('span', 'result-from', 'from '), formatPrice(v.from));

    const actions = el('div', 'result-actions');
    actions.append(call, text);

    out.replaceChildren(
      el('p', 'result-label', v.label + ' battery, fitted'),
      price,
      el('p', 'result-examples', v.examples),
      el('p', 'result-note', 'Includes testing, fitting and taking your old battery. Exact price confirmed before we start.'),
      actions,
    );
  };
  choices.addEventListener('change', (e) => show(e.target.value));
  show(VEHICLES[0].id);

  // Price list
  const rows = document.getElementById('price-rows');
  VEHICLES.forEach((v) => {
    const tr = el('tr');
    const th = el('th', null, v.label);
    th.scope = 'row';
    tr.append(th, el('td', null, v.examples), el('td', 'num', formatPrice(v.from)));
    rows.append(tr);
  });
}
