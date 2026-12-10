const form = document.querySelector('#campaign-form');
const productList = document.querySelector('#edit-products');
const pageList = document.querySelector('#edit-pages');
const status = document.querySelector('#editor-status');
let nextProductId = 0;

function removeButton(row, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button sun';
  button.textContent = label;
  button.addEventListener('click', () => { row.remove(); syncAssignments(); });
  row.append(button);
}

function addProduct() {
  const row = document.createElement('div');
  row.className = 'editor-fields editor-row';
  row.dataset.id = 'urun-' + ++nextProductId;
  row.innerHTML = `
    <label>Ürün Adı<input name="name" required maxlength="120"></label>
    <label>Gramaj veya Adet<input name="unit" required maxlength="50"></label>
    <label>Kategori<input name="category" required maxlength="60"></label>
    <label>Kampanya Fiyatı<input name="price" type="number" step="0.01" min="0.01" required></label>
    <label>Ürün Fotoğrafı<input name="image" type="file" accept="image/jpeg,image/png,image/webp" required></label>`;
  row.querySelector('[name=name]').addEventListener('input', syncAssignments);
  removeButton(row, 'Ürünü Kaldır');
  productList.append(row);
  syncAssignments();
}

function addPage() {
  const row = document.createElement('div');
  row.className = 'editor-fields editor-row';
  row.innerHTML = `<label>Sayfa Başlığı<input name="title" required maxlength="120"></label>
    <label>Dergi Sayfası Görseli (1080 × 1440 px)<input name="image" type="file" accept="image/jpeg,image/png,image/webp"></label>
    <fieldset class="assignments"><legend>Bu Sayfadaki Ürünler</legend><div></div></fieldset>`;
  removeButton(row, 'Sayfayı Kaldır');
  pageList.append(row);
  syncAssignments();
}

function syncAssignments() {
  pageList.querySelectorAll('.assignments div').forEach(box => {
    const selected = new Set([...box.querySelectorAll(':checked')].map(input => input.value));
    const labels = [...productList.children].map((row, index) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = row.dataset.id;
      input.checked = selected.has(input.value);
      label.append(input, row.querySelector('[name=name]').value.trim() || 'Ürün ' + (index + 1));
      return label;
    });
    box.replaceChildren(...labels);
  });
}

async function prepareImage(file, maxSize, dimensions) {
  if (!file) return undefined;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('JPG, PNG veya WebP biçiminde bir görsel seçin.');
  }
  const image = await createImageBitmap(file);
  if (dimensions && (image.width !== dimensions.width || image.height !== dimensions.height)) {
    image.close();
    throw new Error('Dergi sayfası görselleri tam 1080 × 1440 piksel olmalıdır.');
  }
  const ratio = Math.min(1, maxSize / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.width * ratio));
  canvas.height = Math.max(1, Math.round(image.height * ratio));
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas.toDataURL('image/webp', 0.8);
}

document.querySelector('#add-product').addEventListener('click', addProduct);
document.querySelector('#add-page').addEventListener('click', addPage);
form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = new FormData(form);
  const start = data.get('start');
  const end = data.get('end');
  if (end < start) {
    status.textContent = 'Bitiş tarihi, başlangıç tarihinden önce olamaz.';
    return;
  }
  if (!productList.children.length || !pageList.children.length) {
    status.textContent = 'En az bir ürün ve bir dergi sayfası ekleyin.';
    return;
  }
  status.textContent = 'Kampanya hazırlanıyor…';
  const actions = form.querySelectorAll('[type=submit]');
  actions.forEach(button => { button.disabled = true; });
  try {
    const products = await Promise.all([...productList.children].map(async row => ({
      id: row.dataset.id,
      name: row.querySelector('[name=name]').value.trim(),
      unit: row.querySelector('[name=unit]').value.trim(),
      category: row.querySelector('[name=category]').value.trim(),
      price: Number(row.querySelector('[name=price]').value),
      image: await prepareImage(row.querySelector('[type=file]').files[0], 600)
    })));
    const pages = await Promise.all([...pageList.children].map(async row => ({
      title: row.querySelector('[name=title]').value.trim(),
      image: await prepareImage(row.querySelector('[type=file]').files[0], 1440, { width: 1080, height: 1440 }),
      products: [...row.querySelectorAll(':checked')].map(input => input.value)
    })));
    if (products.some(product => !product.name || !product.unit || !product.category) || pages.some(page => !page.title)) {
      throw new Error('Ürün ve sayfa bilgilerini doldurun.');
    }
    if (pages.some(page => !page.image && !page.products.length)) {
      throw new Error('Her sayfaya bir görsel veya en az bir ürün ekleyin.');
    }
    const campaign = { start, end, currency: data.get('currency'), pages, products };
    if (event.submitter.value === 'preview') {
      sessionStorage.setItem('avantage-campaign-preview', JSON.stringify(campaign));
      location.href = '/market/dergi/?taslak=1';
      return;
    }
    const campaigns = window.campaigns.filter(item => item.demo || item.start !== start);
    const file = 'window.campaigns = ' + JSON.stringify([...campaigns, campaign], null, 2)
      + ';\n';
    const url = URL.createObjectURL(new Blob([file], { type: 'text/javascript' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'campaign.js';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Kampanya dosyası indirildi.';
  } catch (error) {
    status.textContent = error.name === 'QuotaExceededError'
      ? 'Taslak bu sekme için fazla büyük. Kampanya dosyasını indirebilir veya daha az görselle önizleyebilirsiniz.'
      : (error instanceof Error && error.name === 'Error' ? error.message : 'Görseller okunamadı. Görselleri kontrol edip yeniden deneyin.');
  } finally {
    actions.forEach(button => { button.disabled = false; });
  }
});
addProduct();
addPage();
