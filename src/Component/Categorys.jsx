import { useEffect, useState } from "react"
import axios from "axios";

const Categorys = ({view,setcart,cart,search}) => {
    const[prod,setprod]=useState([]);
    useEffect(()=>{
      let url;
      if(search!==''){
        url=`https://dummyjson.com/products/search?q=${search}`;
      }else{
         url=`https://dummyjson.com/products/category/${view}`
      }
      axios.get(url).then(res=>{
        setprod(res.data.products)
      })
    },[view,search])

   const movedtocart=(item)=>{
    const index=cart.findIndex(i=>i.title===item.title)
    if(index!=-1){
      const arry=[...cart];
      arry[index].qty+=1;
      setcart(arry)
    }else{
      setcart([...cart,{...item,qty:1}])
    }
   }
  return (
    
      <div className="container mt-5">
      <div className="row">
        {/* الشرط الصحيح: لو الطول أكبر من صفر اعرض الـ map */}
        {prod.length > 0 ? (
          prod.map((items, index) => (
            <div className="col-12 col-md-4 mb-4" key={items.id || index}>
              <div className="card h-100 shadow-sm">
                <img src={items.thumbnail} className="card-img-top" alt="..." style={{height: '200px', objectFit: 'contain'}} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{items.title}</h5>
                  <p className="card-text">{items.description.slice(0, 50)}...</p>
                  <p className="text-danger fw-bold mt-auto">EGY {(items.price * 40).toFixed(2)}</p>
                  <button className="btn btn-primary w-100" onClick={() => movedtocart(items)}>
                    AddToCart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          /* لو مفيش منتجات اعرض دي */
          <div className="text-center w-100 py-5">
            
            <p className="text-muted">غير موجود</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categorys