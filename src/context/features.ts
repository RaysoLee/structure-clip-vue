declare const __ENABLED_FEATURES__: string[]
declare const __CUSTOMER_ID__: string
declare const __FEATURE_ANALYTICS__: boolean
declare const __FEATURE_CRM__: boolean
declare const __FEATURE_REPORTING__: boolean

export const ENABLED_FEATURES = __ENABLED_FEATURES__
export const CUSTOMER_ID = __CUSTOMER_ID__

export function isFeatureEnabled(featureName: string): boolean {
  return ENABLED_FEATURES.includes(featureName)
}

export function getEnabledFeatures(): string[] {
  return ENABLED_FEATURES
}
