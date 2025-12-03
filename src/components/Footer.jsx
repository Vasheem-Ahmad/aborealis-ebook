import React from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Form, InputGroup, Button } from 'react-bootstrap';

export const Footer = () => {
    // Smooth scroll function
    const handleScroll = (id) => {
        const section = document.getElementById(id);
        if (section) {
            // Smooth scroll to section
            section.scrollIntoView({ behavior: "smooth" });
        }
    };
    return (
        <footer className="footer-wrapper fs-14 bg-darkblue text-theme4">
            {/* <div className="container-xl py-5">
                <Row className="gx-3 gy-4">
                    <Col md={12} lg={4}>
                        <div className="wrapper text-center text-md-start mx-auto mx-md-0" style={{ maxWidth: '380px' }}>
                            <div className="menu-header fs-5 fw-semibold text-pink mb-3">Let's Work Together</div>
                            <div className="description fs-14 mb-3">
                                Great design meets powerful code — and that's where I come in. Whether you're launching a product, revamping your website,
                                or building an app from scratch, I craft sleek interfaces and seamless user experiences that leave a lasting impact.
                                Ready to build something amazing together?
                            </div>
                            <div className="social-sec d-flex align-items-center justify-content-center justify-content-md-start gap-3 mb-2">
                                <Link to={"https://www.facebook.com/"} target='_blank'><img src={require('../assets/images/facebook.png')} className="img-fluid" alt="Facebook" /></Link>
                                <Link to={"https://x.com/"} target='_blank'><img src={require('../assets/images/x.png')} className="img-fluid" alt="X" /></Link>
                                <Link to={"https://www.instagram.com/"} target='_blank'><img src={require('../assets/images/instagram.png')} className="img-fluid" alt="Instagram" /></Link>
                                <Link to={"https://www.linkedin.com/"} target='_blank'><img src={require('../assets/images/linkedin.png')} className="img-fluid" alt="Linkedin" /></Link>
                                <Link to={"https://www.reddit.com/"} target='_blank'><img src={require('../assets/images/reddit.png')} className="img-fluid" alt="Reddit" /></Link>
                            </div>
                        </div>
                    </Col>
                    <Col md={3} lg={2}>
                        <div className="wrapper text-center text-md-start">
                            <div className="menu-header fs-5 fw-semibold text-pink mb-3">Quick Links</div>
                            <ul className="nav flex-column gap-2">
                                <li className="nav-item"><Link onClick={() => handleScroll("heroBannerSection")} className="nav-link">Home</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("aboutSection")} className="nav-link">About Us</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("servicesSection")} className="nav-link">Services</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("skillsSection")} className="nav-link">Skills</Link></li>
                                <li className="nav-item"><Link to={'#'} className="nav-link">Privacy Policy</Link></li>
                            </ul>
                        </div>
                    </Col>
                    <Col md={3} lg={2}>
                        <div className="wrapper text-center text-md-start">
                            <div className="menu-header fs-5 fw-semibold text-pink mb-3">Explore</div>
                            <ul className="nav flex-column gap-2">
                                <li className="nav-item"><Link onClick={() => handleScroll("projectSection")} className="nav-link">Projects</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("contactSection")} className="nav-link">Contact Us</Link></li>
                                <li className="nav-item"><Link to={'#'} className="nav-link">FAQ's</Link></li>
                                <li className="nav-item"><Link to={'#'} className="nav-link">Terms and Condition</Link></li>
                                <li className="nav-item"><Link to={'#'} className="nav-link">For Student</Link></li>
                            </ul>
                        </div>
                    </Col>
                    <Col md={6} lg={4}>
                        <div className="wrapper text-center text-md-start mx-auto mx-md-0" style={{ maxWidth: '450px' }}>
                            <div className="menu-header fs-5 fw-semibold text-pink mb-3">Our Newsletter</div>
                            <Form className="mb-3">
                                <Form.Group>
                                    <Form.Label controlId="subscribe">Subscribe Now</Form.Label>
                                    <InputGroup>
                                        <Form.Control type="email" placeholder="Write your email here.." required />
                                        <Button variant="primary">Subscribe</Button>
                                    </InputGroup>
                                </Form.Group>
                            </Form>

                            <div className="contact-number mb-2">
                                <Link to={'tel:+1 1234567890'} className="d-inline-flex align-items-center gap-2 text-theme4 text-decoration-none">
                                    <i class="bi bi-telephone-fill fs-16 text-theme2 lh-1"></i> +1 1234567890
                                </Link>
                            </div>
                            <div className="contact-email mb-2">
                                <Link to={'mailto:ruchika123@gmail.com'} className="d-inline-flex align-items-center gap-2 text-theme4 text-decoration-none">
                                    <i class="bi bi-envelope-fill fs-16 text-theme2 lh-1"></i> ruchika123@gmail.com
                                </Link>
                            </div>
                            <div className="contact-address d-inline-flex align-items-center gap-2">
                                <i className="bi bi-geo-alt-fill fs-16 text-theme2 lh-1"></i> New Brunswick, New Jersey, USA
                            </div>
                        </div>
                    </Col>
                </Row>
            </div> */}

            <div className="copyright-sec bg-darkblue py-4">
                <div className="container">
                    <div className="copyright-wrapper fs-14 fw-medium text-center text-orange">
                        <div className="copyright-text">© Copyright 2025. All rights reserved.</div>
                        {/* <div className="designedBy">Web design by Sham Insights LLC.</div> */}
                    </div>
                </div>
            </div>
        </footer>
    )
}

