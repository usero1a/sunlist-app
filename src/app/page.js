'use client'
import React, {useState, useEffect} from 'react'
import 'bootstrap/dist/css/bootstrap.css'; // import Bootstrap for ui.
import {ButtonGroup, Button, DropdownButton, Dropdown, DropdownItem, Container, Row, Col, Card, Navbar, NavDropdown, Nav, InputGroup, Form, Tab, Tabs, FormText} from "react-bootstrap"
import './index.css'
import Image from 'next/image'; // use nexts image package to proccess images
import logo from './logo.png'; // Place image inside your src/ or app/ folder



function Home() {
  return (
    <div id="thenav">
      <div>
      <Navbar id="navbar">
        <Container>
          <Row>
            <Col xs={9}>
        <Nav>
        <Image src={logo} />
        </Nav>
        </Col>
        </Row>
        <Row>
          <Col>
        <Button variant="outline-dark"> Sign up </Button>
        </Col>
        <br />
        <Col>
       <Button variant="dark"> Sign up </Button>
       </Col>
          </Row>
        </Container>
      </Navbar>
    </div>
   </div>
  );
}

export default Home
