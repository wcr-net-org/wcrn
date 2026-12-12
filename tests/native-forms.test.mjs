import { test } from "node:test";
import assert from "node:assert/strict";
import {
  defaults,
  parseDefinition,
  validateAnswers,
} from "../src/lib/native-form-schema.ts";
import { handleFormsRequest } from "../src/lib/forms-gateway.server.ts";

const host = "www.wildlifeconservationresearchnetwork.org";
const origin = `https://${host}`;
const config = {
  RESEND_API_KEY: "mock-key",
  WCRN_FORMS_FROM:
    "WCRN Forms <submissions@mail.wildlifeconservationresearchnetwork.org>",
  WCRN_FORMS_TO: "wcr.net.org@gmail.com",
  TURNSTILE_SITE_KEY: "mock-public",
  TURNSTILE_SECRET_KEY: "mock-private",
  WCRN_FORMS_ENABLED: "true",
  WCRN_FORMS_ALLOWED_HOSTS: host,
};
const oldEnv = Object.fromEntries(
  Object.keys(config).map((k) => [k, process.env[k]]),
);
const oldFetch = globalThis.fetch;
let cms, challenge, sendStatus, calls;
function setup() {
  Object.assign(process.env, config);
  cms = [];
  challenge = { success: true, hostname: host, action: "wcrn_join" };
  sendStatus = 200;
  calls = [];
  globalThis.fetch = async (input, options) => {
    const url = new URL(input);
    calls.push({ url: url.href, options });
    if (url.hostname.endsWith(".api.sanity.io"))
      return Response.json({ result: cms });
    if (url.hostname === "challenges.cloudflare.com")
      return Response.json(challenge);
    if (url.hostname === "api.resend.com")
      return Response.json(
        sendStatus === 200
          ? { id: "mock-message" }
          : { message: "mock failure" },
        { status: sendStatus },
      );
    throw new Error("Unexpected URL");
  };
}
function cleanup() {
  globalThis.fetch = oldFetch;
  for (const [key, value] of Object.entries(oldEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}
const api = (kind) => `${origin}/api/wcrn-forms?kind=${kind}`;
async function get(kind = "join") {
  return (await handleFormsRequest(new Request(api(kind)))).json();
}
async function post(kind, schema, change = {}) {
  const body = new FormData();
  const answers =
    kind === "join"
      ? { interest: "Research internship", motivation: "I enjoy ecology." }
      : kind === "stories"
        ? { storyTitle: "Field notes", story: "An observation." }
        : { species: "Duck", credit: "Test photographer" };
  for (const [k, v] of Object.entries({
    name: "Test Applicant",
    email: "applicant@example.com",
    website: "",
    version: schema.version,
    answers: JSON.stringify(answers),
    consent: "yes",
    rights: "yes",
    token: "test-token",
    submissionId: "11111111-1111-4111-8111-111111111111",
    ...change,
  }))
    if (v !== null) body.set(k, v);
  return handleFormsRequest(
    new Request(api(kind), { method: "POST", headers: { origin }, body }),
  );
}
const sent = () =>
  calls.filter((c) => c.url === "https://api.resend.com/emails");
const fakePng = () =>
  new File(
    [Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 0])],
    "duck.png",
    { type: "image/png" },
  );

