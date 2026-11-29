function checkOrder(order) {
  if (
    typeof order.customerName !== "string" ||
    !Number.isInteger(order.totalCents) ||
    typeof order.currency !== "string"
  ) {
    throw new Error("Unexpected order fields");
  }
  return order;
}

export function readJson(payload) {
  const data = JSON.parse(payload);
  if (data.schemaVersion !== 1) throw new Error("Unsupported schema version");
  return checkOrder({
    customerName: data.m_customerName,
    totalCents: data.m_totalCents,
    currency: data.m_currency,
  });
}

export function readXml(payload, Parser = DOMParser) {
  const document = new Parser().parseFromString(payload, "application/xml");
  const order = document.documentElement;
  if (
    document.getElementsByTagName("parsererror").length ||
    order.tagName !== "order" ||
    order.getAttribute("schemaVersion") !== "1"
  ) {
    throw new Error("Unsupported XML order");
  }
  const customer = order.getElementsByTagName("m_customerName").item(0);
  const total = order.getElementsByTagName("m_totalCents").item(0);
  if (!customer || !total || !order.hasAttribute("m_currency")) {
    throw new Error("Unexpected order fields");
  }
  return checkOrder({
    customerName: customer.textContent,
    totalCents: Number(total.textContent),
    currency: order.getAttribute("m_currency"),
  });
}
