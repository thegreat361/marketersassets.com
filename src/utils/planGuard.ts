export type SubscriptionSlug = 'starter' | 'pro' | 'elite' | 'agency'

const TIER_RANK: Record<SubscriptionSlug, number> = {
  starter: 1,
  pro: 2,
  elite: 3,
  agency: 4,
}

export function getSubscriptionSlug(profile: {
  subscription_status?: string
  auth_tier_level?: number
} | null): SubscriptionSlug | null {
  if (!profile) return null
  if (profile.subscription_status !== 'active') return null
  const level = profile.auth_tier_level ?? 0
  if (level >= 4) return 'agency'
  if (level >= 3) return 'elite'
  if (level >= 2) return 'pro'
  if (level >= 1) return 'starter'
  return null
}

export function isFeatureUnlocked(
  profile: { subscription_status?: string; auth_tier_level?: number } | null,
  requiredTier: SubscriptionSlug
): boolean {
  const slug = getSubscriptionSlug(profile)
  if (!slug) return false
  return TIER_RANK[slug] >= TIER_RANK[requiredTier]
}

export const PRO_REQUIRED_TIER: SubscriptionSlug = 'pro'
