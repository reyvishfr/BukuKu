// Semua akses ke API Open Library dikumpulkan di file ini
import { PAGE_LIMIT, MAX_PAGES } from './constants.js';

const BASE_URL = 'https://openlibrary.org';
const COVER_URL = 'https://covers.openlibrary.org/b/id';

// Field yang diminta dari endpoint search agar respons ringan
const SEARCH_FIELDS = [
  'key',
  'title',
  'author_name',
  'first_publish_year',
  'cover_i',
  'subject',
  'ratings_average',
  'edition_count',
].join(',');

const UNKNOWN_AUTHOR = 'Penulis tidak diketahui';

/**
 * Helper fetch JSON dengan penanganan error yang seragam.
 * AbortError diteruskan apa adanya supaya bisa diabaikan oleh hook.
 */
async function fetchJson(url, signal) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('Gagal terhubung ke server. Periksa koneksi internetmu.');
  }

  if (response.status === 404) {
    throw new Error('Data tidak ditemukan.');
  }
  if (!response.ok) {
    throw new Error(`Terjadi kesalahan server (kode ${response.status}).`);
  }
  return response.json();
}

/** Buat URL cover. Mengembalikan null jika cover tidak tersedia. */
export function getCoverUrl(coverId, size = 'M') {
  if (!coverId || coverId < 0) return null;
  return `${COVER_URL}/${coverId}-${size}.jpg`;
}

/** Ambil id work dari key, contoh "/works/OL45804W" -> "OL45804W" */
function extractId(key = '') {
  return key.split('/').pop();
}

/** Ubah satu dokumen hasil search menjadi bentuk ringkas yang konsisten */
function normalizeSearchDoc(doc) {
  return {
    id: extractId(doc.key),
    title: doc.title || 'Tanpa judul',
    author: doc.author_name?.length ? doc.author_name.join(', ') : UNKNOWN_AUTHOR,
    year: doc.first_publish_year ?? null,
    coverId: doc.cover_i ?? null,
    subjects: doc.subject?.slice(0, 5) ?? [],
    rating: doc.ratings_average ? Number(doc.ratings_average.toFixed(1)) : null,
    editionCount: doc.edition_count ?? 0,
  };
}

/**
 * Cari buku (search + filter subjek + sort + pagination, semuanya server-side).
 * @returns {Promise<{books: Array, numFound: number, totalPages: number, page: number}>}
 */
export async function searchBooks({ q = '', subject = '', sort = '', page = 1 } = {}, signal) {
  const keyword = q.trim();
  const params = new URLSearchParams();

  // q wajib ada di Open Library: jika kosong, pakai subjek atau "the" sebagai default
  if (keyword) {
    params.set('q', keyword);
    if (subject) params.set('subject', subject);
  } else {
    // Tanda kutip agar subjek multi-kata (misal "science fiction") tetap utuh
    params.set('q', subject ? `subject:"${subject}"` : 'the');
  }

  if (sort) params.set('sort', sort);
  params.set('page', String(page));
  params.set('limit', String(PAGE_LIMIT));
  params.set('fields', SEARCH_FIELDS);

  const data = await fetchJson(`${BASE_URL}/search.json?${params.toString()}`, signal);

  const numFound = data.numFound ?? data.num_found ?? 0;
  const totalPages = Math.min(Math.ceil(numFound / PAGE_LIMIT), MAX_PAGES);

  return {
    books: (data.docs ?? []).map(normalizeSearchDoc),
    numFound,
    totalPages,
    page,
  };
}

/** Deskripsi bisa berupa string atau object { value }, tangani keduanya */
function normalizeDescription(description) {
  if (!description) return '';
  if (typeof description === 'string') return description;
  return description.value ?? '';
}

/** Ambil nama-nama penulis dari daftar referensi author di data work */
async function fetchAuthorNames(authorRefs = [], signal) {
  // Batasi 3 penulis agar tidak terlalu banyak request
  const keys = authorRefs
    .map((ref) => ref.author?.key ?? ref.key)
    .filter(Boolean)
    .slice(0, 3);

  const results = await Promise.allSettled(
    keys.map((key) => fetchJson(`${BASE_URL}/authors/${extractId(key)}.json`, signal))
  );

  // Jika request dibatalkan, teruskan AbortError
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

  return results
    .filter((r) => r.status === 'fulfilled' && r.value?.name)
    .map((r) => r.value.name);
}

/** Ambil rating; kegagalan tidak dianggap fatal (rating opsional) */
async function fetchRating(id, signal) {
  try {
    const data = await fetchJson(`${BASE_URL}/works/${id}/ratings.json`, signal);
    const average = data.summary?.average;
    return {
      average: average ? Number(average.toFixed(1)) : null,
      count: data.summary?.count ?? 0,
    };
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    return { average: null, count: 0 };
  }
}

/** Ambil tahun dari string tanggal bebas, contoh "June 1997" -> 1997 */
function extractYear(dateText) {
  const match = dateText?.match(/\d{4}/);
  return match ? Number(match[0]) : null;
}

/**
 * Ambil detail lengkap satu buku: data work + nama penulis + rating.
 * @param {string} id contoh "OL45804W"
 */
export async function getBookDetail(id, signal) {
  // Work dan rating diambil paralel
  const [work, rating] = await Promise.all([
    fetchJson(`${BASE_URL}/works/${id}.json`, signal),
    fetchRating(id, signal),
  ]);

  const authorNames = await fetchAuthorNames(work.authors, signal);
  const coverId = work.covers?.find((c) => c > 0) ?? null;

  return {
    id,
    title: work.title || 'Tanpa judul',
    author: authorNames.length ? authorNames.join(', ') : UNKNOWN_AUTHOR,
    year: extractYear(work.first_publish_date),
    coverId,
    subjects: work.subjects?.slice(0, 15) ?? [],
    description: normalizeDescription(work.description),
    rating,
  };
}
