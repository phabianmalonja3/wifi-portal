const routers = [
  { name: "magufuli", ip: "154.73.65.20" },
  { name: "mabibo", ip: "154.73.65.30" }
];

export async function queryRouter(routerName: string, path: string, method = 'GET', body?: any) {
  const router = routers.find(r => r.name === routerName);
  if (!router) throw new Error("Router not found");

  // Basic Auth Credentials
  const auth = Buffer.from(`voucherGenerator:Imama.1909`).toString('base64');

  const response = await fetch(`https://${router.ip}/rest/${path}`, {
    method,
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
    // RouterOS often uses self-signed certs; in Node.js/Next.js you may need:
    // next: { revalidate: 0 } 
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`MikroTik Error: ${errorText}`);
  }

  return response.json();
}