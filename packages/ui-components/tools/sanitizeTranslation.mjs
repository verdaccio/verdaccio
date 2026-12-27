const TAG = /<[^>]*>?/g;
const VARIABLE = /{{[^}]*}}/g;
const LINK_TARGET = /\]\(([^)]*)\)/g;
// what is left of a link, an image or an address once the known targets are removed
const LINK_SYNTAX = /\]\s*[(:]|!\[|\/\//;

const matches = (text, pattern) => text.match(pattern) ?? [];
const linkTargets = (text) => Array.from(text.matchAll(LINK_TARGET), ([, target]) => target);
const withoutLinks = (text) => text.replace(LINK_TARGET, '');

/** Returns why a translated string cannot be used in place of its source, or undefined when it can. */
export function getTranslationProblem(source, translation) {
  if (typeof translation !== 'string') {
    return 'is not a string';
  }
  if (matches(translation, TAG).sort().join() !== matches(source, TAG).sort().join()) {
    return 'has different tags';
  }
  const variables = matches(source, VARIABLE);
  if (matches(translation, VARIABLE).some((variable) => !variables.includes(variable))) {
    return 'has unknown variables';
  }
  if (translation.includes('$t(')) {
    return 'references another string';
  }
  const targets = linkTargets(source);
  if (
    linkTargets(translation).some((target) => !targets.includes(target)) ||
    LINK_SYNTAX.test(withoutLinks(translation))
  ) {
    return 'has different links';
  }
  return undefined;
}

const isTree = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

/** Keeps the strings that match their source; the rest are reported and left out, so they fall back to English. */
export function sanitizeTranslation(source, translation, path = []) {
  const problems = [];
  const sanitized = {};
  for (const [key, sourceValue] of Object.entries(source)) {
    if (!isTree(translation) || !Object.hasOwn(translation, key)) {
      continue;
    }
    const value = translation[key];
    const keyPath = [...path, key];
    if (isTree(sourceValue)) {
      const nested = sanitizeTranslation(sourceValue, value, keyPath);
      problems.push(...nested.problems);
      if (Object.keys(nested.sanitized).length > 0) {
        sanitized[key] = nested.sanitized;
      }
      continue;
    }
    // Crowdin can export untranslated strings as ""
    const problem = value === '' ? undefined : getTranslationProblem(sourceValue, value);
    if (problem) {
      problems.push({ key: keyPath.join('.'), problem });
    } else {
      sanitized[key] = value;
    }
  }
  return { sanitized, problems };
}
