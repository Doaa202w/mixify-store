import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageTransetion from '../components/PageTransetion';
import Product from '../components/slideProducts/Product';
import SlideProductLoading from '../components/slideProducts/SlideProductLoading';

function SearchResults() {
    const [results, setResults] = useState([]);
    const query = new URLSearchParams(useLocation().search).get("query");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await fetch(
                    `https://dummyjson.com/products/search?q=${query}`
                );
                const data = await res.json();
                setResults(data.products || []);
            } catch (error) {
                console.error("Search Error :", error);
            } finally {
                setLoading(false);
            }
        };
        if (query) fetchResults();
    }, [query]);

    return (
        <PageTransetion key={query}>
            <div className="category_products">
                {loading ? (
                    <SlideProductLoading key={query} />
                ) : results.length > 0 ? (
                    <div className="container">
                        <div className='top_slide'>
                            <h2>Results for | {query}</h2>
                        </div>
                        <div className="products">
                            {results.map((item, index) => (
                                <Product item={item} key={item.id || index} />
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="container">
                        <p>No Results found</p>
                    </div>
                )}
            </div>
        </PageTransetion>
    );
}

export default SearchResults;