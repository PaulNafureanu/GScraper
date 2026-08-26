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

export type RunConfig = {
  searchKeyword: string;
  minRating: number | undefined;
  maxRating: number | undefined;
  minReviews: number | undefined;
  maxReviews: number | undefined;
};
