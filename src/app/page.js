'use client'
import React, {useState, useEffect} from 'react'
import 'bootstrap/dist/css/bootstrap.css'; // import Bootstrap for ui.
import {ButtonGroup, Button, DropdownButton, Dropdown, DropdownItem, Container, Row, Col, Card, Navbar, NavDropdown, Nav, InputGroup, Form, Tab, Tabs, FormText} from "react-bootstrap"
import './index.css'
import Image from 'next/image'; // use nexts image package to proccess images
import logo from './logo.png'; // Place image inside your src/ or app/ folder
import { createClient } from '@supabase/supabase-js';



function Home() {

  useEffect(() => {

  }, [])

  function Register() {
    window.location.href = "./register"
  }

  function Login() {
    window.location.href = "./log-in"
  }

  return (
    <div>
    <div id="thenav">
      <div>
      <Navbar id="navbar">
        <Container>
          <Row>
            <Col xs={9}>
        <Nav>
        <Image src={logo} id="logo" alt="logo" />
        </Nav>
        </Col>
        </Row>
        <Row>
          <Col>
        <Button variant="outline-dark" id="button1" onClick={Register}> Sign up </Button>
        </Col>
        <br />
        <Col>
       <Button variant="dark" id="button2" onClick={Login}> Log in </Button>
       </Col>
          </Row>
        </Container>
      </Navbar>
    </div>
   </div>

   <div id="landing">
        <h1 id="title">The ultimate to-do list app, for free.</h1>
      </div>

   </div>
  );
}

export default Home
