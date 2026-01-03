/**
 * CORNERED - Connected Points Typography v2.0
 * Creates geometric letterforms by connecting points with lines
 */

class LineType {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Configuration
        this.config = {
            strokeColor: '#3a3a3a',
            bgColor: '#f0f0f0',
            strokeWidth: 1.5,
            letterSize: 80,
            letterWidth: 0.5,  // width ratio relative to height
            letterSpacing: 10,
            lineSpacing: 20,
            randomness: 0,
            showPoints: false,
            showConnections: true,
            onlyPoints: false  // Show only points, no lines
        };
        
        // Cache for randomized points per render
        this.randomCache = new Map();
        this.randomSeed = Date.now();
        
        // Info mode state
        this.infoMode = false;
        this.infoText = "LOOKING AT LETTER\nFORMS IN A DIFFERENT\nDISTORTED MANNER\nCORNERED IS AN\nEXPERIMENT OF TYPE\nDESIGN CONNECTING\nFORM SHAPE AND\nLEGIBILITY";
        
        this.init();
    }
    
    init() {
        this.setupCanvas();
        this.bindEvents();
        this.render();
    }
    
    setupCanvas() {
        this.resizeCanvas();
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.render();
        });
    }
    
    resizeCanvas() {
        const container = this.canvas.parentElement;
        const panelWidth = 300;
        const width = window.innerWidth - panelWidth;
        const height = window.innerHeight;
        
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = width * dpr;
        this.canvas.height = height * dpr;
        this.canvas.style.width = width + 'px';
        this.canvas.style.height = height + 'px';
        this.ctx.scale(dpr, dpr);
        
        this.displayWidth = width;
        this.displayHeight = height;
    }
    
    // Seeded random for consistent randomness per glyph instance
    seededRandom(seed) {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    }
    
    getRandomOffset(glyphIndex, pointIndex, coord) {
        const seed = this.randomSeed + glyphIndex * 1000 + pointIndex * 10 + coord;
        return (this.seededRandom(seed) - 0.5) * 2 * this.config.randomness;
    }
    
    regenerateRandomness() {
        this.randomSeed = Date.now();
        this.render();
    }
    
    // Characters whose diagonals stretch with width (exceptions to fixed-angle rule)
    static STRETCH_DIAGONAL_CHARS = new Set(['M', 'N', 'V', 'X']);
    
    // Reference width ratio the glyphs were designed for
    static REFERENCE_WIDTH_RATIO = 0.5;
    
    drawGlyph(char, x, y, height, width, glyphIndex) {
        const glyph = window.GLYPHS[char.toUpperCase()];
        if (!glyph || glyph.points.length === 0) return null;
        
        const ctx = this.ctx;
        let { strokeColor, strokeWidth, randomness, letterWidth, showPoints } = this.config;
        
        // W has special 1:1 aspect ratio
        let actualWidth = width;
        let effectiveRatio = letterWidth;
        if (char.toUpperCase() === 'W') {
            actualWidth = height;
            effectiveRatio = 1;
        }
        
        // Should we keep diagonal angles fixed?
        const shouldFixDiagonals = !LineType.STRETCH_DIAGONAL_CHARS.has(char.toUpperCase());
        
        // Pre-compute adjusted normalized coordinates for fixed-angle diagonals
        const adjustedNormPoints = glyph.points.map(point => [...point]);
        
        if (shouldFixDiagonals && effectiveRatio !== LineType.REFERENCE_WIDTH_RATIO) {
            // Find diagonal segments and adjust chamfer points
            const pointAdjustments = {}; // pointIdx -> adjusted x
            
            glyph.strokes.forEach(stroke => {
                for (let i = 1; i < stroke.length; i++) {
                    const prevIdx = stroke[i - 1];
                    const currIdx = stroke[i];
                    
                    const prevNorm = glyph.points[prevIdx];
                    const currNorm = glyph.points[currIdx];
                    
                    const dx = currNorm[0] - prevNorm[0];
                    const dy = currNorm[1] - prevNorm[1];
                    
                    // Check for diagonal (both x and y change)
                    if (Math.abs(dx) > 0.001 && Math.abs(dy) > 0.001) {
                        // Determine which point is on the edge (anchor) and which is the chamfer
                        const prevIsEdge = prevNorm[0] === 0 || prevNorm[0] === 1;
                        const currIsEdge = currNorm[0] === 0 || currNorm[0] === 1;
                        
                        // Calculate adjusted dx to maintain original screen angle
                        // Original angle was correct at REFERENCE_WIDTH_RATIO (0.5)
                        const adjustedDx = dx * LineType.REFERENCE_WIDTH_RATIO / effectiveRatio;
                        
                        if (prevIsEdge && !currIsEdge) {
                            // curr is the chamfer point - adjust its x relative to prev
                            pointAdjustments[currIdx] = prevNorm[0] + adjustedDx;
                        } else if (currIsEdge && !prevIsEdge) {
                            // prev is the chamfer point - adjust its x relative to curr
                            pointAdjustments[prevIdx] = currNorm[0] - adjustedDx;
                        } else if (!prevIsEdge && !currIsEdge) {
                            // Both are interior points - adjust the later one
                            // Use the already-adjusted prev position if available
                            const prevX = pointAdjustments[prevIdx] !== undefined 
                                ? pointAdjustments[prevIdx] 
                                : prevNorm[0];
                            pointAdjustments[currIdx] = prevX + adjustedDx;
                        }
                    }
                }
            });
            
            // Apply adjustments
            for (const [idx, adjX] of Object.entries(pointAdjustments)) {
                adjustedNormPoints[parseInt(idx)][0] = adjX;
            }
        }
        
        // Transform adjusted normalized points to actual coordinates
        const transformedPoints = adjustedNormPoints.map((point, i) => {
            let px = point[0];
            let py = point[1];
            
            if (randomness > 0) {
                px += this.getRandomOffset(glyphIndex, i, 0) / actualWidth;
                py += this.getRandomOffset(glyphIndex, i, 1) / height;
            }
            
            return [
                x + px * actualWidth,
                y + py * height
            ];
        });
        
        const { onlyPoints } = this.config;
        
        // Draw strokes (unless onlyPoints mode is active)
        if (!onlyPoints) {
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = strokeWidth;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            
            glyph.strokes.forEach(stroke => {
                if (stroke.length < 2) return;
                
                ctx.beginPath();
                const firstPoint = transformedPoints[stroke[0]];
                ctx.moveTo(firstPoint[0], firstPoint[1]);
                
                for (let i = 1; i < stroke.length; i++) {
                    const point = transformedPoints[stroke[i]];
                    ctx.lineTo(point[0], point[1]);
                }
                
                ctx.stroke();
            });
        }
        
        // Draw points (if showPoints OR onlyPoints mode)
        if (showPoints || onlyPoints) {
            ctx.fillStyle = strokeColor;
            transformedPoints.forEach(point => {
                ctx.beginPath();
                ctx.arc(point[0], point[1], strokeWidth + 1, 0, Math.PI * 2);
                ctx.fill();
            });
        }
        
        // Return transformed points for connecting lines
        return transformedPoints;
    }
    
    // Get a random point from available points based on seed
    getRandomPointFromList(seed, pointIndices) {
        if (pointIndices.length === 0) return -1;
        const idx = Math.floor(this.seededRandom(seed) * pointIndices.length);
        return pointIndices[idx];
    }
    
    // Get open points for a glyph (endpoints, not junctions)
    // Open point = appears as first or last point in exactly one stroke
    getOpenPoints(char) {
        const glyph = window.GLYPHS[char.toUpperCase()];
        if (!glyph || glyph.strokes.length === 0) return [];
        
        // Count how many times each point appears as an endpoint (first or last in a stroke)
        const endpointCount = {};
        const midPoints = new Set(); // Points that appear in the middle of strokes
        
        glyph.strokes.forEach(stroke => {
            if (stroke.length === 0) return;
            
            // First and last are endpoints
            const first = stroke[0];
            const last = stroke[stroke.length - 1];
            
            endpointCount[first] = (endpointCount[first] || 0) + 1;
            if (first !== last) {
                endpointCount[last] = (endpointCount[last] || 0) + 1;
            }
            
            // Middle points are not open
            for (let i = 1; i < stroke.length - 1; i++) {
                midPoints.add(stroke[i]);
            }
        });
        
        // Open points: appear exactly once as endpoint AND not in the middle of any stroke
        const openPoints = [];
        for (const [pointIdx, count] of Object.entries(endpointCount)) {
            const idx = parseInt(pointIdx);
            if (count === 1 && !midPoints.has(idx)) {
                openPoints.push(idx);
            }
        }
        
        return openPoints;
    }
    
    // Draw connecting line between two characters using open points
    // Returns the used point indices: { fromIdx, toIdx } or null if not drawn
    drawConnection(fromCharData, toCharData, seedOffset, ctx) {
        if (!fromCharData || !toCharData) return null;
        
        const { points: fromPoints, openPoints: fromOpen, usedPoints: fromUsed, glyphIndex: fromIdx } = fromCharData;
        const { points: toPoints, openPoints: toOpen, usedPoints: toUsed, glyphIndex: toIdx } = toCharData;
        
        // Get available open points (not already used for connections)
        const availableFrom = fromOpen.filter(p => !fromUsed.has(p));
        const availableTo = toOpen.filter(p => !toUsed.has(p));
        
        if (availableFrom.length === 0 || availableTo.length === 0) {
            return null; // No available open points
        }
        
        const { strokeColor, strokeWidth } = this.config;
        
        // Get random points from available ones
        const fromPointIdx = this.getRandomPointFromList(this.randomSeed + fromIdx * 777 + seedOffset, availableFrom);
        const toPointIdx = this.getRandomPointFromList(this.randomSeed + toIdx * 888 + seedOffset + 100, availableTo);
        
        if (fromPointIdx === -1 || toPointIdx === -1) return null;
        
        const startPoint = fromPoints[fromPointIdx];
        const endPoint = toPoints[toPointIdx];
        
        // Draw the connecting line
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth;
        ctx.lineCap = 'round';
        
        ctx.beginPath();
        ctx.moveTo(startPoint[0], startPoint[1]);
        ctx.lineTo(endPoint[0], endPoint[1]);
        ctx.stroke();
        
        // Mark these points as used
        fromUsed.add(fromPointIdx);
        toUsed.add(toPointIdx);
        
        return { fromIdx: fromPointIdx, toIdx: toPointIdx };
    }
    
    // Draw the "CORNERED" header text using the geometric type system
    drawHeaderText() {
        const ctx = this.ctx;
        const headerText = 'CORNERED';
        const headerSize = 15;
        const headerWidth = headerSize * this.config.letterWidth;
        const headerSpacing = 3;
        
        // Calculate header width for centering
        let totalWidth = 0;
        for (const char of headerText) {
            totalWidth += char === 'W' ? headerSize : headerWidth;
        }
        totalWidth += (headerText.length - 1) * headerSpacing;
        
        const startX = (this.displayWidth - totalWidth) / 2;
        const startY = 15;
        
        // Draw header glyphs
        const headerLineData = [];
        let xOffset = 0;
        
        for (let i = 0; i < headerText.length; i++) {
            const char = headerText[i];
            const thisCharWidth = char === 'W' ? headerSize : headerWidth;
            const x = startX + xOffset;
            
            const points = this.drawGlyph(char, x, startY, headerSize, headerWidth, 10000 + i);
            
            if (points && points.length > 0) {
                headerLineData.push({
                    char: char,
                    points: points,
                    openPoints: this.getOpenPoints(char),
                    usedPoints: new Set(),
                    glyphIndex: 10000 + i
                });
            }
            
            xOffset += thisCharWidth + headerSpacing;
        }
        
        // Draw connections for header if showConnections is enabled
        if (this.config.showConnections && !this.config.onlyPoints) {
            for (let i = 1; i < headerLineData.length; i++) {
                this.drawConnection(headerLineData[i - 1], headerLineData[i], 5000, ctx);
            }
        }
    }
    
    render() {
        const { bgColor, letterSize, letterWidth, letterSpacing, lineSpacing } = this.config;
        const ctx = this.ctx;
        const canvasWidth = this.displayWidth;
        const canvasHeight = this.displayHeight;
        
        // In info mode, use fixed 40px size and info text
        const effectiveSize = this.infoMode ? 40 : letterSize;
        const effectiveSpacing = this.infoMode ? 8 : letterSpacing;
        const effectiveLineSpacing = this.infoMode ? 15 : lineSpacing;
        
        // Calculate actual letter dimensions
        const charHeight = effectiveSize;
        const charWidth = effectiveSize * letterWidth;
        
        // Clear background
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        
        // Draw header text "CORNERED" at the top
        this.drawHeaderText();
        
        // Get text - use info text if in info mode
        const text = this.infoMode ? this.infoText : document.getElementById('textContent').value;
        const lines = text.split('\n');
        
        // Calculate total height for centering
        const totalHeight = lines.length * charHeight + (lines.length - 1) * effectiveLineSpacing;
        let startY = (canvasHeight - totalHeight) / 2;
        
        let glyphIndex = 0;
        
        // First pass: draw all glyphs and collect character data per line
        const lineData = []; // Array of arrays, each containing character data for that line
        
        lines.forEach((line, lineIndex) => {
            // Calculate line width for centering (accounting for W's special width)
            let lineWidth = 0;
            for (const char of line) {
                lineWidth += char.toUpperCase() === 'W' ? charHeight : charWidth;
            }
            lineWidth += (line.length - 1) * effectiveSpacing;
            let startX = (canvasWidth - lineWidth) / 2;
            
            const currentLineData = [];
            
            // Draw each character
            let xOffset = 0;
            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                // W has special 1:1 ratio
                const thisCharWidth = char.toUpperCase() === 'W' ? charHeight : charWidth;
                const x = startX + xOffset;
                const y = startY + lineIndex * (charHeight + effectiveLineSpacing);
                
                // Draw glyph and get its points
                const currentPoints = this.drawGlyph(char, x, y, charHeight, charWidth, glyphIndex);
                
                // Update x offset for next character
                xOffset += thisCharWidth + effectiveSpacing;
                
                // Store character data for connections
                if (currentPoints && currentPoints.length > 0) {
                    currentLineData.push({
                        char: char,
                        points: currentPoints,
                        openPoints: this.getOpenPoints(char),
                        usedPoints: new Set(),
                        glyphIndex: glyphIndex
                    });
                }
                
                glyphIndex++;
            }
            
            lineData.push(currentLineData);
        });
        
        // Second pass: draw connections (skip if onlyPoints mode)
        if (this.config.showConnections && !this.config.onlyPoints) {
            // Within-line connections (consecutive letters)
            lineData.forEach((line, lineIndex) => {
                for (let i = 1; i < line.length; i++) {
                    const prevChar = line[i - 1];
                    const currChar = line[i];
                    this.drawConnection(prevChar, currChar, 0, ctx);
                }
            });
            
            // Multi-line connections (first-to-first, last-to-last between adjacent lines)
            for (let i = 0; i < lineData.length - 1; i++) {
                const currentLine = lineData[i];
                const nextLine = lineData[i + 1];
                
                if (currentLine.length > 0 && nextLine.length > 0) {
                    // Last letter of current line to last letter of next line
                    const lastCurrent = currentLine[currentLine.length - 1];
                    const lastNext = nextLine[nextLine.length - 1];
                    this.drawConnection(lastCurrent, lastNext, 1000, ctx);
                    
                    // First letter of current line to first letter of next line
                    const firstCurrent = currentLine[0];
                    const firstNext = nextLine[0];
                    this.drawConnection(firstCurrent, firstNext, 2000, ctx);
                }
            }
        }
    }
    
    updateConfig(key, value) {
        this.config[key] = value;
        this.render();
    }
    
    // Generate SVG connection line (returns SVG line element string or empty)
    generateSVGConnection(fromCharData, toCharData, seedOffset) {
        if (!fromCharData || !toCharData) return '';
        
        const { points: fromPoints, openPoints: fromOpen, usedPoints: fromUsed, glyphIndex: fromIdx } = fromCharData;
        const { points: toPoints, openPoints: toOpen, usedPoints: toUsed, glyphIndex: toIdx } = toCharData;
        
        // Get available open points (not already used for connections)
        const availableFrom = fromOpen.filter(p => !fromUsed.has(p));
        const availableTo = toOpen.filter(p => !toUsed.has(p));
        
        if (availableFrom.length === 0 || availableTo.length === 0) {
            return ''; // No available open points
        }
        
        // Get random points from available ones
        const fromPointIdx = this.getRandomPointFromList(this.randomSeed + fromIdx * 777 + seedOffset, availableFrom);
        const toPointIdx = this.getRandomPointFromList(this.randomSeed + toIdx * 888 + seedOffset + 100, availableTo);
        
        if (fromPointIdx === -1 || toPointIdx === -1) return '';
        
        const startPoint = fromPoints[fromPointIdx];
        const endPoint = toPoints[toPointIdx];
        
        // Mark these points as used
        fromUsed.add(fromPointIdx);
        toUsed.add(toPointIdx);
        
        return `    <line x1="${startPoint[0]}" y1="${startPoint[1]}" x2="${endPoint[0]}" y2="${endPoint[1]}" />\n`;
    }
    
    generateSVG() {
        const { strokeColor, strokeWidth, letterSize, letterWidth, letterSpacing, lineSpacing, showConnections } = this.config;
        const text = document.getElementById('textContent').value;
        const lines = text.split('\n');
        
        // Calculate actual letter dimensions
        const charHeight = letterSize;
        const charWidth = letterSize * letterWidth;
        
        // Calculate dimensions (accounting for W's special width)
        let maxLineWidth = 0;
        lines.forEach(line => {
            let lineW = 0;
            for (const char of line) {
                lineW += char.toUpperCase() === 'W' ? charHeight : charWidth;
            }
            lineW += (line.length - 1) * letterSpacing;
            maxLineWidth = Math.max(maxLineWidth, lineW);
        });
        const totalHeight = lines.length * charHeight + (lines.length - 1) * lineSpacing;
        
        const padding = 40;
        const svgWidth = maxLineWidth + padding * 2;
        const svgHeight = totalHeight + padding * 2;
        
        let paths = '';
        let connectionPaths = '';
        let glyphIndex = 0;
        
        // First pass: collect all glyph data
        const lineData = [];
        
        lines.forEach((line, lineIndex) => {
            let lineW = 0;
            for (const char of line) {
                lineW += char.toUpperCase() === 'W' ? charHeight : charWidth;
            }
            lineW += (line.length - 1) * letterSpacing;
            const startX = (svgWidth - lineW) / 2;
            const startY = padding + lineIndex * (charHeight + lineSpacing);
            
            const currentLineData = [];
            let xOffset = 0;
            
            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                const glyph = window.GLYPHS[char.toUpperCase()];
                const thisCharWidth = char.toUpperCase() === 'W' ? charHeight : charWidth;
                
                if (!glyph || glyph.points.length === 0) {
                    xOffset += thisCharWidth + letterSpacing;
                    glyphIndex++;
                    continue;
                }
                
                const x = startX + xOffset;
                const y = startY;
                const actualWidth = char.toUpperCase() === 'W' ? charHeight : charWidth;
                const effectiveRatio = char.toUpperCase() === 'W' ? 1 : letterWidth;
                
                // Should we keep diagonal angles fixed?
                const shouldFixDiagonals = !LineType.STRETCH_DIAGONAL_CHARS.has(char.toUpperCase());
                
                // Pre-compute adjusted normalized coordinates for fixed-angle diagonals
                const adjustedNormPoints = glyph.points.map(point => [...point]);
                
                if (shouldFixDiagonals && effectiveRatio !== LineType.REFERENCE_WIDTH_RATIO) {
                    const pointAdjustments = {};
                    
                    glyph.strokes.forEach(stroke => {
                        for (let i = 1; i < stroke.length; i++) {
                            const prevIdx = stroke[i - 1];
                            const currIdx = stroke[i];
                            
                            const prevNorm = glyph.points[prevIdx];
                            const currNorm = glyph.points[currIdx];
                            
                            const dx = currNorm[0] - prevNorm[0];
                            const dy = currNorm[1] - prevNorm[1];
                            
                            if (Math.abs(dx) > 0.001 && Math.abs(dy) > 0.001) {
                                const prevIsEdge = prevNorm[0] === 0 || prevNorm[0] === 1;
                                const currIsEdge = currNorm[0] === 0 || currNorm[0] === 1;
                                
                                const adjustedDx = dx * LineType.REFERENCE_WIDTH_RATIO / effectiveRatio;
                                
                                if (prevIsEdge && !currIsEdge) {
                                    pointAdjustments[currIdx] = prevNorm[0] + adjustedDx;
                                } else if (currIsEdge && !prevIsEdge) {
                                    pointAdjustments[prevIdx] = currNorm[0] - adjustedDx;
                                } else if (!prevIsEdge && !currIsEdge) {
                                    const prevX = pointAdjustments[prevIdx] !== undefined 
                                        ? pointAdjustments[prevIdx] 
                                        : prevNorm[0];
                                    pointAdjustments[currIdx] = prevX + adjustedDx;
                                }
                            }
                        }
                    });
                    
                    for (const [idx, adjX] of Object.entries(pointAdjustments)) {
                        adjustedNormPoints[parseInt(idx)][0] = adjX;
                    }
                }
                
                // Transform adjusted points
                const transformedPoints = adjustedNormPoints.map((point, pi) => {
                    let px = point[0];
                    let py = point[1];
                    
                    if (this.config.randomness > 0) {
                        px += this.getRandomOffset(glyphIndex, pi, 0) / actualWidth;
                        py += this.getRandomOffset(glyphIndex, pi, 1) / charHeight;
                    }
                    
                    return [x + px * actualWidth, y + py * charHeight];
                });
                
                // Generate path data for glyph
                glyph.strokes.forEach(stroke => {
                    if (stroke.length < 2) return;
                    
                    let d = `M ${transformedPoints[stroke[0]][0]} ${transformedPoints[stroke[0]][1]}`;
                    for (let j = 1; j < stroke.length; j++) {
                        d += ` L ${transformedPoints[stroke[j]][0]} ${transformedPoints[stroke[j]][1]}`;
                    }
                    
                    paths += `    <path d="${d}" />\n`;
                });
                
                // Store character data
                currentLineData.push({
                    char: char,
                    points: transformedPoints,
                    openPoints: this.getOpenPoints(char),
                    usedPoints: new Set(),
                    glyphIndex: glyphIndex
                });
                
                xOffset += thisCharWidth + letterSpacing;
                glyphIndex++;
            }
            
            lineData.push(currentLineData);
        });
        
        // Second pass: generate connections
        if (showConnections) {
            // Within-line connections
            lineData.forEach((line) => {
                for (let i = 1; i < line.length; i++) {
                    connectionPaths += this.generateSVGConnection(line[i - 1], line[i], 0);
                }
            });
            
            // Multi-line connections
            for (let i = 0; i < lineData.length - 1; i++) {
                const currentLine = lineData[i];
                const nextLine = lineData[i + 1];
                
                if (currentLine.length > 0 && nextLine.length > 0) {
                    // Last-to-last
                    connectionPaths += this.generateSVGConnection(
                        currentLine[currentLine.length - 1],
                        nextLine[nextLine.length - 1],
                        1000
                    );
                    
                    // First-to-first
                    connectionPaths += this.generateSVGConnection(
                        currentLine[0],
                        nextLine[0],
                        2000
                    );
                }
            }
        }
        
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}">
  <rect width="100%" height="100%" fill="${this.config.bgColor}" />
  <g fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
