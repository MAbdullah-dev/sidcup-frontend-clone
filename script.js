let cusr=document.querySelector("#cursor");
let cusrblur = document.querySelector("#cursor-blur")
document.addEventListener("mousemove",function(dets){
    cusr.style.left=dets.x +"px"
    cusr.style.top=dets.y +"px"

    cusrblur.style.left=dets.x-250 + "px"
    cusrblur.style.top=dets.y -250+ "px"
})

let li =document.querySelectorAll(".navlink ul li a")
console.log(li);
li.forEach(elem=> {
    console.log(elem)
    elem.addEventListener("mouseenter",function(){
        cusr.style.scale=3;
        cusr.style.border="1px solid #fff"
        cusr.style.backgroundColor="transparent";
    })
    elem.addEventListener("mouseleave",function(){
        cusr.style.scale=1;
        cusr.style.border="0px solid #95c11e"
        cusr.style.backgroundColor="#95c11e";
    })
    
});

// let tl = gsap.timeline();
gsap.to("#navbar",{
    backgroundColor:"#000",
    duration:0.5,
    height:"100px",
    scrollTrigger:{
        trigger:"#navbar",
        scroller:"body",
        // markers:true,
        start:"top -10%",
        end:"top -11%",
        scrub:1,
    }
})
gsap.to("#main",{
    backgroundColor:"#000",
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        // markers:true,
        start:"top -50%",
        end:"top -80%", 
        scrub:2
    }

})
gsap.from("#about-us img,.about-us-in",{
    y:50,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#about-us",
        scroller:"body",
        // markers:true,
        start:"top 60%",
        end:"top 55%",
        scrub:1,
    }

})
gsap.from("#colin1",{
    y:-70,
    x:-70,
    scrollTrigger:{
        trigger:"#colin1",
        scroller:"body",
        // markers:true,
        start:"top 55%",
        end:"top 45%",
        scrub:3,
    }
})
gsap.from("#colin2",{
    y:70,
    x:70,
    scrollTrigger:{
        trigger:"#colin1",
        scroller:"body",
        // markers:true,
        start:"top 55%",
        end:"top 45%",
        scrub:3,
    }
})
gsap.from("#page4 h4",{
    y:50,
    delay:0.5,
    duration:1,
    scrollTrigger:{
        trigger:"#page4 h4",
        scroller:"body",
        // markers:true,
        start:"top 68%",
        end:"top 65%",
        scrub:3,
    }
    

})










// gsap.from(".card",{
//     scale:0.8,
//     opacity:0,
//     duration:1,
//     scrollTrigger:{
//         trigger:".card",
//         scroller:"body",
//         markers:true,
//         start:"top 70%",
//         end:"top 65%",
//         scrub:1,
//     }
// })