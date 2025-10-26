 var main = document.querySelector("#main");
 var cursor = document.querySelector("#cursor");

main.addEventListener("mousemove", function ( e ) {
      gsap.to(cursor,{
            x:e.x,
            y:e.y,
            duration:0.3,
            ease:"back.out "
      })
 });