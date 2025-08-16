import React from "react";
import ProductCard from "./components/ProductCard"; // ✅ use your new component


const products = [
  {
    image: 'https://cdn.thewirecutter.com/wp-content/media/2024/05/runningshoesforyou-2048px-2254.jpg?auto=webp&quality=75&width=1024',
    name: 'Running Shoes',
    price: 30.99,
    description: 'Comfortable running shoes for daily use.',
  },
  {
    image: 'https://down-ph.img.susercontent.com/file/ph-11134208-7rasf-m7kfokjw6baxa7',
    name: 'Running Shirt',
    price: 9.00,
    description: 'Effective for running, dagan shooo.',
  },
  {
    image: 'https://ph-test-11.slatic.net/p/4bb30728661796abe764762d1d33d62c.jpg',
    name: 'Tambay Cap',
    price: 40.99,
    description: 'Tambay cap for styling and daily use.',
  },
  {
    image: 'https://www.urbanathletics.com.ph/cdn/shop/files/AURORA_FN4730-002_PHSRH000-2000.png?v=1721974142',
    name: 'Air force 1',
    price: 80.99,
    description: 'Stylish and comfortable sneakers.',
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLkWBWaJC5WaDmQUN3t4J10Hb_LrLZTL2X5A&s',
    name: 'Sabrina 2',
    price: 100.99,
    description: 'Basketball shoes.',
  },
  {
    image: 'https://www.mobiledokan.com/media/xiaomi-poco-f7-silver-official-image.webp',
    name: 'Xiaomi Poco F7',
    price: 250.99,
    description: 'Stylish smartphone with great features.',
  },

];

const App = () => {
  return (
    <div style={styles.container}>
      <h1 style={{ textAlign: 'center' }}>Lazapee</h1>
      <div style={styles.grid}>
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    minHeight: '100vh',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
  },
};

export default App
