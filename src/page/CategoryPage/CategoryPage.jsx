import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Product from '../../components/slideProducts/Product';
import './categorypage.css';
import SlideProductLoading from '../../components/slideProducts/SlideProductLoading';
import PageTransetion from '../../components/PageTransetion';

function CategoryPage() {
    const { category } = useParams();
    const [categoryProducts, setCategoryProducts] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`https://dummyjson.com/products/category/${category}`)
            .then((res) => res.json())
            .then((data) => {
                setCategoryProducts(data);
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    }, [category]);

    return (
        <PageTransetion key={category}>
            <div className="category_products">
                {loading ? (
                    <SlideProductLoading key={category} />
                ) : (
                    <div className="container">
                        <div className='top_slide'>
                            <h2>{category?.replace("-", " ")} | {categoryProducts?.total || categoryProducts?.limit || 0}</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, at!</p>
                        </div>
                        <div className="products">
                            {categoryProducts?.products?.map((item, index) => (
                                <Product item={item} key={item.id || index} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </PageTransetion>
    );
}

export default CategoryPage;