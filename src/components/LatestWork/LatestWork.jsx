import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import "./LatestWork.css";
import { image } from "framer-motion/client";

// Animation configurations
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      when: "beforeChildren",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const initialCategories = {
  Wedding: [
    {
      imageUrl: "https://i.postimg.cc/nhzVrM8f/DSC-1093.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/2ykRtXrN/Pari.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/3r1HG7F8/DSC-0888.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/jdk08X1B/DSC-0879.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/sXpKWjF3/DSC-1080.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/CL8zYRVP/DSC-0867.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/0yNGxfbP/DSC06179-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/rscWHGB6/DSC-7033-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/MTJjcbKc/DSC06147-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/W4z8bBw1/DSC-0978-copy-1.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/G2PTv8HX/MSP-4372-copy-2.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/HW27xMGx/MSP-4504-copy-2.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/fR6VFjdH/MSP8835-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/FzszcPtK/Baani.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/Y0HQgZYg/MSP8797-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/sx47Jm4L/DSC-5751-copy-3.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/9QMZGGRx/MSP8788-copy-2.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/QMK7zhq1/MSP9896-copy-2.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/pTDF2C4d/DSC-5721-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/RZy6K2zF/MSP-1756-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/6qWyBXCH/MSP9720-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/HsLVKTYn/0-D7-A0978-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/VNX6M6RG/0-D7-A0914-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/8cYDxQ4f/0-D7-A0928-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/K8gznkWt/IMG-7781-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/BZYQkB9x/IMG-7690-copy.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/PqqHf57v/Insta.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/jdvkx4Yv/Untitled-1.jpg",
      category: "Wedding",
    },
  ],

  PreWedding: [
    {
      imageUrl: "https://i.postimg.cc/pLDBsThn/Insta-3.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/TwPq2Jkr/Pre-wed.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/rpV5g92v/MSP9147-copy-2.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/W3KrNLqv/MSP9314-copy.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/RhHtqswn/MSP9667-copy.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/QNHqQJpF/MSP9533-copy.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/fTVTNSD1/MSP9205-copy-2.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/WpCwXqnX/MSP-9707-copy.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/sDW98fHy/MSP-9938-copy.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/K8r7GqyH/MSP-9909-copy.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/nr4r4WT8/DSC-3828-copy-2.jpg",
      category: "PreWedding",
    },
  ],

  Haldi: [
    {
      imageUrl: "https://i.postimg.cc/1zYr2v6V/DSC-0513.jpg",
      category: "Haldi",
    },
    {
      imageUrl: "https://i.postimg.cc/kGWNV9HW/DSC-0626.jpg",
      category: "Haldi",
    },
    {
      imageUrl: "https://i.postimg.cc/VvPnPpNv/DSC-0632.jpg",
      category: "Haldi",
    },
    {
      imageUrl: "https://i.postimg.cc/X73d2RhD/DSC-0498.jpg",
      category: "Haldi",
    },
  ],

  Maternity: [
    {
      imageUrl:
        "https://i.postimg.cc/QxpK1fdk/Whats-App-Image-2025-08-23-at-16-17-27-cf4be4e5.jpg",
      category: "Maternity",
    },
    {
      imageUrl:
        "https://i.postimg.cc/g0V279mJ/Whats-App-Image-2025-08-23-at-16-17-29-e63ccf4a.jpg",
      category: "Maternity",
    },
  ],

  Babyshoot: [
    {
      imageUrl: "https://i.postimg.cc/d39vtZJd/DSC-8030.jpg",
      category: "Babyshoot",
    },
    {
      imageUrl: "https://i.postimg.cc/ryGq935m/DSC-8028.jpg",
      category: "Babyshoot",
    },
    {
      imageUrl: "https://i.postimg.cc/kG73ZMW5/DSC-8080-copy2.jpg",
      category: "Babyshoot",
    },
    {
      imageUrl: "https://i.postimg.cc/ZqJ8C1Pd/DSC-8026.jpg",
      category: "Babyshoot",
    },
    {
      imageUrl: "https://i.postimg.cc/wvvDkLGx/DSC-8270-copy.jpg",
      category: "Babyshoot",
    },
    {
      imageUrl: "https://i.postimg.cc/xC4Mp8wv/DSC-8435-copy.jpg",
      category: "Babyshoot",
    },
    {
      imageUrl: "https://i.postimg.cc/289bdfSN/01-Edited.jpg",
      category: "Babyshoot",
    },
    {
      imageUrl: "https://i.postimg.cc/05hHbyzK/02-Edited.jpg",
      category: "Babyshoot",
    },

    {
      imageUrl: "https://i.postimg.cc/MTZqrv9P/03-Edited.jpg",
      category: "Babyshoot",
    },
  ],
};

const LatestWork = () => {
  const categoryKeys = Object.keys(initialCategories);
  const [activeCategory, setActiveCategory] = useState(categoryKeys[0] || "");
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="latest-work">
      <h2>Our Latest Work</h2>

      <div className="category-buttons">
        {categoryKeys.map((category) => (
          <button
            key={category}
            className={category === activeCategory ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          className="image-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          key={activeCategory}
        >
          {initialCategories[activeCategory] &&
          initialCategories[activeCategory].length > 0 ? (
            initialCategories[activeCategory].map((imageObj, index) => (
              <motion.div
                key={`${activeCategory}-${index}`}
                variants={itemVariants}
                style={{ overflow: "hidden" }}
              >
                <img
                  src={imageObj.imageUrl}
                  alt={`${activeCategory} photo ${index + 1}`}
                  className="gallery-img"
                  onClick={() => setSelectedImage(imageObj.imageUrl)}
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              className="empty-images"
              key="empty"
              variants={itemVariants}
            >
              <p className="no-images">No images available in this category.</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="modal"
            onClick={() => setSelectedImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImage}
              alt="Enlarged view"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-image"
            />
            <button
              className="modal-close-btn"
              onClick={() => setSelectedImage(null)}
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="instagram-icon">
        <a
          href="https://www.instagram.com/pramod.photogrphy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram size={30} />
        </a>
      </div>
    </div>
  );
};

export default LatestWork;
