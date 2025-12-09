import React, { useState } from 'react';
import Button from './buttons';

const Card = (props) => {
    const {
        id,
        name = 'Unnamed product',
        images = [],
        price,
        shade,
        brand,
        onAdd,
        inCartQty = 0,
        ...productData
    } = props;

    const [isHovered, setIsHovered] = useState(false);

    const handleAddToCart = () => {
        if (!id || !onAdd) return;
        const product = {
            id,
            name,
            images,
            price,
            shade,
            brand,
            ...productData
        };
        onAdd(product);
    };

    // Use second image on hover, first image normally
    const currentImage = isHovered && images.length > 1 ? images[1] : images[0];

    return (
        <div 
            className="card rounded-lg p-2 transition-all duration-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative mb-4">
                {images.length > 0 && (
                    <>
                        <img 
                            src={currentImage} 
                            alt={name} 
                            className="rounded-lg w-full h-auto object-cover transition-opacity duration-300"
                        />
                        {isHovered && (
                            <div className="absolute inset-0 flex items-end justify-center bg-black bg-opacity-30 rounded-lg pb-4">
                                <Button primary onClick={handleAddToCart}>
                                    {inCartQty > 0 ? `In Cart (${inCartQty})` : 'Add to Cart'}
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </div>
            <div className="flex items-start justify-between w-full">
                <h3 className="text-lg font-semibold">{name}</h3>
                {price && <p className="text-lg font-semibold whitespace-nowrap">${price}</p>}
            </div>
            
        </div>
    )
}

export default Card
