// تفاعل الموقع: فلترة الأدوات بالتبويبات + ظهور الأقسام أثناء التمرير
document.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('click',function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
    t.classList.add('active');
    var f=t.dataset.f;
    document.querySelectorAll('#toolGrid .card').forEach(function(c){
      c.classList.toggle('hidden', f!=='all' && c.dataset.cat!==f);
    });
  });
});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.08});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
