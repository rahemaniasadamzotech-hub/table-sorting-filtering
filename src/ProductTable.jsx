import React, { useState } from "react";

const ProductTable = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      category: "Electronics",
    },
    {
      id: 2,
      name: "Mobile",
      price: 30000,
      category: "Electronics",
    },
    {
      id: 3,
      name: "Shoes",
      price: 2000,
      category: "Fashion",
    },
    {
      id: 4,
      name: "Book",
      price: 500,
      category: "Education",
    },
    {
      id: 5,
      name: "T-Shirt",
      price: 1000,
      category: "Fashion",
    },
  ]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Sort By Name
  const sortByName = () => {
    const sortedProducts = [...products].sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    setProducts(sortedProducts);
  };

  // Sort By Price
  const sortByPrice = () => {
    const sortedProducts = [...products].sort(
      (a, b) => a.price - b.price
    );

    setProducts(sortedProducts);
  };

  // Filter Products
  const filteredProducts = products.filter((item) => {
    const searchMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || item.category === category;

    return searchMatch && categoryMatch;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Table</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          marginRight: "10px",
        }}
      />

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          padding: "8px",
          marginRight: "10px",
        }}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Education">Education</option>
      </select>

      {/* Sort Buttons */}
      <button
        onClick={sortByName}
        style={{ marginRight: "10px" }}
      >
        Sort By Name
      </button>

      <button onClick={sortByPrice}>
        Sort By Price
      </button>

      <br />
      <br />

      {/* Table */}
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
      >
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price (₹)</th>
            <th>Category</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>{product.category}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No Product Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <p style={{ marginTop: "10px" }}>
        Total Products: {filteredProducts.length}
      </p>
    </div>
  );
};

export default ProductTable;