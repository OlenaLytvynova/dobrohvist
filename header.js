(function(){
  var head=document.querySelector('.site-head'), tog=document.querySelector('.menu-toggle');
  if(tog){tog.addEventListener('click',function(){var o=head.classList.toggle('open');tog.setAttribute('aria-expanded',o);tog.textContent=o?'Закрити':'Меню';});}
  // one dropdown open at a time; close on outside click (desktop)
  var drops=[].slice.call(document.querySelectorAll('.drop'));
  drops.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)drops.forEach(function(x){if(x!==d)x.open=false;});});});
  document.addEventListener('click',function(e){if(!e.target.closest('.drop'))drops.forEach(function(x){x.open=false;});});

})();
