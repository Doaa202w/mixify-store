import { useContext } from 'react'
import React  from 'react'
import {CartContext} from '../../components/context/CartContext'
import PageTransetion from '../../components/PageTransetion'
import Product from '../../components/slideProducts/Product'



function Favorites() {
     const { favorites } = useContext(CartContext)
  return (
    <PageTransetion>
        <div className="category_products favoritesPage">
            <div className="container">
                <div className="top_slide">
                    <h2>Your Favorites</h2>
                </div>
                {favorites.length === 0 ? (
                    <p>No Favorites Products yet.</p>
                ) : (
                    <div className="products">
                        {favorites.map(item => (
                           < Product item ={item} key = {item.id} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    </PageTransetion>
  )
}

export default Favorites