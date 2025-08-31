var mo = document.querySelector(".mo")
var mm = document.querySelector(".mm")
var mkk = document.querySelector(".mkk")
var mw = document.querySelector(".mw")
var mi = document.querySelector(".mi")
var mbec = document.querySelector(".mbec")
var gbhss = document.querySelector(".gbhss")
var smmms = document.querySelector(".smmms")
function change1()
{
    mw.style.display="none"
    mo.style.display="inline"
    mi.style.display="none"
    
}
function change2()
{
    mw.style.display="inline"
    mo.style.display="none"
    mi.style.display="none"
}
function change3()
{
    mw.style.display="none"
    mo.style.display="none"
    mi.style.display="inline"
}
let images=["IMG-20250818-WA0003.jpg","WhatsApp Image 2025-08-31 at 20.18.01.jpeg"];
let i=0;
setInterval(()=>{
    i=(i+1)%images.length;
    mm.src=images[i];
},3000);
let image=["mbec.jpg","mbec1.png"];
let m=0;
setInterval(()=>{
    m=(m+1)%image.length;
    mbec.src=image[m];
},2000);


let imag=["gbhss1.jpg","gbhss.jpg"];
let z=0;
setInterval(()=>{
    z=(z+1)%imag.length;
    gbhss.src=imag[z];
},1900);

let ima=["smmms.jpg","smmms1.jpg"];
let x=0;
setInterval(()=>{
    x=(x+1)%ima.length;
    smmms.src=ima[x];
},1900);
