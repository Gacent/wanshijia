// Product data
const products = {
  1: {
    name: '潮流T恤 - 纯棉舒适',
    price: '批发价 ¥30-50',
    desc: '精选优质纯棉面料，柔软透气，穿着舒适。简约设计，百搭款式，多色可选。适合零售店铺批发走量。',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop'
  },
  2: {
    name: '时尚衬衫 - 简约大方',
    price: '批发价 ¥60-90',
    desc: '优质面料，精细做工，版型挺括。适合商务休闲场合穿着，款式时尚大方。',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop'
  },
  3: {
    name: '印花T恤 - 潮流图案',
    price: '批发价 ¥35-55',
    desc: '潮流印花设计，个性十足的面料，柔软舒适。多色多图案可选，年轻人喜爱的款式。',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=300&fit=crop'
  },
  4: {
    name: '休闲裤 - 修身百搭',
    price: '批发价 ¥70-100',
    desc: '舒适面料，经典版型设计，修身百搭。多色可选，适合各种搭配场景。',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=300&fit=crop'
  },
  5: {
    name: '牛仔裤 - 经典款',
    price: '批发价 ¥80-120',
    desc: '优质牛仔面料，经典水洗工艺，时尚百搭。多种尺码可选，适合各类客户需求。',
    image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400&h=300&fit=crop'
  },
  6: {
    name: '潮流外套 - 时尚款',
    price: '批发价 ¥120-180',
    desc: '时尚潮流设计，面料挺括有型，保暖性好。秋冬季节热销单品，批发价格实惠。',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop'
  },
  7: {
    name: '夹克 - 轻薄款',
    price: '批发价 ¥100-150',
    desc: '轻薄面料，适合春秋季节穿着。时尚简约设计，百搭单品，批发走量优选。',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=300&fit=crop'
  },
  8: {
    name: 'Polo衫 - 商务休闲',
    price: '批发价 ¥50-75',
    desc: '经典Polo款式，面料舒适透气。适合商务休闲场合，多色可选，批发价格优惠。',
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&h=300&fit=crop'
  }
};

// Toggle mobile menu
function toggleMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenu.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
  const mobileMenu = document.getElementById('mobileMenu');
  const navToggle = document.querySelector('.nav-toggle');
  if (mobileMenu.classList.contains('active') && 
      !mobileMenu.contains(e.target) && 
      !navToggle.contains(e.target)) {
    mobileMenu.classList.remove('active');
  }
});

// Scroll reveal animation
function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const windowHeight = window.innerHeight;
  
  reveals.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 150;
    
    if (elementTop < windowHeight - revealPoint) {
      element.classList.add('visible');
    }
  });
}

// Add scroll event listener
window.addEventListener('scroll', reveal);

// Trigger reveal on page load
document.addEventListener('DOMContentLoaded', reveal);

// Product filter
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    const filter = this.getAttribute('data-filter');
    
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    
    // Filter products
    productCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

// Product modal
function openModal(productId) {
  const product = products[productId];
  if (!product) return;
  
  const modal = document.getElementById('productModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  
  modalImg.src = product.image;
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.price;
  modalDesc.textContent = product.desc;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('productModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal when clicking outside
document.getElementById('productModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Form submission
function submitForm(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message').value;
  
  // Show success message (in production, this would send to a server)
  alert(`感谢您的留言！\n\n姓名：${name}\n电话：${phone}\n留言：${message}\n\n我们将会尽快与您联系！`);
  
  // Reset form
  document.getElementById('contactForm').reset();
}

// Add smooth reveal stagger animation
document.addEventListener('DOMContentLoaded', function() {
  const reveals = document.querySelectorAll('.reveal');
  
  reveals.forEach((element, index) => {
    element.style.transitionDelay = `${index * 0.1}s`;
  });
});

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length || !dots.length) {
    console.log('Hero slider elements not found');
    return;
  }
  
  let currentSlide = 0;
  const totalSlides = slides.length;
  
  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
  }
  
  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }
  
  // Auto slide
  setInterval(nextSlide, 5000);
  
  // Click dot to slide
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });
}
