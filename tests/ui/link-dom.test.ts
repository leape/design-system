import { describe, expect, it } from 'vitest';
import { externalAttrs, isExternal } from '../../src/dom/link.js';

const OWN = 'https://example.com';

describe('isExternal', () => {
  it.each(['https://other.org/page', 'http://other.org', 'HTTPS://other.org', '//other.org/x'])(
    'is true for another host: %s',
    (href) => expect(isExternal(href, OWN)).toBe(true),
  );

  it.each(['/about', 'about', '#top', '?q=1', 'mailto:a@example.org', 'tel:+491234', ''])(
    'is false without an http(s) host: %s',
    (href) => expect(isExternal(href, OWN)).toBe(false),
  );

  it('is false for the own host, with or without a trailing slash in ownOrigin', () => {
    expect(isExternal('https://example.com/work', OWN)).toBe(false);
    expect(isExternal('https://example.com/work', `${OWN}/`)).toBe(false);
    expect(isExternal('//example.com/work', OWN)).toBe(false);
  });

  it('does not mistake a longer host for the own one', () => {
    expect(isExternal('https://example.com.other.org', OWN)).toBe(true);
  });

  it('treats every absolute URL as external without ownOrigin', () => {
    expect(isExternal('https://example.com')).toBe(true);
  });

  it('is false for malformed URLs instead of throwing', () => {
    expect(isExternal('https://', OWN)).toBe(false);
  });
});

describe('externalAttrs', () => {
  it('returns new-tab attributes for external links only', () => {
    expect(externalAttrs('https://other.org', OWN)).toEqual({
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    expect(externalAttrs('/about', OWN)).toEqual({});
  });
});
