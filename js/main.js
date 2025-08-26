document.addEventListener('DOMContentLoaded', function() {
            const bars = document.querySelector('.bars');
            const navList = document.querySelector('.naw__list');
            
            bars.addEventListener('click', function() {
                this.classList.toggle('active');
                navList.classList.toggle('active');
            });
            
            const navLinks = document.querySelectorAll('.naw_link');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    bars.classList.remove('active');
                    navList.classList.remove('active');
                });
            });
        });




            const elementsToAnimate = document.querySelectorAll('.sidebarlist, .sidebarlist1, .sidebar__box');
            
      
            function checkVisibility() {
                elementsToAnimate.forEach((element, index) => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    
                    if (elementTop < window.innerHeight - elementVisible) {
                        setTimeout(() => {
                            element.classList.add('animate');
                            if (index === 1) element.classList.add('delay-1');
                            if (index === 2) element.classList.add('delay-2');
                        }, 100);
                    }
                });
            }
            
     
            checkVisibility();
            
       
            window.addEventListener('scroll', checkVisibility);
            
            const items = document.querySelectorAll('.sidebaritem, .sidebaritem1');
            items.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    this.style.background = 'linear-gradient(to top, #1C1E53, #1C1E536B)';
                });
                
                item.addEventListener('mouseleave', function() {
                    this.style.background = 'linear-gradient(to top, #1C1E53, transparent)';
                });
            });


     
        document.addEventListener('DOMContentLoaded', function() {
            const items = document.querySelectorAll('.widget__item');
            
       
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);
            
    
            items.forEach(item => {
                item.style.opacity = 0;
                item.style.transform = 'translateY(20px)';
                item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(item);
            });
        });



       document.addEventListener('DOMContentLoaded', function() {
            const faqQuestions = document.querySelectorAll('.faq-question');
            
            faqQuestions.forEach(question => {
                question.addEventListener('click', () => {
                    const answer = question.nextElementSibling;
                    const isOpen = answer.classList.contains('open');
                    
    
                    document.querySelectorAll('.faq-answer').forEach(ans => {
                        ans.classList.remove('open');
                    });
                    
                    
                    document.querySelectorAll('.faq-question').forEach(q => {
                        q.classList.remove('active');
                    });
                    
                    
                    if (!isOpen) {
                        answer.classList.add('open');
                        question.classList.add('active');
                    }
                });
            });
        });

         document.addEventListener('DOMContentLoaded', function() {
            const slides = document.querySelectorAll('.testimonial-slide');
            const prevBtn = document.querySelector('.prev');
            const nextBtn = document.querySelector('.next');
            let currentSlide = 0;
            
           
            function showSlide(index) {

                slides.forEach(slide => {
                    slide.classList.remove('active');
                });
                
if (index < 0) {
                    currentSlide = slides.length - 1;
                } else if (index >= slides.length) {
                    currentSlide = 0;
                } else {
                    currentSlide = index;
                }
                
            
                slides[currentSlide].classList.add('active');
            }
            
           
            prevBtn.addEventListener('click', function() {
                showSlide(currentSlide - 1);
            });
            
            nextBtn.addEventListener('click', function() {
                showSlide(currentSlide + 1);
            });
            
            
            setInterval(function() {
                showSlide(currentSlide + 1);
            }, 5000);
        });