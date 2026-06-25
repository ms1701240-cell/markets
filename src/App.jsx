import { useEffect, useState } from 'react'
import './App.css'
import Background from './Component/Background'
import Nav from './Component/Nav'
import Particals from './Component/Particals'
import Section from './Component/Section'
import Cart from './Component/Cart'
import Categorys from './Component/Categorys'
import Section2 from './Component/Section2'
import Content from './Component/Content'
import Feedback from './Component/Feedback'
import Footer from './Component/Footer'

function App() {
  const[view,setview]=useState('home')
  const[cart,setcart]=useState(()=>{
   const saved=localStorage.getItem('container');
   return saved ? JSON.parse(saved):[]
  })
  const[search,setsearch]=useState('')
  

  useEffect(()=>{
   localStorage.setItem('container',JSON.stringify(cart))
  },[cart])
  return (
    <>
    <Nav setview={setview} cart={cart} setcart={setcart} setsearch={setsearch} />
    {view==='home'&&(
      <>
      <div style={{position:'relative'}}>
        <Particals/>
        <Background setsearch={setsearch} setview={setview} search={search}/>
     </div>
        <Section />
        <Section2/>
        <Content/>
        <Feedback/>
        <Footer />
      </>
    )}
   
    {view==='cart'&&(
      <div>
        <Cart cart={cart} setcart={setcart}/>
      </div>
    )}
   {view!='home'&&view!='cart'&& (
    <div className='mt-5 pt-5'>
       <Categorys view={view} setcart={setcart} cart={cart} search={search}/>
    </div>
   
   )}
   
    </>
  )
}

export default App

