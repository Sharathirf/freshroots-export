/** Contract for a future read-only, privacy-reviewed metrics integration. */
export type MetricsResult = { status: 'not_connected'; message: string };
export interface MetricsAdapter { fetch(): Promise<MetricsResult> }
export class NotConnected implements MetricsAdapter {
  async fetch(): Promise<MetricsResult> {
    return { status: 'not_connected', message: 'DATA SOURCE NOT CONNECTED — no user metrics are available. A read-only, aggregated adapter with verified AUTO_TEST exclusions must be configured and reviewed.' };
  }
}
export async function fetchUserMetrics(): Promise<MetricsResult> {
  // Never accept arbitrary JSON or claim that test users have been excluded.
  return new NotConnected().fetch();
}
