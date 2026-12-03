/**
 * Team Icon Patch for Race Timers
 * Replaces team numbers (1-9, 0 for team 10) with ONLY large centered colored circles
 * Supports: Red, Blue, Green, Orange, Purple, Yellow, Pink, Light Blue, Brown, Gray
 */

(function() {
    'use strict';
    
    // ============================================================================
    // EDITABLE CONFIGURATION - Adjust these values to change circle appearance
    // ============================================================================
    
    const CONFIG = {
        // Circle size (radius in pixels)
        circleRadius: 20,
        
        // White outline thickness (pixels)
        outlineWidth: 2,
        
        // Position adjustments based on text alignment
        // Modify these if circles appear off-center
        position: {
            // Horizontal offset multiplier (0 = no adjustment)
            // Positive = move right, Negative = move left
            left: 1.0,    // Used when textAlign is 'left'
            center: 0.0,  // Used when textAlign is 'center'
            right: -1.0,  // Used when textAlign is 'right'
            
            // Vertical offset multiplier (0 = no adjustment)
            // Positive = move down, Negative = move up
            top: 1.2,     // Used when textBaseline is 'top'
            middle: 0.0,  // Used when textBaseline is 'middle'
            bottom: -1.0  // Used when textBaseline is 'bottom' or 'alphabetic'
        }
    };
    
    // ============================================================================
    
    // Team color mapping - numbers 1-9, 0 for team 10
    // Maps to exact Splatoon mode colors
    const TEAM_COLORS = {
        '1': '#e0283f',  // Red
        '2': '#2b6fd6',  // Blue
        '3': '#1fa463',  // Green
        '4': '#f08a00',  // Orange
        '5': '#8e3bd1',  // Purple
        '6': '#e6b400',  // Yellow
        '7': '#e83fb0',  // Pink
        '8': '#12b5d6',  // Light Blue
        '9': '#8a5a3c',  // Brown
        '0': '#5f6f86'   // Gray (represents team 10)
    };
    
    // Store original createjs methods
    const originalDraw = createjs.Text.prototype.draw;
    
    /**
     * Override createjs.Text draw to show ONLY colored circles (no text)
     */
    createjs.Text.prototype.draw = function(ctx, ignoreCache) {
        const text = this.text;
        const teamColor = TEAM_COLORS[text];
        
        if (teamColor && ctx && !ignoreCache) {
            // Draw ONLY a large colored circle, no text
            ctx.save();
            
            // Calculate center position based on text alignment
            // (0,0) corresponds to different positions based on textAlign and textBaseline
            const textAlign = this.textAlign || 'left';
            const textBaseline = this.textBaseline || 'top';
            
            // Adjust horizontal position based on textAlign
            let circleX = 0;
            if (textAlign === 'left') {
                circleX = CONFIG.circleRadius * CONFIG.position.left;
            } else if (textAlign === 'center') {
                circleX = CONFIG.circleRadius * CONFIG.position.center;
            } else if (textAlign === 'right') {
                circleX = CONFIG.circleRadius * CONFIG.position.right;
            }
            
            // Adjust vertical position based on textBaseline
            let circleY = 0;
            if (textBaseline === 'top') {
                circleY = CONFIG.circleRadius * CONFIG.position.top;
            } else if (textBaseline === 'middle') {
                circleY = CONFIG.circleRadius * CONFIG.position.middle;
            } else if (textBaseline === 'bottom' || textBaseline === 'alphabetic') {
                circleY = CONFIG.circleRadius * CONFIG.position.bottom;
            }
            
            // Draw white outline (thicker for visibility)
            ctx.beginPath();
            ctx.arc(circleX, circleY, CONFIG.circleRadius + CONFIG.outlineWidth, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            
            // Draw colored circle
            ctx.beginPath();
            ctx.arc(circleX, circleY, CONFIG.circleRadius, 0, Math.PI * 2);
            ctx.fillStyle = teamColor;
            ctx.fill();
            
            ctx.restore();
            
            // Don't draw the text - return without calling original
            return;
        }
        
        // For non-team-color text, call original draw method
        return originalDraw.call(this, ctx, ignoreCache);
    };
    
    console.log('Team icon patch loaded - team numbers (1-9, 0) will show as colored circles only');
})();
