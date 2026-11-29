import { createServer } from "node:http";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { DOMParser } from "@xmldom/xmldom";

const server = await import(pathToFileURL(resolve("release/server.mjs")));
const client = await import(pathToFileURL(resolve("release/client.mjs")));
const order = { customerName: "Ada", totalCents: 1800, currency: "USD" };
const describe = (value) =>
  `${value.customerName}: ${value.totalCents} ${value.currency}`;

const http = createServer((request, response) => {
  if (request.url === "/order.json") {
    response.setHeader("Content-Type", "application/json");
    response.end(server.createJson(order));
  } else if (request.url === "/order.xml") {
    response.setHeader("Content-Type", "application/xml");
    response.end(server.createXml(order));
  } else {
    response.writeHead(404).end();
  }
});
await new Promise((resolve, reject) => {
  http.once("error", reject);
  http.listen(0, "127.0.0.1", resolve);
});
try {
  const base = `http://127.0.0.1:${http.address().port}`;
  const json = await (await fetch(`${base}/order.json`)).text();
  const xml = await (await fetch(`${base}/order.xml`)).text();
  console.log(`JSON: ${json}`);
  console.log(`XML: ${xml}`);
  console.log(`JSON summary: ${describe(client.readJson(json))}`);
  console.log(`XML summary: ${describe(client.readXml(xml, DOMParser))}`);
} finally {
  http.close();
}
