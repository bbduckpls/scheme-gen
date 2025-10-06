const colorPicker = document.getElementById("color-picker")
const generateBtn = document.getElementById("generate-btn")
const colorBlocks = document.getElementById("color-blocks")

generateBtn.addEventListener("click", function() {
  const baseColorHex = colorPicker.value
  const baseColorClean = baseColorHex.replace(/[^a-zA-Z0-9\s]/g, '') /* removes # */
  const schemeSelected = document.getElementById("scheme-selector").value
  
  function generateColorBlockHtml(num) {
      fetch(`https://www.thecolorapi.com/scheme?hex=${baseColorClean}&mode=${schemeSelected}&count=${num}`)
        .then(res => res.json())
        .then(data => {
          let colorBlocksHtml = ""

          for (let color of data.colors) {
            const generatedColor = color.hex.value
            const generatedColorName = color.name.value
            // const generatedColorFixed = generatedColor.replace(/[^a-zA-Z0-9\s]/g, '')
            colorBlocksHtml += `
              <div class="color-block" aria-label="${generatedColorName}">
                <div style="background-color: ${generatedColor}" class="color-div"></div>
                <p>${generatedColor}</p>
              </div>
            `
          }
          colorBlocks.innerHTML = colorBlocksHtml
        })
      }
  
  if (schemeSelected === "triad") {
    generateColorBlockHtml(3)
  } else {
    generateColorBlockHtml(5)
  }
})