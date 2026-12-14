import React from 'react';
import styled from 'styled-components';
import Fade from 'react-bootstrap/Fade';

const NavStyle = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    position: fixed;
    height: 20%;
    width: 100%;
    z-index: 1;
`;

export default class HomeNavMobile extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            currSect: 0,
            show: false,
        };
        this.handleScroll = this.handleScroll.bind(this);
    }

    getSections(index) {
        const sections = this.props.sections;
        const numSections = sections.length;
        let curr = 0;
        for (let i = 0; i < numSections; i++) {
            curr += sections[i][1].length;
            if (curr > index) {
                return i;
            }
        }
        return numSections - 1;
    }

    handleScroll() {
        const container = document.getElementById('sectContainer');
        if (!container) {
            return;
        }
        const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
        if (vh <= 0) {
            return;
        }
        const sectIndex = Math.floor(container.scrollTop / vh);
        const newSect = this.getSections(sectIndex);
        if (newSect !== this.state.currSect) {
            this.setState({ currSect: newSect });
        }
        this.setState({ show: newSect !== 0 });
    }

    componentDidMount() {
        const container = document.getElementById('sectContainer');
        if (container) {
            container.addEventListener('scroll', this.handleScroll);
        }
    }

    componentWillUnmount() {
        const container = document.getElementById('sectContainer');
        if (container) {
            container.removeEventListener('scroll', this.handleScroll);
        }
    }

    render() {
        return (
            <Fade in={this.state.show}>
                <NavStyle>
                    <h2 style={{ color: 'PowderBlue' }}>
                        {this.props.sections[this.state.currSect][0]}
                    </h2>
                </NavStyle>
            </Fade>
        );
    }
}
