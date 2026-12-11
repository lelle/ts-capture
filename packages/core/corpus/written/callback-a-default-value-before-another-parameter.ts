// rule: written
// site: format
// title: A default value before another parameter
// verdict: ok
// The function passed in gives its first parameter a default. Its place in
// the signature is kept, so the second parameter does not slide into it. The
// default itself is left as the code wrote it.

function each(items, format) {
  return items.map((item, index) => format(String(item), index));
}
function label(prefix = "", index) {
  return prefix + index;
}
each([1, 2], label);
