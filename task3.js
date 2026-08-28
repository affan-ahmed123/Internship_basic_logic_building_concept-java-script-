const readline = require('readline');
function parseAttributes(openTagStr) {
  const attrRegex = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*"([^"]*)"/g;
  const matches = [...openTagStr.matchAll(attrRegex)];

  const attrsObj = {};
  for (const match of matches) {
    attrsObj[match[1]] = match[2];
  }
  return attrsObj;
}
function splitChildren(innerXml) {
  const children = [];
  const tagRegex = /<([a-zA-Z_][-a-zA-Z0-9_:.]*)([^>]*)>([\s\S]*?)<\/\1>|<([a-zA-Z_][-a-zA-Z0-9_:.]*)([^>]*)\/>/g;
  let match;
  while ((match = tagRegex.exec(innerXml)) !== null) {
    if (match[1]) {
      children.push({ tag: match[1], attrsStr: match[2], inner: match[3] });
    } else {
      children.push({ tag: match[4], attrsStr: match[5], inner: '' });
    }
  }
  return children;
}
function parseNode(tag, attrsStr, inner) {
  const node = {};

  const attrs = parseAttributes(attrsStr);
  if (Object.keys(attrs).length > 0) {
    node['@attributes'] = attrs;
  }

  const children = splitChildren(inner);

  if (children.length === 0) {
    const text = inner.trim();
    if (text) node['#text'] = text;
    return { [tag]: Object.keys(node).length ? node : (text || null) };
  }

  for (const child of children) {
    const parsedChild = parseNode(child.tag, child.attrsStr, child.inner);
    const [childTag, childValue] = Object.entries(parsedChild)[0];

    if (node[childTag] === undefined) {
      node[childTag] = childValue;
    } else if (Array.isArray(node[childTag])) {
      node[childTag].push(childValue);
    } else {
      node[childTag] = [node[childTag], childValue];
    }
  }

  return { [tag]: node };
}
function xmlToJson(xmlString) {
  const cleaned = xmlString.replace(/<\?xml[^>]*\?>/, '').trim();

  const rootMatch = /^<([a-zA-Z_][-a-zA-Z0-9_:.]*)([^>]*)>([\s\S]*)<\/\1>$/.exec(cleaned);
  if (!rootMatch) {
    throw new Error('XML format invalid hai ya root tag properly close nahi hua.');
  }

  return parseNode(rootMatch[1], rootMatch[2], rootMatch[3]);
}
async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log('=== XML -> JSON CONVERTER (Direct Paste, No File) ===');
  console.log('Apni XML yahan paste karo (multiple lines chalengi).');
  console.log('Jab khatam ho jaye, ek nayi line mein "END" likho aur Enter dabao.\n');

  const lines = [];

  for await (const line of rl) {
    if (line.trim().toUpperCase() === 'END') {
      break;
    }
    lines.push(line); 
  }

  rl.close();
  const fullXml = lines.join('\n');
  if (fullXml.trim() === '') {
    console.log('\nERROR: Koi XML paste nahi kiya gaya.');
    return;
  }

  try {
    const jsonResult = xmlToJson(fullXml);
    const jsonText = JSON.stringify(jsonResult, null, 2);

    console.log('\nConverted JSON:');
    console.log(jsonText);

  } catch (err) {
    console.log('\nXML parsing FAIL ho gaya.');
    console.log('Reason: ' + err.message);
    console.log('Tip: check karo ki har tag properly <tag>...</tag> se band hua hai.');
  }
}

main();
