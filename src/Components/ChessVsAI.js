import React from 'react';
import { io } from 'socket.io-client';

const STARTING_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';

export default class ChessVsAI extends React.Component {
    constructor(props) {
        super(props);
        this.onDrop = this.onDrop.bind(this);
        this.state = {
            fen: STARTING_FEN,
            waiting: false,
        };
    }

    componentDidMount() {
        this.endpoint = 'https://atomic-chess-bot.herokuapp.com';
        this.socket = io(this.endpoint, {
            transports: ['websocket'],
            upgrade: false,
        });
        this.socket.on('botMove', (fen) => {
            this.botMove(fen);
        });
        this.socket.on('moveValidation', (valid) => {
            this.moveValidation(valid);
        });
        this.socket.on('connect_error', () => {
            this.setState({ waiting: false });
        });
    }

    componentWillUnmount() {
        if (this.socket) {
            this.socket.off();
            this.socket.disconnect();
        }
    }

    onDrop({ sourceSquare, targetSquare }) {
        if (this.state.waiting || !targetSquare || !this.socket) {
            return false;
        }
        this.socket.emit('playerMove', {
            from_square: sourceSquare,
            to_square: targetSquare,
        });
        this.setState({ waiting: true });
        return true;
    }

    moveValidation(valid) {
        if (valid && !valid.valid) {
            this.setState({ waiting: false });
        }
    }

    botMove(fen) {
        if (fen && fen.fen) {
            this.setState({ fen: fen.fen, waiting: false });
        }
    }

    render() {
        const { fen } = this.state;
        return this.props.children({ position: fen, onDrop: this.onDrop });
    }
}