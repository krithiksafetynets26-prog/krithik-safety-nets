export interface OfferConfig {
  active: boolean;
  title: string | null;
  terms: string | null;
  startDate: string | null;
  endDate: string | null;
}

export const offerConfig: OfferConfig = {
  active: false,
  title: null,
  terms: null,
  startDate: null,
  endDate: null,
};

export function isOfferActive(now: Date = new Date()): boolean {
  if (!offerConfig.active || !offerConfig.endDate) {
    return false;
  }

  const end = new Date(offerConfig.endDate);
  if (Number.isNaN(end.getTime()) || end < now) {
    return false;
  }

  if (offerConfig.startDate) {
    const start = new Date(offerConfig.startDate);
    if (Number.isNaN(start.getTime()) || start > now) {
      return false;
    }
  }

  return true;
}
