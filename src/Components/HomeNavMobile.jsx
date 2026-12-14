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

    &.fade:not(.show) {
        pointer-events: none;
    }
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
        const safeIndex = Math.max(0, index);
        let curr = 0;
        for (let i = 0; i < numSections; i++) {
            curr += sections[i][1].length;
            if (curr > safeIndex) {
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
        const sectIndex = Math.floor((container.scrollTop + vh * 0.5) / vh);
        const newSect = this.getSections(sectIndex);
        const nextShow = newSect !== 0;
        if (newSect !== this.state.currSect || nextShow !== this.state.show) {
            this.setState({ currSect: newSect, show: nextShow });
        }
    }

    componentDidMount() {
        const container = document.getElementById('sectContainer');
        if (container) {
            container.addEventListener('scroll', this.handleScroll);
            this.handleScroll();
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
