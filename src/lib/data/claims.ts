export interface ClaimsConfig {
  warrantyYears: number | null;
  warrantyTermsConfirmed: boolean;
  installationsCount: string | null;
  yearsExperience: string | null;
  ratingValue: string | null;
  reviewCount: number | null;
  certifications: string[];
}

export const claimsConfig: ClaimsConfig = {
  warrantyYears: null,
  warrantyTermsConfirmed: false,
  installationsCount: null,
  yearsExperience: null,
  ratingValue: null,
  reviewCount: null,
  certifications: [],
};
