import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { products } from '../data/products'; // Adjust path if needed

const useQuery = () => new URLSearchParams(useLocation().search);

const SearchResults = () => {
  const query = useQuery();
  const navigate = useNavigate();
  const searchTerm = query.get('q')?.toLowerCase() || '';

  useEffect(() => {
    if (!searchTerm) {
      // No search term, redirect to shop or home
      navigate('/shop', { replace: true });
      return;
    }

    // Check for exact match
    const exactMatch = products.find(
      (product) => product.name.toLowerCase() === searchTerm
    );

    if (exactMatch) {
      // Redirect to product detail page
      navigate(`/product/${exactMatch.id}`, { replace: true });
    }
  }, [searchTerm, navigate]);

  // Filter products containing searchTerm (case-insensitive)
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Search results for "{searchTerm}"
      </h2>
      {filtered.length > 0 ? (
        <ul className="space-y-2">
          {filtered.map((product) => (
            <li key={product.id} className="border p-2 rounded">
              {product.name}
            </li>
          ))}
        </ul>
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
};

export default SearchResults;
