

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.deck-card');

   
    setTimeout(() => {
        cards.forEach((card, index) => {
            // Reveals each of the 4 deck boxes with a 300ms gap for a premium feel
            setTimeout(() => {
                card.classList.add('revealed');
            }, index * 300); 
        });
    }, 4000); 


   
    cards.forEach(card => {
        
        card.addEventListener('mousemove', e => {
           
            if (!card.classList.contains('revealed')) return;

            const rect = card.getBoundingClientRect();
            
           
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            
            const rotateX = ((y - centerY) / centerY) * -12; 
            const rotateY = ((x - centerX) / centerX) * 12;
            
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        });
        
       
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('revealed')) return;
            
            
            card.style.transition = `transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)`; 
            card.style.transform = `translateZ(0) translateY(0)`; 
        });
        
       
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('revealed')) return;
            
            
            card.style.transition = `none`; 
        });
    });
});