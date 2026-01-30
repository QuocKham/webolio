import React, { useState, useEffect, useRef } from 'react';

function Section({ id, children }) {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    // Cập nhật state dựa trên việc section có trong màn hình hay không
                    setIsVisible(entry.isIntersecting);
                });
            },
            { threshold: 0.25 } // Kích hoạt khi 25% section vào/ra màn hình
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section id={id} ref={sectionRef} className={isVisible ? 'visible' : ''}>
            {children}
        </section>
    );
}

export default Section;