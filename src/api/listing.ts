const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

export async function getListingImages(folder: string): Promise<string[]> {
  try {
    const res = await fetch(
      `${API_URL}/listing-images/${encodeURIComponent(folder)}`
    );

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    const images: string[] = data?.images || [];

    return images.map((img: string) =>
      img.startsWith("http") ? img : `${API_URL}${img}`
    );
  } catch (err) {
    console.error("getListingImages error:", err);
    return [];
  }
}
