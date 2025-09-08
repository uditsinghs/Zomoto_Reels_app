import { useEffect, useRef, useState } from "react";
import axios from "axios";
import {Link} from 'react-router-dom'

const Home = () => {
  const [videos, setVideos] = useState([]);

  const fetchVideos = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/api/v1/fooditem/get",
        {
          withCredentials: true,
        }
      );
      console.log(data);

      setVideos(data.foodItems);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []); 


  console.log('nkjsdhvowi',videos);
  
  const truncateText = (text, maxLength = 90) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  };

  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
      className="h-screen w-screen overflow-y-scroll snap-y snap-mandatory"
      style={{ scrollSnapType: "y mandatory" }}
    >
      {videos.map((video) => (
        <div
          key={video._id}
          className="relative h-screen w-full flex items-center justify-center snap-start"
        >
          {/* Video */}
          <video
            src={video?.video}
            type="video/mp4"
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
          {/* Overlay for description and button at bottom */}
          <div className="absolute bottom-0 left-0 w-full z-10 flex flex-col items-center px-6 pb-8">
            <div
              className="text-white text-center text-base font-medium mb-2 max-w-xl line-clamp-2"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxHeight: "3.2em",
                textShadow: "0 2px 8px rgba(0,0,0,0.7)",
              }}
            >
              {truncateText(video.description)}
            </div>
            <Link
              to={`/store/${video.foodPartner._id}`}
              className="bg-blue-600 text-white cursor-pointer font-semibold py-2 text-center px-4 rounded-full shadow hover:bg-blue-700 transition text-sm"
              style={{ minWidth: "120px" }}
            >
              Visit Store
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
