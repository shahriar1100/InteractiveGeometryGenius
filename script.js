// triangel
function triangelArea(){
    const triangleBase = document.getElementById('base')
    const triangleBaseValue = triangleBase.value
    const triangleHeight = document.getElementById('height')
    const triangleHeightValue = triangleHeight.value
    const teiangleareatotal = 0.5 * triangleBaseValue* triangleHeightValue
    const trianglevalu = document.getElementById('trianglevalu') 
    trianglevalu.innerText = teiangleareatotal
}

// Rectangle 

function rectangleArea(){
    const rectangleLength = document.getElementById("length")
    const rectangleWidth = document.getElementById("width")
    const rectangleLengthValue = rectangleLength.value
    const rectangleWidthValue = rectangleWidth.value
    const rectangleAreaTotal = rectangleLengthValue * rectangleWidthValue
    const rectanglevalue = document.getElementById("rectanglevalue")
    rectanglevalue.innerText = rectangleAreaTotal

}

// parallelogram
function parallelogramArea(){
    const parallelogramBase = document.getElementById("parallelogram-base")
    const parallelogramHeight = document.getElementById("parallelogram-width")
    const parallelogramBaseValue = parallelogramBase.value
    const parallelogramHeightValue = parallelogramHeight.value
    const parallelogramAreaTotal = parallelogramBaseValue * parallelogramHeightValue
    const parallelogramValue = document.getElementById("parallelogramvalue")
    parallelogramValue.innerText = parallelogramAreaTotal
}
// rhombus
function rhombusArea(){
    const rhombusBase = document.getElementById("rhombus-base")
    const rhombusHeight = document.getElementById("rhombus-width")
    const rhombusBaseValue = rhombusBase.value
    const rhombusHeightValue = rhombusHeight.value
    const rhombusAreaTotal = 0.5 * rhombusBaseValue * rhombusHeightValue
    const rhombusValue = document.getElementById("rhombusvalue")
    rhombusValue.innerText = rhombusAreaTotal
}