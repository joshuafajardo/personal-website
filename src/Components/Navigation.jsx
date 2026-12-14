import React from 'react';
import { Nav, Navbar, NavItem } from 'react-bootstrap';
import styled from 'styled-components';

const NavStyle = styled.div`
    .navbar {
        background-color: #222;
        padding: 0.5rem 1rem;
    }

    .navbar-brand, .navbar-nav, .navbar-link, .nav-link {
        color: #bbb;

        &:hover {
            color: white;
        }
    }
`;

export const Navigation = () => (
    <NavStyle>
        <Navbar expand="lg" variant="dark">
            <Navbar.Brand href="/">Joshua Fajardo</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto">
                    <NavItem><Nav.Link href="/projects">Projects</Nav.Link></NavItem>
                    <NavItem><Nav.Link href="/photography">Photography</Nav.Link></NavItem>
                    <NavItem><Nav.Link href="/blog">Blog</Nav.Link></NavItem>
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    </NavStyle>
);