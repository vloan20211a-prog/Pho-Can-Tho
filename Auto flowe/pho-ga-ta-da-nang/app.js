document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.getElementById('orderForm');
    
    if(orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            // Get form values for potential further processing
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const item = document.getElementById('item').value;
            
            console.log(`New Order - Name: ${name}, Phone: ${phone}, Item: ${item}`);
            alert('Đơn đã gửi! Cảm ơn bạn đã đặt món tại Phở Gà Đà Nẵng.');
            
            // Reset form
            orderForm.reset();
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
