import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import './NavBar.css';
import { useTranslation } from 'react-i18next';
import Categories from '../Categories/Categories';
import { useEffect, useState } from 'react';

export default function NavBar() {
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [home, setHome] = useState('');

    useEffect(() => {
        getHome();
    }, [currentLanguage]); // تحديث `home` عند تغيير اللغة

    const getHome = () => {
        if (currentLanguage === 'en') {
            setHome('Home');
        } else if (currentLanguage === 'ar') {
            setHome('الرئيسية');
        } else {
            setHome('Accueil');
        }
    };

    return (
        <Navbar id="navbar" expand="lg">
            <Container className="mx-auto d-flex justify-content-center">
                <Navbar.Toggle aria-controls="basic-navbar-nav" className="ms-auto" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="d-flex justify-content-center w-100">
                        <Nav.Link id="home" href="/">{home}</Nav.Link>
                        <Categories />
                        <Nav.Link>
                            <select onChange={(e) => i18n.changeLanguage(e.target.value)} value={currentLanguage}>
                                <option value="en">English</option>
                                <option value="ar">العربية</option>
                                <option value="fr">Français</option>
                            </select>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
