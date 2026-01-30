// src/components/PikachuDemo.js
import React, { useState, useEffect } from 'react';

function PikachuDemo() {
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPikachu = async () => {
            try {
                const response = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');
                const data = await response.json();
                setPokemon(data);
            } catch (error) {
                console.error("Lỗi khi tải Pikachu:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPikachu();
    }, []);

    return (
        <div className="project-card">
            {loading ? (
                <p>Đang tải Pikachu...</p>
            ) : pokemon ? (
                <>
                    <div className="project-image" style={{ backgroundColor: '#FFDE00', padding: '10px' }}>
                        <img 
                            src={pokemon.sprites.front_default} 
                            alt="Pikachu" 
                            style={{ width: '150px', imageRendering: 'pixelated' }} 
                        />
                    </div>
                    <h3 style={{ textTransform: 'capitalize' }}>{pokemon.name}</h3>
                    <p>
                        Type: {pokemon.types.map(t => t.type.name).join(', ')}
                        <br />
                        Height: {pokemon.height * 10} cm
                    </p>
                </>
            ) : (
                <p>Không tải được dữ liệu.</p>
            )}
        </div>
    );
}

export default PikachuDemo;