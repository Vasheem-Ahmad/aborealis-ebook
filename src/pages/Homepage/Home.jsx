import React from 'react';
import "./Home.scss";
import { Row, Col, Button, } from 'react-bootstrap';

export const Home = () => {

  return (
    <div className="home-page">
      {/* Hero Banner Section */}
      <section id="heroBannerSection" class="hero-banner-section position-relative overflow-hidden">
        <div id="carouselExampleCaptions" class="carousel slide">
          <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active"
              aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"
              aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"
              aria-label="Slide 3"></button>
          </div>
          <div class="carousel-inner">
            <div class="carousel-item active">
              <img src={require('../../assets/images/banner4.jpg')} class="d-block w-100" alt="Banner" />
              <div class="carousel-caption px-5 py-3 z-2">
                <div data-aos="zoom-in-up" className="content-wrapper">
                  <div className="hero-heading text-gradient2 lh-sm">Build & Publish AI-Powered e-Books Fast</div>
                  <div className="description mt-3">
                    Generate unique stories, characters, and visuals with AI. Deliver ebooks, audiobooks,
                    quizzes, videos and gamified experiences — all in one platform.
                  </div>
                  <div className="btn-wrapper d-flex flex-wrap justify-content-center gap-3 mt-4 pt-2">
                    <Button className="btn-custom btn-primary-gradient">Start Your Journey</Button>
                    <Button className="btn-custom btn-pink-gradient d-inline-flex align-items-center justify-content-center gap-2" href="#how-it-works">How it works</Button>
                  </div>
                </div>
              </div>
            </div>
            <div class="carousel-item">
              <img src={require('../../assets/images/banner2.jpg')} class="d-block w-100" alt="Banner" />
              <div class="carousel-caption px-5 py-3 z-2">
                <div data-aos="zoom-in-up" className="content-wrapper">
                  <div className="hero-heading text-gradient2 lh-sm">Create Your Personalized eBook</div>
                  <div className="description mt-3">
                    Transform your thoughts into a personalized eBook crafted just for you.
                    Choose your theme, define your voice, and let AI bring your story to life.
                    Perfect for creators, learners, and professionals who want something truly unique.
                  </div>
                  <div className="btn-wrapper d-flex flex-wrap justify-content-center gap-3 mt-4 pt-2">
                    <Button className="btn-custom btn-primary-gradient">Start Creating <i className="bi bi-arrow-right"></i></Button>
                    <Button className="btn-custom btn-pink-gradient d-inline-flex align-items-center justify-content-center gap-2" href="#how-it-works">How it works</Button>
                  </div>
                </div>
              </div>
            </div>
            <div class="carousel-item">
              <img src={require('../../assets/images/banner3.jpg')} class="d-block w-100" alt="Banner" />
              <div class="carousel-caption px-5 py-3 z-2">
                <div data-aos="zoom-in-up" className="content-wrapper">
                  <div className="hero-heading text-gradient2 lh-sm">Choose Topics That Inspire You</div>
                  <div className="description mt-3">
                    Select the subjects you love and let the magic begin.
                    Whether you prefer facts, stories, motivation, or learning material—we’ve got it all.
                    Your eBook becomes truly yours when you choose what matters to you.
                  </div>
                  <div className="btn-wrapper d-flex flex-wrap justify-content-center gap-3 mt-4 pt-2">
                    <Button className="btn-custom btn-primary-gradient">Browse Categories <i className="bi bi-arrow-right"></i></Button>
                    <Button className="btn-custom btn-pink-gradient d-inline-flex align-items-center justify-content-center gap-2" href="#how-it-works">How it works</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button class="carousel-control carousel-control-prev" type="button"
            data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control carousel-control-next" type="button"
            data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* <section id="heroBannerSection" className="hero-banner-section bg-darkblue d-flex align-items-center py-5 py-md-0">
        <div className="container-xl position-relative my-md-0">
          <Row className="align-items-center g-4">
            <Col md={6}>
              <div data-aos="slide-right" className="content-wrapper text-light text-center text-md-start">
                <div className="hero-heading text-gradient2 lh-sm mb-3">Build & Publish <span className="text-warning">AI-Powered</span> <span className="text-theme2">eBooks</span> — Fast.</div>
                <div className="description mb-3">
                  Generate unique stories, characters, and visuals with AI. Deliver ebooks, audiobooks,
                  quizzes, videos and gamified experiences — all in one platform.
                </div>
                <div className="mb-4">
                  <h5 className="fs-18">AI Story Builder</h5>
                  <div className="mb-2">Create characters, themes, and story arcs in seconds.</div>
                  <div className="wrapper d-flex flex-wrap gap-2 mt-2">
                    <Badge bg="success">eBook</Badge>
                    <Badge bg="danger">Audio</Badge>
                    <Badge bg="warning" text="dark">Quizzes</Badge>
                  </div>
                </div>
                <div className="btn-wrapper d-flex flex-wrap gap-2">
                  <Button className="btn-custom btn-primary-gradient">Start Your Journey <i className="bi bi-arrow-right"></i></Button>
                  <Button variant="outline-orange" className="btn-custom d-inline-flex align-items-center justify-content-center gap-2" href="#how-it-works">How it works</Button>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div data-aos="slide-left" className="img-wrapper text-center text-lg-end">
                <img src={require('../../assets/images/bg-register.jpg')} alt="Banner" className="img-fluid animate-bounce-effect w-100" style={{ maxWidth: '480px' }} />
              </div>
            </Col>
          </Row>
        </div>

        <VideoModal show={showVideoModal} onClose={closeVideoModal} />
      </section> */}

      {/* About Us Section */}
      <section id="aboutSection" className="about-section py-5">
        <div className="container-xl my-md-4">
          <Row className="align-items-center gx-4 gy-5">
            <Col lg={6}>
              <div data-aos="flip-left" className="content-wrapper">
                <div className="main-heading text-gradient mb-3">Where Northeren Lights Meet Narrative</div>
                <div className="text-theme4 mb-3">
                  ABorealis bridges the gap between the ethereal beauty of the natural world and the structured power of storytelling.
                  Our identity is built on the idea of "illumination in the dark"-guiding audiences through complex narratives with clarity and wonder.
                </div>
                <div className="wrapper">
                  <div className="fs-18 fw-semibold text-orange mb-2">Objectives -</div>
                  <ul className="d-flex flex-column gap-2 text-theme4 ps-3">
                    <li>Build a modern, fast, secure, and fully personalized ebook creation platform.</li>
                    <li>Allow users to generate unique stories using AI based on selected attributes, themes, character traits and photos.</li>
                    <li>Provide an end-to-end system for ebooks, audiobooks, activities, quizzes, videos, music and gamified content.</li>
                    <li>Ensure high-quality, consistent AI character visuals throughout the story.</li>
                    <li>Enable multi-language support starting with Canadian English and Brazilian Portuguese.</li>
                  </ul>
                </div>
                <div className="btn-wrapper pt-2">
                  <Button variant='primary' className="btn-custom btn-primary-gradient">Try it for free <i className="bi bi-arrow-right"></i></Button>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div data-aos="zoom-in" className="right-section img-wrapper position-relative text-center text-lg-end">
                <img src={require('../../assets/images/about-image-2.png')} className="img-fluid animate-bounce-effect border border-5 border-pink rounded-circle mx-auto" alt="" style={{ width: '400px', height: '400px' }} />
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Platform Highlights Section */}
      <section id="platformHighlightsSection" className="plateform-highlights-section py-5">
        <div className="container-xl my-md-4">
          <div className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4" style={{ maxWidth: '900px' }}>
            <div className="hero-heading text-gradient2 mb-3">Platform Highlights</div>
            <div className="sub-title text-theme4">
              Create personalized AI-powered ebooks with unique characters, themes, and visuals tailored to every reader.
              Generate stories, audiobooks, quizzes, videos, and gamified content—all inside one seamless platform.
              Enjoy fast, secure, multi-language support with a modern UI accessible across all devices
            </div>
          </div>
          <Row className="g-4">
            <Col sm={6} lg={4}>
              <div data-aos="slide-right" className="item-wrapper bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/ai-story.png')} alt="AI Story Generation" className="img-fluid" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">AI Story Generation</div>
                <div className="description text-theme4">
                  Generate plotlines, themes, and multi-language prose based on attributes, images and character traits.
                </div>
              </div>
            </Col>
            <Col sm={6} lg={4}>
              <div data-aos="zoom-in-up" className="item-wrapper bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/marketing.png')} alt="End-to-End Content" className="img-fluid" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">End-to-End Content</div>
                <div className="description text-theme4">
                  eBooks, audiobooks, activities, quizzes, videos, music and gamified content in a single workflow.
                </div>
              </div>
            </Col>
            <Col sm={6} lg={4}>
              <div data-aos="slide-left" className="item-wrapper bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/app-design.png')} alt="Character Visuals" className="img-fluid" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">Consistent Character Visuals</div>
                <div className="description text-theme4">
                  High-quality, consistent AI-rendered character visuals across the story (portrait generator + style guides).
                </div>
              </div>
            </Col>
            <Col sm={6} lg={4}>
              <div data-aos="slide-right" className="item-wrapper bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/multi-language.png')} alt="Multi-Language Ready" className="img-fluid" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">Multi-Language Ready</div>
                <div className="description text-theme4">
                  Localize content and UI — starting with Canadian English and Brazilian Portuguese.
                </div>
              </div>
            </Col>
            <Col sm={6} lg={4}>
              <div data-aos="zoom-in-up" className="item-wrapper bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/scalability.png')} alt="Scalable & Secure" className="img-fluid" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">Scalable & Secure</div>
                <div className="description text-theme4">
                  Built for scale with secure storage, role-based access, and data encryption in transit & at rest.
                </div>
              </div>
            </Col>
            <Col sm={6} lg={4}>
              <div data-aos="slide-left" className="item-wrapper bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/web-design.png')} alt="Fast & Accessible UI" className="img-fluid" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">Fast & Accessible UI</div>
                <div className="description text-theme4">
                  Lightweight UI components, accessible markup, and progressive enhancement across devices.
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Features */}
      <section className="feature-section py-5">
        <div className="container-xl my-md-4">
          <div className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4" style={{ maxWidth: '900px' }}>
            <h3 className="main-heading text-gradient mb-3">Platform capabilities</h3>
            <div className="sub-title text-theme4">AI-driven, multimodal content creation plus interactive, gamified experiences — ideal for families, educators, and creators.</div>
          </div>

          <Row className="g-4">
            <Col md={6} xl={4}>
              <div data-aos="flip-up" className="bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="title-name fs-5 fw-semibold text-pink mb-2">Personalized Story Builder</div>
                <p className="text-theme4 m-0">Create stories from attributes, themes, photos, and voice — keep visual consistency across pages.</p>
              </div>
            </Col>

            <Col md={6} xl={4}>
              <div data-aos="flip-up" className="bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="title-name fs-5 fw-semibold text-pink mb-2">Multimedia Export</div>
                <p className="text-theme4 m-0">Export to ePub, PDF, MP3 audiobooks, interactive HTML, and more.</p>
              </div>
            </Col>

            <Col md={6} xl={4}>
              <div data-aos="flip-up" className="bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="title-name fs-5 fw-semibold text-pink mb-2">Real-photo Character Transform</div>
                <p className="text-theme4 m-0">Use a single photo to produce consistent character art across different scenes and moods.</p>
              </div>
            </Col>

            <Col md={6} xl={4}>
              <div data-aos="flip-up" className="bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="title-name fs-5 fw-semibold text-pink mb-2">Activities & Games</div>
                <p className="text-theme4 m-0">Memory games, quizzes, coloring activities, and printable puzzles tied to story content.</p>
              </div>
            </Col>

            <Col md={6} xl={4}>
              <div data-aos="flip-up" className="bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="title-name fs-5 fw-semibold text-pink mb-2">Admin & Member Dashboards</div>
                <p className="text-theme4 m-0">Role-based dashboards for content, moderation, analytics, and automated workflows.</p>
              </div>
            </Col>

            <Col md={6} xl={4}>
              <div data-aos="flip-up" className="bg-theme3 h-100 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="title-name fs-5 fw-semibold text-pink mb-2">Multi-language Support</div>
                <p className="text-theme4 m-0">Start with Canadian English and Brazilian Portuguese, extendable to other locales.</p>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="howItWorksSection" className="how-it-works-section py-5">
        <div className="container-xl my-md-4">
          <div className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4" style={{ maxWidth: '900px' }}>
            <div className="hero-heading text-gradient mb-3">How it works</div>
            <div className="sub-title text-theme4">
              Create personalized AI-powered ebooks with unique characters, themes, and visuals tailored to every reader.
              Generate stories, audiobooks, quizzes, videos, and gamified content—all inside one seamless platform.
              Enjoy fast, secure, multi-language support with a modern UI accessible across all devices
            </div>
          </div>
          <Row className="g-4">
            <Col md={6} lg={4}>
              <div data-aos="slide-right" className="item-wrapper h-100 step-1 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/step-keyword.png')} alt="Pick Attributes" className="img-fluid animate-bounce-effect" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">1. Pick Attributes</div>
                <div className="description text-theme4">Choose themes, tone, character traits and upload photos.</div>
              </div>
            </Col>
            <Col md={6} lg={4}>
              <div data-aos="zoom-in-up" className="item-wrapper h-100 step-2 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/step-customize.png')} alt="Generate Story" className="img-fluid animate-bounce-effect" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">2. Generate Story</div>
                <div className="description text-theme4">AI generates story drafts, characters, and visual style.</div>
              </div>
            </Col>
            <Col lg={4}>
              <div data-aos="slide-left" className="item-wrapper h-100 step-3 rounded-4 text-center px-3 px-md-4 py-5">
                <div className="icon text-center mb-4">
                  <img src={require('../../assets/images/step-review.png')} alt="Publish & Monetize" className="img-fluid animate-bounce-effect" style={{ width: "100px" }} />
                </div>
                <div className="title-name fs-4 fw-bold text-orange mb-2">3. Publish & Monetize</div>
                <div className="description text-theme4">Export eBooks, audiobooks, and interactive assets.</div>
              </div>
            </Col>
          </Row>
          <div className="btn-wrapper text-center mt-4 pt-3">
            <Button className="btn-custom btn-primary-gradient d-inline-flex align-items-center justify-content-center gap-2">Start Your Journey <i className="bi bi-arrow-right"></i></Button>
          </div>
        </div>
      </section>

      {/* Ready to Build Section */}
      <section id="readyToBuildSection" className="ready-to-build-section overlay-wrapper py-5" >
        <div className="container-xl my-md-5">
          <div data-aos="zoom-in-up" className="content-wrapper bg-darkblue bg-opacity-50 position-relative border border-orange rounded-4 text-center mx-auto p-3 px-md-5 py-5" style={{ maxWidth: '900px' }}>
            <div className="hero-heading text-gradient2 mb-4">Ready to build your first personalized AI-driven story?</div>
            <div className="text-light mb-4">We build secure, scalable solutions with AI-driven content pipelines and delightful UX.</div>
            <Button className="btn-custom btn-primary-gradient d-inline-flex align-items-center justify-content-center gap-2">Start Your Journey <i className="bi bi-arrow-right"></i></Button>
          </div>
        </div>
      </section>
    </div>
  )
}
