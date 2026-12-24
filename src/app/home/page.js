'use client'
import React, {useState, useEffect, use} from 'react'
import 'bootstrap/dist/css/bootstrap.css'; // import Bootstrap for ui.
import {ButtonGroup, Button, DropdownButton, Dropdown, DropdownItem, Container, Row, Col, Card, Navbar, NavDropdown, Nav, InputGroup, Form, Tab, Tabs, FormText} from "react-bootstrap"
import './home.css'
import Image from 'next/image'; // use nexts image package to proccess images
import { createClient } from '@supabase/supabase-js';



function Dash() {
    const [email, setEmail] = useState("")
    const [userid, setUserId] = useState()
    const [firstname, setFirst] = useState("")
    const [lastname, setLast] = useState('')
    const [onhome, setOnHome] = useState(true)
    const [loading, setLoading] = useState(true)

    useState(() => {
        setEmail(localStorage.getItem('email'))
        setUserId(localStorage.getItem('userId'))
        setFirst(localStorage.getItem('firstname'))
        setLast(localStorage.getItem('lastname'))

    }, [])



  return (
    <div>
        <Container fluid id="container">
            <Row>
            <Col id="sidebar" md={2}>
                <h2>Lists</h2>
                <Button variant="warning" id="createlist"> ➕ Create new list </Button>
                
            </Col>
                
                <Col>
                <Container>
                    <Col>
                    <Row id="buffer">

                    </Row>
                    <Row id="home">
                <h1 id="title"> 👋 Hello, {firstname} {lastname}!</h1>
                </Row>
                <Row>
                    <>
                    <Col id='listgrouphome'>
                    <Card id="listhome">
                        <h1> I am a Card</h1>
                    </Card>
                    </Col>
                    </>

                    <>
                    <Col>
                    <Card id="listhome">
                        <h1> I am a Card</h1>
                    </Card>
                    </Col>
                    </>

                </Row>

                </Col>
                </Container>
                </Col>
            </Row>
        </Container>
   </div>

  );
}

export default Dash
