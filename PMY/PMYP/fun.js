        function pollo(objeto, col){
objeto.style.backgroundColor= col;
        }
        var prevScrollpos = window.pageYOffset;
window.onscroll = function() {
  var currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.getElementById("icbar").style.top = "0";
  } else {
    document.getElementById("icbar").style.top = "-300px";
  }
  prevScrollpos = currentScrollPos;
}
let pal = document.getElementById("pal");
let PAEO = document.getElementById("PALEO")

function chup() {
  if (document.body.scrollTop > 50 || document.getElementById.pal > 50) {
    pal.style.display = "block";
  } else {
    pal.style.display = "none";
  }
}