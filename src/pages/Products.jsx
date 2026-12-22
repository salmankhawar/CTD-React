import ProductThumbnail from '../components/ProductThumbnail'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'
import FilterBar from '../components/FilterBar'

const API_URL = process.env.REACT_APP_API_URL

export default function Products() {
// define state for updating the variable 

  const [products, setProducts] = useState ([])
  const [filteredProducts, setFilteredProducts] = useState ([])
  const [status, setStatus] = useState('loading')

  // Get the live USD to GBP rate (free, no key needed). If it fails, fall back
  // to a recent rate so the products always load.
  async function getRates() {
    let usdgbp = 0.79
    try {
      const res = await axios.get('https://open.er-api.com/v6/latest/USD', { timeout: 8000 })
      if (res.data && res.data.rates && res.data.rates.GBP) usdgbp = res.data.rates.GBP
    } catch (err) {
      console.log('Exchange rate unavailable, using fallback rate')
    }
    getProducts(usdgbp)
  }

  // define function to import data from the API
  async function getProducts(usdgbp) {
    if (usdgbp > 0) {

      try { let productsData = await axios.get(`${API_URL}`) 
        if (productsData.data.length > 0) {
          productsData.data.map((product) => {
            product.price = product.currency == 'GBP' ? Math.round(product.price/usdgbp * 100)/100 : product.price
          })
          setProducts(productsData.data)
          setFilteredProducts(productsData.data)
        }
        setStatus('ready')
      } catch(err){
        console.log(err)
        setStatus('error')
      }

      
    } else {
      console.log('Awaiting Exchange Rate')
    }
  }
  
  useEffect(() => {getRates()}, [])


  return (
    <>
      <Nav />
      {/* Render FilterBar component */}
      <FilterBar products={products} setProducts={setFilteredProducts} />
      {/* Make a conditional statement to see if the any products exist */}
      {Array.isArray(filteredProducts) && filteredProducts.length > 0 ?
        // {/*  Make a container for the product cards grid */}
        (<div className="container ">
          {/* Define row for the product cards grid */}
          <div className="row justify-content-center">
            {/* Map the array of products to each card to represent each product */}
            {filteredProducts.map((product, i) =>
            // Display a card for each product. Render the Product Thumbnail component, pass props
              <ProductThumbnail product={product} key={i} API_URL={API_URL} getRates={getRates} />
            )}
          </div>
        </div> ) : status === 'loading' ? (
          <div className='d-flex flex-column align-items-center text-primary m-5'>
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <small className="text-muted mt-3">Waking up the server, this can take up to a minute on free hosting.</small>
          </div>
        ) : (
          <div className='text-center text-muted m-5'>
            {status === 'error' ? 'The shop could not load right now. Please refresh in a minute.' : 'No products match your filters.'}
          </div>
        )}
    </>  
  )
}