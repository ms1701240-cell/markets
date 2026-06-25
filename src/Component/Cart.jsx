
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function ChangeView({ center }) {
  const map = useMap();
  map.flyTo(center, 13);
  return null;
}
const Cart = ({cart,setcart}) => {
  const confirmed = () => {
  const phone = '+201203579604';
  
  // 1. تجميع المنتجات مع التأكد من وجود سطر جديد بعد كل معلومة
  const orderlist = cart.map((item) => {
    return ` المنتج: ${item.title}\n الكمية: ${item.qty}\n💰 السعر: ${item.price * item.qty} EGY`;
  }).join('\n\n'); // سطرين فاضيين بين كل منتج والآخر

  // 2. بناء الرسالة النهائية بتنسيق احترافي
  const message = ` طلب جديد من الموقع\n${orderlist}\n\nالإجمالي النهائي: ${total.toFixed(2)} EGY\n\nموقع التوصيل على الخريطة:\nhttps://www.google.com/maps?q=${location[0]},${location[1]}`;

  // 3. التشفير والفتح (هذا ما سيحول \n إلى أسطر حقيقية في واتساب)
  const encodedMessage = encodeURIComponent(message);
  const whatsOrder = `https://wa.me/${phone}?text=${encodedMessage}`;
  
  window.open(whatsOrder, '_blank');
}
  const[location,setlocation]=useState([30.004,31.2357])
  const[showmap,setshowmap]=useState(false)
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setlocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.log("Location access denied",error)
      );
    }
  }, []);
 function LocationMarker() {
    useMapEvents({
      click(e) {
        setlocation([e.latlng.lat, e.latlng.lng]);
      },
    });
    return location ? <Marker position={location}></Marker> : null;
  }
  
  const total=cart.reduce((acc,items)=>(acc+items.price*40*items.qty),0)
  const inc=(i)=>{
    const arry=[...cart];
    arry[i].qty+=1;
    setcart(arry)
  }
  const dec=(ind)=>{
    const arry=[...cart];
    if(arry[ind].qty>1){
       arry[ind].qty-=1;
    setcart(arry)
    }else{
      
    }
   
  }
  const deletee=(ind)=>{
    const arry=[...cart];
    arry.splice(ind,1);
    setcart(arry)
  }
  return (
    <div>
      <div className="container" style={{marginTop:'100px'}}>
        <div className="mt-5 p-3 bg-light border rounded-3 text-center shadow-sm">
    <h3 className="fw-bold">
      Total Amount: <span className="text-success">EGY {total.toFixed(2)}</span>
    </h3>
    <button 
  className="btn btn-warning mt-3" 
  onClick={() => setshowmap(!showmap)}
>
  {showmap ? "إخفاء الخريطة" : "تحديد موقع التوصيل على الخريطة"}
</button>
  </div>
         <div className="row">
         {cart.map((items,index)=>{
          return <div className="col-12 col-md-4" key={index}>
             <div class="card">
  <img src={items.thumbnail} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{items.title}</h5>
    <p class="card-text">{items.description.slice(0, 50)}</p>
    <small>qty:{items.qty}</small>
    <div>
       <a href="#" class="btn btn-primary" onClick={()=>inc(index)}>+</a>
       <a href="#" class="btn btn-primary" onClick={()=>dec(index)}>-</a>
       <a href="#" class="btn btn-primary" onClick={()=>deletee(index)}>delete</a>
    </div>
   <div>
   </div>
  </div>
</div>
          </div>
         })}
       </div>
      </div>
    
      {showmap && (
        <>
        <div className="mt-3 shadow rounded overflow-hidden" style={{ height: "300px" }}>
          
          <MapContainer center={location} zoom={13} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <ChangeView center={location} />
            <LocationMarker />
          </MapContainer>
        </div>
        <div className="d-flex justify-content-center">
        <button className=" btn btn-success " onClick={confirmed}>CONFIRM ORDER</button>
        </div>
       
        </>
        
         
      )}
             
    </div>
  )
}

export default Cart