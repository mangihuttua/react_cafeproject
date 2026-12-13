
const API_BASE_URL = import.meta.env.VITE_API_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_URL belum dikonfigurasi");
}

export default API_BASE_URL;
