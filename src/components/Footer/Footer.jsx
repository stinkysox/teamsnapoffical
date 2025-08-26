import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Logo + Tagline */}
        <div className="footer-brand">
          <motion.div
            className="logo-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <img
              src="https://i.postimg.cc/QtvYKzKQ/Team-SNAP-Photography-Transparent.png"
              alt="team____snap Logo"
              style={{ height: "55px" }}
            />
          </motion.div>
          <p className="footer-tagline">
            Professional Wedding Photography | Pre-Wedding | Baby Shower |
            Maternity | Event Planner
          </p>
          <p className="footer-address">
            Aroma Restaurant, Opp. Maa Clinic, Ranchi, Jharkhand 834010
          </p>
        </div>

        {/* Social Icons */}
        <div className="footer-socials">
          <a
            href="https://www.instagram.com/team___snap/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://wa.me/+916201498417"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} team_snap. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
