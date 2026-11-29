export function createJson(order) {
  return JSON.stringify({
    schemaVersion: 1,
    x1: order.customerName,
    x2: order.totalCents,
    x3: order.currency,
  });
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function createXml(order) {
  return (
    `<order schemaVersion="1" x3="${escapeXml(order.currency)}">` +
    `<x1>${escapeXml(order.customerName)}</x1>` +
    `<x2>${escapeXml(order.totalCents)}</x2>` +
    `</order>`
  );
}
