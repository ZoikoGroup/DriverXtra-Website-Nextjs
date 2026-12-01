import type { Faq } from "@/components/ui/FaqSection";

export const coverTerms = [
  {
    id: "collision",
    title: "Collision (common in the US)",
    text: "Usually a separate coverage that helps repair your own vehicle after it hits another vehicle or an object, or rolls over — often regardless of fault, subject to your deductible.",
  },
  {
    id: "own damage",
    title: "Own damage (common in the UK)",
    text: "Damage to your own vehicle, usually included in a “comprehensive” motor policy rather than sold separately. Third-party-only policies generally don't include it.",
  },
] as const;

export const collisionEvents = [
  {
    title: "Another vehicle",
    text: "Your car collides with another vehicle.",
    image: "/images/collision-own-damage/another-vehicle.webp",
    alt: "A grey coupe parked on a dark road",
  },
  {
    title: "A stationary object",
    text: "Hitting a wall, post, barrier or parked car.",
    image: "/images/collision-own-damage/stationary-object.webp",
    alt: "A dark saloon car driving on a motorway",
  },
  {
    title: "A rollover",
    text: "Your car overturns.",
    image: "/images/collision-own-damage/rollover.webp",
    alt: "A driver's hands on a steering wheel at dusk",
  },
] as const;

export type EventId = "vehicle" | "object" | "rollover" | "animal" | "theft" | "weather" | "hit-while-parked" | "breakdown";
export type DriverId = "covered" | "unnamed" | "unlicensed" | "unsure";
export type UseId = "personal" | "rideshare" | "business" | "racing";

export const events: { id: EventId; label: string; part: string; detail: string }[] = [
  { id: "vehicle", label: "Hit another vehicle", part: "Collision / own damage", detail: "Damage to your car usually falls under collision or own-damage cover. Damage to the other car is usually handled by liability cover." },
  { id: "object", label: "Hit a wall, post or barrier", part: "Collision / own damage", detail: "Hitting a stationary object is usually treated as a collision. Damage to the property you hit is usually a liability matter." },
  { id: "rollover", label: "The car rolled over", part: "Collision / own damage", detail: "A rollover is usually treated as a collision, even if no other vehicle was involved." },
  { id: "animal", label: "Hit an animal", part: "Often comprehensive, not collision", detail: "Many policies treat animal strikes separately from collisions — under comprehensive or other-than-collision cover. Check your wording." },
  { id: "theft", label: "Stolen or vandalised", part: "Comprehensive / fire and theft", detail: "Theft and vandalism are usually under comprehensive or fire-and-theft cover, not collision." },
  { id: "weather", label: "Fire, flood or storm damage", part: "Comprehensive", detail: "Fire, weather and flood damage are usually under comprehensive cover, not collision." },
  { id: "hit-while-parked", label: "Hit while parked by someone else", part: "The other driver's liability — or your own cover", detail: "The at-fault driver's liability cover may pay. If they can't be identified, your own collision or own-damage cover may apply." },
  { id: "breakdown", label: "Mechanical failure or wear", part: "Not usually insured", detail: "Breakdowns, wear and tear and mechanical failure aren't usually covered by motor insurance. A warranty or service contract may help." },
];

export const drivers: { id: DriverId; label: string; caution?: string }[] = [
  { id: "covered", label: "Me or a named driver" },
  { id: "unnamed", label: "Someone not named on the policy", caution: "Cover may be limited or excluded if the driver isn't permitted by the policy." },
  { id: "unlicensed", label: "Someone without a valid licence", caution: "Driving without a valid licence is a common exclusion." },
  { id: "unsure", label: "Not sure", caution: "Check who is permitted to drive in your policy schedule or certificate." },
];

export const uses: { id: UseId; label: string; caution?: string }[] = [
  { id: "personal", label: "Personal use or commuting" },
  { id: "rideshare", label: "Ride-hailing or delivery", caution: "Commercial driving often needs to be declared — undeclared use may not be covered." },
  { id: "business", label: "Business use", caution: "Business use may need a different class of use or a commercial policy." },
  { id: "racing", label: "Racing or a track day", caution: "Racing and track use are usually excluded unless specifically covered." },
];

