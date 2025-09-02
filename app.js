
function swiper(){
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    freeMode: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
}

swiper();
let navbar=document.querySelector("#navbar");

let page2=document.querySelector("#adoptable");
let context=document.querySelector("#context");
let page3=document.querySelector("#container")

function scrool(){
  gsap.from(context,{
    y:-1000,
    duration:1,
  })
  
  gsap.from(navbar,{
      x:600,
      duration:0.8,
      
  })
  
  
  gsap.from(page2,{
    y:1000,
    duration:1,
    scrollTrigger:{
      trigger:"#page2",
      scroller:"body",
      // markers:true,
      start:"top 75%",
      end:"top 10%",
      // stagger:2
      // scrub:true
  
    }
  })
  gsap.from(" #meet",{
    y:1000,
    duration:1,
    scrollTrigger:{
      trigger:"#page1",
      scroller:"body",
      // markers:true,
      start:"top 65%",
      end:"top 10%",
      // stagger:2
      // scrub:true
  
    }
  })
  
  gsap.from(page3,{
    y:1000,
    duration:1,
    scrollTrigger:{
      trigger:"#page3",
      scroller:"body",
      // markers:true,
      start:"top 70%",
      end:"top 10%",
      // stagger:2
      // scrub:true
  
    }
  })
  
  gsap.from("#reviews",{
    y:1000,
    duration:1,
    scrollTrigger:{
      trigger:"#page4",
      scroller:"body",
      // markers:true,
      start:"top 75%",
      end:"top 10%",
      // stagger:2
      // scrub:true
  
    }
  })
  
}
scrool();
let menubutton=document.querySelector("#menubutton");
menubutton.addEventListener("click",()=>{
  gsap.to("#menu",{
    duration:0.8,
    x:-340,
  })

})

let cross=document.querySelector("#menu i");

cross.addEventListener("click",()=>{
  gsap.to("#menu",{
    duration:2,
    x:350,
  })
})

