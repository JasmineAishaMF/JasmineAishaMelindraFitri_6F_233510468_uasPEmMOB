// Lapisan networking sederhana ke DummyJSON.
// Semua fungsi mengembalikan Promise dan melempar Error dengan pesan
// yang enak dibaca supaya layer UI tinggal menampilkan status.

const BASE_URL = "https://dummyjson.com";

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Gagal mengambil data (status ${res.status})`);
  }
  return res.json();
}

export async function fetchProducts({ limit = 100 } = {}) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`);
  const data = await handleResponse(res);
  return data.products ?? [];
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  return handleResponse(res);
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  const data = await handleResponse(res);
  // DummyJSON mengembalikan array of {slug, name, url}
  return data.map((c) => (typeof c === "string" ? c : c.slug));
}

export async function loginRequest(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  if (!res.ok) {
    throw new Error("Username atau password salah");
  }
  return res.json();
}

export async function registerRequest({ name, email, password }) {
  // DummyJSON tidak benar-benar menyimpan user baru secara permanen,
  // endpoint ini hanya mensimulasikan proses "penambahan user".
  const res = await fetch(`${BASE_URL}/users/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      firstName: name,
      email,
      password,
    }),
  });
  return handleResponse(res);
}
