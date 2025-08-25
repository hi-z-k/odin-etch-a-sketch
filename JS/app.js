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
    pixel.style.cssText = `width: ${pixelDimension.pixel}px; height:${pixelDimension.pixel}px;border: ${pixelDimension.border}px outset rgb(220, 220, 220);`
    parent.appendChild(pixel)
}
function dimensions(width, numPixel){
    const pixelTotal = width/numPixel
    let total = PIXEL_GAP_RATIO.total
    return {
        numPixel: numPixel,
        width: width,
        pixel: round((PIXEL_GAP_RATIO.pixel/total)*pixelTotal),
        gap: round((PIXEL_GAP_RATIO.gap/total)*pixelTotal),
        border: round((PIXEL_GAP_RATIO.border/total)*pixelTotal)
    }
}

function createRowPixel(parent,dimension){
    let pixelDimension = {
        pixel:dimension.pixel,
        border:dimension.border
    }
    for (let i = 0; i < dimension.numPixel; i++) {
        createPixel(parent,pixelDimension)
    }
    parent.style.cssText = `gap:${dimension.gap}px; width:${dimension.width}px`
}

const sketchRow = document.querySelectorAll(".sketch-row")

let d = dimensions(550,6)
createRowPixel(sketchRow[0],d)
createRowPixel(sketchRow[1],d)
createRowPixel(sketchRow[2],d)
