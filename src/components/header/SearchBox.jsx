import React, { useEffect, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function SearchBox() {
    const [searchTerm, setSearchTerm] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
        }
        setSuggestions([]);
    };

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (!searchTerm.trim()) {
                setSuggestions([]);
                return;
            }
            try {
                const res = await fetch(
                    `https://dummyjson.com/products/search?q=${searchTerm}`
                );
                const data = await res.json();
                setSuggestions(data.products?.slice(0, 5) || []);
            } catch (error) {
                console.error("Search Error :", error);
                setSuggestions([]);
            }
        };

        const debounce = setTimeout(() => { // debounce متغير يتم استخدامه لتخزين معرف مؤقت timer id الناتج عن دالة setTimeout
            fetchSuggestions(); // منع تكرار إرسال طلبات البحث مع كل حرف يكتبه المستخدم بسرعة
        }, 300);

        return () => clearTimeout(debounce);
    }, [searchTerm]);

    useEffect(() => {
        setSuggestions([]);
    }, [location]);

    return (
        <div className="searchbox_container">
            <form onSubmit={handleSubmit} className='search_box'>
                <input 
                    type="text" 
                    name='search' 
                    id='search' 
                    placeholder='Search For Products' 
                    onChange={(e) => setSearchTerm(e.target.value)} 
                    autoComplete='off' 
                />
                <button type='submit'><FaSearch /></button>
            </form>
            {suggestions.length > 0 && (
                <ul className='suggestions'>
                    {suggestions.map((item) => (
                        <Link key={item.id} to={`/products/${item.id}`}>
                            <li>
                                <img src={item.images?.[0]} alt="" />
                                <span>{item.title}</span>
                            </li>
                        </Link>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default SearchBox;