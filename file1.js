import React, { useEffect } from 'react'
import "./File.css"

E-Commerce Product Listing Page

Objective: Build a responsive product grid with filters.
Requirements:

    Fetch products from a mock API (e.g., FakeStoreAPI).[https://fakestoreapi.com/products]

    Display products in a grid with images, title, price, and rating.

    Add filters (by category, price range).

    Search functionality.
    Bonus:

    Add a shopping cart (using Context API or Redux).

    Product detail modal on click.


const file1 = () => {

    useEffect=()=>{
        const res= fetch('https://fakestoreapi.com/products')
        const data = res.json();
    }
  return (
    <>
    <div class="cont1">
        <div class="item1"> 
            <div class="img">{img.fromSourcefolder}</div>
            <p class="title">{products.title}</p>
            <p class="price">{products.price}</p>
            <p class="rating">{products.rating[1]}</p>  
            <p class="rating2">{products.rating[2]}</p>    
            </div>
        <div class="item1"> 
            <div class="img">{img.fromSourcefolder}</div>
            <p class="title">{products.title}</p>
            <p class="price">{products.price}</p>
            <p class="rating">{products.rating[1]}</p>  
            <p class="rating2">{products.rating[2]}</p>    
            </div>
        <div class="item1"> 
            <div class="img">{img.fromSourcefolder}</div>
            <p class="title">{products.title}</p>
            <p class="price">{products.price}</p>
            <p class="rating">{products.rating[1]}</p>  
            <p class="rating2">{products.rating[2]}</p>    
            </div>
        <div class="item1"> 
            <div class="img">{img.fromSourcefolder}</div>
            <p class="title">{products.title}</p>
            <p class="price">{products.price}</p>
            <p class="rating">{products.rating[1]}</p>  
            <p class="rating2">{products.rating[2]}</p>    
            </div>
        <div class="item1"> 
            <div class="img">{img.fromSourcefolder}</div>
            <p class="title">{products.title}</p>
            <p class="price">{products.price}</p>
            <p class="rating">{products.rating[1]}</p>  
            <p class="rating2">{products.rating[2]}</p>    
        </div>
    </div>
    </>
  )
}

export default file1
