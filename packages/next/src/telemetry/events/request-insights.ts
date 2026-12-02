export function eventRequestInsightsUsed(
  source: 'cli-list' | 'cli-get' | 'web-ui',
  fromSkill: boolean
) {
  return {
    eventName: 'NEXT_REQUEST_INSIGHTS_USED',
    payload: { source, fromSkill },
  }
}
