import React, { useEffect, useState } from 'react'

// TODO :- organize this code properly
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
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=500");
    const json = await data.json();
    setProducts(json.products); 
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Calculate pagination
  const totalPages = Math.ceil(products.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  if (!products.length) {
    return <h1>No Products Found</h1>;
  }

  return (
    <div>
      <div className='App'>
        <h1>Pagination</h1>
        
        <div className='product-conatiner'>
          {currentProducts.map((p) => (
            <ProductCard key={p.id} image={p.thumbnail} title={p.title} />
          ))}
        </div>

        <div className="pagination">
          <button 
            onClick={goToPrevious} 
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              onClick={() => goToPage(index + 1)}
              className={currentPage === index + 1 ? 'active' : ''}
            >
              {index + 1}
            </button>
          ))}
          
          <button 
            onClick={goToNext} 
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;