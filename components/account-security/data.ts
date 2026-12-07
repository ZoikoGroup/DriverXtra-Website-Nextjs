import type { Faq } from "@/components/ui/FaqSection";

export const methods = [
  {
    method: "Passkey",
    how: "Sign in with your fingerprint, face or device PIN on a supported device.",
    note: "Resists fake sign-in pages. Not every device supports passkeys.",
  },
  {
    method: "Authenticator app",
    how: "Enter the current code from an app on your phone.",
    note: "Stronger than a password alone. A fake site could still trick you into typing a code.",
  },
  { method: "Password", how: "Something you remember.", note: "Use a long, unique password. Weakest on its own." },
  { method: "Backup codes", how: "One-time codes for when you lose your device.", note: "Each works once. Store them offline." },
];

export const scams = [
  "“I've sent you a code — read it back to confirm you're real.” That code signs someone into your account.",
  "A link to a fake DriverXtra sign-in page in a message or email.",
  "Someone posing as support asking to share your screen.",
  "A buyer asking you to move to another app and “verify” there.",
];

export type MethodId = "passkey" | "authenticator" | "password" | "backup";

/** Sample Security Centre data. Synthetic — no real account is involved. */
export const demoMethods: { id: MethodId; label: string; weight: number; defaultOn: boolean; detail: string }[] = [
  { id: "passkey", label: "Passkey", weight: 40, defaultOn: false, detail: "Strongest option on supported devices" },
  { id: "authenticator", label: "Authenticator app", weight: 30, defaultOn: true, detail: "Codes from an app on your phone" },
  { id: "password", label: "Password", weight: 15, defaultOn: true, detail: "Last changed 4 months ago" },
  { id: "backup", label: "Backup codes", weight: 15, defaultOn: false, detail: "10 one-time codes, stored offline" },
];

export const demoDevices = [
  { id: "d1", name: "Laptop · Chrome", place: "London, UK", when: "Active now", current: true },
  { id: "d2", name: "iPhone · DriverXtra app", place: "London, UK", when: "2 hours ago", current: false },
  { id: "d3", name: "Windows PC · Edge", place: "Manchester, UK", when: "12 days ago", current: false },
];

export const demoActivity = [
  { what: "Signed in with authenticator app", when: "Today, 09:14", unusual: false },
  { what: "Password changed", when: "4 months ago", unusual: false },
  { what: "Sign-in attempt blocked — wrong code", when: "3 weeks ago", unusual: true },
];

export const faqs: Faq[] = [
  {
    q: "What's the safest way to sign in?",
    a: "A passkey on a supported device is the strongest option for most people. An authenticator app is a good second step if passkeys aren't available to you.",
  },
  { q: "Will DriverXtra ever ask for my code?", a: "No. DriverXtra will never ask you to read out, send or share a sign-in code — by phone, message or email." },
  {
    q: "I got a sign-in alert I don't recognize — what do I do?",
    a: "Change your password, sign out of devices you don't recognize, and check your sign-in methods. If you can't get in, start recovery.",
  },
  { q: "What are backup codes for?", a: "Signing in if you lose your phone or security key. Each code works once — keep them somewhere offline and private." },
  {
    q: "Why didn't the recovery page say whether my email has an account?",
    a: "Saying so would help someone check which addresses are registered. Everyone sees the same message.",
  },
  { q: "Does a secure account make me a verified seller?", a: "No. Account security protects your sign-in. Seller verification is a separate check." },
  {
    q: "How long does account recovery take?",
    a: "It depends on how much you can prove. Recovery checks are graduated, and sensitive actions may stay limited for a while afterwards.",
  },
  {
    q: "Can my account be hacked?",
    a: "No system is risk-free. Stronger sign-in methods make your account much harder to take over, especially passkeys.",
  },
];
