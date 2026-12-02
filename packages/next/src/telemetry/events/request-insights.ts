export function eventRequestInsightsUsed(
  source: 'cli-list' | 'cli-get' | 'web-ui',
  fromSkill?: 'next-performance'
) {
  return {
    eventName: 'NEXT_REQUEST_INSIGHTS_USED',
    payload: { source, fromSkill },
  }
}
