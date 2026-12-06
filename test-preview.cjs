const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname+'/preview.html', 'utf8');

function exercise() {
  function element(tagName) {
    return { tagName, handlers: {}, children: [], parentElement: {},
      addEventListener(event, fn) { this.handlers[event] = fn; },
      append(...children) { this.children.push(...children); },
      replaceChildren(...children) { this.children = children; },
      querySelectorAll(tag) { return this.children.flatMap(x => [x, ...x.children]).filter(y => y.tagName === tag); }
    };
  }
  const nodes = Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map((match) => [match[1], element('')]));
  nodes.case.value = 'terse';
  const document = { getElementById: (id) => nodes[id], createElement: element, createTextNode: (text) => ({text}) };
  vm.runInNewContext(html.match(/<script>([\s\S]+)<\/script>/)[1], {document});
  return nodes;
}
test('all case choices change the prompts, key, and checklist', () => {
  const n = exercise();
  assert.match(n.first.textContent, /Delay costs two days/);
  assert.match(n.score.textContent, /^0 of 4/);
  for (const [name, phrase, count] of [['cost', /project schedule/, 2],['wait', /before retesting/, 3]]) {
    n.case.value = name;
    n.case.handlers.change();
    assert.match(n.first.textContent, phrase);
    assert.match(n.key.textContent, phrase);
    assert.match(n.follow.textContent, /three days/);
    assert.equal(n.score.textContent.startsWith('0 of '+count), true);
  }
});
test('shows distinct practice replies and clears checks for a new reply', () => {
  const n = exercise();
  n.drift.handlers.click();
  assert.match(n.reply.textContent, /Delay by two days/);
  n.good.handlers.click();
  assert.match(n.reply.textContent, /Delay costs two days/);
  const boxes = n.checks.querySelectorAll('input');
  boxes.forEach(b => { b.checked = true; b.handlers.change(); });
  assert.match(n.score.textContent, /4 of 4 met. Passes/);
  n.drift.handlers.click();
  assert.match(n.score.textContent, /0 of 4 met/);
  boxes[0].checked = true; boxes[0].handlers.change();
  assert.match(n.score.textContent, /1 of 4 met/);
  n.reset.handlers.click();
  assert.match(n.score.textContent, /0 of 4 met/);
});
test('changing case hides prior reply and closes the answer key', () => {
  const n = exercise();
  n.good.handlers.click();
  n.key.parentElement.open = true;
  n.case.value = 'wait';
  n.case.handlers.change();
  assert.equal(n.reply.hidden, true);
  assert.equal(n.key.parentElement.open, false);
});
test('preview has no network or browser-storage dependencies', () => {
  assert.doesNotMatch(html, /\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage)\b|<script[^>]+src=/);
});
