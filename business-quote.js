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
})();
