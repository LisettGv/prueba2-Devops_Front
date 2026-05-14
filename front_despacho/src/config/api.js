/**
 * URLs de los microservicios en EC2.
 * En .env define solo VITE_API_HOST (IP o hostname, sin http:// ni puerto).
 */
function parseApiHost(raw) {
  if (!raw) return ""
  let h = String(raw).trim()
  h = h.replace(/^https?:\/\//i, "")
  h = h.split("/")[0] || ""
  h = h.split(":")[0] || ""
  return h.trim()
}

const host = parseApiHost(import.meta.env.VITE_API_HOST)

export const API_VENTAS = host ? `http://${host}:8080` : ""
export const API_DESPACHOS = host ? `http://${host}:8081` : ""
