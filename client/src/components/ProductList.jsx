export default function ProductList({ products, onDelete }) {
  if (products.length === 0) {
    return (
      <p className="hint">
        No products in the database yet. Add the first one with the form.
      </p>
    );
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Product Name</th>
          <th>Category</th>
          <th className="right">Price (PKR)</th>
          <th className="right">Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product._id} data-id={product._id}>
            <td>
              <strong>{product.name}</strong>
              <span className="mongo-id">{product._id}</span>
            </td>
            <td>
              <span className="badge">{product.category}</span>
            </td>
            <td className="right mono">{product.price.toLocaleString()}</td>
            <td className="right">
              <button
                type="button"
                className="btn danger"
                onClick={() => onDelete(product._id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
