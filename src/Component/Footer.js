import React from 'react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.text}>© 2025 Luxurious Jewels. All rights reserved.</p>
        <div style={styles.icons}>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.iconLink}
            aria-label="Facebook"
          >
            <FaFacebookF size={20} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.iconLink}
            aria-label="Instagram"
          >
            <FaInstagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#000',
    padding: '20px 0',
    marginTop: '40px',
    color: '#fff',
  },
  container: {
    textAlign: 'center',
  },
  text: {
    marginBottom: '10px',
    fontSize: '16px',
    fontWeight: '400',
  },
  icons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
  },
  iconLink: {
    color: '#fff',
    textDecoration: 'none',
    transition: 'color 0.3s',
  },
};

export default Footer;