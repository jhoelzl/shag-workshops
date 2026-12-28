import { optimize } from 'svgo';
import { describe, expect, it } from 'vitest';

describe('Astro SVG optimization', () => {
  it('preserves styles selected by class and sibling selectors', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>.shape{fill:red} #first + circle{stroke:blue}</style><rect id="first" class="shape" width="10" height="10"/><circle cx="15" cy="15" r="3"/></svg>';

    const result = optimize(svg).data;

    expect(result).toContain('style="fill:red"');
    expect(result).toContain('style="stroke:#00f"');
  });
});
