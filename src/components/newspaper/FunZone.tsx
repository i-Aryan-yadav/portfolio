"use client";

import { useState, useCallback } from "react";

// ─── SUDOKU ───────────────────────────────────────────────────────────────────

// A valid, unique-solution Sudoku puzzle. 0 = empty cell.
const INITIAL_PUZZLE: number[][] = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

const SOLUTION: number[][] = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

const SudokuGame = () => {
    const [board, setBoard] = useState<number[][]>(
        INITIAL_PUZZLE.map((row) => [...row])
    );
    const [errors, setErrors] = useState<boolean[][]>(
        Array(9).fill(null).map(() => Array(9).fill(false))
    );
    const [status, setStatus] = useState<"idle" | "correct" | "incorrect">("idle");
    const [selected, setSelected] = useState<[number, number] | null>(null);

    const handleInput = (row: number, col: number, value: string) => {
        if (INITIAL_PUZZLE[row][col] !== 0) return;
        const num = parseInt(value.replace(/[^1-9]/g, "").slice(-1)) || 0;
        const next = board.map((r) => [...r]);
        next[row][col] = num;
        setBoard(next);
        setStatus("idle");
        setErrors(Array(9).fill(null).map(() => Array(9).fill(false)));
    };

    const validate = useCallback(() => {
        const newErrors = Array(9).fill(null).map(() => Array(9).fill(false));
        let hasError = false;
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] !== 0 && board[r][c] !== SOLUTION[r][c]) {
                    newErrors[r][c] = true;
                    hasError = true;
                }
            }
        }
        setErrors(newErrors);
        const complete = board.every((row, r) =>
            row.every((cell, c) => cell === SOLUTION[r][c])
        );
        setStatus(complete ? "correct" : hasError ? "incorrect" : "idle");
    }, [board]);

    const reset = () => {
        setBoard(INITIAL_PUZZLE.map((row) => [...row]));
        setErrors(Array(9).fill(null).map(() => Array(9).fill(false)));
        setStatus("idle");
        setSelected(null);
    };

    const getCellStyle = (row: number, col: number): string => {
        const isFixed = INITIAL_PUZZLE[row][col] !== 0;
        const isSelected =
            selected && selected[0] === row && selected[1] === col;
        const isError = errors[row][col];

        // Border thickening for 3×3 box boundaries
        const borderRight = (col + 1) % 3 === 0 && col !== 8 ? "border-r-2" : "border-r";
        const borderBottom = (row + 1) % 3 === 0 && row !== 8 ? "border-b-2" : "border-b";

        const base = `w-7 h-7 md:w-8 md:h-8 text-center text-xs md:text-sm flex items-center justify-center border-black/20 ${borderRight} ${borderBottom} transition-colors duration-150 cursor-pointer select-none`;

        if (isError) return `${base} bg-red-100 text-red-800`;
        if (isSelected && !isFixed) return `${base} bg-black/5`;
        if (isFixed) return `${base} font-black text-black`;
        return `${base} text-black/50 font-serif italic`;
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative">
                {/* Grid */}
                <div className="border-2 border-black/30">
                    {board.map((row, ri) => (
                        <div key={ri} className="flex">
                            {row.map((cell, ci) => (
                                <div
                                    key={ci}
                                    className={getCellStyle(ri, ci)}
                                    onClick={() => {
                                        if (INITIAL_PUZZLE[ri][ci] === 0) setSelected([ri, ci]);
                                    }}
                                >
                                    {INITIAL_PUZZLE[ri][ci] !== 0 ? (
                                        <span>{cell || ""}</span>
                                    ) : (
                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={cell === 0 ? "" : String(cell)}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelected([ri, ci]);
                                            }}
                                            onChange={(e) => handleInput(ri, ci, e.target.value)}
                                            className="w-full h-full bg-transparent text-center focus:outline-none text-xs md:text-sm text-black/60 italic font-serif caret-black"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3 items-center flex-wrap justify-center">
                <button
                    onClick={validate}
                    className="px-5 py-1.5 border-2 border-black text-black text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-[#f4f1ea] transition-all"
                >
                    Validate
                </button>
                <button
                    onClick={reset}
                    className="px-5 py-1.5 border border-black/30 text-black/50 text-[10px] font-black uppercase tracking-widest hover:border-black hover:text-black transition-all"
                >
                    Reset
                </button>
            </div>

            {/* Status */}
            {status !== "idle" && (
                <p
                    className={`text-[10px] font-black uppercase tracking-widest italic ${status === "correct" ? "text-green-700" : "text-red-700"}`}
                >
                    {status === "correct"
                        ? "✦ Puzzle Solved! Well played. ✦"
                        : "✗ Some entries are incorrect."}
                </p>
            )}
        </div>
    );
};

// ─── TIC TAC TOE ─────────────────────────────────────────────────────────────

type Player = "X" | "O";
type Cell = Player | null;

const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6],             // diags
];

const checkWinner = (squares: Cell[]): Player | "draw" | null => {
    for (const [a, b, c] of LINES) {
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a] as Player;
        }
    }
    if (squares.every(Boolean)) return "draw";
    return null;
};

const TicTacToe = () => {
    const [squares, setSquares] = useState<Cell[]>(Array(9).fill(null));
    const [turn, setTurn] = useState<Player>("X");
    const result = checkWinner(squares);

    const handleClick = (idx: number) => {
        if (squares[idx] || result) return;
        const next = [...squares];
        next[idx] = turn;
        setSquares(next);
        setTurn(turn === "X" ? "O" : "X");
    };

    const reset = () => {
        setSquares(Array(9).fill(null));
        setTurn("X");
    };

    const getCellClass = (idx: number) => {
        const borders = [
            "border-r-2 border-b-2",
            "border-r-2 border-b-2",
            "border-b-2",
            "border-r-2 border-b-2",
            "border-r-2 border-b-2",
            "border-b-2",
            "border-r-2",
            "border-r-2",
            "",
        ][idx];
        return `w-14 h-14 md:w-16 md:h-16 flex items-center justify-center text-xl md:text-2xl font-black border-black/25 ${borders} cursor-pointer hover:bg-black/5 transition-colors select-none`;
    };

    return (
        <div className="flex flex-col items-center gap-4">
            {/* Status line */}
            <div className="text-[10px] font-black uppercase tracking-widest text-black/50 italic h-4">
                {result
                    ? result === "draw"
                        ? "— A Stalemate! —"
                        : `✦ ${result} Wins the Round ✦`
                    : `Player ${turn}'s turn`}
            </div>

            {/* Board */}
            <div className="grid grid-cols-3 border-2 border-black/30">
                {squares.map((cell, idx) => (
                    <div key={idx} className={getCellClass(idx)} onClick={() => handleClick(idx)}>
                        <span
                            className={
                                cell === "X"
                                    ? "text-black"
                                    : cell === "O"
                                        ? "text-black/50 italic font-serif"
                                        : ""
                            }
                        >
                            {cell}
                        </span>
                    </div>
                ))}
            </div>

            <button
                onClick={reset}
                className="px-5 py-1.5 border-2 border-black/30 text-black/50 text-[10px] font-black uppercase tracking-widest hover:border-black hover:text-black hover:bg-black/5 transition-all"
            >
                New Game
            </button>
        </div>
    );
};

// ─── FUN ZONE WRAPPER ─────────────────────────────────────────────────────────

export const FunZone = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-20 md:py-28 border-b-2 border-black">
            {/* Section masthead */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-black/10 pb-6 mb-12 gap-4">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase ink-bleed leading-[0.85] tracking-tighter">
                    Fun <br /><span className="italic font-serif normal-case">Zone</span>
                </h2>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground italic mb-1">
                    Amusements Column — Daily Edition
                </span>
            </div>

            {/* Side-by-side games grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">

                {/* ── Sudoku ── */}
                <div className="flex flex-col items-center border-2 border-black p-6 md:p-8 bg-black/[0.02] shadow-[4px_4px_0px_#000]">
                    <div className="text-center mb-6 w-full border-b-2 border-black/10 pb-4">
                        <h3 className="text-base md:text-lg font-black uppercase tracking-widest ink-bleed">
                            Daily Brain Teaser
                        </h3>
                        <p className="text-[10px] font-serif italic text-muted-foreground mt-0.5">
                            — Sudoku —
                        </p>
                    </div>
                    <SudokuGame />
                </div>

                {/* ── Tic Tac Toe ── */}
                <div className="flex flex-col items-center border-2 border-black p-6 md:p-8 bg-black/[0.02] shadow-[4px_4px_0px_#000]">
                    <div className="text-center mb-6 w-full border-b-2 border-black/10 pb-4">
                        <h3 className="text-base md:text-lg font-black uppercase tracking-widest ink-bleed">
                            Cross &amp; Noughts
                        </h3>
                        <p className="text-[10px] font-serif italic text-muted-foreground mt-0.5">
                            — 2-Player Mode —
                        </p>
                    </div>
                    <TicTacToe />
                </div>

            </div>
        </section>
    );
};
