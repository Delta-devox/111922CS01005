import React from "react";
import UrlCard from "./UrlCard";

interface UrlData {
  id: number;
  shortUrl: string;
  creationDate: string;
  expiryDate: string;
  totalClicks: number;
  clicks: Click[];
}

interface Click {
  timestamp: string;
  source: string;
  location: string;
}

const urlData: UrlData[] = [
  {
    id: 1,
    shortUrl: "short.ly/Abc12",
    creationDate: "Sep 18, 2025",
    expiryDate: "Sep 25, 2025",
    totalClicks: 42,
    clicks: [
      { timestamp: "10:05 AM", source: "twitter.com", location: "Chennai, India" },
      { timestamp: "11:20 AM", source: "linkedin.com", location: "Bengaluru, India" },
    ],
  },
  {
    id: 2,
    shortUrl: "re.dux/Link45",
    creationDate: "Sep 15, 2025",
    expiryDate: "None",
    totalClicks: 215,
    clicks: [
      { timestamp: "07:00 AM", source: "dev.to", location: "Berlin, Germany" },
      { timestamp: "10:10 AM", source: "instagram.com", location: "Pune, India" },
    ],
  },
  {
    id: 3,
    shortUrl: "tiny.io/Mno34",
    creationDate: "Sep 16, 2025",
    expiryDate: "Sep 19, 2025",
    totalClicks: 76,
    clicks: [
      { timestamp: "08:15 AM", source: "facebook.com", location: "Mumbai, India" },
      { timestamp: "09:45 AM", source: "github.com", location: "San Francisco, USA" },
      { timestamp: "12:30 PM", source: "producthunt.com", location: "London, UK" },
    ],
  },
];

const UrlStatsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="url-containers">
      <button className="button" onClick={onBack}>
        Back to Shortener
      </button>
      {urlData.map((url) => (
        <UrlCard key={url.id} urlData={url} />
      ))}
    </div>
  );
};

export default UrlStatsPage;