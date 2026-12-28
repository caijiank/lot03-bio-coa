// Only prefill catalog entries from this site. Preserve browser-restored drafts.
;(() => {
  const products = {
  "bpc-157-10mg": "BPC-157 10mg",
  "bpc-tb-blend-10mg-total": "BPC/TB Blend 10mg total",
  "cagrilintide-5mg": "Cagrilintide 5mg",
  "epithalon-10mg": "Epithalon 10mg",
  "ghk-cu-100mg": "GHK-Cu 100mg",
  "ghk-cu-50mg": "GHK-Cu 50mg",
  "mots-c-10mg": "MOTS-C 10mg",
  "prl-1sem-10mg": "PRL-1SEM 10mg",
  "prl-2trz-10mg": "PRL-2TRZ 10mg",
  "prl-2trz-30mg": "PRL-2TRZ 30mg",
  "prl-3rt-10mg": "PRL-3RT 10mg",
  "prl-3rt-20mg": "PRL-3RT 20mg"
};
  const labels = {
    en: ['Report reference (optional)', 'No report selected', 'Quantity · units per pack · packaging · required documents'],
    zh: ['参考报告（选填）', '不指定报告', '数量 · 每包装单位数 · 包装要求 · 所需文件'],
    de: ['Prüfbericht (optional)', 'Kein Bericht ausgewählt', 'Menge · Einheiten je Packung · Verpackung · Unterlagen'],
    nl: ['Rapport (optioneel)', 'Geen rapport geselecteerd', 'Aantal · eenheden per verpakking · verpakking · documenten'],
    fr: ['Rapport de référence (facultatif)', 'Aucun rapport sélectionné', 'Quantité · unités par lot de conditionnement · emballage · documents'],
    es: ['Informe de referencia (opcional)', 'Sin informe seleccionado', 'Cantidad · unidades por envase · embalaje · documentos'],
    it: ['Rapporto di riferimento (facoltativo)', 'Nessun rapporto selezionato', 'Quantità · unità per confezione · imballaggio · documenti'],
    fi: ['Viiteraportti (valinnainen)', 'Ei valittua raporttia', 'Määrä · yksiköt pakkauksessa · pakkaus · asiakirjat'],
    nb: ['Referanserapport (valgfritt)', 'Ingen rapport valgt', 'Antall · enheter per pakke · emballasje · dokumenter'],
    sv: ['Referensrapport (valfritt)', 'Ingen rapport vald', 'Antal · enheter per förpackning · förpackning · dokument'],
    da: ['Referencerapport (valgfri)', 'Ingen rapport valgt', 'Antal · enheder pr. pakke · emballage · dokumenter'],
    pt: ['Relatório de referência (opcional)', 'Nenhum relatório selecionado', 'Quantidade · unidades por embalagem · acondicionamento · documentos']
  };
  const text = labels[document.documentElement.lang.split('-')[0]] || labels.en;
  const form = document.getElementById('briefForm34');
  const info = form?.querySelector('.rfq-selected');
  if (!info) return;
  const locale = document.documentElement.lang.split('-')[0];
  const captions = {
    en: ['Catalog item (optional)', 'No item selected'],
    zh: ['目录产品（选填）', '暂不选择产品'],
    de: ['Katalogartikel (optional)', 'Kein Artikel ausgewählt'],
    nl: ['Catalogusartikel (optioneel)', 'Geen artikel geselecteerd'],
    fr: ['Produit du catalogue (facultatif)', 'Aucun produit sélectionné'],
    es: ['Producto del catálogo (opcional)', 'Sin producto seleccionado'],
    it: ['Prodotto del catalogo (facoltativo)', 'Nessun prodotto selezionato'],
    fi: ['Luettelotuote (valinnainen)', 'Ei valittua tuotetta'],
    nb: ['Katalogvare (valgfritt)', 'Ingen vare valgt'],
    sv: ['Katalogprodukt (valfritt)', 'Ingen produkt vald'],
    da: ['Katalogvare (valgfri)', 'Ingen vare valgt'],
    pt: ['Produto do catálogo (opcional)', 'Nenhum produto selecionado']
  };
  const [itemCaption, empty] = captions[locale] || captions.en;
  const make = (tag, text = '') => {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  };
  const field = make('div');
  field.className = 'wide34 rfq-choice';
  const heading = make('span', itemCaption);
  heading.id = 'catalog-caption';
  const product = make('select');
  product.setAttribute('aria-labelledby', heading.id);
  product.id = 'catalog-choice';
  const requested = new URLSearchParams(location.search).get('item');
  const matched = Object.prototype.hasOwnProperty.call(products, requested);
  product.add(new Option(empty, '', !matched, !matched));
  for (const [key, name] of Object.entries(products)) {
    product.add(new Option(name, key, key === requested, key === requested));
  }
  field.append(heading, product);
  info.before(field);

  // The existing draft builder reads label/input pairs. Only attach one for a real selection.
  const label = make('label');
  const name = make('span', info.querySelector('b').textContent);
  const source = make('input');
  source.type = 'hidden';
  label.append(name, source);
  const link = info.querySelector('a');
  info.querySelector('b').remove();
  const block = make('div');
  block.className = 'rfq-choice';
  const caption = make('span', text[0]);
  caption.id = 'report-reference-caption';
  const picker = make('select');
  picker.id = 'report-choice';
  picker.setAttribute('aria-labelledby', caption.id);
  const pdf = make('a','PDF ↗');
  pdf.target = '_blank';
  pdf.rel = 'noopener noreferrer';
  block.append(caption, picker, pdf);
  info.append(block);
  const records = Array.isArray(window.records) ? window.records : [];
  let currentKey, base = '', docs = [];
  function syncReport() {
    source.value = base;
    const row = docs.find(row => row.pdf === picker.value);
    pdf.hidden = !row;
    pdf.removeAttribute('href');
    if (!row) return;
    pdf.href = new URL(row.pdf, location.href).href;
    source.value += '\n' + text[0] + ' — ' + picker.selectedOptions[0].text + ' — ' + pdf.href;
  }
  function syncItem() {
    const key = product.value;
    if (currentKey === key) return syncReport();
    currentKey = key;
    base = '';
    docs = [];
    picker.replaceChildren(new Option(text[1], '', true, true));
    label.remove();
    info.hidden = true;
    link.removeAttribute('href');
    link.textContent = '';
    if (Object.prototype.hasOwnProperty.call(products, key)) {
      const file = 'record-' + key + '.html';
      const record = new URL(file, location.href);
      link.textContent = products[key];
      link.href = record.href;
      if (window.pageLang38) link.search = '?lang=' + encodeURIComponent(window.pageLang38);
      base = products[key] + ' - ' + record.href;
      docs = records.filter(row => row.url === file && /^coa-[a-z0-9-]+\.pdf$/i.test(row.pdf));
      for (const row of docs) {
        const lot = String(row.lot || '').trim();
        const title = [/^[a-z0-9_.-]+$/i.test(lot) ? lot : 'PDF', row.date].filter(Boolean).join(' · ');
        picker.add(new Option(title, row.pdf));
      }
      block.hidden = !docs.length;
      info.prepend(label);
      info.hidden = false;
    }
    syncReport();
  }
  product.addEventListener('change', syncItem);
  picker.addEventListener('change', syncReport);
  window.addEventListener('pageshow', syncItem);
  form.addEventListener('reset', () => setTimeout(syncItem, 0));
  form.addEventListener('submit', syncItem, true);
  form.querySelector('textarea').placeholder = text[2];
  syncItem();
})();
