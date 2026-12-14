import React from 'react';
import styled from 'styled-components';
import Fade from 'react-bootstrap/Fade';

const NavStyle = styled.div`
    .Current {
        writing-mode: vertical-lr;
        text-orientation: sideways;
        text-align: center;
        width: 50px;
        line-height: 50px; /* keep this value the same as width */
        padding: 0px;
    }

    .All {
        display: flex;
        flex-direction: column;
        justify-content: center;
        vertical-align: middle;
        height: 85%;
        padding-left: 20px;
        border-left: thin solid #AAAAAA;

        > a {
            flex-shrink: 0;
        }
    }

    .SubSections {
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        padding-left: 4px;
    }

    a {
        color: PowderBlue;
    }

    &.fade:not(.show) {
        pointer-events: none;
    }

    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    position: fixed;
    height: 100%;
    z-index: 1;
`;

export default class HomeNav extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            currSect: [0, 0],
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
                curr -= sections[i][1].length;
                return [i, safeIndex - curr];
            }
        }
        const lastMajor = numSections - 1;
        return [lastMajor, sections[lastMajor][1].length - 1];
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
        const nextShow = newSect[0] !== 0;
        if (
            newSect[0] !== this.state.currSect[0] ||
            newSect[1] !== this.state.currSect[1] ||
            nextShow !== this.state.show
        ) {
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
        const allSections = this.props.sections;
        const majorSections = [];
        for (const section of allSections) {
            const subSections = [];
            const majorSect = section[0];
            const minorSects = section[1];
            const majorHref = minorSects[0] || majorSect;
            const isCurrentMajor = allSections[this.state.currSect[0]][0] === majorSect;
            if (isCurrentMajor) {
                majorSections.push(
                    <a key={majorSect} href={'#'.concat(majorHref)} style={{ color: '#84a8ac' }}>
                        {majorSect}
                    </a>
                );
            } else {
                majorSections.push(
                    <a key={majorSect} href={'#'.concat(majorHref)}>
                        {majorSect}
                    </a>
                );
            }
            if (minorSects[0] !== null && isCurrentMajor) {
                const length = minorSects.length;
                for (let i = 0; i < length; i++) {
                    const subSection = minorSects[i];
                    if (i === this.state.currSect[1]) {
                        subSections.push(
                            <a key={subSection} href={'#'.concat(subSection)} style={{ color: '#84a8ac' }}>
                                {' '}- {subSection}
                            </a>
                        );
                    } else {
                        subSections.push(
                            <a key={subSection} href={'#'.concat(subSection)}>
                                {' '}- {subSection}
                            </a>
                        );
                    }
                }
                majorSections.push(
                    <div key={`${majorSect}-sub`} className="SubSections">
                        {subSections}
                    </div>
                );
            }
        }
        return (
            <Fade in={this.state.show}>
                <NavStyle>
                    <div className="Current">
                        {allSections[this.state.currSect[0]][0]}
                    </div>
                    <div className="All">
                        {majorSections}
                    </div>
                </NavStyle>
            </Fade>
        );
    }
}
