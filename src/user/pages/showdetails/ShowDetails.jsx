import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import supabase from "../../../utilities/supabase";
import {
  AccessTime as AccessTimeIcon,
  Place as PlaceIcon,
  Subject as SubjectIcon,
  Description as DescriptionIcon,
} from "@mui/icons-material";

const ShowDetails = () => {
  const { id } = useParams();
  const [crimeData, setCrimeData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to fetch crime details by ID
  const fetchCrime = async () => {
    const { data, error } = await supabase
      .from("tbl_crime")
      .select()
      .eq("id", id) // Filter by ID
      .single(); // Get a single row

    if (error) {
      console.error("Error fetching crime details:", error);
    } else {
      setCrimeData(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCrime();
  }, [id]); // Runs when `id` changes

  if (loading)
    return (
      <p style={{ fontSize: "18px", color: "#4318ff", textAlign: "center" }}>
        Loading...
      </p>
    );
  if (!crimeData)
    return (
      <p
        style={{
          fontSize: "18px",
          color: "#d32f2f",
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        No crime data found.
      </p>
    );

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #e2e8f0",
        borderRadius: '16px',
        boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.12)',
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#4318ff",
          fontSize: "24px",
          marginBottom: "20px",
        }}
      >
        Crime Details
      </h2>
      {/* Crime Time */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <AccessTimeIcon style={{ color: "#4318ff", marginRight: "8px" }} />
        <p
          style={{
            fontSize: "16px",
            color: "#1b254b",
            margin: 0,
            lineHeight: "1.6",
          }}
        >
          <strong style={{ color: "#4318ff" }}>Time:</strong>{" "}
          {new Date(crimeData.created_at).toLocaleString()}
        </p>
      </div>

      {/* Crime Location */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <PlaceIcon style={{ color: "#4318ff", marginRight: "8px" }} />
        <p
          style={{
            fontSize: "16px",
            color: "#1b254b",
            margin: 0,
            lineHeight: "1.6",
          }}
        >
          <strong style={{ color: "#4318ff" }}>Location:</strong>{" "}
          {crimeData.crime_lan}, {crimeData.crime_log}
        </p>
      </div>

      {/* Crime Subject */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <SubjectIcon style={{ color: "#4318ff", marginRight: "8px" }} />
        <p
          style={{
            fontSize: "16px",
            color: "#1b254b",
            margin: 0,
            lineHeight: "1.6",
          }}
        >
          <strong style={{ color: "#4318ff" }}>Subject:</strong>{" "}
          {crimeData.crime_subject}
        </p>
      </div>

      {/* Crime Details */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <DescriptionIcon style={{ color: "#4318ff", marginRight: "8px" }} />
        <p
          style={{
            fontSize: "16px",
            color: "#1b254b",
            margin: 0,
            lineHeight: "1.6",
          }}
        >
          <strong style={{ color: "#4318ff" }}>Details:</strong>{" "}
          {crimeData.crime_details || "No details available"}
        </p>
      </div>
    </div>
  );
};

export default ShowDetails;
