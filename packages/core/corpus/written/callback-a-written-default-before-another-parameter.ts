// rule: written
// site: format
// title: A written type with a default, before another parameter
// verdict: ok
// The function passed in writes a type for its first parameter and gives it a
// default. A required parameter follows, so the signature keeps the first one
// required too: an optional parameter cannot come before a required one.

function each(items, format) {
  return items.map((item, index) => format(String(item), index));
}
function label(prefix: string = "", index) {
  return prefix + index;
}
each([1, 2], label);
