import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
const Section2 = () => {
    const[prods,setprods]=useState([])
     useEffect(() => {
    const cat=['smartphones', 'laptops', 'mens-watches','mens-shoes']
    cat.map(item=>{
        axios.get(`https://dummyjson.com/products/category/${item}/?limit=2`).then(res=>{
            setprods(prev=>[...prev,...res.data.products])
        })
    })
  }, []);
  return (
    <div className="bg-dark" >
        <div className="container mt-5 custom-wrapper p-4 p-md-5">
            <div className="row gy-3 ">
                <h2 className="text-center mb-5 section-title text-white">مختارات فيكسيل</h2>
                {prods.map((items,index)=>{
                    return<div className="col-12 col-md-3 " key={index}>
                        <div class="card h-100 ">
                            <div className="position-absoulute">
  <span className="badge bg-dark  m-2" style={{opacity: 0.8}}>
    {items.category}
  </span>
  <img src={items.thumbnail} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{items.title}</h5>
    <p class="card-text">{items.description.slice(0,50)}</p>
    </div>
    </div>
     </div>
     </div>      
      })}
       
   
 
      </div>
     
        </div>
    </div>
  )
}

export default Section2