export const exclusions = [
  { title: "A driver not covered by the policy", text: "For example, someone not named, or without a valid licence" },
  { title: "Use the policy doesn't cover", text: "Business, ride-hailing or racing use not declared" },
  { title: "Intentional damage", text: "Deliberate acts aren't insured" },
  { title: "Wear, tear and mechanical failure", text: "Breakdown isn't a collision" },
  { title: "Location or jurisdiction limits", text: "Driving outside the covered area" },
] as const;

export const excessTypes = ["Fixed amount", "Percentage", "I don't know"] as const;
export type ExcessType = (typeof excessTypes)[number];

export const settlements = [
  { title: "Repair", text: "If repair is economical, the insurer may pay for repairs, minus your excess, using approved repairers or estimates." },
  { title: "Total loss", text: "If repair costs exceed a threshold, the insurer may pay the vehicle's value instead — often market value, not the price you paid." },
  { title: "Owe more than it's worth?", text: "A settlement doesn't have to match your loan or lease balance. Gap cover is separate and isn't assumed here." },
] as const;

export const claimSteps = [
  "Make the scene safe",
  "Report the incident to your insurer",
  "File a claim, if you choose to",
  "The insurer reviews and inspects",
  "The insurer decides",
] as const;

export const evidence = [
  "Photos of the damage and the scene, when it's safe",
  "Other drivers' details and any witness contacts",
  "Police or incident reference numbers, if any",
  "Repair estimates, if your insurer asks for them",
] as const;

export const faqs: Faq[] = [
  {
    q: "What is collision cover?",
    a: "In some markets, it refers to physical damage to the insured vehicle after collision with another vehicle or object. Actual insurer terms define included events.",
  },
  {
    q: "Is own damage the same as collision?",
    a: "They overlap. Own damage usually means any damage to your own car under a comprehensive policy, which can include collisions as well as fire, theft and weather. Collision is usually narrower.",
  },
  {
    q: "Does it pay for damage to another person's car?",
    a: "No. Damage you cause to other people's vehicles or property is usually handled by liability (third-party) cover.",
  },
  {
    q: "What about a single-vehicle accident?",
    a: "Hitting a wall, post or barrier with no other vehicle involved is usually still treated as a collision.",
  },
  { q: "Is a rollover covered?", a: "A rollover is usually treated as a collision event, subject to your policy's terms and exclusions." },
  {
    q: "Does fault matter?",
    a: "Collision or own-damage cover often pays regardless of fault, minus your excess. Fault can affect who ultimately pays, whether you get your excess back, and future premiums.",
  },
  {
    q: "Is hitting an animal a collision?",
    a: "Often not. Many policies treat animal strikes under comprehensive or other-than-collision cover. Check your policy wording.",
  },
  {
    q: "What about avoiding an animal and striking a tree?",
    a: "Because your car hit an object, this is often treated as a collision rather than an animal strike. Insurers decide based on the facts and the wording.",
  },
  { q: "Will collision cover theft, fire or flooding?", a: "Usually not. Those are typically under comprehensive or fire-and-theft cover." },
  {
    q: "Does the deductible / excess apply?",
    a: "Usually, yes. You normally pay the excess or deductible and the insurer pays the rest of an approved claim, up to the policy limits.",
  },
  {
    q: "How is a payout calculated?",
    a: "For repairs, usually the approved repair cost minus your excess. For a total loss, usually the vehicle's value at the time, minus your excess.",
  },
  {
    q: "What happens when my vehicle is a total loss?",
    a: "The insurer may pay the vehicle's value instead of repairing it. If you owe more on finance than that, you may still owe the difference unless you have gap cover.",
  },
  {
    q: "Are rental cars and towing included?",
    a: "Not always. Courtesy cars, rental cover and towing are often optional extras with their own limits. See Optional Protection.",
  },
  {
    q: "Are EV battery and electronic systems included?",
    a: "Collision damage to an EV, including its battery, is usually treated like other collision damage, but limits and repair rules can differ. Check your policy.",
  },
  { q: "Can I use this page to file an insurance claim?", a: "No. Claims are made directly with your insurer using the contact details in your policy documents." },
  { q: "Can I buy coverage through DriverXtra?", a: "This page is general guidance only. Use Compare Insurance to explore options, where available in your market." },
  { q: "Will you ask me for my VIN to read this guide?", a: "No. This guide doesn't ask for your VIN, policy number or personal details." },
  {
    q: "Which source should I trust over this guide?",
    a: "Your own policy documents and your insurer. They define what is covered — this page is only a general orientation.",
  },
];