${paths}${connectionPaths}  </g>
</svg>`;
    }
    
    downloadSVG() {
        const svg = this.generateSVG();
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.download = `cornered-${Date.now()}.svg`;
        link.href = url;
        link.click();
        
        URL.revokeObjectURL(url);
    }
    
    downloadPNG() {
        const link = document.createElement('a');
        link.download = `cornered-${Date.now()}.png`;
        link.href = this.canvas.toDataURL('image/png');
        link.click();
    }
    
    bindEvents() {
        // Text input
        document.getElementById('textContent').addEventListener('input', () => {
            this.render();
        });
        
        // Colors
        this.bindColorInput('strokeColor', 'strokeColorHex');
        this.bindColorInput('bgColor', 'bgColorHex');
        
        // Ranges
        this.bindRangeInput('strokeWidth', 'strokeWidthValue', parseFloat, 1);
        this.bindRangeInput('letterSize', 'letterSizeValue', parseInt);
        this.bindRangeInput('letterWidth', 'letterWidthValue', parseFloat, 2);
        this.bindRangeInput('letterSpacing', 'letterSpacingValue', parseInt);
        this.bindRangeInput('lineSpacing', 'lineSpacingValue', parseInt);
        this.bindRangeInput('randomness', 'randomnessValue', parseInt);
        
        // Checkboxes
        document.getElementById('showPoints').addEventListener('change', (e) => {
            this.updateConfig('showPoints', e.target.checked);
        });
        
        document.getElementById('showConnections').addEventListener('change', (e) => {
            this.updateConfig('showConnections', e.target.checked);
        });
        
        document.getElementById('onlyPoints').addEventListener('change', (e) => {
            this.updateConfig('onlyPoints', e.target.checked);
        });
        
        // Regenerate
        document.getElementById('regenerateBtn').addEventListener('click', () => {
            this.regenerateRandomness();
        });
        
        // Downloads
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadSVG();
        });
        
        document.getElementById('downloadPngBtn').addEventListener('click', () => {
            this.downloadPNG();
        });
        
        // Info Toggle
        const infoToggle = document.getElementById('infoToggle');
        infoToggle.addEventListener('click', () => {
            this.infoMode = !this.infoMode;
            infoToggle.textContent = this.infoMode ? 'X' : 'INFO';
            this.render();
        });
    }
    
    bindColorInput(colorId, hexId) {
        const colorInput = document.getElementById(colorId);
        const hexInput = document.getElementById(hexId);
        
        colorInput.addEventListener('input', (e) => {
            this.updateConfig(colorId, e.target.value);
            hexInput.value = e.target.value;
        });
        
        hexInput.addEventListener('input', (e) => {
            const value = e.target.value;
            if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
                this.updateConfig(colorId, value);
                colorInput.value = value;
            }
        });
    }
    
    bindRangeInput(inputId, valueId, transform = (v) => v, decimals = 0) {
        const input = document.getElementById(inputId);
        const valueDisplay = document.getElementById(valueId);
        
        input.addEventListener('input', (e) => {
            const value = transform(e.target.value);
            valueDisplay.textContent = typeof value === 'number' && decimals > 0 
                ? value.toFixed(decimals) 
                : value;
            this.updateConfig(inputId, value);
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.linetype = new LineType();
});

