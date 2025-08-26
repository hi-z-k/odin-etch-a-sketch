const PIXEL_GAP_RATIO = {
    "pixel":80,
    "gap":5,
    "border":3,
    "total":88
}
function pixelCSS(pixelDimension){
    return `
        width: ${pixelDimension.pixel}px; 
        height:${pixelDimension.pixel}px; 
        border: ${pixelDimension.border}px outset rgb(220, 220, 220);`
}

function random256(){
    return Math.floor(Math.random() * 256)
}
function randomColor(){
    return `rgb(${random256()}, ${random256()}, ${random256()})`
}


function createPixel(parent,pixelDimension){
    const pixel = document.createElement("div")
    let pxCSS = pixelCSS(pixelDimension)
    pixel.classList.add("pixel")
    let opacity = 0
    let color = randomColor()
    pixel.style.cssText = pxCSS
    pixel.addEventListener("mouseover",(e)=>{
        if(opacity < 1) opacity += 0.1
        pixel.style.cssText = `
            background-color: ${color};
            opacity:${opacity};
            `+ pxCSS
    })
    parent.appendChild(pixel)
}
function dimensions(width, numPixel){
    const pixelTotal = width/numPixel
    let total = PIXEL_GAP_RATIO.total
    let pixel = (PIXEL_GAP_RATIO.pixel/total)*pixelTotal
    let gap = (PIXEL_GAP_RATIO.gap/total)*pixelTotal
    let border = (PIXEL_GAP_RATIO.border/total)*pixelTotal
    return {
        numPixel: numPixel,
        gap: gap,
        width: pixel * numPixel + gap * (numPixel-1),
        pixel: pixel,
        rowHeight: pixel + 2 * border,
        border: border
    }
}

function createPixelRow(parent,dimension){
    const sketchRow = document.createElement("div")
    sketchRow.classList.add(".sketch-row")
    sketchRow.style.cssText = 
        `
        display:flex;
        gap:${dimension.gap}px; 
        width:${dimension.width}px;
        height:${dimension.rowHeight}px;
        justify-content:center;
        align-items: center;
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
    const sketchGrid = document.createElement("div")
    sketchGrid.classList.add(".sketch-grid")
    for (let i = 0; i < dimension.numPixel; i++) {
        createPixelRow(sketchGrid,dimension)
    }
    sketchGrid.style.cssText = 
    `   gap:${dimension.gap}px;
        border: 3px solid gray;
        padding:5px;
        align-self: center;
        border-radius: 7px;
    `
    parent.style.cssText = `
        display: flex;
        margin: 40px auto;
        justify-content: center;
        align-items: center;
    `
    parent.appendChild(sketchGrid)
}

const sketch = document.querySelector(".sketch-section")
const WIDTH = 500
const INITAL_PIXEL_NUM = 16
let dimension = dimensions(WIDTH,INITAL_PIXEL_NUM)
createPixelGrid(sketch,dimension)

const newSketchBtn = document.querySelector(".right-hero.new-sketch")
newSketchBtn.addEventListener("click",()=>{
    sketch.replaceChildren()
    let numOfPixel = parseInt(prompt("How many number of squares per side for the new grid(1-100)"))
    while(numOfPixel < 1 || numOfPixel > 100){
        alert("Please enter number of squares that is between 1 & 100")
        numOfPixel = parseInt(prompt("How many number of squares per side for the new grid"))
    }
    dimension = dimensions(WIDTH,numOfPixel)
    createPixelGrid(sketch,dimension)
})
