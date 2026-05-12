import React from 'react';

const PixelGrid = ({ grid, palette, size = 4, className = "" }) => {
  const rows = grid.trim().split('\n').map(r => r.trim());
  const height = rows.length;
  const width = Math.max(...rows.map(r => r.length));
  
  return (
    <svg 
      className={className}
      width={width * size} 
      height={height * size} 
      viewBox={`0 0 ${width} ${height}`} 
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
    >
      {rows.map((row, y) => 
        row.split('').map((cell, x) => {
          if (cell !== '.' && palette[cell]) {
            return <rect key={`${x}-${y}`} x={x} y={y} width="1.05" height="1.05" fill={palette[cell]} />
          }
          return null;
        })
      )}
    </svg>
  );
};

export const SpaceshipSprite = ({ size = 4, className }) => {
  const grid = `
....000....
...02220...
...02220...
..0112110..
.011111110.
.011111110.
01111111110
01111111110
01011111010
00.01110.00
...03330...
....030....
  `;
  const palette = {
    '0': '#000000',
    '1': '#81D4FA', // light blue hull
    '2': '#B3E5FC', // window
    '3': '#FF9A9A'  // fire
  };
  return <PixelGrid grid={grid} palette={palette} size={size} className={className} />;
};

export const AlienSprite = ({ size = 4, className }) => {
  const grid = `
.....000.....
...0011100...
..011111110..
.01222222210.
.01233333210.
.01230003210.
.01230003210.
.01233333210.
.01222222210.
..011111110..
...0011100...
..011111110..
.01100000110.
.010.....010.
.00.......00.
  `;
  const palette = {
    '0': '#000000',
    '1': '#A5D6A7', // green body
    '2': '#FFFFFF', // eye white
    '3': '#4FC3F7'  // eye color
  };
  return <PixelGrid grid={grid} palette={palette} size={size} className={className} />;
};

export const HeartSprite = ({ size = 4, className }) => {
  const grid = `
.000...000.
01110.01110
01111011110
01111111110
.011111110.
..0111110..
...01110...
....010....
.....0.....
  `;
  const palette = {
    '0': '#000000',
    '1': '#D81B60' // pink/purple
  };
  return <PixelGrid grid={grid} palette={palette} size={size} className={className} />;
};

export const CloudSprite = ({ size = 4, className }) => {
  const grid = `
......000......
....0011100....
...011111110...
..01111111110..
.0111111111110.
011111111111110
011111111111110
.0000000000000.
  `;
  const palette = {
    '0': '#000000',
    '1': '#FFFFFF'
  };
  return <PixelGrid grid={grid} palette={palette} size={size} className={className} />;
};

export const StarSprite = ({ size = 4, className }) => {
  const grid = `
...0...
..010..
.01110.
0111110
.01110.
..010..
...0...
  `;
  const palette = {
    '0': '#000000',
    '1': '#FFF9C4' // light yellow
  };
  return <PixelGrid grid={grid} palette={palette} size={size} className={className} />;
};
