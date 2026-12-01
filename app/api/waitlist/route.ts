import { head, put } from "@vercel/blob";
import { normalizeSource } from "../../../lib/campaign-sources.mjs";
import { normalizeEmail, signupPath } from "../../../lib/waitlist-email.mjs";

const maxBodyBytes = 2048;

async function readPayload(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

function success() {
  return Response.json({ ok: true });
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site === "cross-site" || site === "same-site") {
    return Response.json(
      { message: "Please submit from the Flashbacks site." },
      { status: 403 },
    );
  }
  if (
    !/^application\/json(?:\s*;|$)/i.test(
      request.headers.get("content-type") ?? "",
    )
  ) {
    return Response.json(
      { message: "Submit an email address to join." },
      { status: 415 },
    );
  }

  const payload = await readPayload(request).catch(() => null);
  if (payload?.website) return success();

  const email = normalizeEmail(payload?.email);
  if (!email) {
    return Response.json(
      { message: "Enter a valid email address." },
      { status: 400 },
    );
  }

  const path = signupPath(email);
  const source = normalizeSource(payload?.source);
  try {
    await put(path, source ? JSON.stringify({ email, source }) : email, {
      access: "private",
      contentType: source ? "application/json" : "text/plain",
      addRandomSuffix: false,
      allowOverwrite: false,
    });
  } catch {
    // An existing object means this address was already saved, including concurrent submissions.
    const existing = await head(path).catch(() => null);
    if (!existing) {
      console.error("Waitlist storage unavailable");
      return Response.json(
        { message: "Couldn’t save your email. Please try again." },
        { status: 503 },
      );
    }
  }
  return success();
}
