// =============================================================
//  PENGATURAN TOKO — ubah bagian ini sesuai produk Anda
// =============================================================
export const CONFIG = {
  productName: "Croco Grandson",
  description: "Kaos ABG Siniar edisi Croco Grandson. 100% cotton. Ready stock, langsung kirim.",
  price: 189000,                     // harga dasar per pcs (Rupiah), ukuran S–XL
  sizeSurcharge: { "2XL": 15000, "3XL": 30000 },  // tambahan harga per ukuran
  images: { Putih: "/img/putih.jpg", Hitam: "/img/hitam.jpg" },
  sizeChart: {                        // satuan cm
    columns: ["Lebar", "Panjang", "Bahu", "Lengan", "Lingkar lengan"],
    rows: {
      S:     [51, 70, 48, 21, "17,5"],
      M:     [54, 73, 50, 22, "18,5"],
      L:     [57, 76, 52, 23, 19],
      XL:    [60, 79, 55, 24, "20,5"],
      "2XL": [63, 82, 60, 25, "21,5"],
      "3XL": [65, 85, 62, 26, 22],
    },
  },
  bank: { name: "BRI", number: "037601037217500", holder: "Andry Randy" },
  adminWa: "62895354122555",          // nomor WA admin, format 62…
  // Ongkir J&T EZ 1 kg dari Tambun Selatan, dicek 14 Nov–4 Des 2026 lewat Biteship.
  // `tbd: true` = ongkir belum diketahui, dikonfirmasi admin lewat WhatsApp sebelum pembeli transfer.
  shipping: [
    { id: "cek-admin", label: "Belum ada, nanti dicek admin pas bayar", cost: 0, tbd: true },
    { id: "jakarta-pusat", label: "Jakarta Pusat", cost: 9000, group: "Jabodetabek" },
    { id: "jakarta-selatan", label: "Jakarta Selatan", cost: 9000, group: "Jabodetabek" },
    { id: "jakarta-timur", label: "Jakarta Timur", cost: 9000, group: "Jabodetabek" },
    { id: "jakarta-barat", label: "Jakarta Barat", cost: 9000, group: "Jabodetabek" },
    { id: "jakarta-utara", label: "Jakarta Utara", cost: 9000, group: "Jabodetabek" },
    { id: "kota-bekasi", label: "Kota Bekasi", cost: 8000, group: "Jabodetabek" },
    { id: "kab-bekasi", label: "Kab. Bekasi", cost: 8000, group: "Jabodetabek" },
    { id: "kota-depok", label: "Kota Depok", cost: 9000, group: "Jabodetabek" },
    { id: "kota-bogor", label: "Kota Bogor", cost: 9000, group: "Jabodetabek" },
    { id: "kab-bogor", label: "Kab. Bogor", cost: 9000, group: "Jabodetabek" },
    { id: "kota-tangerang", label: "Kota Tangerang", cost: 9000, group: "Jabodetabek" },
    { id: "kota-tangerang-selatan", label: "Kota Tangerang Selatan", cost: 9000, group: "Jabodetabek" },
    { id: "kab-tangerang", label: "Kab. Tangerang", cost: 9000, group: "Jabodetabek" },
    { id: "kota-serang", label: "Kota Serang", cost: 9000, group: "Banten" },
    { id: "kota-bandung", label: "Kota Bandung", cost: 11000, group: "Jawa Barat" },
    { id: "kab-bandung", label: "Kab. Bandung", cost: 11000, group: "Jawa Barat" },
    { id: "kota-cimahi", label: "Kota Cimahi", cost: 10000, group: "Jawa Barat" },
    { id: "kota-cirebon", label: "Kota Cirebon", cost: 10000, group: "Jawa Barat" },
    { id: "kab-karawang", label: "Kab. Karawang", cost: 11000, group: "Jawa Barat" },
    { id: "kota-tasikmalaya", label: "Kota Tasikmalaya", cost: 11000, group: "Jawa Barat" },
    { id: "kota-sukabumi", label: "Kota Sukabumi", cost: 12000, group: "Jawa Barat" },
    { id: "kab-purwakarta", label: "Kab. Purwakarta", cost: 12000, group: "Jawa Barat" },
    { id: "kab-bandung-barat", label: "Kab. Bandung Barat", cost: 12000, group: "Jawa Barat" },
    { id: "kab-cianjur", label: "Kab. Cianjur", cost: 14000, group: "Jawa Barat" },
    { id: "kab-subang", label: "Kab. Subang", cost: 14000, group: "Jawa Barat" },
    { id: "kab-sumedang", label: "Kab. Sumedang", cost: 15000, group: "Jawa Barat" },
    { id: "kab-indramayu", label: "Kab. Indramayu", cost: 15000, group: "Jawa Barat" },
    { id: "kab-garut", label: "Kab. Garut", cost: 17000, group: "Jawa Barat" },
    { id: "kota-tegal", label: "Kota Tegal", cost: 15000, group: "Jawa Tengah" },
    { id: "kota-semarang", label: "Kota Semarang", cost: 17000, group: "Jawa Tengah" },
    { id: "kota-surakarta-solo", label: "Kota Surakarta (Solo)", cost: 17000, group: "Jawa Tengah" },
    { id: "kab-banyumas-purwokerto", label: "Kab. Banyumas (Purwokerto)", cost: 17000, group: "Jawa Tengah" },
    { id: "kota-magelang", label: "Kota Magelang", cost: 19000, group: "Jawa Tengah" },
    { id: "kota-salatiga", label: "Kota Salatiga", cost: 20000, group: "Jawa Tengah" },
    { id: "kab-cilacap", label: "Kab. Cilacap", cost: 20000, group: "Jawa Tengah" },
    { id: "kab-kudus", label: "Kab. Kudus", cost: 20000, group: "Jawa Tengah" },
    { id: "kota-pekalongan", label: "Kota Pekalongan", cost: 21000, group: "Jawa Tengah" },
    { id: "kab-pati", label: "Kab. Pati", cost: 23000, group: "Jawa Tengah" },
    { id: "kab-jepara", label: "Kab. Jepara", cost: 23000, group: "Jawa Tengah" },
    { id: "kab-klaten", label: "Kab. Klaten", cost: 24000, group: "Jawa Tengah" },
    { id: "kab-sukoharjo", label: "Kab. Sukoharjo", cost: 24000, group: "Jawa Tengah" },
    { id: "kab-purworejo", label: "Kab. Purworejo", cost: 27000, group: "Jawa Tengah" },
    { id: "kota-yogyakarta", label: "Kota Yogyakarta", cost: 17000, group: "DI Yogyakarta" },
    { id: "kab-bantul", label: "Kab. Bantul", cost: 20000, group: "DI Yogyakarta" },
    { id: "kota-surabaya", label: "Kota Surabaya", cost: 18000, group: "Jawa Timur" },
    { id: "kab-sidoarjo", label: "Kab. Sidoarjo", cost: 18000, group: "Jawa Timur" },
    { id: "kota-malang", label: "Kota Malang", cost: 21000, group: "Jawa Timur" },
    { id: "kota-kediri", label: "Kota Kediri", cost: 21000, group: "Jawa Timur" },
    { id: "kota-madiun", label: "Kota Madiun", cost: 21000, group: "Jawa Timur" },
    { id: "kota-mojokerto", label: "Kota Mojokerto", cost: 21000, group: "Jawa Timur" },
    { id: "kota-probolinggo", label: "Kota Probolinggo", cost: 21000, group: "Jawa Timur" },
    { id: "kota-pasuruan", label: "Kota Pasuruan", cost: 22000, group: "Jawa Timur" },
    { id: "kab-pasuruan", label: "Kab. Pasuruan", cost: 22000, group: "Jawa Timur" },
    { id: "kab-gresik", label: "Kab. Gresik", cost: 23000, group: "Jawa Timur" },
    { id: "kab-tulungagung", label: "Kab. Tulungagung", cost: 23000, group: "Jawa Timur" },
    { id: "kota-blitar", label: "Kota Blitar", cost: 25000, group: "Jawa Timur" },
    { id: "kab-lumajang", label: "Kab. Lumajang", cost: 25000, group: "Jawa Timur" },
    { id: "kab-jember", label: "Kab. Jember", cost: 25000, group: "Jawa Timur" },
    { id: "kab-banyuwangi", label: "Kab. Banyuwangi", cost: 26000, group: "Jawa Timur" },
    { id: "kab-jombang", label: "Kab. Jombang", cost: 26000, group: "Jawa Timur" },
    { id: "kota-batu", label: "Kota Batu", cost: 28000, group: "Jawa Timur" },
    { id: "kota-bandar-lampung", label: "Kota Bandar Lampung", cost: 19000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-palembang", label: "Kota Palembang", cost: 25000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-jambi", label: "Kota Jambi", cost: 27000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-pangkal-pinang", label: "Kota Pangkal Pinang", cost: 28000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-padang", label: "Kota Padang", cost: 34000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-pekanbaru", label: "Kota Pekanbaru", cost: 34000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-bengkulu", label: "Kota Bengkulu", cost: 37000, group: "Sumatra & Kepulauan Riau" },
    { id: "kab-muara-enim", label: "Kab. Muara Enim", cost: 37000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-batam", label: "Kota Batam", cost: 39000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-medan", label: "Kota Medan", cost: 40000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-tanjung-pinang", label: "Kota Tanjung Pinang", cost: 43000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-banda-aceh", label: "Kota Banda Aceh", cost: 51000, group: "Sumatra & Kepulauan Riau" },
    { id: "kab-kampar", label: "Kab. Kampar", cost: 52000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-langsa", label: "Kota Langsa", cost: 55000, group: "Sumatra & Kepulauan Riau" },
    { id: "kota-denpasar", label: "Kota Denpasar", cost: 29000, group: "Bali & Nusa Tenggara" },
    { id: "kab-buleleng", label: "Kab. Buleleng", cost: 37000, group: "Bali & Nusa Tenggara" },
    { id: "kota-mataram", label: "Kota Mataram", cost: 38000, group: "Bali & Nusa Tenggara" },
    { id: "kota-kupang", label: "Kota Kupang", cost: 75000, group: "Bali & Nusa Tenggara" },
    { id: "kota-palangka-raya", label: "Kota Palangka Raya", cost: 41000, group: "Kalimantan" },
    { id: "kota-pontianak", label: "Kota Pontianak", cost: 43000, group: "Kalimantan" },
    { id: "kota-banjarmasin", label: "Kota Banjarmasin", cost: 43000, group: "Kalimantan" },
    { id: "kota-banjarbaru", label: "Kota Banjarbaru", cost: 52000, group: "Kalimantan" },
    { id: "kota-balikpapan", label: "Kota Balikpapan", cost: 54000, group: "Kalimantan" },
    { id: "kota-samarinda", label: "Kota Samarinda", cost: 59000, group: "Kalimantan" },
    { id: "kota-bontang", label: "Kota Bontang", cost: 78000, group: "Kalimantan" },
    { id: "kab-kutai-kartanegara", label: "Kab. Kutai Kartanegara", cost: 80000, group: "Kalimantan" },
    { id: "kab-berau", label: "Kab. Berau", cost: 93000, group: "Kalimantan" },
    { id: "kota-makassar", label: "Kota Makassar", cost: 54000, group: "Sulawesi" },
    { id: "kab-pangkep", label: "Kab. Pangkep", cost: 64000, group: "Sulawesi" },
    { id: "kab-mamuju", label: "Kab. Mamuju", cost: 65000, group: "Sulawesi" },
    { id: "kota-gorontalo", label: "Kota Gorontalo", cost: 70000, group: "Sulawesi" },
    { id: "kota-palu", label: "Kota Palu", cost: 75000, group: "Sulawesi" },
    { id: "kota-kendari", label: "Kota Kendari", cost: 75000, group: "Sulawesi" },
    { id: "kab-bone", label: "Kab. Bone", cost: 76000, group: "Sulawesi" },
    { id: "kab-bulukumba", label: "Kab. Bulukumba", cost: 76000, group: "Sulawesi" }, // estimasi: disamakan dgn Kab. Bone (1 provinsi, jarak sebanding), belum dicek Biteship
    { id: "kota-manado", label: "Kota Manado", cost: 78000, group: "Sulawesi" },
    { id: "kota-ambon", label: "Kota Ambon", cost: 83000, group: "Maluku & Papua" },
    { id: "kota-ternate", label: "Kota Ternate", cost: 85000, group: "Maluku & Papua" },
    { id: "kota-jayapura", label: "Kota Jayapura", cost: 107000, group: "Maluku & Papua" },
    { id: "kota-sorong", label: "Kota Sorong", cost: 115000, group: "Maluku & Papua" },
    { id: "kab-manokwari", label: "Kab. Manokwari", cost: 145000, group: "Maluku & Papua" },
  ],
  payHours: 24,          // batas waktu bayar; lewat dari ini order batal & stok kembali
  lowStock: 3,           // varian dengan stok ≤ angka ini ditandai "menipis"
  maxQtyPerVariant: 10,

  // ---------- PRE-ORDER (produk terpisah dari ready stock) ----------
  // Pesanan PO tidak bisa digabung dengan ready stock dalam satu pesanan.
  // Setelah closeAt lewat, PO otomatis tertutup (tombol pesan hilang, server menolak).
  preorder: {
    enabled: true,
    productName: "Croco Grandson Lengan Panjang",
    description: "Kaos lengan panjang ABG Siniar edisi Croco Grandson, warna hitam. Pre-order: dibayar lunas di depan, diproduksi setelah PO ditutup.",
    color: "Hitam",
    sizes: ["S", "M", "L", "XL"],
    price: 205000,                          // harga sama untuk semua ukuran
    closeAt: "2026-12-07T23:59:59+07:00",   // PO ditutup (WIB)
    shipEstimate: "minggu ke-4 Desember 2026",
    image: "/img/lengan-panjang-hitam.jpg", // upload fotonya; kalau belum ada, tampil gambar ilustrasi
    sizeChart: {                            // satuan cm
      columns: ["Panjang lengan"],
      rows: { S: [57], M: [58], L: [59], XL: [60] },
    },
  },
};
// =============================================================

// Harga satu pcs untuk ukuran tertentu (harga dasar + tambahan ukuran besar)
export const priceFor = (size) => CONFIG.price + (CONFIG.sizeSurcharge[size] || 0);

// ---------- pre-order ----------
// Varian PO memakai id berawalan "lp-" (lengan panjang). Stoknya dibuat sangat besar
// supaya tidak pernah habis; jumlah yang perlu diproduksi dilihat di tab Penjualan.
export const PO_PREFIX = "lp-";
export const PO_COLOR_LABEL = () => `${CONFIG.preorder.color} (Lengan Panjang)`;
export const isPO = (id) => String(id || "").startsWith(PO_PREFIX);
export const poOpen = (now = Date.now()) =>
  !!CONFIG.preorder?.enabled && now <= Date.parse(CONFIG.preorder.closeAt);
export const poVariants = () =>
  (CONFIG.preorder?.sizes || []).map((size, i) => ({
    id: `${PO_PREFIX}${CONFIG.preorder.color.toLowerCase()}-${size.toLowerCase()}`,
    color: PO_COLOR_LABEL(),
    size,
    sort: 101 + i,
  }));
export const priceForVariant = (id, size) => (isPO(id) ? CONFIG.preorder.price : priceFor(size));

// Buat baris varian PO di database kalau belum ada (tanpa perlu menjalankan SQL manual).
export async function ensurePOVariants(db) {
  const list = poVariants();
  if (!list.length) return;
  await db.batch(
    list.map((v) =>
      db.prepare("INSERT OR IGNORE INTO variants (id, color, size, stock, sort) VALUES (?, ?, ?, 100000, ?)")
        .bind(v.id, v.color, v.size, v.sort)
    )
  );
}

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export const isCheckError = (e) => /CHECK constraint/i.test(String(e?.message || e) + String(e?.cause?.message || ""));

export function normPhone(p) {
  let d = String(p || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = "62" + d.slice(1);
  else if (d.startsWith("8")) d = "62" + d;
  return d.length >= 10 && d.length <= 15 ? d : "";
}

export function genCode() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const r = crypto.getRandomValues(new Uint8Array(6));
  return "KS-" + Array.from(r, (b) => a[b % a.length]).join("");
}

// Kembalikan stok sebuah order lalu ubah statusnya — dalam satu transaksi.
// Syarat status dicek di kedua statement, jadi aman walau dipanggil dua kali bersamaan.
export function restockAndSetStatus(db, orderId, newStatus, fromStatuses) {
  const list = fromStatuses.map((s) => `'${s}'`).join(","); // hanya konstanta internal
  return [
    db.prepare(
      `UPDATE variants SET stock = stock + (SELECT SUM(qty) FROM order_items WHERE order_id = ?1 AND variant_id = variants.id)
       WHERE id IN (SELECT variant_id FROM order_items WHERE order_id = ?1)
         AND EXISTS (SELECT 1 FROM orders WHERE id = ?1 AND status IN (${list}))`
    ).bind(orderId),
    db.prepare(`UPDATE orders SET status = ?2 WHERE id = ?1 AND status IN (${list})`).bind(orderId, newStatus),
  ];
}

// Order "pending" yang lewat batas waktu → expired, stok dikembalikan.
// Dipanggil setiap kali halaman toko / dashboard dibuka (tanpa perlu cron).
export async function releaseExpired(db) {
  const { results } = await db
    .prepare("SELECT id FROM orders WHERE status = 'pending' AND expires_at < ?")
    .bind(Date.now())
    .all();
  for (const o of results) await db.batch(restockAndSetStatus(db, o.id, "expired", ["pending"]));
}
