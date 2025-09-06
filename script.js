const nav = document.getElementById('nav');
let prevscrollY = window.scrollY;

window.addEventListener('scroll',()=>{
    if(window.scrollY>prevscrollY){
        nav.style.top = "-80px";
    }
    else{
         nav.style.top = "0";
    }
    prevscrollY = window.scrollY
})

 Shery.mouseFollower();
 Shery.makeMagnet('.magnet')
 Shery.hoverWithMediaCircle(".hvr",{videos:["./0.mp4","./2.mp4","./3.mp4"]})
 gsap.to(".fleftelem",{
    scrollTrigger:{
        trigger: "#fimages",
        pin:true,
        start: "top top",
        end:"bottom bottom",
        endTrigger:".last",
        scrub:1
    },
    y:"-300%",
    ease:Power1,
 })

let sections = document.querySelectorAll(".fleftelem");
Shery.imageEffect(".images", {
  style: 4,
//   config: { onMouse: { value: 1 } },
  slideStyle: (setScroll) => {
    sections.forEach(function (section, index) {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        scrub: 1,
        onUpdate: function (prog) {
          setScroll(prog.progress + index);
        },
      });
    });
  },
});

  const videos = document.querySelectorAll(".hover-video");
  videos.forEach(function (video) {
    video.addEventListener("mouseenter", () => {
    video.play();
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0; // reset to start (optional)
  });
  })
  