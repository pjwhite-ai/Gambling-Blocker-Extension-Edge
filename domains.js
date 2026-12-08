export function parseDomains(text) {
  const domains = new Set();
  for (const line of text.split(/\r?\n/)) {
    const value = line.trim();
    if (!value) continue;

    // Accept DNS names and pasted HTTP(S) URLs. Store only the normalized hostname.
    let host;
    try {
      const input = /^https?:\/\//i.test(value) ? value : `https://${value}`;
      const url = new URL(input);
      if (!/^https?:$/.test(url.protocol) || /[\s\\]/.test(value) || url.username || url.password) {
        throw new Error();
      }
      host = url.hostname.toLowerCase().replace(/\.$/, "");
      const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
      const labels = host.split(".");
      if (host.length > 253 || labels.length < 2 || !labels.every(part => label.test(part)) ||
          !/[a-z]/.test(labels.at(-1))) {
        throw new Error();
      }
    } catch {
      throw new Error(`Enter a valid domain or website URL. Check “${value.slice(0, 100)}”.`);
    }
    domains.add(host);
  }
  if (domains.size > 500) throw new Error("Enter up to 500 additional domains.");
  return [...domains].sort();
}

