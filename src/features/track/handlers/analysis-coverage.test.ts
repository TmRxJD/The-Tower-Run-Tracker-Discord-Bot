import { expect, it, vi } from 'vitest';
vi.mock('../tracker-api-client', () => ({ getLastRun: vi.fn() }));
vi.mock('./error-handlers', () => ({ logError: vi.fn() }));
import { resolveAnalysisChartValue } from './analysis-handlers';

it('chart coverage uses the same canonical game report counts, including zero and missing values', () => {
  const run = { totalEnemies: '1 000', killsWithBlackHole: '0', killsWithDeathWave: '450',
    coverageOrbsPct: '97', coverageBhPct: '92', coverageDwPct: '50', enemiesHitByOrbs: '970',
    rawParseFields: { killsWithOrbs: '525[52,5%]' } };
  expect(resolveAnalysisChartValue('coverageBhPct', run)).toBe(0);
  expect(resolveAnalysisChartValue('coverageOrbsPct', run)).toBe(52.5);
  expect(resolveAnalysisChartValue('coverageDwPct', run)).toBe(45);
  expect(resolveAnalysisChartValue('coverageOrbsPct', { ...run, rawParseFields: {} })).toBeNull();
  expect(resolveAnalysisChartValue('coverageDwPct', { totalEnemies: '1000', taggedByDeathWave: '450' })).toBeNull();
});
