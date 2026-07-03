// Globally tracks the continuous running loop interval ID handle for the movement engine animation
var movementIntervalId = null;

// Tracks the horizontal X pixel coordinates position state of the moving image layout
var currentXPosition = 0;

// Tracks the vertical Y pixel coordinates position state of the moving image layout
var currentYPosition = 0;

// Tracks the pixel step rate distance the image moves horizontally during each refresh cycle
var xVelocityStep = 4;

// Tracks the pixel step rate distance the image moves vertically during each refresh cycle
var yVelocityStep = 3;

/**
 * Event Handler: Triggers immediately when the user presses the HTML Start button.
 * Disables the caller control, unlocks the opposite interaction handler, and ignites the animation interval.
 */
function triggerStartEvent() {
    
    // Disables the active Start button element to prevent overlapping multi-interval loop bugs
    document.getElementById("startBtn").disabled = true;
    
    // Enables the opposite Stop button interface element allowing user control override interventions
    document.getElementById("stopBtn").disabled = false;
    
    // Updates the internal log messaging label using innerHTML to verify user acceptance test tracking states
    document.getElementById("engineStatus").innerHTML = "Meme Engine: Active (Moving)";
    
    // Delegates execution tracking down to start the continuous structural rendering loop interval
    igniteMemeMovement();
}

/**
 * Event Handler: Triggers immediately when the user presses the HTML Stop button.
 * Disables the caller control, unlocks the opposite interaction handler, and breaks the animation interval.
 */
function triggerStopEvent() {
    
    // Disables the active Stop button element to lock input processing states cleanly
    document.getElementById("stopBtn").disabled = true;
    
    // Enables the opposite Start button interface element allowing the loop engine to be rerun smoothly
    document.getElementById("startBtn").disabled = false;
    
    // Updates the internal log messaging label using innerHTML to verify user acceptance test tracking states
    document.getElementById("engineStatus").innerHTML = "Meme Engine: Frozen (Stopped)";
    
    // Delegates execution tracking down to break the loop interval and halt position changes
    haltMemeMovement();
}

/**
 * Animation Engine Trigger: Initializes the recursive interval handler loop structure.
 */
function igniteMemeMovement() {
    
    // Allocates a window calculation interval executing the move renderer block every 20 milliseconds
    movementIntervalId = setInterval(renderImagePositionCoordinateShift, 20);
}

/**
 * Animation Engine Destroyer: Halts the running loop lifecycle cleanly.
 */
function haltMemeMovement() {
    
    // Breaks down the structural active window timer mapping bound to the tracking identity integer handle
    clearInterval(movementIntervalId);
}

/**
 * Coordinate Engine: Tracks coordinate variables and forces bounds-checking math to wrap within the display canvas.
 */
function renderImagePositionCoordinateShift() {
    
    // Selects the target raw image DOM object node configuration parameters
    var targetImg = document.getElementById("memeImage");
    
    // Selects the parent containment wrapper DOM box constraints layer
    var parentBox = document.getElementById("canvasBox");
    
    // Extracts the active inner width pixel dimension constraints threshold of the canvas box layer
    var maxBoundWidth = parentBox.clientWidth - targetImg.clientWidth;
    
    // Extracts the active inner height pixel dimension constraints threshold of the canvas box layer
    var maxBoundHeight = parentBox.clientHeight - targetImg.clientHeight;

    // Arithmetically accumulates the horizontal tracking state by shifting tracking coordinates forward
    currentXPosition = currentXPosition + xVelocityStep;
    
    // Arithmetically accumulates the vertical tracking state by shifting tracking coordinates forward
    currentYPosition = currentYPosition + yVelocityStep;

    // Conditional: Evaluates horizontal boundaries to flip pixel velocity states backward upon hitting a wall
    if (currentXPosition >= maxBoundWidth || currentXPosition <= 0) {
        
        // Multiplies the value by negative one to invert velocity directions instantly
        xVelocityStep = xVelocityStep * -1;
    }

    // Conditional: Evaluates vertical boundaries to flip pixel velocity states backward upon hitting a wall
    if (currentYPosition >= maxBoundHeight || currentYPosition <= 0) {
        
        // Multiplies the value by negative one to invert velocity directions instantly
        yVelocityStep = yVelocityStep * -1;
    }

    // Assigns the calculated coordinate value directly to the CSS left property mapping layout strings
    targetImg.style.left = currentXPosition + "px";
    
    // Assigns the calculated coordinate value directly to the CSS top property mapping layout strings
    targetImg.style.top = currentYPosition + "px";
}