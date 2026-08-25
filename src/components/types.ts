export type CardResult = {
  gmapUrl: string;

  businessName: string;
  businessType: string | null;

  stars: number | null;
  reviews: number | null;

  address: string | null;
  website: string | null;
  pluscode: string | null;
  phone: string | null;
};
