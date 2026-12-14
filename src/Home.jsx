import React from 'react';
import HomeNav from './Components/HomeNav';
import HomeNavMobile from './Components/HomeNavMobile';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import styled from 'styled-components';
import splitSky from './Assets/splitSky.jpg';
import me from './Assets/me.jpg';

import heal_bot from './Assets/Project_Icons/heal_bot.png';

import berkeley_0 from './Assets/PortfolioPhotos/berkeley_0.jpg';
import berkeley_1 from './Assets/PortfolioPhotos/berkeley_1.jpg';
import berkeley_2 from './Assets/PortfolioPhotos/berkeley_2.jpg';
import berkeley_3 from './Assets/PortfolioPhotos/berkeley_3.jpg';
import berkeley_4 from './Assets/PortfolioPhotos/berkeley_4.jpg';
import berkeley_5 from './Assets/PortfolioPhotos/berkeley_5.jpg';
import berkeley_6 from './Assets/PortfolioPhotos/berkeley_6.jpg';
import berkeley_7 from './Assets/PortfolioPhotos/berkeley_7.jpg';

import la_0 from './Assets/PortfolioPhotos/la_0.jpg';
import la_1 from './Assets/PortfolioPhotos/la_1.jpg';
import la_2 from './Assets/PortfolioPhotos/la_2.jpg';

import LinkedIn from './Assets/Logos/LinkedIn.png';
import Instagram from './Assets/Logos/Instagram.png';

const Styles = styled.div`
    a {
        color: PowderBlue;
    }

    #sectContainer {
        overflow: scroll;
        height: 100vh;
        /*scroll-snap-type: y mandatory;*/
        scroll-snap-type: none;
        scroll-behavior: smooth;

        ::-webkit-scrollbar {
            display: none;
        }
    }

    .smallNavigation {
        display: flex;
        flex-direction: row;
        a {
            margin-right: 40px;
        }
    }

    .homeJumbo {
        h1 {
            font-size: 80px;
        }
        h2 {
            font-size: 40px;
        }
        a {
            color: #666666;
            font-weight: bold;
            font-size: 25px;
        }

        background: url(${splitSky}) no-repeat fixed center;
        background-size: cover;
        background-position: center;
        min-height: 100vh;
        position: relative;
        padding: 70px;

        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
        color: #2e4e63;

        z-index: 2;
        scroll-snap-align: start;
    }

    .Projects {
        height: 100vh;
        position: relative;
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        align-items: center;
        flex-direction: row;
        z-index: 0;
        scroll-snap-align: start;
        padding: 3px;

        img {
            height: 300px;
            width: auto;
            padding: 20px;
        }

        div {
            max-height: 70vh;
        }
    }

    .Photography {
        height: 100vh;
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        flex-wrap: wrap;
        z-index: 0;
        scroll-snap-align: start;
        padding: 5px;
    }

    .Contact {
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        z-index: 0;
        scroll-snap-align: start;

        img {
            height: 46px;
            width: auto;
            padding: 8px;
        }
    }

    .Gallery {
        width: 70vw;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;

        img {
            height: 25vh;
            width: auto;
            padding: 3px;
            cursor: pointer;
        }
    }

    .GalleryMobile {
        width: 100vw;
        height: 70vh;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        scroll-snap-type: x mandatory;
        scroll-behavior: smooth;
        overflow-x: scroll;
        overflow-y: hidden;

        img {
            scroll-snap-align: center;
            width: auto;
            height: 70vh;
            padding: 3px;
            cursor: pointer;
        }
    }
`;

const projects = ['Prosthetic Simulator', 'Heal-Bot', 'RSA-Protected Chat Client', 'My Very Own Website'];
const photography = ['Berkeley, CA', 'Los Angeles, CA'];

const berkeleyPhotos = [
    { src: berkeley_0, alt: 'Berkeley, CA photo 1' },
    { src: berkeley_1, alt: 'Berkeley, CA photo 2' },
    { src: berkeley_2, alt: 'Berkeley, CA photo 3' },
    { src: berkeley_3, alt: 'Berkeley, CA photo 4' },
    { src: berkeley_4, alt: 'Berkeley, CA photo 5' },
    { src: berkeley_5, alt: 'Berkeley, CA photo 6' },
    { src: berkeley_6, alt: 'Berkeley, CA photo 7' },
    { src: berkeley_7, alt: 'Berkeley, CA photo 8' },
];

const laPhotos = [
    { src: la_0, alt: 'Los Angeles, CA photo 1' },
    { src: la_1, alt: 'Los Angeles, CA photo 2' },
    { src: la_2, alt: 'Los Angeles, CA photo 3' },
];

