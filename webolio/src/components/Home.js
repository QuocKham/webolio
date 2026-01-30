import React from 'react';

function Home() {
    return (
        <>
            <div className="sun-shader"></div>
            <div className="home-content">
                <div className="home-text">
                    <h1>Quoc Kham</h1>
                    <p>Creative Developer & Pixel Artist.
                        <br />I like pixel arts. And I hope you enjoy a little juice here. Have Fun!!!</p>
                </div>
                <div className="home-image">
                    <img src="/image/main.png" alt="avatar" />
                </div>
            </div>
            <div className="pixel-grass"></div>
        </>
    );
}

export default Home;