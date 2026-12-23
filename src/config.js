// Public, non-secret setting: where the generate proxy lives.
// Android emulator cannot reach host localhost; use http://10.0.2.2:3000 there.
export const GENERATE_URL =
  process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api/generate';
