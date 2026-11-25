import assert from "node:assert/strict";
import test from "node:test";
import "./helpers/resolve-typescript.mjs";

const { renderStreamInput } = await import("../app/lib/claude-code.ts");
const blocks = (messages, context) => JSON.parse(renderStreamInput(messages, context)).message.content;
const contentOnly = (items) => items.map((item) => {
  const copy = structuredClone(item);
  delete copy.cache_control;
  return copy;
});

test("another round preserves earlier blocks even when transient context changes", () => {
  const history = [
    { role: "user", content: "First question" },
    { role: "assistant", content: "First answer" },
    { role: "user", content: "Second question" },
  ];
  const original = structuredClone(history);
  const first = blocks(history, "Yesterday's state");
  const second = blocks([...history,
    { role: "assistant", content: "Second answer" },
    { role: "user", content: "Third question" },
  ], "Today's state");
  assert.deepEqual(contentOnly(first.slice(0, history.length)), contentOnly(second.slice(0, history.length)));
  assert.deepEqual(history, original);
  assert.equal(second.at(-2).text, "Today's state");
  assert.deepEqual(second.at(-3).cache_control, { type: "ephemeral", ttl: "1h" });
  assert.equal(second.filter((block) => block.cache_control).length, 1);
  assert.equal(second.at(-2).cache_control, undefined);
  assert.ok(!JSON.stringify(second).includes("Yesterday's state"));
  assert.match(second.at(-1).text, /最后一条用户消息/);
});

test("changing turn context never changes earlier image or text blocks", () => {
  const image = { type: "image", source: { type: "base64", media_type: "image/png", data: "abcd" } };
  const history = [{ role: "user", content: [image, { type: "text", text: "Look" }] }];
  const first = blocks(history, "State A");
  const second = blocks(history, "State B");
  assert.deepEqual(first.slice(0, 2), second.slice(0, 2));
  assert.deepEqual(contentOnly([second[1]])[0], image);
  assert.equal(image.cache_control, undefined);
});
