import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://6896b520250b078c2040001c.mockapi.io/responses";

function DisplayApi() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setData(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch data. Please try again later.");
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading data...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchData}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            API Data Listing
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Displaying data fetched from the mock API with a clean and modern
            design
          </p>
          <div className="mt-4 flex justify-center items-center space-x-4">
            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
              Total Items: {data.length}
            </span>
            <button
              onClick={fetchData}
              className="bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition duration-200"
            >
              Refresh Data
            </button>
          </div>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.map((item) => (
            <DataCard key={item.id} item={item} />
          ))}
        </div>

        {/* Empty state */}
        {data.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No Data Available
            </h3>
            <p className="text-gray-500">
              There's no data to display at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Data Card Component
const DataCard = ({ item }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Format date if it exists
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "Invalid Date";
    }
  };

  // Get initials for avatar
  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
      {/* Card Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {getInitials(item.name || item.title || "Unknown")}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-800 truncate">
              {item.name || item.title || "Untitled"}
            </h3>
            <p className="text-sm text-gray-500 truncate">ID: {item.id}</p>
          </div>
        </div>

        {item.createdAt && (
          <div className="flex items-center text-sm text-gray-500">
            <span className="mr-2">📅</span>
            Created: {formatDate(item.createdAt)}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Display common fields */}
        <div className="space-y-3">
          {item.email && (
            <div className="flex items-center text-sm">
              <span className="mr-2 text-gray-400">📧</span>
              <span className="text-gray-600 truncate">{item.email}</span>
            </div>
          )}

          {item.phone && (
            <div className="flex items-center text-sm">
              <span className="mr-2 text-gray-400">📱</span>
              <span className="text-gray-600">{item.phone}</span>
            </div>
          )}

          {item.description && (
            <div className="text-sm">
              <p className="text-gray-600 line-clamp-2">{item.description}</p>
            </div>
          )}

          {/* Expandable details */}
          {isExpanded && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Full Details:
              </h4>
              <pre className="text-xs text-gray-600 bg-gray-50 p-3 rounded-lg overflow-x-auto">
                {JSON.stringify(item, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex space-x-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium py-2 px-3 rounded-lg transition duration-200"
          >
            {isExpanded ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplayApi;
