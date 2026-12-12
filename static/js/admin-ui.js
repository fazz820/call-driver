(function(){'use strict';
function init(){
  var button=document.querySelector('.admin-menu-toggle');
  var sidebar=document.querySelector('#admin-sidebar');
  if(!button||!sidebar)return;
  button.addEventListener('click',function(){
    var expanded=button.getAttribute('aria-expanded')==='true';
    button.setAttribute('aria-expanded',String(!expanded));
    sidebar.classList.toggle('is-open',!expanded);
  });
  sidebar.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click',function(){
      if(window.matchMedia('(max-width:991.98px)').matches){
        sidebar.classList.remove('is-open');
        button.setAttribute('aria-expanded','false');
      }
    });
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
}());
