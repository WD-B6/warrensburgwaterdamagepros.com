(function(){
var b=document.getElementById('menubtn'),m=document.getElementById('navlinks');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';});}
var fab=document.getElementById('callfab'),ft=document.querySelector('footer');
if(fab&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(e){fab.classList.toggle('hide',e[0].isIntersecting);}).observe(ft);}
})();
