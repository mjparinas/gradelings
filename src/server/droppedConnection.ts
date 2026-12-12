// A request to the database (or another service) whose connection was cut before it answered:
// Node's fetch says "fetch failed" with the socket's reason as its cause ("other side closed",
// a reset or a timeout). Nothing was wrong with the request, so a route a device polls again in a
// few seconds can answer 503 instead of reporting an error.

const DROPPED = /other side closed|socket hang up|ECONNRESET|ETIMEDOUT|EPIPE|UND_ERR_SOCKET|UND_ERR_CONNECT_TIMEOUT/i;

export function isDroppedConnection(err: unknown): boolean {
  for (let e: unknown = err, depth = 0; e && depth < 5; e = (e as { cause?: unknown }).cause, depth++) {
    if (!(e instanceof Error)) return false;
    const code = (e as { code?: unknown }).code;
    if (DROPPED.test(e.message) || (typeof code === "string" && DROPPED.test(code))) return true;
    if (e.name === "SocketError") return true;
    if (e instanceof TypeError && e.message === "fetch failed" && !e.cause) return true;
  }
  return false;
}
