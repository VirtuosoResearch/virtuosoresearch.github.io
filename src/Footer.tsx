// src/Footer.tsx
//                <p><strong>Contact:</strong></p>
import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-column footer-column-org">
                <p><a href="https://www.khoury.northeastern.edu/" target="_blank" rel="noopener noreferrer">Khoury College of Computer Sciences</a>, <a href="https://www.northeastern.edu/" target="_blank" rel="noopener noreferrer">Northeastern University</a></p>
                <p><a href="https://github.com/VirtuosoResearch" target="_blank" rel="noopener noreferrer">GitHub repository</a></p>
            </div>
            <div className="footer-column footer-column-funding">
                <p>Financial ACK:{' '}
                {/* The no-wrap spans keep names and the grant number whole when the column is too narrow for one line. */}
                National Science Foundation <span style={{ whiteSpace: 'nowrap' }}>(Under IIS-2412008)</span>, <span style={{ whiteSpace: 'nowrap' }}>JP Morgan Chase</span> (via an <span style={{ whiteSpace: 'nowrap' }}>AI PhD fellowship)</span></p>
            </div>
            <div className="footer-column footer-column-contact">
                <p>Address: <a href="https://maps.app.goo.gl/1kGXbAjSUv3hgooy9" target="_blank" rel="noopener noreferrer">216 Mass Ave, #332, Boston, MA 02115</a></p>
                <p>Email: <a href="mailto:ho.zhang@northeastern.edu">ho.zhang@northeastern.edu</a></p>
            </div>
        </footer>
    );
};

export default Footer;
