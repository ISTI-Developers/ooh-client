export interface AverageImpressions {
  daily: number
  weekly: number
  monthly: number
}

export type Period = "daily" | "weekly" | "monthly"

export default interface ImpressionTrend {
  period: string
  impressions: number
}
