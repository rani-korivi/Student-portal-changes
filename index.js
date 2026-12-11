const accordianheader =document.querySelectorAll(".accordian-header");
console.log(accordianheader);
accordianheader.forEach((header)=>{
    header.addEventListener("click", function(){
        const nextEle=header.nextElementSibling;
        nextEle.classList.toggle("show");
    })
})