import { FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed & Developed by <strong>Jayesh Nitin Bhagwat</strong> <span className="heart"><FiHeart style={{ verticalAlign: 'middle' }} /></span>
      </p>
      <p style={{ marginTop: 8, fontSize: '0.8rem' }}>© {new Date().getFullYear()} All Rights Reserved.</p>
    </footer>
  );
}
