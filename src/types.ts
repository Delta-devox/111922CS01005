export interface Click {
  timestamp: string;
  source: string;
  location: string;
}

export interface UrlData {
  id: number;
  shortUrl: string;
  creationDate: string;
  expiryDate: string;
  totalClicks: number;
  clicks: Click[];
}
