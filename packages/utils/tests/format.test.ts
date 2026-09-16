import { describe, it, expect } from 'vitest';
import { fmtTimeRange } from '../src/format';

describe('fmtTimeRange', () => {
  it('formats a same-day range joined by an en dash', () => {
    const out = fmtTimeRange(new Date(2026, 8, 15, 8, 0), new Date(2026, 8, 15, 9, 30), 'en-US');
    expect(out).toBe('8:00 AM – 9:30 AM');
  });

  it('prefixes the start day when the range crosses midnight', () => {
    const out = fmtTimeRange(new Date(2026, 8, 15, 22, 0), new Date(2026, 8, 16, 7, 0), 'en-US');
    expect(out).toBe('Tue, Sep 15, 10:00 PM – 7:00 AM');
  });

  it('accepts ISO date strings', () => {
    const out = fmtTimeRange('2026-09-15T08:00:00', '2026-09-15T09:00:00', 'en-US');
    expect(out).toBe('8:00 AM – 9:00 AM');
  });
});
