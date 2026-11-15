import { del, get, list } from "@vercel/blob";
import {
  normalizeEmail,
  signupPath,
  signupPrefix,
} from "../lib/waitlist-email.mjs";

const [command, rawEmail] = process.argv.slice(2);

async function download(path) {
  const result = await get(path, { access: "private", useCache: false });
  if (result?.statusCode !== 200) return null;
  return new Response(result.stream).text();
}

if (command === "export") {
  console.log("email");
  let cursor;
  do {
    const page = await list({ prefix: signupPrefix, cursor });
    for (const { pathname } of page.blobs) {
      const email = await download(pathname);
      if (email) console.log('"' + email.replaceAll('"', '""') + '"');
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
} else if (command === "check" || command === "delete") {
  const email = normalizeEmail(rawEmail);
  if (!email) throw new Error("Supply a valid email address.");
  const path = signupPath(email);
  if (command === "delete") await del(path);
  const stored = await download(path);
  console.log(stored === email ? "Email stored." : "Email absent.");
  if ((command === "check") !== (stored === email)) process.exitCode = 1;
} else {
  throw new Error("Use export, check <email>, or delete <email>.");
}
