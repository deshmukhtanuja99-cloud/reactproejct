import React from 'react'
import pizza  from "./assets/abc.avif"
import './style.css'
import Student from './Student';
import Card from './Card';
import Demo from './Demo';
import UseStatewithString from './UseStatewithString';
import Product from './Product';
import Employee from './Employee';
import Useeffectdemo from './Useeffectdemo';
import Todolistapp from './Todolistapp';
import Cruddemo from './Cruddemo';
const Home = () => {

const demo={
    color:"blue"
};
  return (
    <>
    <h1 style={{color:"red",border:"1px solid blue"}}>welcome to the home page</h1>
    
    <img src={pizza}/>

    <Cruddemo/>
<Todolistapp/>
  <Useeffectdemo/>
<Employee/>
    <Product/>
<UseStatewithString/>
<Demo/>
<div className="parent">

  <div className="product">
<Card name="pizza" price={300} cate="junkfood"/>

</div>

<div className="product">
<Card name="burger" price={400} cate="junkfood"/>
</div>

</div>


    <Student name="tanuja"  age={24}/>
     <Student name="anuja"  age={23}/>
      <Student name="rutuja"  age={20}/>
       <Student name="pooja"  age={25}/>
    </>
  )
}

export default Home
