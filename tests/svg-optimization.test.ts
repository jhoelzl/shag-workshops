import { optimize } from 'svgo';
import { describe, expect, it } from 'vitest';

describe('SVG optimization', () => {
  it('inlines styles using structural selectors', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg"><style>g > .target:first-child { fill: red } g > .target:last-child { fill: blue }</style><g><rect class="target" width="10" height="10"/><circle class="target" cx="15" cy="15" r="3"/></g></svg>';
    const result = optimize(svg, { plugins: ['inlineStyles'] }).data;

    expect(result).toContain('<rect width="10" height="10" style="fill:red"/>');
    expect(result).toContain('<circle cx="15" cy="15" r="3" style="fill:blue"/>');
  });

  it('preserves styles selected by class and sibling selectors', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>.shape{fill:red} #first + circle{stroke:blue}</style><rect id="first" class="shape" width="10" height="10"/><circle cx="15" cy="15" r="3"/></svg>';
    const result = optimize(svg).data;

    expect(result).toContain('style="fill:red"');
    expect(result).toContain('style="stroke:#00f"');
  });
});
