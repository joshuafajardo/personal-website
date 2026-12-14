import React from 'react';
import styled from 'styled-components';
import Fade from 'react-bootstrap/Fade';
import Collapse from 'react-bootstrap/Collapse';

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
    }

    a {
        color: PowderBlue;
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
        let curr = 0;
        for (let i = 0; i < numSections; i++) {
            curr += sections[i][1].length;
            if (curr > index) {
                curr -= sections[i][1].length;
                curr = index - curr;
                return [i, curr];
            }
        }
        return [0, 0];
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
        if (!(newSect[0] === this.state.currSect[0] && newSect[1] === this.state.currSect[1])) {
            this.setState({ currSect: newSect });
        }
        this.setState({ show: newSect[0] !== 0 });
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
            if (minorSects[0] !== null) {
                const length = minorSects.length;
                for (let i = 0; i < length; i++) {
                    const subSection = minorSects[i];
                    if (isCurrentMajor && i === this.state.currSect[1]) {
                        subSections.push(
                            <React.Fragment key={subSection}>
                                <a href={'#'.concat(subSection)} style={{ color: '#84a8ac' }}>
                                    {' '}- {subSection}
                                </a>
                                <br />
                            </React.Fragment>
                        );
                    } else {
                        subSections.push(
                            <React.Fragment key={subSection}>
                                <a href={'#'.concat(subSection)}>
                                    {' '}- {subSection}
                                </a>
                                <br />
                            </React.Fragment>
                        );
                    }
                }
                majorSections.push(
                    <Collapse key={`${majorSect}-collapse`} in={isCurrentMajor}>
                        <div>{subSections}</div>
                    </Collapse>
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
