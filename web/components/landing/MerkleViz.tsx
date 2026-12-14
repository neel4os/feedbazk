"use client"
import type { CSSProperties } from "react";
import classes from "./MerkleViz.module.css";

const LEAVES = 8;
const Y = { root: 30, l2: 95, l1: 160, leaf: 225 };
const leafX = (i: number) => 30 + i * 60;
const l1X = (i: number) => 60 + 120 * Math.floor(i / 2);
const l2X = (i: number) => 120 + 240 * Math.floor(i / 4);
const pathOf = (i: number) =>
    `${leafX(i)},${Y.leaf} ${l1X(i)},${Y.l1} ${l2X(i)},${Y.l2} 240,${Y.root}`;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function MerkleViz() {
    return (
        <svg
            viewBox="0 0 480 260"
            role="img"
            aria-label="A Merkle tree of members. Any member could be the author; the proof up to the root looks the same."
            className={classes.svg}
        >
            {/* static edges */}
            {range(LEAVES).map((i) => (
                <polyline key={`e${i}`} points={pathOf(i)} className={classes.edge} />
            ))}

            {/* nodes */}
            {range(4).map((k) => (
                <circle key={`l1${k}`} cx={60 + 120 * k} cy={Y.l1} r={7} className={classes.node} />
            ))}
            {range(2).map((k) => (
                <circle key={`l2${k}`} cx={120 + 240 * k} cy={Y.l2} r={7} className={classes.node} />
            ))}
            {range(LEAVES).map((i) => (
                <circle key={`lf${i}`} cx={leafX(i)} cy={Y.leaf} r={9} className={classes.node} />
            ))}

            {/* the "who wrote it" highlight cycles through every leaf */}
            {range(LEAVES).map((i) => (
                <g key={`a${i}`} className={classes.active} style={{ "--i": i } as CSSProperties}>
                    <polyline pathLength={1} points={pathOf(i)} className={classes.draw} />
                    <circle cx={leafX(i)} cy={Y.leaf} r={14} className={classes.halo} />
                    <circle cx={leafX(i)} cy={Y.leaf} r={9} fill="var(--mantine-color-violet-5)" />
                </g>
            ))}

            {/* root */}
            <circle cx={240} cy={Y.root} r={12} className={classes.ring} />
            <circle cx={240} cy={Y.root} r={12} className={classes.rootNode} />
            <text x={240} y={12} textAnchor="middle" className={classes.label}>Merkle root</text>
            <text x={240} y={256} textAnchor="middle" className={classes.label}>members</text>
        </svg>
    );
}
