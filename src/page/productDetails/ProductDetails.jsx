import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import './productdetails.css';
import ProductDetailsLoading from './ProducDetailsLoading';
import SlideProduct from '../../components/slideProducts/SlideProduct';
import SlideProductLoading from '../../components/slideProducts/SlideProductLoading';
import ProductImages from './ProductImages';
import ProductInfo from './ProductInfo';
import PageTransetion from '../../components/PageTransetion';

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product || !product.category) return;
    setLoadingRelatedProducts(true);
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedProducts(data.products || []);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoadingRelatedProducts(false));
  }, [product?.category]);

  if (loading) return <ProductDetailsLoading />;
  if (!product) return <p style={{ textAlign: 'center', padding: '50px' }}>Product Not Found</p>;

  return (
    <PageTransetion key={id}>
      <div>
        <div className="item_details">
          <div className="container">
            <ProductImages product={product} />
            <ProductInfo product={product} />
          </div>
        </div>

        {loadingRelatedProducts ? (
          <SlideProductLoading />
        ) : (
          <SlideProduct key={product.category} data={relatedProducts} title={product.category?.replace("-", " ") || ""} />
        )}
      </div>
    </PageTransetion>
  );
}

export default ProductDetails;
