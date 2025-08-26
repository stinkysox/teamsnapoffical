import React, { useState } from "react";
import { motion } from "framer-motion"; // ✅ Import motion
import "./OurServices.css";

const services = [
  {
    title: "Wedding Photography",
    image: "https://i.postimg.cc/BZYQkB9x/IMG-7690-copy.jpg",
  },
  {
    title: "Pre-wedding Photography",
    image: "https://i.postimg.cc/fTVTNSD1/MSP9205-copy-2.jpg",
  },
  {
    title: "Engagement Photography",
    image:
      "https://i.pinimg.com/736x/46/7e/f4/467ef4c644737b5630ba03d492fcdefc.jpg",
  },

  {
    title: "Fashion Photography",
    image:
      "https://i.pinimg.com/736x/41/d4/07/41d4071a14e56ab51cd11a061fce9aa8.jpg",
  },

  {
    title: "Baby Shoot",
    image: "https://i.postimg.cc/MTZqrv9P/03-Edited.jpg",
  },
];

const OurServices = () => {
  const [zoomedIndex, setZoomedIndex] = useState(null);

  const toggleZoom = (index) => {
    setZoomedIndex(zoomedIndex === index ? null : index);
  };

  return (
    <div className="our-services" id="services">
      <p className="subheading">OUR SERVICES</p>
      <h2 className="main-heading">
        Where every <span>picture</span> <br /> tells a story
      </h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            className="service-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <img
              src={service.image}
              alt={service.title}
              onClick={() => toggleZoom(index)}
              className={zoomedIndex === index ? "zoomed" : ""}
            />
            <p>{service.title}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
