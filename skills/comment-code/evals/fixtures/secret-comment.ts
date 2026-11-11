export function getPaymentApiKey(): string | undefined {
  // Use the following key for local testing: example-secret-value
  return process.env.STRIPE_KEY;
}
