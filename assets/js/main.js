// IntersectionObserver to trigger animate.css classes
(function() {
  var animatedElements = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var animation = el.getAttribute('data-animate') || 'animate__fadeInUp';
          el.classList.add('animate__animated');
          animation.split(' ').forEach(function(cls){ el.classList.add(cls); });
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.15 });
    animatedElements.forEach(function(el){ observer.observe(el); });
  } else {
    animatedElements.forEach(function(el){ el.classList.add('animate__animated', 'animate__fadeInUp'); });
  }
})();

// Simple client-side form validation for contact form
(function(){
  var form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var isValid = true;
    ['name','email','subject','message'].forEach(function(fieldId){
      var field = document.getElementById(fieldId);
      if (!field) return;
      if (!field.value.trim()) { isValid = false; field.classList.add('is-invalid'); }
      else { field.classList.remove('is-invalid'); field.classList.add('is-valid'); }
    });
    var email = document.getElementById('email');
    if (email && email.value.trim()) {
      var pattern = /.+@.+\..+/;
      if (!pattern.test(email.value)) { isValid = false; email.classList.add('is-invalid'); }
    }
    if (isValid) {
      var success = document.getElementById('successMsg');
      if (success) success.classList.remove('d-none');
      form.reset();
      Array.prototype.slice.call(form.querySelectorAll('.is-valid')).forEach(function(el){ el.classList.remove('is-valid'); });
    }
  });
})();


