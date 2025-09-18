import React, { useState } from "react";
import ClickDetails from "./ClickDetails";
import '../index.css'

interface Click {
  timestamp: string;
  source: string;
  location: string;
}

interface UrlData {
  id: number;
  shortUrl: string;
  creationDate: string;
  expiryDate: string;
  totalClicks: number;
  clicks: Click[];
}

interface UrlCardProps {
  urlData: UrlData;
}

export default function UrlCard({ urlData }: UrlCardProps) {
  const { shortUrl, creationDate, expiryDate, totalClicks, clicks } = urlData;
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="url-card">
      <div className="url-header">
        <h3>{shortUrl}</h3>
        <p>
          Created At: <strong>{creationDate}</strong> | Expires:{" "}
          <strong>{expiryDate}</strong>
        </p>
        <p>
          Total Clicks: <strong>{totalClicks}</strong>
        </p>
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide Details" : "Show Click Details"}
        </button>
      </div>

      {showDetails && <ClickDetails clicks={clicks} />}
    </div>
  );
}