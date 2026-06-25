

const Nav = ({setview,cart,setsearch}) => {
  
  return (
  
    <div>
<nav class="navbar  navbar-dark navbar-expand-lg bg-dark fixed-top">
   <div class="container-fluid ">
    <a class="navbar-brand" href="#">VEXEL</a>
    <div className='d-flex align-items-center ms-auto  order-lg-last'>
     <a className="nav-link me-3 text-white" href="#" onClick={()=>setview('cart')}>
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="badge bg-danger ms-1">{cart.length}</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    </div>
    
      
    
    
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto ">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#" onClick={()=>setview('home')}>Home</a>
        </li>
        <div class="dropdown">
        <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          Electronics
        </button>
       <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('laptops');setsearch('')}}>Laptops</a></li>
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('smartphones');setsearch('')}} >smartphones</a></li>
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('tablets');setsearch('')}}>tablets</a></li>
      </ul>
     </div>
         <div class="dropdown">
        <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          Watches
        </button>
       <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('mens-watches');setsearch('')}}>Men Watches</a></li>
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('womens-watches');setsearch('')}} >Women watches</a></li>

      </ul>
     </div>
        <div class="dropdown">
        <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          Fashion
        </button>
       <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('mens-shirts');setsearch('')}}>Men's Shirts</a></li>
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('pants');setsearch('')}} >Men's Pants</a></li>
    <li><a class="dropdown-item" href="#" onClick={()=>{setview('mens-shoes');setsearch('')}}>Men's Shoes</a></li>
      </ul>
     </div>
        <li class="nav-item">
          <a class="nav-link" href="#" onClick={()=>{setview('sunglasses');setsearch('')}} >SunGlasses</a>
        </li>
         <li class="nav-item">
          <a class="nav-link" href="#" onClick={()=>{setview('sports-accessories');setsearch('')}} >sports-accessories</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#" onClick={()=>{setview('kitchen-accessories');setsearch('')}} >kitchen-accessories</a>
        </li>
      </ul>
    </div>
      
    
  </div>
</nav>
    </div>
  )
}

export default Nav