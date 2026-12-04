/** Alamat internal yang mengikuti folder dasar situs (mis. "/3DY-Group/" di GitHub Pages, "/" di lokal). */
export const url = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, "")
