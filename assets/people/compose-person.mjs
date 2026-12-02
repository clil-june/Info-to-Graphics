import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const hex = /^#[0-9a-f]{6}$/i;
const objectCovers = {
  clipboard: '<path fill="#626363" d="M119 154H183Q190 154 188 163L167 231Q165 237 158 237H100Q93 237 96 229L113 161Q115 154 119 154Z"/><path fill="#F5F5F3" d="M123 162H180L162 229H103Z"/><path fill="#929393" d="M139 152H160L158 164H137Z"/><path fill="#B7B8B8" d="M124 177H170L168 180H123ZM120 190H167L166 193H119ZM117 203H163L162 206H116Z"/>',
  book: '<path fill="#376E70" d="M119 154H183Q190 154 188 163L167 231Q165 237 158 237H100Q93 237 96 229L113 161Q115 154 119 154Z"/><path fill="#F5F5F3" d="M121 155H182L180 160H120Z"/><path fill="#4D8E8D" d="M121 160H187L166 231H103Z"/><path fill="#376E70" d="M114 161H121L103 231H96Z"/>',
};

function findGroup(svg, id) {
  const match = svg.match(new RegExp('<g id="' + id + '"[^>]*>[^]*?</g>'));
  if (!match) throw new Error('Missing editable part: ' + id);
  return match[0];
}

export async function loadPeopleConstructor() {
  const manifest = JSON.parse(await read('./manifest.json'));
  const config = JSON.parse(await read('./constructor.json'));
  const assets = new Map(await Promise.all(Object.entries(manifest.illustrations)
    .map(async ([id, meta]) => [id, await read('./' + meta.file)])));

  function compose(options) {
    const request = typeof options === 'string' ? { pose: options } : options;
    const { pose, profession, head, partColors = {}, prop } = request;
    const key = profession ?? pose;
    const target = manifest.illustrations[key];
    if (!target) throw new Error('Unknown pose or profession: ' + key);
    let svg = assets.get(key);

    if (head && head !== key) {
      if (!config.headCompatibility[key]?.includes(head)) {
        throw new Error('Uncalibrated head combination: ' + key + ' / ' + head);
      }
      const base = target.parts.head;
      const source = manifest.illustrations[head].parts.head;
      const [x, y] = base.pivot;
      const [u, v] = source.pivot;
      const scale = (y - base.bounds[1]) / (v - source.bounds[1]);
      let replacement = findGroup(assets.get(head), 'head');
      replacement = replacement.replace('<g id="head"', '<g id="head" transform="translate(' + x + ' ' + y + ') scale(' + scale + ') translate(' + (-u) + ' ' + (-v) + ')"');
      svg = svg.replace(findGroup(svg, 'head'), replacement);
      const [, , w, h] = target.viewBox;
      // Expand uniformly to contain the alternate hairstyle.
      svg = svg.replace(/viewBox="[^"]*"/, 'viewBox="-20 -30 ' + (w + 40) + ' ' + (h + 50) + '"');
      svg = svg.replace(/ width="\d+" height="\d+"/, ' width="' + (w + 40) + '" height="' + (h + 50) + '"');
    }

    if (prop) {
      if (!config.propCompatibility[key]?.tablet?.includes(prop)) {
        throw new Error('Uncalibrated object substitution: ' + key + ' / ' + prop);
      }
      // Cover geometry matches the existing tablet silhouette and grip points.
      const object = findGroup(svg, 'tablet');
      svg = svg.replace(object, object.replace('</g>', '<g data-object="' + prop + '">' + objectCovers[prop] + '</g></g>'));
    }

    for (const [part, colors] of Object.entries(partColors)) {
      if (!target.parts[part]) throw new Error('Unknown editable part: ' + part);
      const original = findGroup(svg, part);
      for (const [from, to] of Object.entries(colors)) {
        if (!hex.test(from) || !hex.test(to)) throw new Error('Colors must use six-digit hex RGB');
      }
      const painted = original.replace(/fill="(#[a-f0-9]{6})"/gi, (match, color) => {
        const replacement = colors[color.toUpperCase()] ?? colors[color];
        return replacement ? 'fill="' + replacement + '"' : match;
      });
      svg = svg.replace(original, painted);
    }
    return svg;
  }

  async function renderModule(category, id) {
    const module = manifest.modules[category + '/' + id];
    if (!module) throw new Error('Unknown module: ' + category + '/' + id);
    return read('./' + module.file);
  }
  return { config, manifest, compose, renderModule };
}
