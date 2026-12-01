import { describe, expect, it } from 'vitest'
import { buildLifetimeSubmissionResultEmbed, buildSubmissionResultEmbed } from './tracker-submission-embeds'

describe('tracker submission embeds', () => {
  it('does not promote normalized hit aliases or legacy DW tags into canonical coverage', () => {
    const embed = buildSubmissionResultEmbed({
      data: {
        'Total Enemies': '1000',
        'Enemies Hit By Black Hole': '900',
        'Enemies Hit by Orbs': '800',
        'Tagged by Death Wave': '700',
        destroyedInSpotlight: '500',
      },
      isUpdate: false, runTypeCounts: {}, hasScreenshot: false,
    });
    const fields = (embed.data.fields ?? []).map(field => field.value).join('\n');
    expect(fields).toContain('Spotlight: 50%');
    expect(fields).not.toContain('Black Hole:');
    expect(fields).not.toContain('Orbs:');
    expect(fields).not.toContain('Death Wave:');
  })

  it('shows missing metrics as unavailable and preserves explicit zero', () => {
    const missing = buildSubmissionResultEmbed({data: {}, isUpdate: false, runTypeCounts: {}, hasScreenshot: false}).data.description!;
    expect(missing).toContain('Coins: **Unavailable**');
    expect(missing).toContain('Shards: **Unavailable**');
    const zero = buildSubmissionResultEmbed({data: {totalCoins: 0, totalCells: '0', totalDice: 0}, isUpdate: false, runTypeCounts: {}, hasScreenshot: false}).data.description!;
    expect(zero).toContain('Coins: **0**');
    expect(zero).toContain('Cells: **0**');
    expect(zero).toContain('Dice: **0**');
  })
  it('builds the run submission embed with normalized coverage fields', () => {
    const embed = buildSubmissionResultEmbed({
      data: {
        tierDisplay: '12+',
        wave: 3456,
        roundDuration: '1h2m3s',
        totalCoins: '12345',
        totalCells: '67',
        totalDice: '8',
        killedBy: 'Boss',
        date: '2026-03-13',
        time: '12:34:56',
        type: 'Farming',
        notes: 'test note',
        'Total Enemies': '5000',
        'Destroyed By Orbs': '1200',
      },
      isUpdate: false,
      runTypeCounts: { Farming: 4 },
      hasScreenshot: false,
      screenshotUrl: null,
    })

    expect(embed.data.title).toBeTruthy()
    expect(embed.data.description).toContain('4')
    expect(embed.data.description).toContain('🔢 Tier: **12+**')
    expect(embed.data.fields?.some(field => field.name.includes('notes') || field.name.includes('Notes'))).toBe(true)
    expect(embed.data.fields?.some(field => String(field.value).includes('Coverage'))).toBe(false)
  })

  it('does not treat destroyed-by-orbs as enemies-hit-by-orbs coverage', () => {
    const embed = buildSubmissionResultEmbed({
      data: {
        tierDisplay: '12+',
        wave: 3456,
        roundDuration: '1h2m3s',
        totalCoins: '12345',
        totalCells: '67',
        totalDice: '8',
        killedBy: 'Boss',
        type: 'Farming',
        ['Total Enemies']: '5000',
        ['Destroyed By Orbs']: '1200',
      },
      isUpdate: false,
      runTypeCounts: { Farming: 1 },
      hasScreenshot: false,
      screenshotUrl: null,
    })

    expect(embed.data.fields?.some(field => String(field.value).includes('Orbs:')) ?? false).toBe(false)
  })

  it('shows coverage for canonical killed-with-Orbs and summoned-enemy fields', () => {
    const embed = buildSubmissionResultEmbed({
      data: {
        tierDisplay: '12+',
        wave: 3456,
        roundDuration: '1h2m3s',
        totalCoins: '12345',
        totalCells: '67',
        totalDice: '8',
        killedBy: 'Boss',
        type: 'Farming',
        totalEnemies: '5000',
        killsWithOrbs: '1200',
        enemiesHitByOrbs: '4500',
        guardianSummonedEnemies: '300',
      },
      isUpdate: false,
      runTypeCounts: { Farming: 1 },
      hasScreenshot: false,
      screenshotUrl: null,
    })

    expect(embed.data.fields?.some(field => String(field.value).includes('Orbs: 24%'))).toBe(true)
    expect(embed.data.fields?.some(field => String(field.value).includes('Summoned: 6%'))).toBe(true)
  })

  it('uses killed-with-Black-Hole rather than hits or direct destruction', () => {
    const embed = buildSubmissionResultEmbed({
      data: {
        tierDisplay: '12+',
        wave: 3456,
        roundDuration: '1h2m3s',
        totalCoins: '12345',
        totalCells: '67',
        totalDice: '8',
        killedBy: 'Boss',
        type: 'Farming',
        totalEnemies: '5000',
        killsWithBlackHole: '1250',
        enemiesHitByBlackHole: '4500',
        destroyedByBlackHole: '5',
      },
      isUpdate: false,
      runTypeCounts: { Farming: 1 },
      hasScreenshot: false,
      screenshotUrl: null,
    })

    expect(embed.data.fields?.some(field => String(field.value).includes('Black Hole: 25%'))).toBe(true)
  })

  it('builds the lifetime submission embed with entry date and screenshot placeholder', () => {
    const embed = buildLifetimeSubmissionResultEmbed({
      data: {
        date: '2026-03-13',
        coinsEarned: '1000',
        wavesCompleted: '200',
      },
      isUpdate: true,
      totalEntries: 3,
      hasScreenshot: true,
    })

    expect(embed.data.description).toContain('3')
    expect(embed.data.fields?.[0]?.name).toBe('📅 Entry Date')
    expect(embed.data.image?.url).toBe('attachment://screenshot.png')
  })
})
