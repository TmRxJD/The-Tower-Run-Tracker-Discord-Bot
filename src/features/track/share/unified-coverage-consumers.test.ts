import { describe, expect, it } from 'vitest';
import {
  TRACKER_RUN_COVERAGE_PERCENTAGE_KEYS,
  TRACKER_RUN_COVERAGE_REGISTRY,
  buildTrackerRunTableColumnValue,
  computeTrackerRunDeltaBaseline,
  getDeltaAnnotationForStat,
  resolveTrackerRunCoverage,
  type TrackerRunCoverageTableLabel,
} from '@tmrxjd/platform/tools';
import { generateCoverageDescription } from '../handlers/upload-helpers';
import { buildShareEmbed } from './share-embed';

describe('every shared coverage metric at bot consumers', () => {
  it('pins the complete existing coverage surface', () => {
    expect(TRACKER_RUN_COVERAGE_PERCENTAGE_KEYS).toEqual([
      'killsWithGoldenTowerPercentage', 'destroyedByBlackHolePercentage',
      'destroyedInSpotlightPercentage', 'taggedByDeathWavePercentage',
      'hitByOrbsPercentage', 'destroyedInGoldenBotPercentage',
      'killsWithAmplifyBotPercentage', 'summonedEnemiesPercentage',
    ]);
  });

  it.each(TRACKER_RUN_COVERAGE_PERCENTAGE_KEYS)('%s uses measured counts, zero, and unavailable uniformly', key => {
    const metric = TRACKER_RUN_COVERAGE_REGISTRY[key];
    const label = metric.label as TrackerRunCoverageTableLabel;
    const source = metric.sourceKeys[0];
    const prior = { runId: 'prior', type: 'Farming', totalEnemies: 1000, [source]: 250 };
    const current = { ...prior, runId: 'current', [source]: 500, [key]: '99%' };
    const { baseline } = computeTrackerRunDeltaBaseline([prior], 'Farming', 'last');
    expect(baseline[key]).toBe(25);
    expect(getDeltaAnnotationForStat(current, key, baseline)).toBe('(+100.00%)');
    expect(buildTrackerRunTableColumnValue(current, label)).toBe('50.0%');
    expect(generateCoverageDescription(current)).toContain(`${metric.label}: 50%`);
    const share = buildShareEmbed({ user: { username: 'fixture' }, run: current, runTypeCounts: {} }).toJSON();
    expect(share.fields?.some(field => field.value.includes(`${metric.label}: 50%`))).toBe(true);
    expect(generateCoverageDescription({ ...current, [source]: 0 })).toContain(`${metric.label}: 0%`);
    expect(buildTrackerRunTableColumnValue({ ...current, [source]: 0 }, label)).toBe('0.0%');
    for (const run of [{ totalEnemies: 1000, [key]: '99%' }, { totalEnemies: 1000, [source]: 'invalid' }, { [source]: 500 }]) {
      expect(resolveTrackerRunCoverage(run, key).percentage).toBeNull();
      expect(generateCoverageDescription(run)).not.toContain(`${metric.label}:`);
      expect(buildTrackerRunTableColumnValue(run, label)).toBe('N/A');
    }
  });

  it('keeps effect-active DW and legacy tagged values distinguishable', () => {
    const run = { totalEnemies: 1000, taggedByDeathWave: 990, killsWithDeathWave: 250 };
    expect(generateCoverageDescription(run)).toContain('Death Wave: 25%');
    expect(generateCoverageDescription({ totalEnemies: 1000, taggedByDeathWave: 990 })).not.toContain('Death Wave:');
  });
});
