import React from "react";

const FoodPartnerStore = () => {
  // Dummy data for demonstration
  const business = {
    name: "Business Name",
    address: "123 Main St, City",
    totalMeals: 43,
    customerServe: "15K",
    videos: [
      { id: 1, url: "video1.mp4" },
      { id: 2, url: "video2.mp4" },
      { id: 3, url: "video3.mp4" },
      { id: 4, url: "video4.mp4" },
      { id: 5, url: "video5.mp4" },
      { id: 6, url: "video6.mp4" },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-4">
      {/* Top Section */}
      <div className="bg-red-200 rounded-xl w-full max-w-md mx-auto p-4 mb-4 shadow-lg">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-full bg-green-700 flex-shrink-0" />
          {/* Business Info */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="bg-green-600 text-white rounded-lg px-3 py-1 font-semibold text-sm">
              {business.name}
            </div>
            <div className="bg-green-600 text-white rounded-lg px-3 py-1 font-medium text-xs">
              {business.address}
            </div>
          </div>
        </div>
        {/* Stats */}
        <div className="flex justify-between items-center mt-4 bg-red-300 rounded-lg px-4 py-2">
          <div className="flex flex-col items-center flex-1">
            <span className="text-white font-semibold text-xs">
              total meals
            </span>
            <span className="text-white font-bold text-lg">
              {business.totalMeals}
            </span>
          </div>
          <div className="flex flex-col items-center flex-1">
            <span className="text-white font-semibold text-xs">
              customer serve
            </span>
            <span className="text-white font-bold text-lg">
              {business.customerServe}
            </span>
          </div>
        </div>
      </div>
      {/* Videos Grid */}
      <div className="w-full max-w-md grid grid-cols-3 gap-3 px-2">
        {business.videos.map((video) => (
          <div
            key={video.id}
            className="bg-blue-700 rounded-lg flex items-center justify-center h-24 text-white font-semibold text-sm"
          >
            video
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodPartnerStore;
