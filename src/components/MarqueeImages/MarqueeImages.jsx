import React from "react";
import Marquee from "react-fast-marquee";
import "./MarqueeImages.css";

const MarqueeImages = () => {
  const categories = {
    "Right Images": [
      {
        imageUrl: "https://i.postimg.cc/0yNGxfbP/DSC06179-copy.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/rscWHGB6/DSC-7033-copy.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/FzszcPtK/Baani.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/K8gznkWt/IMG-7781-copy.jpg",
      },
      {
        imageUrl:
          "https://i.postimg.cc/g0V279mJ/Whats-App-Image-2025-08-23-at-16-17-29-e63ccf4a.jpg",
      },

      {
        imageUrl: "https://i.postimg.cc/9McQ5xQB/MSP-8104-copy.jpg",
      },
    ],
    "Left Images": [
      {
        imageUrl: "https://i.postimg.cc/MTJjcbKc/DSC06147-copy.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/G2PTv8HX/MSP-4372-copy-2.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/HW27xMGx/MSP-4504-copy-2.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/289bdfSN/01-Edited.jpg",
      },

      {
        imageUrl: "https://i.postimg.cc/fR6VFjdH/MSP8835-copy.jpg",
      },
    ],
  };

  const rightImages = categories["Right Images"];
  const leftImages = categories["Left Images"];

  // Generate empty placeholders if no images present
  const generateEmptyImages = (count = 5) =>
    Array.from({ length: count }, (_, i) => (
      <div key={`empty-${i}`} className="empty-img" />
    ));

  // Render images with lazy loading & descriptive alt text
  const renderImages = (imagesArray, direction) => {
    if (!imagesArray || imagesArray.length === 0) return generateEmptyImages();

    return imagesArray.map((imgObj, idx) => (
      <img
        key={`${direction}-${idx}`}
        className="marquee-img"
        src={imgObj.imageUrl}
        alt={`${direction === "right" ? "Right" : "Left"} Slide Image ${
          idx + 1
        }`}
        loading="lazy"
        draggable={false}
      />
    ));
  };

  return (
    <>
      <div className="marquee-container">
        <Marquee
          speed={50}
          gradient={false}
          pauseOnHover={false}
          direction="right"
        >
          {renderImages(rightImages, "right")}
        </Marquee>
      </div>

      <div className="marquee-container">
        <Marquee
          speed={50}
          gradient={false}
          pauseOnHover={false}
          direction="left"
        >
          {renderImages(leftImages, "left")}
        </Marquee>
      </div>
    </>
  );
};

export default MarqueeImages;
