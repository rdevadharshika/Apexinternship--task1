document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Appointment Form Handling
    const form = document.getElementById('appointmentForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const service = document.getElementById('service').options[document.getElementById('service').selectedIndex].text;

            // Simple validation visualization
            if(name && date && service) {
                alert(`Thank you, ${name}! Your request for ${service} on ${date} has been received. We will contact you shortly to confirm.`);
                form.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    // Scroll effect for header
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.background = '#000'; // Darker background on scroll
            header.style.padding = '0.5rem 5%';
        } else {
            header.style.background = '#1a1a1a';
            header.style.padding = '1rem 5%';
        }
    });
});
