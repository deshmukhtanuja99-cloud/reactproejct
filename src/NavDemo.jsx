import React from 'react'
import { Link } from 'react-router-dom'

import './style.css'
import { FaBowlFood } from 'react-icons/fa6'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { IoFastFoodSharp } from "react-icons/io5";
import { Button } from 'react-bootstrap';

const NavDemo = () => {
  return (
   <>
   
    <Navbar expand="lg" className="nav">
      <Container>
        <Navbar.Brand href="#home">
          <IoFastFoodSharp />
          QuickBite</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
           <Link to='/'>Home</Link>
           <Link to='/about'>About</Link>
          </Nav>
        </Navbar.Collapse>

        <div>
          <Button>Login</Button>
        </div>
      </Container>
    </Navbar>
   
   </>
  )
}

export default NavDemo 
