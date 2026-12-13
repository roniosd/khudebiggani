import { test } from "node:test";
import assert from "node:assert/strict";
import { parseAssignRows, readRow } from "./assignRows.mjs";

test("reads the documented key names", () => {
  const [row] = parseAssignRows(JSON.stringify([
    { bookBn: "নিষিদ্ধ লোবান", bookEn: "Nishiddho Loban", authorBn: "সৈয়দ শামসুল হক", authorEn: "Syed Shamsul Haq", categoryBn: "সমকালীন উপন্যাস", categoryEn: "Contemporary Novel" },
  ]));
  assert.equal(row.bookBn, "নিষিদ্ধ লোবান");
  assert.equal(row.authorEn, "Syed Shamsul Haq");
  assert.equal(row.categoryBn, "সমকালীন উপন্যাস");
});

test("tolerates snake_case, spaces and the categoyEn typo", () => {
  const [row] = parseAssignRows(JSON.stringify([
    { "book name bangla": "ক", "author_bn": "খ", "categoyEn": "Poetry" },
  ]));
  assert.equal(row.bookBn, "ক");
  assert.equal(row.authorBn, "খ");
  assert.equal(row.categoryEn, "Poetry");
});

test("accepts a wrapped object as well as a bare array", () => {
  for (const body of ['{"data":[{"bookBn":"ক"}]}', '{"results":[{"bookBn":"ক"}]}', '[{"bookBn":"ক"}]']) {
    assert.equal(parseAssignRows(body).length, 1, body);
  }
});

test("trims whitespace and takes the first entry of an array value", () => {
  const row = readRow({ bookBn: "  ক  ", authorBn: ["অ", "ব"] });
  assert.equal(row.bookBn, "ক");
  assert.equal(row.authorBn, "অ");
});

test("missing fields read as empty string, never undefined", () => {
  const row = readRow({ bookBn: "ক" });
  for (const value of Object.values(row)) assert.equal(typeof value, "string");
});

test("each failure gets its own message, not a blanket 'Invalid JSON'", () => {
  const cases = [
    ["", /paste/],
    ["{not json", /গঠনটি ভুল/],
    ['{"foo":1}', /array নয়/],
    ["[{}]", /বইয়ের নাম/],
    ['[{"authorBn":"খ"}]', /বইয়ের নাম/],
  ];
  const seen = new Set();
  for (const [input, pattern] of cases) {
    let error;
    try { parseAssignRows(input); } catch (caught) { error = caught; }
    assert.ok(error, `expected a throw for input ${JSON.stringify(input)}`);
    assert.match(error.message, pattern, `for input ${JSON.stringify(input)}`);
    seen.add(error.message);
  }
  assert.equal(seen.size, 4, "messages should distinguish the failure modes");
});

test("rows without a book name are dropped, the rest survive", () => {
  const rows = parseAssignRows('[{"bookBn":"ক"},{"authorBn":"x"},null,"str",{"bookEn":"B"}]');
  assert.equal(rows.length, 2);
});
