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
  const key = new URLSearchParams(location.search).get('item');
  const form = document.getElementById('briefForm34');
  if (!form || !Object.prototype.hasOwnProperty.call(products,key)) return;
  const info = form.querySelector('.rfq-selected');
  const link = info.querySelector('a');
  const record = new URL('record-' + key + '.html',location.href);
  link.textContent = products[key];
  link.href = record.href;
  if (window.pageLang38) link.search = '?lang=' + encodeURIComponent(window.pageLang38);
  const label = document.createElement('label');
  const name = document.createElement('span');
  name.textContent = info.querySelector('b').textContent;
  const source = document.createElement('input');
  source.type = 'hidden';
  source.value = products[key] + ' - ' + record.href;
  label.append(name, source);
  info.querySelector('b').replaceWith(label);
  info.hidden = false;
  // Offer only the documents listed under the selected catalog record.
  const docs = (Array.isArray(window.records) ? window.records : []).filter(row =>
    row.url === 'record-' + key + '.html' && /^coa-[a-z0-9-]+\.pdf$/i.test(row.pdf)
  );
  if (!docs.length) return;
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
  const base = source.value;
  const block = document.createElement('div');
  block.style.cssText = 'margin-top:12px;display:grid;gap:6px;min-width:0';
  const caption = document.createElement('span');
  caption.id = 'report-reference-caption';
  caption.textContent = text[0];
  const picker = document.createElement('select');
  picker.setAttribute('aria-labelledby', caption.id);
  picker.style.cssText = 'font:inherit;min-height:44px;width:100%;min-width:0;max-width:100%;padding:7px';
  picker.add(new Option(text[1], ''));
  for (const row of docs) {
    const lot = String(row.lot || '').trim();
    const title = [/^[a-z0-9_.-]+$/i.test(lot) ? lot : 'PDF', row.date].filter(Boolean).join(' · ');
    picker.add(new Option(title, row.pdf));
  }
  const pdf = document.createElement('a');
  pdf.target = '_blank';
  pdf.rel = 'noopener noreferrer';
  pdf.textContent = 'PDF ↗';
  block.append(caption, picker, pdf);
  info.append(block);
  const sync = () => {
    const row = docs.find(row => row.pdf === picker.value);
    source.value = base;
    pdf.hidden = !row;
    pdf.removeAttribute('href');
    if (!row) return;
    pdf.href = new URL(row.pdf, record).href;
    source.value += '\n' + text[0] + ' — ' + picker.selectedOptions[0].text + ' — ' + pdf.href;
  };
  picker.addEventListener('change', sync);
  window.addEventListener('pageshow', sync);
  form.addEventListener('reset', () => setTimeout(sync, 0));
  form.addEventListener('submit', sync, true);
  form.querySelector('textarea').placeholder = text[2];
  sync();

})();