export default class Home extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isDesktop: true,
            lightboxSlides: [],
            lightboxIndex: -1,
        };
        this.checkScreenSize = this.checkScreenSize.bind(this);
        this.openLightbox = this.openLightbox.bind(this);
        this.closeLightbox = this.closeLightbox.bind(this);
    }

    componentDidMount() {
        this.checkScreenSize();
        window.addEventListener('resize', this.checkScreenSize);
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.checkScreenSize);
    }

    checkScreenSize() {
        const isDesktop = window.innerWidth > 999;
        this.setState({ isDesktop });
        const width = 'calc(100% - '.concat(isDesktop ? '1000' : '0', 'px)');
        const sections = document.querySelectorAll('section.Projects > div');
        for (const section of sections) {
            section.style.width = width;
        }
    }

    openLightbox(slides, index) {
        this.setState({
            lightboxSlides: slides,
            lightboxIndex: index,
        });
    }

    closeLightbox() {
        this.setState({ lightboxIndex: -1 });
    }

    render() {
        const galleryType = this.state.isDesktop ? 'Gallery' : 'GalleryMobile';
        const navSections = [
            ['Home', [null]],
            ['About Me', [null]],
            ['Projects', projects],
            ['Photography', photography],
            ['Contact Me', [null]],
        ];

        return (
            <Styles>
                {this.state.isDesktop ? (
                    <HomeNav sections={navSections} />
                ) : (
                    <HomeNavMobile sections={navSections} />
                )}

                <div id="sectContainer">
                    <div className="homeJumbo" id="Home">
                        <h1>Joshua Fajardo</h1>
                        <h2>UC Berkeley EECS | Photography</h2>
                        <div className="smallNavigation">
                            <a href="#Prosthetic Simulator">Projects</a>
                            <a href="#Berkeley, CA">Photography</a>
                            <a href="#Contact Me">Contact Me</a>
                        </div>
                    </div>
                    <section id="About Me" className="Projects">
                        <img src={me} alt="me!" />
                        <div>
                            <h1>Hi, I'm Josh</h1>
                            <p>
                                I'm a third-year Electrical Engineering &amp; Computer Sciences student at the
                                University of California, Berkeley. I'm an aspiring software engineer with interests in
                                robotics and full stack web development.
                            </p>
                            <p>
                                Though my original goal was to work as a mechanical engineer, my passion for the
                                range of mathematical problems that computer science offers ultimately led me to pursue
                                a new career. My diverse background experience includes developing applications for use
                                in an engineering lab, building dynamic webpages, and creating an RSA-encrypted chat application.
                            </p>
                            <p>
                                My aim is to eventually serve as the Head of Engineering at a robotics company, where I can guide
                                others, apply my experience, and continue to learn.
                            </p>
                            <p>
                                Scroll down to see some of the work that I'm passionate about.
                            </p>
                        </div>
                    </section>
                    <section id="Prosthetic Simulator" className="Projects">
                        <div>
                            <h1>Prosthetic Simulator</h1>
                            <p>How can we make prosthetic devices feel most natural?</p>
                            <a href="https://github.com/joshuafajardo/prosthetic-gui">View Project&#8594;</a>
                        </div>
                        <img alt="Prosthetic Simulator" />
                    </section>
                    <section id="Heal-Bot" className="Projects">
                        <div>
                            <h1>Heal-Bot</h1>
                            <p>How can we make Coronavirus-related information feel more accessible?</p>
                            <a href="https://devpost.com/software/a-m7lzpr">View Project&#8594;</a>
                        </div>
                        <img src={heal_bot} alt="Heal-Bot" />
                    </section>
                    <section id="RSA-Protected Chat Client" className="Projects">
                        <div>
                            <h1>RSA-Protected Chat Client</h1>
                            <p>How can we ensure the privacy of messages?</p>
                            <a href="https://github.com/joshuafajardo/safe-communication">View Project&#8594;</a>
                        </div>
                        <img alt="RSA-Protected Chat Client" />
                    </section>
                    <section id="My Very Own Website" className="Projects">
                        <div>
                            <h1>My Very Own Website</h1>
                            <p>What is the best way for me to showcase my work?</p>
                            <a href="https://github.com/joshuafajardo/personal-website">View Project&#8594;</a>
                        </div>
                        <img alt="My Very Own Website" />
                    </section>
                    <section id="Berkeley, CA" className="Photography">
                        <div>
                            <h1>Berkeley, CA</h1>
                            <p>Photos from <del>the Underworld</del> Undergrad</p>
                        </div>
                        <div className={galleryType}>
                            {berkeleyPhotos.map((photo, idx) => (
                                <img
                                    key={photo.alt}
                                    src={photo.src}
                                    alt={photo.alt}
                                    onClick={() => this.openLightbox(berkeleyPhotos, idx)}
                                />
                            ))}
                        </div>
                    </section>
                    <section id="Los Angeles, CA" className="Photography">
                        <div>
                            <h1>Los Angeles, CA</h1>
                            <p>the angels</p>
                        </div>
                        <div className={galleryType}>
                            {laPhotos.map((photo, idx) => (
                                <img
                                    key={photo.alt}
                                    src={photo.src}
                                    alt={photo.alt}
                                    onClick={() => this.openLightbox(laPhotos, idx)}
                                />
                            ))}
                        </div>
                    </section>
                    <section id="Contact Me" className="Contact">
                        <h1>Contact Me</h1>
                        <p>Email: jdfajardo (at) berkeley (dot) edu</p>
                        <div>
                            <a href="https://www.linkedin.com/in/joshuafajardo/">
                                <img src={LinkedIn} alt="LinkedIn" />
                                &nbsp;&nbsp;LinkedIn
                            </a>
                        </div>
                        <div>
                            <a href="https://www.instagram.com/suspxt.jpg/">
                                <img src={Instagram} alt="Instagram" />
                                &nbsp;&nbsp;Instagram
                            </a>
                        </div>
                    </section>
                </div>

                <Lightbox
                    open={this.state.lightboxIndex >= 0}
                    index={this.state.lightboxIndex}
                    close={this.closeLightbox}
                    slides={this.state.lightboxSlides}
                />
            </Styles>
        );
    }
}