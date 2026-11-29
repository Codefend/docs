export function createJson(order) {
  return JSON.stringify({
    schemaVersion: 1,
    m_customerName: order.customerName,
    m_totalCents: order.totalCents,
    m_currency: order.currency,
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
    `<order schemaVersion="1" m_currency="${escapeXml(order.currency)}">` +
    `<m_customerName>${escapeXml(order.customerName)}</m_customerName>` +
    `<m_totalCents>${escapeXml(order.totalCents)}</m_totalCents>` +
    `</order>`
  );
}
