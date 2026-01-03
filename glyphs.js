/**
 * LINETYPE - Glyph Definitions
 * 
 * Grid-based geometric typeface with chamfered corners
 * Each glyph is defined on a 1x1 unit grid (0-1 range)
 * Points are [x, y] coordinates
 * Strokes are arrays of point indices that get connected
 */

const GLYPHS = {
    'A': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [0, 1],       // 0: bottom left (sharp corner)
            [0, 0.125],   // 1: left side top chamfer start
            [0.25, 0],    // 2: top left chamfer end
            [0.75, 0],    // 3: top right chamfer start
            [1, 0.125],   // 4: right side top chamfer end
            [1, 1],       // 5: bottom right (sharp corner)
            [0, 0.5],     // 6: crossbar left
            [0.5, 0.5],   // 7: crossbar right
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5],  // main frame with top chamfers only
            [6, 7]               // crossbar
        ]
    },
    'B': {
        // 8x16 grid system
        // 6 clicks horizontal = 0.75, 2 clicks = 0.25
        // 4 clicks vertical = 0.25, 2 clicks = 0.125
        points: [
            [0, 0],       // 0: top left (start)
            [0.75, 0],    // 1: 6 clicks right
            [1, 0.125],   // 2: 2 click 45° down-right
            [1, 0.375],   // 3: 4 clicks down
            [0.75, 0.5],  // 4: 2 click 45° down-left - POINT LINE #1
            [1, 0.625],   // 5: 2 click 45° down-right
            [1, 0.875],   // 6: 4 clicks down
            [0.75, 1],    // 7: 2 click 45° down-left
            [0, 1],       // 8: 6 clicks left (bottom left)
            [0, 0.125],   // 9: left vertical stops short (gap at top)
            [0.5, 0.5],   // 10: point line - 2 clicks left from junction
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 8],  // main path from top around
            [8, 9],                        // left vertical (with gap at top)
            [4, 10]                        // point line from junction going left
        ]
    },
    'C': {
        points: [
            [1, 0],      // 0: top right
            [0.15, 0],   // 1: top left chamfer
            [0, 0.15],   // 2: left top chamfer
            [0, 0.85],   // 3: left bottom chamfer
            [0.15, 1],   // 4: bottom left chamfer
            [1, 1],      // 5: bottom right
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5]
        ]
    },
    'D': {
        points: [
            [0, 0],      // 0: top left
            [0, 1],      // 1: bottom left
            [0.7, 0],    // 2: top right
            [1, 0.2],    // 3: right top chamfer
            [1, 0.8],    // 4: right bottom chamfer
            [0.7, 1],    // 5: bottom right
        ],
        strokes: [
            [0, 2, 3, 4, 5, 1, 0]
        ]
    },
    'E': {
        points: [
            [1, 0],      // 0: top right
            [0, 0],      // 1: top left
            [0, 1],      // 2: bottom left
            [1, 1],      // 3: bottom right
            [0, 0.48],   // 4: middle left
            [0.75, 0.48],// 5: middle right
        ],
        strokes: [
            [0, 1, 2, 3],
            [4, 5]
        ]
    },
    'F': {
        points: [
            [1, 0],      // 0: top right
            [0, 0],      // 1: top left
            [0, 1],      // 2: bottom left
            [0, 0.48],   // 3: middle left
            [0.75, 0.48],// 4: middle right
        ],
        strokes: [
            [0, 1, 2],
            [3, 4]
        ]
    },
    'G': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [1, 0],       // 0: top right
            [0, 0],       // 1: top left
            [0, 1],       // 2: bottom left (sharp 90° corner)
            [0.75, 1],    // 3: bottom right chamfer start
            [1, 0.875],   // 4: right bottom chamfer end
            [1, 0.5],     // 5: right middle
            [0.5, 0.5],   // 6: bar end
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6]
        ]
    },
    'H': {
        points: [
            [0, 0],      // 0: top left
            [0, 1],      // 1: bottom left
            [1, 0],      // 2: top right
            [1, 1],      // 3: bottom right
            [0, 0.48],   // 4: middle left
            [1, 0.48],   // 5: middle right
        ],
        strokes: [
            [0, 1],
            [2, 3],
            [4, 5]
        ]
    },
    'I': {
        points: [
            [0.25, 0],   // 0: top left
            [0.75, 0],   // 1: top right
            [0.5, 0],    // 2: top center
            [0.5, 1],    // 3: bottom center
            [0.25, 1],   // 4: bottom left
            [0.75, 1],   // 5: bottom right
        ],
        strokes: [
            [0, 1],
            [2, 3],
            [4, 5]
        ]
    },
    'J': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [1, 0],       // 0: top right
            [1, 0.875],   // 1: right lower (before chamfer)
            [0.75, 1],    // 2: bottom right chamfer
            [0.25, 1],    // 3: bottom left chamfer
            [0, 0.875],   // 4: left bottom chamfer
            [0, 0.75],    // 5: left end
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5]   // main J shape
        ]
    },
    'K': {
        points: [
            [0, 0],      // 0: top left
            [0, 1],      // 1: bottom left
            [0, 0.5],    // 2: middle left
            [0.5, 0.5],  // 3: middle center junction
            [1, 0.25],   // 4: upper diagonal end
            [1, 0],      // 5: top right
            [1, 0.75],   // 6: lower diagonal end
            [1, 1],      // 7: bottom right
        ],
        strokes: [
            [0, 1],       // left vertical
            [2, 3],       // horizontal bar to center
            [3, 4, 5],    // upper diagonal + vertical to top
            [3, 6, 7]     // lower diagonal + vertical to bottom
        ]
    },
    'L': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [0, 0],       // 0: top left
            [0, 0.875],   // 1: left bottom chamfer start
            [0.25, 1],    // 2: bottom left chamfer end
            [1, 1],       // 3: bottom right
        ],
        strokes: [
            [0, 1, 2, 3]
        ]
    },
    'M': {
        points: [
            [0, 0],      // 0: top left
            [0, 1],      // 1: bottom left
            [1, 0],      // 2: top right
            [1, 1],      // 3: bottom right
            [0.5, 0.65], // 4: center meeting point
            [0.5, 1],    // 5: bottom center
        ],
        strokes: [
            [0, 1],       // left vertical
            [2, 3],       // right vertical
            [0, 4],       // left diagonal to center
            [2, 4],       // right diagonal to center
            [4, 5]        // center stem down
        ]
    },
    'N': {
        points: [
            [0, 0],      // 0: top left
            [0, 1],      // 1: bottom left
            [1, 0],      // 2: top right
            [1, 1],      // 3: bottom right
            [1, 0.55],   // 4: middle of right vertical
        ],
        strokes: [
            [0, 1],       // left vertical
            [2, 3],       // right vertical
            [0, 4]        // diagonal from top-left to middle-right
        ]
    },
    'O': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [0.25, 0],    // 0: top left chamfer
            [0.75, 0],    // 1: top right chamfer
            [1, 0.125],   // 2: right top chamfer
            [1, 0.875],   // 3: right bottom chamfer
            [0.75, 1],    // 4: bottom right chamfer
            [0.25, 1],    // 5: bottom left chamfer
            [0, 0.875],   // 6: left bottom chamfer
            [0, 0.125],   // 7: left top chamfer
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 0]
        ]
    },
    'P': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [0, 1],       // 0: bottom left
            [0, 0],       // 1: top left
            [0.75, 0],    // 2: top right (6 clicks)
            [1, 0.125],   // 3: chamfer (2 clicks 45°)
            [1, 0.375],   // 4: right side
            [0.75, 0.5],  // 5: middle chamfer
            [0.35, 0.5],  // 6: middle end (with gap)
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6]
        ]
    },
    'Q': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [0.25, 0],    // 0: top left chamfer
            [0.75, 0],    // 1: top right chamfer
            [1, 0.125],   // 2: right top chamfer
            [1, 0.75],    // 3: right side (gap start for tail)
            [0.75, 1],    // 4: bottom right chamfer
            [0.25, 1],    // 5: bottom left chamfer
            [0, 0.875],   // 6: left bottom chamfer
            [0, 0.125],   // 7: left top chamfer
            [0.5, 0.75],  // 8: tail start (inside)
            [1, 1.125],   // 9: tail end (outside)
        ],
        strokes: [
            [0, 1, 2, 3],         // top and right side to gap
            [4, 5, 6, 7, 0],      // bottom and left side back to start
            [8, 9]                // diagonal tail
        ]
    },
    'R': {
        // Based on 16x8 grid (16 height, 8 width)
        // 1 click vertical = 1/16 = 0.0625, 1 click horizontal = 1/8 = 0.125
        points: [
            [0, 0],        // 0: top left
            [0, 1],        // 1: bottom left
            [0.75, 0],     // 2: 6 clicks right (6/8 = 0.75)
            [1, 0.125],    // 3: 2 clicks 45° down-right
            [1, 0.375],    // 4: 4 clicks straight down (0.125 + 4/16 = 0.375)
            [0.75, 0.5],   // 5: 2 clicks 45° down-left - LINE POINT at center
            [1, 0.625],    // 6: 2 clicks 45° down-right
            [1, 1],        // 7: 6 clicks straight down (0.625 + 6/16 = 1)
            [0.35, 0.5],   // 8: gap line end (stops short of left)
        ],
        strokes: [
            [0, 1],                    // left vertical (full height)
            [0, 2, 3, 4, 5, 6, 7],     // top + right side path
            [5, 8]                     // point line: from line point left (with gap)
        ]
    },
    'S': {
        // 8x16 grid: 2-click chamfers = 0.25 x, 0.125 y
        points: [
            [0.75, 0],    // 0: top right chamfer start
            [1, 0.125],   // 1: top right chamfer end (2-click diagonal)
            [0.25, 0],    // 2: top left chamfer start
            [0, 0.125],   // 3: left top chamfer
            [0, 0.375],   // 4: left upper end
            [0.25, 0.5],  // 5: middle left chamfer (45°)
            [0.75, 0.5],  // 6: middle right chamfer (45°)
            [1, 0.625],   // 7: right lower start
            [1, 0.875],   // 8: right lower end
            [0.75, 1],    // 9: bottom right chamfer
            [0.25, 1],    // 10: bottom left chamfer start
            [0, 0.875],   // 11: bottom left chamfer end (2-click diagonal)
        ],
        strokes: [
            [1, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
        ]
    },
    'T': {
        points: [
            [0, 0],      // 0: top left
            [1, 0],      // 1: top right
            [0.5, 0],    // 2: top center
            [0.5, 1],    // 3: bottom center
        ],
        strokes: [
            [0, 1],
            [2, 3]
        ]
    },
    'U': {
        // 8x16 grid - sharp 90° corners at bottom
        points: [
            [0, 0],       // 0: top left
            [0, 1],       // 1: bottom left (sharp corner)
            [1, 1],       // 2: bottom right (sharp corner)
            [1, 0],       // 3: top right
        ],
        strokes: [
            [0, 1, 2, 3]
        ]
    },
    'V': {
        // Special: V does NOT obey 45° rule
        // Diagonal ratio is 2 horizontal : 8 vertical (steep angle)
        // 8x16 grid
        points: [
            [0, 0],       // 0: top left
            [0, 0.5],     // 1: left junction (8 clicks down = 0.5)
            [0.5, 1],     // 2: bottom center point
            [1, 0.5],     // 3: right junction (8 clicks down = 0.5)
            [1, 0],       // 4: top right
        ],
        strokes: [
            [0, 1, 2],    // left side: vertical then steep diagonal
            [4, 3, 2]     // right side: vertical then steep diagonal
        ]
    },
    'W': {
        // Special: W has 16x16 grid (1:1 aspect ratio)
        // 14 clicks = 0.875, 12 clicks = 0.75, 4 clicks = 0.25, 2 clicks = 0.125
        points: [
            [1, 0],       // 0: top right
            [1, 0.875],   // 1: right side 14 clicks down - POINT
            [0.875, 1],   // 2: 2 click 45° angle to bottom
            [0.625, 1],   // 3: 4 clicks left along bottom
            [0.5, 0.875], // 4: 2 click 45° up - CENTER POINT LINE
            [0.375, 1],   // 5: 2 click 45° down
            [0.125, 1],   // 6: 4 clicks left along bottom
            [0, 0.875],   // 7: 2 click 45° up
            [0, 0],       // 8: 14 clicks up to top left
            [0.5, 0.125], // 9: from center point, 12 clicks up
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 8],  // main W path
            [4, 9]                         // center point line going up
        ]
    },
    'X': {
        points: [
            [0, 0],      // 0: top left
            [1, 1],      // 1: bottom right
            [1, 0],      // 2: top right
            [0, 1],      // 3: bottom left
        ],
        strokes: [
            [0, 1],
            [2, 3]
        ]
    },
    'Y': {
        // 8x16 grid = 9 points wide, 17 points tall
        // Line 1: 1 > 55 > 75 > 81 > 135 > 151 > 145
        // Line 2: 81 > 9
        points: [
            [0, 0],       // 0: point 1 - top left
            [0, 0.375],   // 1: point 55 - left side down
            [0.25, 0.5],  // 2: point 75 - diagonal right
            [1, 0.5],     // 3: point 81 - right edge, middle (JUNCTION)
            [1, 0.875],   // 4: point 135 - right edge down
            [0.75, 1],    // 5: point 151 - diagonal to bottom
            [0, 1],       // 6: point 145 - bottom left
            [1, 0],       // 7: point 9 - top right
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6],  // Line 1: 1 > 55 > 75 > 81 > 135 > 151 > 145
            [3, 7]                  // Line 2: 81 > 9 (vertical up on right)
        ]
    },
    'Z': {
        points: [
            [0, 0],      // 0: top left
            [1, 0],      // 1: top right
            [0, 1],      // 2: bottom left
            [1, 1],      // 3: bottom right
        ],
        strokes: [
            [0, 1, 2, 3]
        ]
    },
    ' ': {
        points: [],
        strokes: []
    },
    '0': {
        points: [
            [0.15, 0], [0.85, 0], [1, 0.15], [1, 0.85], [0.85, 1], [0.15, 1], [0, 0.85], [0, 0.15],
            [0.2, 0.7], [0.8, 0.3]  // diagonal
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 0],
            [8, 9]
        ]
    },
    '1': {
        points: [
            [0.2, 0.15], [0.5, 0], [0.5, 1], [0.2, 1], [0.8, 1]
        ],
        strokes: [
            [0, 1, 2],
            [3, 4]
        ]
    },
    '2': {
        points: [
            [0, 0.15], [0.15, 0], [0.85, 0], [1, 0.15], [1, 0.35], [0, 1], [1, 1]
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6]
        ]
    },
    '3': {
        points: [
            [0, 0.1], [0.15, 0], [0.85, 0], [1, 0.15], [1, 0.4], [0.7, 0.5], [1, 0.6], [1, 0.85], [0.85, 1], [0.15, 1], [0, 0.9]
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        ]
    },
    '4': {
        points: [
            [0.7, 1], [0.7, 0], [0, 0.6], [1, 0.6]
        ],
        strokes: [
            [0, 1, 2, 3]
        ]
    },
    '5': {
        points: [
            [1, 0], [0, 0], [0, 0.45], [0.7, 0.45], [1, 0.6], [1, 0.85], [0.85, 1], [0.15, 1], [0, 0.9]
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 8]
        ]
    },
    '6': {
        points: [
            [0.85, 0], [0.15, 0], [0, 0.15], [0, 0.85], [0.15, 1], [0.85, 1], [1, 0.85], [1, 0.6], [0.85, 0.48], [0, 0.48]
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
        ]
    },
    '7': {
        points: [
            [0, 0], [1, 0], [0.3, 1]
        ],
        strokes: [
            [0, 1, 2]
        ]
    },
    '8': {
        points: [
            [0.15, 0], [0.85, 0], [1, 0.12], [1, 0.38], [0.85, 0.48], [0.15, 0.48], [0, 0.38], [0, 0.12],
            [0.15, 0.52], [0.85, 0.52], [1, 0.62], [1, 0.88], [0.85, 1], [0.15, 1], [0, 0.88], [0, 0.62]
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 0],
            [8, 9, 10, 11, 12, 13, 14, 15, 8]
        ]
    },
    '9': {
        points: [
            [0.15, 1], [0.85, 1], [1, 0.85], [1, 0.15], [0.85, 0], [0.15, 0], [0, 0.15], [0, 0.4], [0.15, 0.52], [1, 0.52]
        ],
        strokes: [
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
        ]
    },
    '.': {
        points: [[0.35, 0.85], [0.65, 0.85], [0.65, 1], [0.35, 1]],
        strokes: [[0, 1, 2, 3, 0]]
    },
    ',': {
        points: [[0.5, 0.8], [0.5, 1], [0.3, 1.15]],
        strokes: [[0, 1, 2]]
    },
    '!': {
        points: [[0.4, 0], [0.6, 0], [0.55, 0.65], [0.45, 0.65], [0.35, 0.85], [0.65, 0.85], [0.65, 1], [0.35, 1]],
        strokes: [[0, 1, 2, 3, 0], [4, 5, 6, 7, 4]]
    },
    '?': {
        points: [[0, 0.15], [0.15, 0], [0.85, 0], [1, 0.15], [1, 0.35], [0.5, 0.5], [0.5, 0.65], [0.35, 0.85], [0.65, 0.85], [0.65, 1], [0.35, 1]],
        strokes: [[0, 1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 7]]
    },
    '-': {
        points: [[0.15, 0.48], [0.85, 0.48]],
        strokes: [[0, 1]]
    },
    ':': {
        points: [[0.35, 0.25], [0.65, 0.25], [0.65, 0.4], [0.35, 0.4], [0.35, 0.85], [0.65, 0.85], [0.65, 1], [0.35, 1]],
        strokes: [[0, 1, 2, 3, 0], [4, 5, 6, 7, 4]]
    },
    '/': {
        points: [[0, 1], [1, 0]],
        strokes: [[0, 1]]
    },
    '\\': {
        points: [[0, 0], [1, 1]],
        strokes: [[0, 1]]
    },
    '(': {
        points: [[0.7, 0], [0.4, 0.15], [0.3, 0.5], [0.4, 0.85], [0.7, 1]],
        strokes: [[0, 1, 2, 3, 4]]
    },
    ')': {
        points: [[0.3, 0], [0.6, 0.15], [0.7, 0.5], [0.6, 0.85], [0.3, 1]],
        strokes: [[0, 1, 2, 3, 4]]
    },
    "'": {
        points: [[0.45, 0], [0.55, 0], [0.5, 0.2]],
        strokes: [[0, 1, 2]]
    },
    '"': {
        points: [[0.3, 0], [0.4, 0], [0.35, 0.2], [0.6, 0], [0.7, 0], [0.65, 0.2]],
        strokes: [[0, 1, 2], [3, 4, 5]]
    }
};

// Make it globally available
window.GLYPHS = GLYPHS;
