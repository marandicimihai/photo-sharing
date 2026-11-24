import { del, get, list } from "@vercel/blob";
import { campaignSources, normalizeSource } from "../lib/campaign-sources.mjs";
import {
  normalizeEmail,
  signupPath,
  signupPrefix,
} from "../lib/waitlist-email.mjs";

const [command, argument, endArgument] = process.argv.slice(2);

async function download(path) {
  const result = await get(path, { access: "private", useCache: false });
  if (result?.statusCode !== 200) return null;
  const text = await new Response(result.stream).text();
  if (!text.startsWith("{")) return { email: text, source: "direct" };

  const record = JSON.parse(text);
  return { email: record.email, source: normalizeSource(record.source) ?? "direct" };
}

if (command === "export" || command === "report") {
  const start = argument ? Date.parse(argument) : -Infinity;
  const end = endArgument ? Date.parse(endArgument) : Infinity;
  if (command === "report" && !(start < end)) {
    throw new Error("Supply a valid start and end in ISO 8601 format.");
  }

  const counts = new Map([...campaignSources, "direct"].map((source) => [source, 0]));
  if (command === "export") console.log("email");
  let cursor;
  do {
    const page = await list({ prefix: signupPrefix, cursor });
    for (const { pathname, uploadedAt } of page.blobs) {
      if (command === "report" && (+uploadedAt < start || +uploadedAt >= end)) continue;
      const record = await download(pathname);
      if (!record?.email) continue;
      if (command === "export") {
        console.log('"' + record.email.replaceAll('"', '""') + '"');
      } else {
        counts.set(record.source, counts.get(record.source) + 1);
      }
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  if (command === "report") {
    console.log("source,signups");
    for (const [source, count] of counts) console.log(`${source},${count}`);
  }
} else if (command === "check" || command === "delete") {
  const email = normalizeEmail(argument);
  if (!email) throw new Error("Supply a valid email address.");
  const path = signupPath(email);
  if (command === "delete") await del(path);
  const stored = (await download(path))?.email === email;
  console.log(stored ? "Email stored." : "Email absent.");
  if ((command === "check") !== stored) process.exitCode = 1;
} else {
  throw new Error("Use export, report [start] [end], check <email>, or delete <email>.");
}
