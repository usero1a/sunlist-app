'use client'
import React, {useState, useEffect} from 'react'
import 'bootstrap/dist/css/bootstrap.css'; // import Bootstrap for ui.
import {ButtonGroup, Button, DropdownButton, Dropdown, DropdownItem, Container, Row, Col, Card, Navbar, NavDropdown, Nav, InputGroup, Form, Tab, Tabs, FormText, FormCheck} from "react-bootstrap"
import './register.css'
import Image from 'next/image'; // use nexts image package to proccess images
import logo from '../logo.png'; // Place image inside your src/ or app/ folder
import { createClient } from '@supabase/supabase-js';

// In Next.js, .env keys must start with NEXT_PUBLIC or they wont be recognised

function Register() {
    console.log(process.env.NEXT_PUBLIC_SUPABASE_URL)
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_KEY)

    function Sign_up() {

    }

    return (
        <div>
            <Container>
                <Row>
                <Col>
            <Card>
                <Form>
                    <InputGroup>
                    <Form.Label>Enter your email address</Form.Label>
                    <br />
                    <Form.Control type='email' placeholder='johnsmith@example.com'></Form.Control>
                    </InputGroup>
                </Form>
            </Card>
            </Col>
            </Row>
            </Container>
        </div>
    )
}

export default Register