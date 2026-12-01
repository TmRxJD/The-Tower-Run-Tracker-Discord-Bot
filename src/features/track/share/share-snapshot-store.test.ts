import { describe, expect, it, vi } from 'vitest';
import { readShareSnapshot, saveShareSnapshot } from './share-snapshot-store';
import { TRACKER_RUN_COVERAGE_PERCENTAGE_KEYS } from '@tmrxjd/platform/tools';

const kv = vi.hoisted(() => ({ get: vi.fn(), set: vi.fn() }));
vi.mock('../../../services/idb', () => ({ getTrackerKv: kv.get, setTrackerKv: kv.set }));

describe('coverage baseline compatibility in saved shares', () => {
  const run = { killsWithOrbs: '42', totalEnemies: '100' };
  const deltaResult = { mode: 'last' as const, comparisonLabel: 'vs Last Run',
    baseline: { hitByOrbsPercentage: 90, destroyedInSpotlightPercentage: 80, coins: 100 } };
  const snapshot = { ref: 'share-ref', userId: 'user', run, sharerName: 'test', deltaResult };

  it('opens older shares without reusing unverifiable precomputed coverage comparisons', async () => {
    kv.get.mockResolvedValueOnce(snapshot);
    const loaded = await readShareSnapshot(snapshot.ref);
    expect(loaded?.run).toEqual(run);
    expect(loaded?.deltaResult?.baseline).toEqual({ coins: 100 });
    expect(snapshot.deltaResult.baseline.hitByOrbsPercentage).toBe(90);
    expect(kv.set).not.toHaveBeenCalled();
  });

  it('round trips a canonically computed baseline', async () => {
    await saveShareSnapshot(snapshot);
    const stored = kv.set.mock.lastCall?.[1];
    expect(stored.coverageVersion).toBe(2);
    kv.get.mockResolvedValueOnce(stored);
    expect((await readShareSnapshot(snapshot.ref))?.deltaResult).toEqual(deltaResult);
  });

  it('invalidates every version-one coverage baseline while keeping measured-zero comparisons in version two', async () => {
    const baseline = { coins: 100, ...Object.fromEntries(TRACKER_RUN_COVERAGE_PERCENTAGE_KEYS.map(key => [key, 0])) };
    kv.get.mockResolvedValueOnce({ ...snapshot, coverageVersion: 1, deltaResult: { ...deltaResult, baseline } });
    expect((await readShareSnapshot(snapshot.ref))?.deltaResult?.baseline).toEqual({ coins: 100 });
    kv.get.mockResolvedValueOnce({ ...snapshot, coverageVersion: 2, deltaResult: { ...deltaResult, baseline } });
    expect((await readShareSnapshot(snapshot.ref))?.deltaResult?.baseline).toEqual(baseline);
  });
});
