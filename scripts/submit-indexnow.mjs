const origin = "https://finmy3global.com";
const key = process.env.INDEXNOW_KEY;
const paths = process.argv.slice(2);

if (!key || !/^[A-Za-z0-9-]{8,128}$/.test(key) || paths.length === 0 || paths.length > 10000) {
  throw new Error("Set INDEXNOW_KEY and provide 1–10000 changed, added, or removed public paths.");
}

const isPublicPath = (path) =>
  /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path) && !/^\/(?:api|admin)(?:\/|$)/.test(path);

if (!paths.every(isPublicPath)) {
  throw new Error(
    "Provide canonical public URL paths only, without queries, fragments, or trailing slashes.",
  );
}

const keyLocation = origin + "/" + key + ".txt";
const verification = await fetch(keyLocation, {
  redirect: "error",
  signal: AbortSignal.timeout(10000),
});

if (!verification.ok || (await verification.text()).trim() !== key) {
  throw new Error("The canonical host must serve the IndexNow key at /<key>.txt.");
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(origin).host,
    key,
    keyLocation,
    urlList: [...new Set(paths)].map((path) => origin + path),
  }),
  signal: AbortSignal.timeout(10000),
});

if (![200, 202].includes(response.status)) {
  throw new Error("IndexNow returned HTTP " + response.status + ".");
}

console.log("IndexNow accepted the notification (HTTP " + response.status + ").");
