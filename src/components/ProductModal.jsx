import React from 'react';

export default function ProductModal({ product, onClose, onAddToCart }) {
    if (!product) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '15px', right: '20px', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
                >
                    &times;
                </button>
                <div style={{ display: 'flex', gap: '20px', flexDirection: window.innerWidth < 640 ? 'column' : 'row', marginTop: '15px' }}>
                    <div style={{ flex: '1', textAlign: 'center' }}>
                        <img src={product.image} alt={product.title} style={{ maxWidth: '100%', maxHeight: '250px', objectFit: 'contain' }} />
                    </div>
                    <div style={{ flex: '1.5' }}>
                        <span style={{ background: '#dfe6e9', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', textTransform: 'uppercase' }}>
                            {product.category}
                        </span>
                        <h3 style={{ margin: '10px 0 5px 0' }}>{product.title}</h3>
                        <p style={{ color: '#2ecc71', fontSize: '22px', fontWeight: 'bold', margin: '10px 0' }}>
                            ${product.price.toFixed(2)}
                        </p>
                        <p style={{ fontSize: '14px', color: '#f39c12', marginBottom: '15px' }}>
                            ⭐ {product.rating?.rate} / 5.0 ({product.rating?.count} reviews)
                        </p>
                        <h5 style={{ marginBottom: '5px' }}>Deskripsi Produk:</h5>
                        <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5', marginBottom: '20px' }}>
                            {product.description}
                        </p>
                        <button
                            onClick={() => {
                                onAddToCart(product.title);
                                onClose();
                            }}
                            style={{ background: '#2ecc71', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}
                        >
                            Tambah ke Keranjang Belanja
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}