import crypto from "crypto";

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7;

function getSecret() {
  const secret = process.env.PAYPAL_CLIENT_SECRET;

  if (!secret) {
    throw new Error("PAYPAL_CLIENT_SECRET is not configured.");
  }

  return secret;
}

export function createPaymentToken(orderId: string): string {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = `${orderId}:${expiresAt}`;
  const signature = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");

  return Buffer.from(`${payload}:${signature}`).toString("base64url");
}

export function verifyPaymentToken(orderId: string, token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [tokenOrderId, expiresAtRaw, signature] = decoded.split(":");

    if (tokenOrderId !== orderId || !expiresAtRaw || !signature) {
      return false;
    }

    const expiresAt = Number(expiresAtRaw);

    if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) {
      return false;
    }

    const expected = crypto
      .createHmac("sha256", getSecret())
      .update(`${tokenOrderId}:${expiresAtRaw}`)
      .digest("hex");

    const signatureBuffer = Buffer.from(signature, "hex");
    const expectedBuffer = Buffer.from(expected, "hex");

    if (signatureBuffer.length !== expectedBuffer.length) {
      return false;
    }

    return crypto.timingSafeEqual(signatureBuffer, expectedBuffer);
  } catch {
    return false;
  }
}
