
import { useEffect, useRef, useState } from 'react';
import Typewriter from 'typewriter-effect';

const Background = ({setsearch,setview,search}) => {
  const[inputvalue,setinputvalue]=useState('')
  const [invalid,setivalid]=useState(false);
  const focused=useRef(null)
     useEffect(()=>{
     focused.current.focus();
     },[])
   const startsearch=()=>{
    if(inputvalue===''){
      setivalid(true)
      return
    }
    setivalid(false)
    setsearch(inputvalue.trim().toLowerCase());
    setview('search')
   }
  return (
    <div className='hc d-flex flex-column justify-content-center align-items-center text-center'>
      
      {/* 1. شعار VEXEL */}
      <div className='mb-2'>
         <h1><span className="badge text-bg-danger">VEXEL</span></h1>
      </div>
      
      {/* 2. كلمة WELCOME */}
      <div className='content'>
        <h1 className='text-danger fontback'>WELCOME</h1>
      </div>

      {/* 3. النص التسويقي */}
      <div className='marketing-text text-danger mt-3' style={{ fontSize: '2.4rem', fontWeight: '400' }}>
        <Typewriter
          options={{
            strings: [
              'Discover the Future of Fashion',
              'High Quality Vectorized Hoodies',
              'Experience VEXEL Scientific Style',
              'Your Identity, Our Design'
            ],
            autoStart: true,
            loop: true,
            delay: 50,
            deleteSpeed: 30,
            pauseFor: 2000,
          }}
        />
      </div>
      <div className='row w-100 d-flex justify-content-center'>
         <div className='col-12 col-md-8'>
           <div class="input-group mt-5 position-relative">
            <span 
        className="position-absolute" 
        style={{ left: '20px', top: '20%', zIndex: 10, color: '#dc3545' }}
      >
        <i className="fa-solid fa-magnifying-glass"></i>
      </span>
           <input type="text" class={`form-control rounded-pill ps-5 ${invalid?'is-invalid border-danger':'border-sucsses'}`} placeholder="Go To Products"ref={focused}  onChange={(e)=>{setinputvalue(e.target.value);if(invalid)setivalid(false)}} aria-label="Recipient’s username" aria-describedby="button-addon2" onKeyDown={(e)=>{
            if(e.key==='Enter'){
              startsearch();
            }
           
           }} />
          
            <button class="btn btn-outline-danger rounded-pill b" type="button" id="button-addon2" onClick={startsearch}>SEARCH</button>
            {invalid&&(
              <div className="text-danger mt-2 text-start ps-4 fw-bold animate__animated animate__headShake">
    ⚠️ Please enter a product name!
  </div>
            )}
          </div>
     </div>
    </div>
    

    </div>
    
  )
}

export default Background