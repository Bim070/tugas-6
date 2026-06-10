import React from 'react';

export default function Navbar({
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    cartCount
}) {
    return (
        <nav style={{ background: '#2c3e50', color: '#fff', padding: '15px 0', marginBottom: '30px' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                    <h2>🛒 TokoMaju Catalog</h2>
                    <div style={{ background: '#e74c3c', padding: '8px 15px', borderRadius: '20px', fontWeight: 'bold' }}>
                        Keranjang: {cartCount} Item
                    </div>
                </div>


                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>

                    <input
                        type="text"
                        placeholder="Cari produk berdasarkan judul..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ padding: '10px', borderRadius: '5px', border: 'none', flex: 1, minWidth: '200px' }}
                    />


                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        style={{ padding: '10px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
                    >
                        <option value="">Semua Kategori</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </option>
                        ))}
                    </select>


                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        style={{ padding: '10px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
                    >
                        <option value="default">Urutkan: Default</option>
                        <option value="low-to-high">Harga: Termurah ke Termahal</option>
                        <option value="high-to-low">Harga: Termahal ke Termurah</option>
                    </select>
                </div>
            </div>
        </nav>
    );
}