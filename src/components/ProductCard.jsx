import React from 'react';

export default function ProductCard({ product, onViewDetail, onAddToCart }) {
    return (
        <div style={{ background: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                <img
                    src={product.image}
                    alt={product.title}
                    style={{ height: '150px', objectFit: 'contain', maxWidth: '100%' }}
                />
            </div>

            <div>
                <h4 style={{ fontSize: '16px', margin: '10px 0', height: '45px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {product.title}
                </h4>
                <p style={{ color: '#2ecc71', fontWeight: 'bold', fontSize: '18px', margin: '5px 0' }}>
                    ${product.price.toFixed(2)}
                </p>
                <p style={{ fontSize: '13px', color: '#7f8c8d', marginBottom: '15px' }}>
                    ⭐ {product.rating?.rate} ({product.rating?.count} ulasan)
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                    onClick={() => onViewDetail(product)}
                    style={{ background: '#3498db', color: '#fff', border: 'none', padding: '8px', borderRadius: '5px', cursor: 'pointer', fontWeight: '5px' }}
                >
                    Lihat Detail
                </button>

                <button
                    onClick={() => onAddToCart(product.title)}
                    style={{ background: '#2ecc71', color: '#fff', border: 'none', padding: '8px', borderRadius: '5px', cursor: 'pointer', fontWeight: '5px' }}
                >
                    + Keranjang
                </button>
            </div>
        </div>
    );
}