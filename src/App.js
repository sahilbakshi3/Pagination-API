import React, { useEffect, useState } from 'react'


const ProductCard = ({ image, title }) => {
  return (
    <div className='product-card'>
      <img src={image} alt={title} className='product-img'/>
      <span>
        {title}
      </span>
    </div>
  );
};

const App = () => {

  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=500");
    const json = await data.json();
    setProducts(json.products); 
  };

  useEffect(() => {
    fetchData();
  }, []);

  return !products.length ? (
    <h1>
      No Products Found
    </h1>
  ) : (
    <div className='App'>
      <h1>Pagination</h1>
      <div className='product-conatiner'>
        {products.map((p) => (
          <ProductCard key={p.id} image={p.thumbnail} title={p.title} />
        ))}
      </div>
    </div>
  )
}

export default App
