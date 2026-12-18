// New Car Battery — battery finder data and page logic.
// Edit BATTERIES (prices) and FITMENTS (which car takes which battery) to match your stock.

const BATTERIES = {
  '24F': { group: '24F', cca: 650, type: 'Standard', warranty: 3, price: 169 },
  '35':  { group: '35',  cca: 640, type: 'Standard', warranty: 3, price: 149 },
  '47':  { group: '47 (H5)', cca: 650, type: 'Standard', warranty: 3, price: 159 },
  '48':  { group: '48 (H6)', cca: 730, type: 'AGM', warranty: 4, price: 209 },
  '49':  { group: '49 (H8)', cca: 850, type: 'AGM', warranty: 4, price: 249 },
  '51R': { group: '51R', cca: 500, type: 'Standard', warranty: 3, price: 139 },
  '65':  { group: '65',  cca: 750, type: 'Standard', warranty: 3, price: 179 },
  '96R': { group: '96R', cca: 590, type: 'Standard', warranty: 3, price: 149 },
};
for (const id of Object.keys(BATTERIES)) BATTERIES[id].id = id;

// Year ranges are inclusive.
const FITMENTS = {
  Chevrolet: {
    Malibu:    [{ from: 2016, to: 2024, group: '48' }],
    Silverado: [{ from: 2014, to: 2024, group: '48' }],
  },
  Ford: {
    'F-150': [{ from: 2015, to: 2024, group: '65' }],
    Focus:   [{ from: 2012, to: 2018, group: '96R' }],
    Escape:  [{ from: 2013, to: 2024, group: '96R' }],
  },
  Honda: {
    Civic:  [{ from: 2012, to: 2024, group: '51R' }],
    Accord: [{ from: 2013, to: 2017, group: '24F' }, { from: 2018, to: 2024, group: '51R' }],
    'CR-V': [{ from: 2012, to: 2024, group: '51R' }],
  },
  Hyundai: {
    Elantra: [{ from: 2014, to: 2024, group: '47' }],
    Tucson:  [{ from: 2016, to: 2024, group: '47' }],
  },
  Nissan: {
    Altima: [{ from: 2013, to: 2024, group: '35' }],
    Rogue:  [{ from: 2014, to: 2024, group: '35' }],
  },
  Toyota: {
    Corolla: [{ from: 2014, to: 2024, group: '35' }],
    Camry:   [{ from: 2012, to: 2017, group: '24F' }, { from: 2018, to: 2024, group: '48' }],
    RAV4:    [{ from: 2013, to: 2018, group: '35' }, { from: 2019, to: 2024, group: '48' }],
  },
  Volkswagen: {
    Golf:   [{ from: 2015, to: 2021, group: '48' }],
    Jetta:  [{ from: 2014, to: 2024, group: '48' }],
  },
  BMW: {
    '3 Series': [{ from: 2012, to: 2024, group: '49' }],
  },
};

function modelsFor(make) {
  return FITMENTS[make] ? Object.keys(FITMENTS[make]).sort() : [];
}

function yearsFor(make, model) {
  const ranges = (FITMENTS[make] || {})[model] || [];
  const years = [];
  for (const r of ranges) for (let y = r.from; y <= r.to; y++) years.push(y);
  return years.sort((a, b) => b - a);
}

function findBattery(make, model, year) {
  const ranges = (FITMENTS[make] || {})[model] || [];
  const hit = ranges.find((r) => year >= r.from && year <= r.to);
  return hit ? BATTERIES[hit.group] : null;
}

if (typeof module !== 'undefined') {
  module.exports = { BATTERIES, FITMENTS, modelsFor, yearsFor, findBattery };
}

// ---- Page ----
if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id);
  const make = $('make'), model = $('model'), year = $('year'), out = $('result');

  const fill = (select, items, placeholder) => {
    select.innerHTML = '';
    select.append(new Option(placeholder, ''));
    items.forEach((v) => select.append(new Option(v, v)));
    select.disabled = items.length === 0;
  };

  const showPrompt = (text) => {
    out.className = 'result';
    out.innerHTML = `<p class="result-prompt">${text}</p>`;
  };

  fill(make, Object.keys(FITMENTS).sort(), 'Make');
  fill(model, [], 'Model');
  fill(year, [], 'Year');
  showPrompt('Pick your car to see the battery that fits.');

  make.addEventListener('change', () => {
    fill(model, modelsFor(make.value), 'Model');
    fill(year, [], 'Year');
    showPrompt('Now pick the model.');
  });

  model.addEventListener('change', () => {
    fill(year, yearsFor(make.value, model.value), 'Year');
    showPrompt('And the year.');
  });

  year.addEventListener('change', () => {
    const b = findBattery(make.value, model.value, Number(year.value));
    if (!b) return showPrompt('We don’t have that car listed. Call us and we’ll check it for you.');
    out.className = 'result is-found';
    out.innerHTML = `
      <p class="result-label">Your battery</p>
      <p class="result-group">Group ${b.group}</p>
      <dl class="result-specs">
        <div><dt>Cold cranking amps</dt><dd>${b.cca}</dd></div>
        <div><dt>Type</dt><dd>${b.type}</dd></div>
        <div><dt>Warranty</dt><dd>${b.warranty} years</dd></div>
      </dl>
      <p class="result-price">$${b.price} <span>fitted, old battery recycled</span></p>
      <a class="btn" href="tel:+15550100123">Call to book fitting</a>`;
  });

  // Price list
  const rows = Object.values(BATTERIES).sort((a, b) => a.price - b.price);
  $('price-rows').innerHTML = rows.map((b) => `
    <tr><th scope="row">${b.group}</th><td>${b.type}</td><td>${b.cca}</td>
    <td>${b.warranty} yrs</td><td class="num">$${b.price}</td></tr>`).join('');
}
