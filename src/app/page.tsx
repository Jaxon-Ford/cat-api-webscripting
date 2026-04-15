"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [cat, setCat] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://api.thecatapi.com/v1/images/search?has_breeds=1", {
          headers: {
            "x-api-key": process.env.NEXT_PUBLIC_CAT_API_KEY as string
          }
        });

        const data = await response.json();
        setCat(data[0]);
        console.log(data)
      } catch (err) {
        console.error("Error fetching cat:", err);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {cat && (
        <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm text-center">
          <h2 className="text-xl font-bold mb-4 text-black">Random Cat</h2>

          <img
            src={cat.url}
            alt="Random Cat"
            className="rounded-lg mb-4"
          />

          <p className="text-black">
            {cat.breeds[0]?.name || "Unknown"}
          </p>
          <p className="text-black">
            Intelligence: {"⭐".repeat(cat.breeds?.[0]?.intelligence || 0)}
          </p>
          <p className="text-black">
            ID: {cat.id}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-black text-white rounded"
          >
            Load New Cat
          </button>
        </div>
      )}
    </div>
  );
}