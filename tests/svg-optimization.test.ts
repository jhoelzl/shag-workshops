import { describe, expect, it } from 'vitest';
import { optimize } from 'svgo';

describe('SVG optimization', () => {
  it('inlines styles using structural selectors', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg"><style>g > .target:first-child { fill: red } g > .target:last-child { fill: blue }</style><g><rect class="target" width="10" height="10"/><circle class="target" cx="15" cy="15" r="3"/></g></svg>';
    const result = optimize(svg, { plugins: ['inlineStyles'] }).data;

    expect(result).toContain('<rect width="10" height="10" style="fill:red"/>');
    expect(result).toContain('<circle cx="15" cy="15" r="3" style="fill:blue"/>');
  });
});
