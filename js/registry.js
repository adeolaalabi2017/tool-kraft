import { CATALOG_551, CATEGORIES_12 } from './catalog-551.js?v=11';
import * as imageEngine from './engines/image-engine.js?v=11';
import * as pdfEngine from './engines/pdf-engine.js?v=11';
import * as dataEngine from './engines/data-engine.js?v=11';
import * as devEngine from './engines/dev-engine.js?v=11';
import * as textEngine from './engines/text-engine.js?v=11';
import * as designEngine from './engines/design-engine.js?v=11';
import * as fileEngine from './engines/file-engine.js?v=11';
import * as utilityEngine from './engines/utility-engine.js?v=11';
import * as businessEngine from './engines/business-engine.js?v=11';
import * as socialEngine from './engines/social-engine.js?v=11';
import * as securityEngine from './engines/security-engine.js?v=11';
import * as mediaEngine from './engines/media-engine.js?v=11';
import * as extraEngine from './engines/extra-tools-engine.js?v=11';
import * as timeEngine from './engines/time-engine.js?v=11';

const ENGINES = {
  image: imageEngine,
  pdf: pdfEngine,
  data: dataEngine,
  developer: devEngine,
  text: textEngine,
  design: designEngine,
  files: fileEngine,
  utilities: utilityEngine,
  business: businessEngine,
  social: socialEngine,
  security: securityEngine,
  media: mediaEngine
};

export const CATEGORIES = CATEGORIES_12;

export const ALL_TOOLS = CATALOG_551.map((t) => {
  const eng = extraEngine.EXTRA_TOOL_IDS.has(t.id)
    ? extraEngine
    : timeEngine.TIME_TOOL_IDS.has(t.id)
      ? timeEngine
      : (ENGINES[t.category] || devEngine);
  return {
    ...t,
    render: (initialInput) => eng.render(t, initialInput),
    mount: (container, helpers, initialInput) => eng.mount(container, t, helpers, initialInput)
  };
});

export function findToolsForFile(file) {
  const name = (file.name || '').toLowerCase();
  const type = (file.type || '').toLowerCase();
  const matches = ALL_TOOLS.filter((tool) => {
    if (!tool.accepts) return false;
    return tool.accepts.some((rule) => {
      if (rule === '*') return true;
      if (rule.endsWith('/')) return type.startsWith(rule);
      if (rule.startsWith('.')) return name.endsWith(rule);
      return type === rule;
    });
  });
  return matches.slice(0, 6);
}
