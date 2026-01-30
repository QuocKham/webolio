"use client";

import React from 'react';
import Link from 'next/link';

function Projects() {
    return (
        <>
            <h2>My Projects</h2>
            <div className="projects-container">
                
                <div className="project-card">
                    <Link href="/project-website" className="project-card-link">
                        <div className="project-image" style={{ backgroundImage: "url('/image/p1.png')" }}></div>
                        <h3>Project Website</h3>
                    </Link>
                    <p>Click vào đây để xem các demo API (Pikachu, Thời tiết, Tỷ giá).</p>
                </div>

                <div className="project-card">
                    <Link href="/project-game" className="project-card-link">
                        <div className="project-image" style={{ backgroundImage: "url('/image/p2.png')" }}></div>
                        <h3>Project Game</h3>
                    </Link>
                    <p>Engaging 2D games developed with passion, creativity, and retro aesthetics.</p>
                </div>
                
                <div className="project-card">
                    <Link href="/project-iot" className="project-card-link">
                        <div className="project-image" style={{ backgroundImage: "url('/image/p3.png')" }}></div>
                        <h3>Project IOT</h3>
                    </Link>
                    <p>Connecting the physical and digital worlds through smart and efficient IOT devices.</p>
                </div>
                
                <div className="project-card">
                    <Link href="/project-muda" className="project-card-link">
                        <div className="project-image" style={{ backgroundImage: "url('/image/p4.png')" }}></div>
                        <h3>Project Muda</h3>
                    </Link>
                     <p>Exploring creative coding and generative art. The "useless but beautiful" projects.</p>
                </div>
            </div>
        </>
    );
}

export default Projects;