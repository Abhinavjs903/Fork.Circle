const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/=/g, "").replace(/\\+/g, "-").replace(/\\//g, "_");
}

function fromBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function signature(payload: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
  const signed = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return toBase64Url(new Uint8Array(signed));
}

export async function createAdminAccessGrant(email: string, secret: string) {
  const payload = toBase64Url(encoder.encode(JSON.stringify({
    email: email.trim().toLowerCase(),
    expiresAt: Date.now() + 60_000,
  })));
  return payload + "." + await signature(payload, secret);
}

export async function verifyAdminAccessGrant(token: string, secret: string, allowedEmails: string[]) {
  try {
    const [payload, suppliedSignature, extra] = token.split(".");
    if (!payload || !suppliedSignature || extra) return false;
    const expectedSignature = await signature(payload, secret);
    const expectedBytes = fromBase64Url(expectedSignature);
    const suppliedBytes = fromBase64Url(suppliedSignature);
    if (expectedBytes.length !== suppliedBytes.length) return false;
    let mismatch = 0;
    for (let i = 0; i < expectedBytes.length; i++) mismatch |= expectedBytes[i] ^ suppliedBytes[i];
    if (mismatch !== 0) return false;

    const decoded = JSON.parse(new TextDecoder().decode(fromBase64Url(payload))) as {
      email?: string;
      expiresAt?: number;
    };
    return Boolean(
      decoded.email &&
      typeof decoded.expiresAt === "number" &&
      decoded.expiresAt >= Date.now() &&
      allowedEmails.includes(decoded.email)
    );
  } catch {
    return false;
  }
}
