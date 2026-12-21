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
  warrantyYears: 10,
  warrantyTermsConfirmed: true,
  installationsCount: null,
  yearsExperience: "10+ Years",
  ratingValue: null,
  reviewCount: null,
  certifications: [],
};
