'use client'
import React, {useState, useEffect} from 'react'
import 'bootstrap/dist/css/bootstrap.css'; // import Bootstrap for ui.
import {ButtonGroup, Button, DropdownButton, Dropdown, DropdownItem, Container, Row, Col, Card, Navbar, NavDropdown, Nav, InputGroup, Form, Tab, Tabs, FormText} from "react-bootstrap"
import './home.css'
import Image from 'next/image'; // use nexts image package to proccess images
import { createClient } from '@supabase/supabase-js';



function Dash() {



  return (
    <div>
        <Container fluid id="container">
            <Row>
                <Col id="sidebar" md={2}>
                <h2>Hello</h2>
                </Col>
                
                <Col>
                
                </Col>
            </Row>
        </Container>
   </div>

  );
}

export default Dash
