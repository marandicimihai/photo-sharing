import { createHash } from "node:crypto";

export function normalizeEmail(value) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254) return null;
  const parts = email.split("@");
  if (parts.length !== 2) return null;
  const [local, domain] = parts;
  const atom = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+$/;
  const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  const labels = domain.split(".");
  return local.length <= 64 &&
    local.split(".").every((piece) => atom.test(piece)) &&
    labels.length >= 2 &&
    labels.every((label) => domainLabel.test(label)) &&
    /^[a-z][a-z0-9-]+$/.test(labels.at(-1))
    ? email
    : null;
}

export const signupPrefix = "signups/";

export function signupPath(email) {
  return (
    signupPrefix + createHash("sha256").update(email).digest("hex") + ".txt"
  );
}
