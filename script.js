document.addEventListener('DOMContentLoaded', () => {
    

    const mainNav = document.querySelector('.main-nav');
    
    const handleScrollShadow = () => {
        if (window.scrollY > 50) {
            mainNav.style.boxShadow = '0 10px 30px rgba(30, 44, 56, 0.08)';
            mainNav.style.padding = '15px 0'; 
        } else {
            mainNav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.02)';
            mainNav.style.padding = '20px 0';
        }
    };
    
    window.addEventListener('scroll', handleScrollShadow);


    
    const animatedSections = document.querySelectorAll('.features-section, .showcase-section, .banner-section');
    
    
    animatedSections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    });

    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 5) * 4; 
        
        animatedSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            
            if (sectionTop < triggerBottom) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 


    
    const newsletterForm = document.querySelector('.footer-newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Stop standard page refreshing behaviour
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const submitButton = newsletterForm.querySelector('button');
            const originalButtonIcon = submitButton.innerHTML;
            
            if (emailInput.value.trim() !== '') {
                
                submitButton.innerHTML = '&#10003;'; 
                submitButton.style.color = '#2ed573';
                emailInput.disabled = true;
                emailInput.style.opacity = '0.5';
                emailInput.value = 'Thank you for subscribing!';
                
                
                console.log(`Success: ${emailInput.value} has logged into the subscription pool.`);
            }
        });
    }

});