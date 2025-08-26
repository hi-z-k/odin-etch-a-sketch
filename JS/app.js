const PIXEL_GAP_RATIO = {
    "pixel":80,
    "gap":5,
    "border":3,
    "total":88
}
function round(num){
    return Math.round(num*100)/100
}

function createPixel(parent,pixelDimension){
    const pixel = document.createElement("div")
    pixel.classList.add("pixel")
    pixel.style.cssText = `width: ${pixelDimension.pixel}px; height:${pixelDimension.pixel}px; border: ${pixelDimension.border}px outset rgb(220, 220, 220);`
    parent.appendChild(pixel)
}
function dimensions(width, numPixel){
    const pixelTotal = width/numPixel
    let total = PIXEL_GAP_RATIO.total
    return {
        numPixel: numPixel,
        gap: (PIXEL_GAP_RATIO.gap/total)*pixelTotal,
        width: width,
        pixel: (PIXEL_GAP_RATIO.pixel/total)*pixelTotal,
        border: (PIXEL_GAP_RATIO.border/total)*pixelTotal
    }
}

function createPixelRow(parent,dimension){
    const sketchRow = document.createElement("div")
    sketchRow.classList.add(".sketch-row")
    let height = dimension.pixel + 1.5 * dimension.border
    sketchRow.style.cssText = 
        `
        display:flex;
        gap:${dimension.gap}px; 
        width:${dimension.width}px;
        height:${height}px;
        `
    let pixelDimension = {
        pixel:dimension.pixel,
        border:dimension.border
    }
    for (let i = 0; i < dimension.numPixel; i++) {
        createPixel(sketchRow,pixelDimension)
    }
    parent.appendChild(sketchRow)
}

function createPixelGrid(parent,dimension){
    for (let i = 0; i < dimension.numPixel; i++) {
        createPixelRow(parent,dimension)
    }
    parent.style.cssText = 
    `   display:flex;
        flex-direction:column;
        gap:${dimension.gap}px;
        width:${dimension.width}px;
        height:${dimension.width}px;`
}

const sketchGrid = document.querySelector(".sketch-grid")
let d = dimensions(540,10)
createPixelGrid(sketchGrid,d)
