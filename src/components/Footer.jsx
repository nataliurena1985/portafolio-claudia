import { motion } from "framer-motion";
import { FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { profile } from "../data/profile";
import { revealProps } from "./revealProps";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <motion.footer {...revealProps} className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="brand-mark brand-mark--sm">CU</span>
          <div>
            <p className="footer__name">{profile.name}</p>
            <p className="footer__role">Data Engineer</p>
          </div>
        </div>

        <p className="footer__copy">
          © {year} {profile.name}. Hecho con <FaHeart className="footer__heart" aria-label="amor" /> y React.
        </p>

        <div className="footer__social">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="icon-link"
          >
            <FaLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-link">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
