import React from 'react';

function BackToTopButton({ isVisible }) {
    return (
        <a href="#home" id="back-to-top" className={!isVisible ? 'hidden' : ''}>
            <i className="fas fa-arrow-up"></i>
        </a>
    );
}

export default BackToTopButton;