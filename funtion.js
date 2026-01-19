
let  filters = {
       brightness : {
        value: 100,
        min : 0,
        max: 200,
        unit:"%"
    },
    contrast: {
        value: 100,
        min : 0,
        max: 200,
        unit:"%"
    },
 
    saturation: {
        value: 100,
        min : 0,
        max: 200,
        unit:"%"
    },
    HueRotate : {
        value: 0,
        min: 0,
        max: 200,
        unit : "deg"
        

    },
    Blur:{
        value: 0,
        min:0,
        max:200,
        unit: "px"
        
    },
    grayscale:{
        value: 0,
        min : 0,
        max: 100,
        unit:"%"

    },
    sepia : {
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value: 100,
        min:0,
        max:100,
        unit:"%"
    
    },
    invert:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },

}

const filterscontainer = document.getElementsByClassName("filters")[0];

function createfilterElement(name,unit = "%", value, min ,max){
       const div = document.createElement("div")
       div.classList.add("filter")

       const input = document.createElement("input")
       input.type = "range"
       input.min = min
       input.max = max
       input.value = value
       input.id = name

       const p = document.createElement("p")
       p.innerHTML = name

       div.appendChild(p)
       div.appendChild(input)
       
        input.addEventListener("input",() => {
            //console.log(input.value)
            filters[ name ].value = input.value;
            //console.log(name,input.value);
           applyfilter()
        })
        
        

       return div


}


Object.keys(filters).forEach(key =>{
   const filterElement = createfilterElement(key, filters[ key ].unit,filters[ key ].value,filters[key].min,filters[ key ].max)
   filterscontainer.appendChild(filterElement)

})


let imageinput = document.getElementsByClassName("image-input")[0];
let canvas = document.getElementsByClassName("image-canvas")[0];
let canvasCtx = canvas.getContext("2d");
let file = null
let image = null
///let noimg = document.getElementsByClassName("noimg")[0];
let noimg = document.getElementsByClassName("noimg")[0];



imageinput.addEventListener( "change", (e) => {
   let file = e.target.files[0];
   canvas.style.display = "block"
   let img = new Image()
   img.src = URL.createObjectURL(file)
     
   img.onload = () => {
   
    canvas.width= img.width;
    canvas.height= img.height;
    canvasCtx.drawImage(img,0,0);
    noimg.classList.add("on")
    image = img ;


    

}
});


function applyfilter(){
     canvasCtx.clearRect(0,0,canvas.width,canvas.height);
   canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit})
                       contrast(${filters.contrast.value}${filters.contrast.unit})
                       saturate(${filters.saturation.value}${filters.saturation.unit})
                       hue-rotate(${filters.HueRotate.value}${filters.HueRotate.unit})
                       blur(${filters.Blur.value}${filters.Blur.unit})
                       grayscale(${filters.grayscale.value}${filters.grayscale.unit})
                       sepia(${filters.sepia.value}${filters.sepia.unit})
                       opacity(${filters.opacity.value}${filters.opacity.unit})
                       invert(${filters.invert.value}${filters.invert.unit})

                       `
   //canvasCtx.filter = `blur(10px)`
   canvasCtx.drawImage(image,0,0)
}

let reset = document.getElementsByClassName("reset")[0];
let download = document.getElementsByClassName("Download")[0];

function filterreset(){
    brightness.value = 100;
    contrast.value = 100;
    saturation.value = 100;
    HueRotate.value = 0;
    Blur.value = 0; 
    grayscale.value = 0;
    sepia.value = 0;
    invert.value = 0;
    opacity.value = 100;

}


reset.addEventListener("click", () => {
    filters = {
       brightness : {
        value: 100,
        min : 0,
        max: 200,
        unit:"%"
    },
    contrast: {
        value: 100,
        min : 0,
        max: 200,
        unit:"%"
    },
 
    saturation: {
        value: 100,
        min : 0,
        max: 200,
        unit:"%"
    },
    HueRotate : {
        value: 0,
        min: 0,
        max: 200,
        unit : "deg"
        

    },
    Blur:{
        value: 0,
        min:0,
        max:200,
        unit: "px"
        
    },
    grayscale:{
        value: 0,
        min : 0,
        max: 100,
        unit:"%"

    },
    sepia : {
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value: 100,
        min:0,
        max:100,
        unit:"%"
    
    },
    invert:{
        value: 0,
        min:0,
        max:100,
        unit:"%"
    },

}
    filterreset()
    applyfilter()


    
})

download.addEventListener("click", () => {
    console.log("helo")
    const link = document.createElement("a")
    link.download = ""
    link.href = canvas.toDataURL()
    link.click() 
})