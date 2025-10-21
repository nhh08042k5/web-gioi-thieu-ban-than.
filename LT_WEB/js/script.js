// Basic script for multi-page site
document.addEventListener('DOMContentLoaded', function(){
  // console log clicks for debugging
  document.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', function(){ console.log('Clicked link: ' + (this.textContent||this.href)); });
  });

  // highlight active nav link based on current path
  const links = document.querySelectorAll('nav a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(l=>{
    const href = l.getAttribute('href');
    if(href && href.endsWith(path)) {
      l.style.background = '#dff6fa';
      l.style.borderRadius = '6px';
    }
  });

  // simple client-side contact form handling (if form present)
  const form = document.querySelector('form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.querySelector('input[name="name"]')?.value.trim() || '';
      const email = form.querySelector('input[name="email"]')?.value.trim() || '';
      const msg = form.querySelector('textarea[name="message"]')?.value.trim() || '';
      if(!name || !email || !msg){
        alert('Vui lòng nhập đầy đủ thông tin (Họ tên, Email, Nội dung).');
        return;
      }
      alert('Gửi thành công! (demo) Cảm ơn ' + name + '.');
      form.reset();
    });
  }
});
