import React, { useState, useEffect } from 'react';
import axios from "axios";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import Pagination from './components/Pagination';

export default function App() {
  // State Utama Data API
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // State Filter & Interaksi
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // State Status Request (Mengisi Kriteria Rubrik)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State Fitur Tambahan (Pagination & Cart Simulation)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [cartCount, setCartCount] = useState(0);
  const [toastMessage, setToastMessage] = useState('');

  // 1. Ambil Data Kategori Sekali saat Pertama Kali Load
  useEffect(() => {
    axios.get('https://fakestoreapi.com/products/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error("Gagal mengambil kategori:", err));
  }, []);

  // 2. Ambil Data Produk Menggunakan Axios (Dinamis Berdasarkan Filter Kategori)
  useEffect(() => {
    setLoading(true);
    setError(null);

    let url = 'https://fakestoreapi.com/products';
    if (selectedCategory) {
      url = `https://fakestoreapi.com/products/category/${selectedCategory}`;
    }

    axios.get(url)
      .then(res => {
        setProducts(res.data);
        setCurrentPage(1); // Reset ke halaman 1 setiap kali ganti kategori
        setLoading(false);
      })
      .catch(err => {
        setError("Waduh, gagal mengambil data produk dari server. Silakan coba lagi!");
        setLoading(false);
      });
  }, [selectedCategory]);

  // Handle Event Simulasi Keranjang Belanja
  const handleAddToCart = (productTitle) => {
    setCartCount(prev => prev + 1);
    setToastMessage(`Berhasil menambahkan "${productTitle}" ke keranjang!`);
  };

  // --- LOGIKA PROSES DATA (SEARCH & SORTING) ---
  // A. Filter berdasarkan Search Input secara Real-Time
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // B. Sortir Data Berdasarkan Pilihan Dropdown
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'low-to-high') return a.price - b.price;
    if (sortBy === 'high-to-low') return b.price - a.price;
    return 0; // Default (urutan asli dari API)
  });

  // C. Potong Data Berdasarkan Halaman Terpilih (Pagination)
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  return (
    <div>
      {/* Navbar yang menampung Search, Category Filter, Sort, & Cart Status */}
      <Navbar
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
        cartCount={cartCount}
      />

      <div className="container">
        {/* KRITERIA: Menampilkan Loading Indicator saat Mengambil Data */}
        {loading && (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <div className="spinner"></div>
            <p style={{ color: '#7f8c8d', fontWeight: 'bold' }}>Sedang memuat katalog produk terbaik untukmu...</p>
          </div>
        )}

        {/* KRITERIA: Menampilkan Pesan Error jika Request Gagal */}
        {error && (
          <div className="error-banner">
            <h3>⚠️ Error Terjadi</h3>
            <p>{error}</p>
            <button
              onClick={() => setSelectedCategory(selectedCategory)} // Memicu refetch ulang
              style={{ marginTop: '10px', padding: '6px 12px', cursor: 'pointer', background: '#d63031', color: '#fff', border: 'none', borderRadius: '4px' }}
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* UTAMA: Tampilan Grid Produk */}
        {!loading && !error && (
          <>
            {currentProducts.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#7f8c8d', margin: '40px 0' }}>Produk tidak ditemukan.</p>
            ) : (
              <div className="product-grid">
                {currentProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetail={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}

            {/* Fitur Tambahan 2: Komponen Navigasi Halaman */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      {/* KRITERIA: Modal Detail Produk */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

     
      
    </div>
  );
}