'use client'
import React, {useState, useEffect} from 'react'
import 'bootstrap/dist/css/bootstrap.css'; // import Bootstrap for ui.
import {ButtonGroup, Button, DropdownButton, Dropdown, DropdownItem, Container, Row, Col, Card, Navbar, NavDropdown, Nav, InputGroup, Form, Tab, Tabs, FormText, FormCheck} from "react-bootstrap"
import './login.css'
import Image from 'next/image'; // use nexts image package to proccess images
import logo from '../logo.png'; // Place image inside your src/ or app/ folder
import { createClient } from '@supabase/supabase-js';

// In Next.js, .env keys must start with NEXT_PUBLIC or they wont be recognised




function Sign() {
    const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_KEY
);
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [status, setStatus] = useState("")
    const [check, setCheck] = useState([])
    useEffect(() => {
        localStorage.clear()
    }, [])


    const changeEmail = (event) => {
        setEmail(event.target.value)
    }

    const changePass = (event) => {
        setPassword(event.target.value)
    }


    async function Log_in() {
        console.log("Signing up")
        const id = Math.floor(Math.random() * 100000000)
        if (password != "" && email != "") {
            const {data, error} = await supabase 
                .from('users')  
                .select('*')
                .eq('email', email)
                .eq('password', password).single()

              if (error) {
                console.log("Error signing up")
                setStatus("There was an error signing you up")
              }

              if (!data) {
            setStatus("We can't find this account")
            } else {
            setCheck(data)
            setStatus("Successfully logged in")
            console.log(data)
            localStorage.setItem('email', data.email)
            localStorage.setItem('firstname', data.firstnames)
            localStorage.setItem('lastname', data.lastnames)
            localStorage.setItem('id', data.userid)
            window.location.href = './home'
            }

        } else {
            setStatus("Error signing you in. Check the email or password you typed")
            window.location.href = "./log-in"
        }

    }


    return (
        <div id="app">
            <Card id="form">
                <div>
                    <h1> Sign in </h1>
                    <br />
                </div>
            <Form.Label>Email*</Form.Label>
            <Form.Control onChange={changeEmail} type="email" placeholder="johndoe@example.com" id="email" />
            <br />
            <Form.Label>Password*</Form.Label>
            <Form.Control onChange={changePass} type="password" id="password" />
            <br/>
            <p>{status}</p>
            <Button variant="dark" onClick={Log_in}>Sign in</Button>
            </Card>
        </div>
    )
}

export default Sign