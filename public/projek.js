const warna = [
  '#ffd23f',
  '#ff7aa8', 
  '#b8f24a', 
  '#8fb8ff', 
  '#c9a7ff', 
  '#ff9b71']
const daftar = document.getElementById('daftar')
const cari = document.getElementById('cari')

const t = (x, y, isi, s = 30) =>
  `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="#141414">${isi}</text>`

const g = (d, isi = 'none') =>
  `<path d="${d}" fill="${isi}" stroke="#141414" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`

const k = (x, y, w, h, isi = '#fff') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${isi}" stroke="#141414" stroke-width="3"/>`

function tampilkan() {
  const q = cari.value.trim().toLowerCase()

  const hasil = DATA
    .map((d, i) => [...d, warna[i % warna.length]])
    .filter(d => (d[0] + ' ' + d[1]).toLowerCase().includes(q))

  daftar.innerHTML = hasil
    .map(([nama, ket, gambar, link, w]) => {
      const tag = link ? 'a' : 'article'

      return `<${tag} class="kartu" style="--warna:${w}" ${link ? `href="${link}"` : ''}>
      <svg viewBox="0 0 160 100" aria-hidden="true">${gambar(t, g, k)}</svg>
      <div><h2>${nama}</h2><p>${ket}</p><span>${link ? 'Buka' : 'Segera hadir'}</span></div></${tag}>`
    })
    .join('')

  document.getElementById('jumlah').textContent = `${hasil.length} dari ${DATA.length} ditampilkan`
  document.getElementById('kosong').hidden = hasil.length > 0
}

cari.addEventListener('input', tampilkan)
tampilkan()

document.body.classList.add('memuat')
document.body.setAttribute('aria-busy', 'true')
cari.disabled = true

setTimeout(() => {
  document.body.classList.remove('memuat')
  document.body.removeAttribute('aria-busy')
  cari.disabled = false
}, 1500)