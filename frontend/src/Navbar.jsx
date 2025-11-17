import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './App.css'
import logo from './assets/logo.png';
function Navebar() {
    return ( <Navbar expand="lg" className="bg-body-tertiary navbar border-bottom border-light" sticky="top" >
      <Container>
        <Navbar.Brand href="#home" style={{ color: '#bbdfddff',  fontWeight:'bold'}}> <img src={logo} alt="no image"  style={{ height: '30px', marginRight: '10px' }}/>HackFlow</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home" style={{ color: '#bbdfddff'}} className='me-3 navlink'>Hakathons</Nav.Link>
            <Nav.Link href="#link" style={{ color: '#bbdfddff'}} className='me-3 navlink' >Hosting</Nav.Link>
            <Nav.Link href="#link" style={{ color: '#bbdfddff'}} className='me-3 navlink'>About</Nav.Link>
            <Nav.Link href="#link" style={{ color: '#bbdfddff'}} className='me-3 navlink'>Collaborate</Nav.Link>

           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
 );
}

export default Navebar;