test("built-in schema and field validation", () => {
  assert.equal(parseDefinition(null, "join").title, defaults.join.title);
  assert.equal(
    validateAnswers(defaults.join.fields, {
      interest: "wrong",
      motivation: "test",
    }),
    null,
  );
  assert.equal(
    validateAnswers(defaults.join.fields, { interest: "Research internship" }),
    null,
  );
  assert.equal(
    validateAnswers(defaults.join.fields, {
      interest: "Research internship",
      motivation: "ok",
      unknown: "x",
    }),
    null,
  );
  assert.ok(
    validateAnswers(defaults.join.fields, {
      interest: "Research internship",
      motivation: "ok",
    }),
  );
  assert.throws(() =>
    parseDefinition(
      {
        ...defaults.join,
        fields: [{ ...defaults.join.fields[0], id: "__proto__" }],
      },
      "join",
    ),
  );
});
test("unconfigured service is closed to email and exposes no secret", async () => {
  setup();
  try {
    delete process.env.WCRN_FORMS_ENABLED;
    assert.deepEqual(await get(), { status: "unconfigured" });
    assert.equal(calls.length, 0);
  } finally {
    cleanup();
  }
});
test("published CMS definition overrides defaults and duplicate documents fail safely", async () => {
  setup();
  try {
    cms = [{ ...defaults.join, title: "Custom questions", fields: [] }];
    assert.equal((await get()).title, "Custom questions");
    cms.push(cms[0]);
    assert.equal((await get()).status, "error");
  } finally {
    cleanup();
  }
});
test("closed CMS form is closed for GET and POST", async () => {
  setup();
  try {
    cms = [{ ...defaults.join, enabled: false }];
    assert.equal((await get()).status, "closed");
    assert.equal((await post("join", { version: "old" })).status, 409);
    assert.equal(sent().length, 0);
  } finally {
    cleanup();
  }
});
test("valid Join Us submission sends a fixed-recipient email, not secrets; stable idempotency key", async () => {
  setup();
  try {
    const s = await get();
    assert.equal(s.status, "ready");
    assert.equal(s.siteKey, "mock-public");
    assert.ok(!JSON.stringify(s).includes("mock-private"));
    for (let i = 0; i < 2; i++)
      assert.equal((await (await post("join", s)).json()).status, "submitted");
    const records = sent();
    assert.equal(records.length, 2);
    const message = JSON.parse(records[0].options.body);
    assert.deepEqual(message.to, ["wcr.net.org@gmail.com"]);
    assert.equal(message.reply_to, "applicant@example.com");
    assert.match(message.text, /I enjoy ecology/);
    assert.equal(
      records[0].options.headers["Idempotency-Key"],
      records[1].options.headers["Idempotency-Key"],
    );
  } finally {
    cleanup();
  }
});
test("Stories submits through the same endpoint", async () => {
  setup();
  try {
    challenge.action = "wcrn_stories";
    const s = await get("stories");
    assert.equal((await (await post("stories", s)).json()).status, "submitted");
    assert.match(JSON.parse(sent()[0].options.body).text, /Field notes/);
  } finally {
    cleanup();
  }
});
test("gallery requires a supported image and permission, then sends a base64 attachment", async () => {
  setup();
  try {
    challenge.action = "wcrn_gallery";
    const s = await get("gallery");
    assert.equal((await post("gallery", s)).status, 400);
    assert.equal(
      (
        await post("gallery", s, {
          photo: new File(["not an image"], "duck.png", { type: "image/png" }),
        })
      ).status,
      400,
    );
    assert.equal(
      (await post("gallery", s, { photo: fakePng(), rights: "" })).status,
      400,
    );
    assert.equal(
      (await (await post("gallery", s, { photo: fakePng() })).json()).status,
      "submitted",
    );
    const m = JSON.parse(sent()[0].options.body);
    assert.equal(m.attachments[0].filename, "wildlife-capture.png");
    assert.ok(m.attachments[0].content);
  } finally {
    cleanup();
  }
});
test("invalid answers, honeypot, missing consent, and stale versions never send", async () => {
  setup();
  try {
    const s = await get();
    for (const change of [
      { answers: "{}" },
      { email: "bad" },
      { website: "spam" },
      { consent: "" },
      { version: "old" },
    ])
      assert.ok((await post("join", s, change)).status >= 400);
    assert.equal(sent().length, 0);
  } finally {
    cleanup();
  }
});
test("reject cross-origin, failed challenge, mismatched action and hostname", async () => {
  setup();
  try {
    const s = await get();
    assert.equal(
      (
        await handleFormsRequest(
          new Request(api("join"), {
            method: "POST",
            headers: { origin: "https://other.example" },
          }),
        )
      ).status,
      403,
    );
    for (const check of [
      { success: false },
      { success: true, hostname: host, action: "wcrn_gallery" },
      { success: true, hostname: "other.example", action: "wcrn_join" },
    ]) {
      challenge = check;
      assert.equal((await post("join", s)).status, 403);
    }
    assert.equal(sent().length, 0);
  } finally {
    cleanup();
  }
});
test("provider failures are not reported as submitted", async () => {
  setup();
  try {
    const s = await get();
    sendStatus = 429;
    const r = await post("join", s);
    assert.equal(r.status, 502);
    assert.equal((await r.json()).status, "delivery_error");
  } finally {
    cleanup();
  }
});
test("oversize image and request rejected before email", async () => {
  setup();
  try {
    challenge.action = "wcrn_gallery";
    const s = await get("gallery");
    const photo = new File([new Uint8Array(3_000_001)], "big.png", {
      type: "image/png",
    });
    assert.equal((await post("gallery", s, { photo })).status, 400);
    const r = await handleFormsRequest(
      new Request(api("gallery"), {
        method: "POST",
        headers: {
          origin,
          "content-type": "multipart/form-data; boundary=test",
          "content-length": "3500000",
        },
        body: "large",
      }),
    );
    assert.equal(r.status, 400);
    assert.equal(sent().length, 0);
  } finally {
    cleanup();
  }
});
