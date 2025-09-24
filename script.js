document.addEventListener('DOMContentLoaded', function() {
  // Language switcher functionality
  const langLinks = document.querySelectorAll('.lang-link');
  
  langLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all links
      langLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      // Here you would typically implement language switching logic
      console.log('Language switched to:', this.textContent);
    });
  });

  // Button click handlers
  const printBtn = document.querySelector('.btn-secondary');
  const homepageBtn = document.querySelector('.btn-primary');
  
  if (printBtn) {
    printBtn.addEventListener('click', function() {
      // Simulate print insurance functionality
      console.log('Print Insurance clicked');
      alert('Print Insurance functionality would be implemented here');
    });
  }
  
  if (homepageBtn) {
    homepageBtn.addEventListener('click', function() {
      // Simulate homepage navigation
      console.log('E-visa Homepage clicked');
      alert('Redirecting to E-visa Homepage...');
    });
  }

  // Add subtle animation to the ornate design
  const ornateDesign = document.querySelector('.ornate-design');
  if (ornateDesign) {
    let rotation = 0;
    setInterval(() => {
      rotation += 0.1;
      ornateDesign.style.transform = `rotate(${rotation}deg)`;
    }, 100);
  }

  // Add hover effects to detail rows
  const detailRows = document.querySelectorAll('.detail-row');
  detailRows.forEach(row => {
    row.addEventListener('mouseenter', function() {
      this.style.backgroundColor = '#f8f9fa';
      this.style.transform = 'translateX(5px)';
    });
    
    row.addEventListener('mouseleave', function() {
      this.style.backgroundColor = 'transparent';
      this.style.transform = 'translateX(0)';
    });
  });

  // Add smooth transitions
  const style = document.createElement('style');
  style.textContent = `
    .detail-row {
      transition: all 0.3s ease;
    }
    
    .ornate-design {
      transition: transform 0.1s linear;
    }
  `;
  document.head.appendChild(style);
});
