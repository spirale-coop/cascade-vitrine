/** 2027 pricing rules. Keep in step with the amounts written in content/{fr,en}/pages/tarif.md. */
export const PRICING = {
  membership: 200,
  /** Share of the amount collected. */
  rate: 0.012,
  /** Stripe fees, passed on at cost. */
  sepaFee: 0.35,
  cardRate: 0.015,
  cardFee: 0.25,
  /** Yearly target voted by the members, in euros. */
  target: 304000
}

/** The target spread over what all members collect, never above the capped rate. */
export function rateForVolume(volume: number) {
  return volume > 0 ? Math.min(PRICING.rate, PRICING.target / volume) : PRICING.rate
}

export interface PricingInput {
  /** Amount collected through Cascade over a year, in euros. */
  volume: number
  averagePayment: number
  /** 0 to 100. */
  sepaShare: number
  hoursSaved: number
  /** Current solution: percentage of the volume, plus a fixed yearly price. */
  currentRate: number
  currentFixed: number
}

/** An emptied number field yields '' or NaN. */
const positive = (value: unknown) => Math.max(0, Number(value) || 0)

export function simulatePricing(input: PricingInput) {
  const volume = positive(input.volume)
  const averagePayment = positive(input.averagePayment)
  const sepaShare = Math.min(100, positive(input.sepaShare)) / 100

  const payments = averagePayment > 0 ? volume / averagePayment : 0
  const cardCost = PRICING.cardRate * averagePayment + PRICING.cardFee
  const bankFees = payments * (sepaShare * PRICING.sepaFee + (1 - sepaShare) * cardCost)
  const contribution = PRICING.rate * volume
  const total = PRICING.membership + contribution + bankFees

  // One payment per contributor per month.
  const contributors = payments / 12

  return {
    payments,
    membership: PRICING.membership,
    contribution,
    bankFees,
    total,
    share: volume > 0 ? total / volume : 0,
    current: positive(input.currentRate) / 100 * volume + positive(input.currentFixed),
    contributors,
    hoursPerMonth: contributors * positive(input.hoursSaved)
  }
}
