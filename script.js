localStorage.removeItem('sitesnap_draft');

let businessData = {};
let uploadedLogoData = null;
let productImagesData = [];
let servicesArray = [];
let selectedPlatforms = [];
let deferredPrompt = null;
let generatedWebsiteHTML = '';

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installBtn').style.display = 'flex';
});

const introSection = document.getElementById('introSection');
const heroSection = document.getElementById('heroSection');
const generatorSection = document.getElementById('generatorSection');
const previewSection = document.getElementById('previewSection');
const introText = document.getElementById('introText');

const businessForm = document.getElementById('businessForm');
const startBtn = document.getElementById('startBtn');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const backToHomePreview = document.getElementById('backToHomePreview');
const generateBtn = document.getElementById('generateBtn');
const editBtn = document.getElementById('editBtn');
const downloadBtn = document.getElementById('downloadBtn');
const installBtn = document.getElementById('installBtn');

const fullText = "Transform your business with SiteSnap";
let charIndex = 0;
let typingTimer;

function typeText() {
    if (charIndex < fullText.length) {
        introText.textContent = fullText.substring(0, charIndex + 1);
        charIndex++;
        typingTimer = setTimeout(typeText, 80);
    } else {
        setTimeout(() => {
            introSection.style.display = 'none';
            heroSection.style.display = 'flex';
        }, 1500);
    }
}

setTimeout(typeText, 500);

startBtn.addEventListener('click', () => {
    heroSection.style.display = 'none';
    generatorSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

backToHomeBtn.addEventListener('click', () => {
    generatorSection.style.display = 'none';
    heroSection.style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

backToHomePreview.addEventListener('click', () => {
    previewSection.style.display = 'none';
    heroSection.style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

editBtn.addEventListener('click', () => {
    previewSection.style.display = 'none';
    generatorSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const progressIndicator = document.getElementById('progressIndicator');

const requiredFields = [
    'businessName',
    'businessDescription',
    'aboutDescription',
    'services',
    'phoneNumber',
    'whatsappNumber',
    'businessLocation'
];

const nameCountSpan = document.getElementById('nameCount');
const descCountSpan = document.getElementById('descCount');
const aboutCountSpan = document.getElementById('aboutCount');
const businessNameInput = document.getElementById('businessName');
const businessDescInput = document.getElementById('businessDescription');
const aboutDescInput = document.getElementById('aboutDescription');

businessNameInput.addEventListener('input', (e) => {
    const length = e.target.value.length;
    nameCountSpan.textContent = length;
    if (length > 50) {
        e.target.value = e.target.value.substring(0, 50);
        nameCountSpan.textContent = 50;
    }
});

businessDescInput.addEventListener('input', (e) => {
    const length = e.target.value.length;
    descCountSpan.textContent = length;
});

aboutDescInput.addEventListener('input', (e) => {
    const length = e.target.value.length;
    aboutCountSpan.textContent = length;
});

function updateProgress() {
    let filledCount = 0;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && field.value.trim() !== '') {
            filledCount++;
        }
    });
    
    const percentage = Math.round((filledCount / requiredFields.length) * 100);
    progressFill.style.width = percentage + '%';
    progressText.textContent = percentage + '% Complete';
    
    if (percentage === 100) {
        progressIndicator.innerHTML = '<div class="indicator-dot" style="background: var(--color-accent-gold);"></div>';
    } else {
        progressIndicator.innerHTML = '<div class="indicator-dot"></div>';
    }
}

requiredFields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
        field.addEventListener('input', updateProgress);
        field.addEventListener('change', updateProgress);
    }
});

const uploadZone = document.getElementById('uploadZone');
const logoUpload = document.getElementById('logoUpload');
const uploadContent = document.getElementById('uploadContent');
const uploadPreview = document.getElementById('uploadPreview');
const removeBtn = document.getElementById('removeBtn');

uploadZone.addEventListener('click', () => logoUpload.click());

uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = 'var(--color-brand-primary)';
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.style.borderColor = 'var(--glass-border)';
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = 'var(--glass-border)';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleLogoUpload(file);
    }
});

logoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleLogoUpload(file);
    }
});

function handleLogoUpload(file) {
    if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        uploadedLogoData = e.target.result;
        uploadPreview.src = uploadedLogoData;
        uploadContent.style.display = 'none';
        uploadPreview.style.display = 'block';
        removeBtn.style.display = 'flex';
    };
    reader.readAsDataURL(file);
}

removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    uploadedLogoData = null;
    uploadPreview.src = '';
    uploadContent.style.display = 'flex';
    uploadPreview.style.display = 'none';
    removeBtn.style.display = 'none';
    logoUpload.value = '';
});

const productUploadZone = document.getElementById('productUploadZone');
const productUpload = document.getElementById('productUpload');
const productUploadContent = document.getElementById('productUploadContent');
const productPreviews = document.getElementById('productPreviews');

productUploadZone.addEventListener('click', (e) => {
    if (e.target === productUploadZone || e.target.closest('.product-upload-content')) {
        productUpload.click();
    }
});

productUploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    productUploadZone.style.borderColor = 'var(--color-brand-primary)';
});

productUploadZone.addEventListener('dragleave', () => {
    productUploadZone.style.borderColor = 'var(--glass-border)';
});

productUploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    productUploadZone.style.borderColor = 'var(--glass-border)';
    const files = Array.from(e.dataTransfer.files);
    handleProductUpload(files);
});

productUpload.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    handleProductUpload(files);
});

function handleProductUpload(files) {
    const validFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (productImagesData.length + validFiles.length > 6) {
        alert('Maximum 6 images allowed');
        return;
    }
    
    validFiles.forEach(file => {
        if (file.size > 5 * 1024 * 1024) {
            alert('Each file must be less than 5MB');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            productImagesData.push(e.target.result);
            renderProductPreviews();
        };
        reader.readAsDataURL(file);
    });
}

function renderProductPreviews() {
    if (productImagesData.length === 0) {
        productUploadContent.style.display = 'flex';
        productPreviews.innerHTML = '';
        return;
    }
    
    productUploadContent.style.display = 'none';
    productPreviews.innerHTML = productImagesData.map((img, index) => `
        <div class="product-preview-item">
            <img src="${img}" alt="Product ${index + 1}">
            <button type="button" class="product-remove-btn" onclick="removeProductImage(${index})">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `).join('');
}

function removeProductImage(index) {
    productImagesData.splice(index, 1);
    renderProductPreviews();
    if (productImagesData.length < 6) {
        productUpload.value = '';
    }
}

const serviceInput = document.getElementById('serviceInput');
const addServiceBtn = document.getElementById('addServiceBtn');
const tagsContainer = document.getElementById('tagsContainer');
const servicesHiddenInput = document.getElementById('services');

function renderTags() {
    if (servicesArray.length === 0) {
        tagsContainer.innerHTML = '<div class="tags-placeholder">Add at least 3 services</div>';
        servicesHiddenInput.value = '';
        return;
    }
    
    tagsContainer.innerHTML = servicesArray.map((service, index) => `
        <span class="service-tag">
            ${service}
            <button type="button" onclick="removeService(${index})">×</button>
        </span>
    `).join('');
    
    servicesHiddenInput.value = servicesArray.join(',');
    updateProgress();
}

function addService() {
    const value = serviceInput.value.trim();
    if (value && servicesArray.length < 10) {
        servicesArray.push(value);
        serviceInput.value = '';
        renderTags();
    } else if (servicesArray.length >= 10) {
        alert('Maximum 10 services allowed');
    }
}

function removeService(index) {
    servicesArray.splice(index, 1);
    renderTags();
}

addServiceBtn.addEventListener('click', addService);

serviceInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        addService();
    }
});

const socialPlatforms = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn'];

socialPlatforms.forEach(platform => {
    const checkbox = document.getElementById(`platform${platform}`);
    const input = document.getElementById(`${platform.toLowerCase()}Url`);
    
    checkbox.addEventListener('change', () => {
        input.disabled = !checkbox.checked;
        if (!checkbox.checked) {
            input.value = '';
        }
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
});

businessForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (servicesArray.length < 3) {
        alert('Please add at least 3 services');
        return;
    }
    
    businessData = {
        businessName: document.getElementById('businessName').value,
        businessDescription: document.getElementById('businessDescription').value,
        aboutDescription: document.getElementById('aboutDescription').value,
        services: servicesArray,
        phoneNumber: document.getElementById('phoneNumber').value,
        whatsappNumber: document.getElementById('whatsappNumber').value,
        businessLocation: document.getElementById('businessLocation').value,
        logo: uploadedLogoData,
        productImages: productImagesData,
        socialMedia: {}
    };
    
    socialPlatforms.forEach(platform => {
        const checkbox = document.getElementById(`platform${platform}`);
        const input = document.getElementById(`${platform.toLowerCase()}Url`);
        if (checkbox.checked && input.value) {
            businessData.socialMedia[platform.toLowerCase()] = input.value;
        }
    });
    
    const btnContent = document.getElementById('btnContent');
    const btnLoader = document.getElementById('btnLoader');
    
    btnContent.style.display = 'none';
    btnLoader.style.display = 'flex';
    generateBtn.disabled = true;
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    generateWebsite();
    
    btnContent.style.display = 'flex';
    btnLoader.style.display = 'none';
    generateBtn.disabled = false;
    
    generatorSection.style.display = 'none';
    previewSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function generateWebsite() {
    const { businessName, businessDescription, aboutDescription, services, phoneNumber, whatsappNumber, businessLocation, logo, productImages, socialMedia } = businessData;
    
    generatedWebsiteHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="color-scheme" content="light">
    <meta name="theme-color" content="#ffffff">
    <title>${businessName}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #1a202c;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        html {
            -webkit-tap-highlight-color: transparent;
            -webkit-text-size-adjust: 100%;
        }

        .navbar {
            background: #FFFFFF;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
            position: sticky;
            top: 0;
            z-index: 1000;
            padding: 1rem 0;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1.5rem;
        }

        .nav-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo-section {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .logo-img {
            width: 50px;
            height: 50px;
            object-fit: contain;
        }

        .business-name {
            font-size: 1.5rem;
            font-weight: 800;
            color: #0f172a;
        }

        .nav-links {
            display: flex;
            gap: 2rem;
            list-style: none;
        }

        .nav-links a {
            color: #1a202c;
            text-decoration: none;
            font-weight: 600;
            transition: color 0.3s;
        }

        .nav-links a:hover {
            color: #4F46E5;
        }

        .hamburger {
            display: none;
            flex-direction: column;
            gap: 4px;
            background: none;
            border: none;
            cursor: pointer;
            padding: 0.5rem;
        }

        .hamburger span {
            width: 24px;
            height: 3px;
            background: #0f172a;
            border-radius: 2px;
            transition: all 0.3s;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }

        .hero {
            background: linear-gradient(135deg, #F7FAFC 0%, #EDF2F7 100%);
            padding: 5rem 0;
            text-align: center;
        }

        .hero h1 {
            font-size: 3rem;
            font-weight: 800;
            color: #0f172a;
            margin-bottom: 1rem;
        }

        .hero p {
            font-size: 1.25rem;
            color: #1a202c;
            max-width: 600px;
            margin: 0 auto;
        }

        .section {
            padding: 4rem 0;
        }

        .section-title {
            font-size: 2.5rem;
            font-weight: 800;
            text-align: center;
            margin-bottom: 3rem;
            color: #0f172a;
        }

        .about-content {
            max-width: 800px;
            margin: 0 auto;
            font-size: 1.125rem;
            color: #1a202c;
            line-height: 1.8;
            text-align: center;
        }

        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
        }

        .service-card {
            background: #FFFFFF;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
            transition: all 0.3s;
            text-align: center;
        }

        .service-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
        }

        .service-icon {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #4F46E5, #3730A3);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
        }

        .service-number {
            color: white;
            font-size: 1.5rem;
            font-weight: 800;
        }

        .service-card h3 {
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
            color: #0f172a;
        }

        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }

        .product-item {
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
            transition: all 0.3s;
        }

        .product-item:hover {
            transform: scale(1.05);
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
        }

        .product-item img {
            width: 100%;
            height: 300px;
            object-fit: cover;
        }

        .contact-section {
            background: #F7FAFC;
            padding: 4rem 0;
        }

        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
            max-width: 900px;
            margin: 0 auto;
        }

        .contact-item {
            background: #FFFFFF;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            transition: all 0.3s;
        }

        .contact-item:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
        }

        .contact-icon {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #4F46E5, #3730A3);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1rem;
        }

        .contact-icon svg {
            width: 28px;
            height: 28px;
            stroke: white;
            fill: none;
            stroke-width: 2;
        }

        .contact-item h3 {
            font-size: 1.125rem;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 0.5rem;
        }

        .contact-item p,
        .contact-item a {
            color: #1a202c;
            text-decoration: none;
            font-size: 0.95rem;
        }

        .contact-item a:hover {
            color: #4F46E5;
        }

        .whatsapp-btn {
            background: linear-gradient(135deg, #4F46E5, #3730A3);
            color: white;
            padding: 1rem 2.5rem;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 700;
            font-size: 1.125rem;
            display: inline-flex;
            align-items: center;
            gap: 0.75rem;
            margin-top: 2rem;
            transition: all 0.3s;
            box-shadow: 0 8px 20px rgba(79, 70, 229, 0.3);
        }

        .whatsapp-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 28px rgba(79, 70, 229, 0.4);
        }

        .social-links {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
            margin-top: 2rem;
        }

        .social-link {
            width: 50px;
            height: 50px;
            background: #FFFFFF;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #4F46E5;
            text-decoration: none;
            transition: all 0.3s;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .social-link:hover {
            background: linear-gradient(135deg, #4F46E5, #3730A3);
            color: white;
            transform: translateY(-4px);
        }

        .footer {
            background: #0f172a;
            color: white;
            text-align: center;
            padding: 2rem 0;
        }

        @media (max-width: 768px) {
            .nav-links {
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                background: #FFFFFF;
                flex-direction: column;
                padding: 2rem;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                transform: translateX(-100%);
                transition: transform 0.3s;
            }

            .nav-links.active {
                transform: translateX(0);
            }

            .hamburger {
                display: flex;
            }

            .hero h1 {
                font-size: 2rem;
            }

            .section-title {
                font-size: 2rem;
            }

            .services-grid,
            .products-grid {
                grid-template-columns: 1fr;
            }

            .contact-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <div class="nav-content">
                <div class="logo-section">
                    ${logo ? `<img src="${logo}" alt="${businessName}" class="logo-img">` : ''}
                    <span class="business-name">${businessName}</span>
                </div>
                <button class="hamburger" onclick="toggleMenu()">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <ul class="nav-links" id="navLinks">
                    <li><a href="#home" onclick="closeMenu()">Home</a></li>
                    <li><a href="#about" onclick="closeMenu()">About</a></li>
                    <li><a href="#services" onclick="closeMenu()">Services</a></li>
                    ${productImages.length > 0 ? '<li><a href="#products" onclick="closeMenu()">Products</a></li>' : ''}
                    <li><a href="#contact" onclick="closeMenu()">Contact</a></li>
                </ul>
            </div>
        </div>
    </nav>

    <section class="hero" id="home">
        <div class="container">
            <h1>${businessName}</h1>
            <p>${businessDescription}</p>
        </div>
    </section>

    <section class="section" id="about">
        <div class="container">
            <h2 class="section-title">About Us</h2>
            <div class="about-content">
                <p>${aboutDescription}</p>
            </div>
        </div>
    </section>

    <section class="section" id="services" style="background: #F7FAFC;">
        <div class="container">
            <h2 class="section-title">Our Services</h2>
            <div class="services-grid">
                ${services.map((service, index) => `
                    <div class="service-card">
                        <div class="service-icon">
                            <span class="service-number">${index + 1}</span>
                        </div>
                        <h3>${service}</h3>
                    </div>
                `).join('')}
            </div>
        </div>
    </section>

    ${productImages.length > 0 ? `
    <section class="section" id="products">
        <div class="container">
            <h2 class="section-title">Our Products</h2>
            <div class="products-grid">
                ${productImages.map((img, index) => `
                    <div class="product-item">
                        <img src="${img}" alt="Product ${index + 1}">
                    </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}

    <section class="contact-section" id="contact">
        <div class="container">
            <h2 class="section-title">Get In Touch</h2>
            <div class="contact-grid">
                <div class="contact-item">
                    <div class="contact-icon">
                        <svg viewBox="0 0 24 24">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                    </div>
                    <h3>Phone</h3>
                    <a href="tel:${phoneNumber}">${phoneNumber}</a>
                </div>

                <div class="contact-item">
                    <div class="contact-icon">
                        <svg viewBox="0 0 24 24">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                    </div>
                    <h3>WhatsApp</h3>
                    <a href="https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}" target="_blank">${whatsappNumber}</a>
                </div>

                <div class="contact-item">
                    <div class="contact-icon">
                        <svg viewBox="0 0 24 24">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                    </div>
                    <h3>Location</h3>
                    <p>${businessLocation}</p>
                </div>
            </div>

            <div style="text-align: center;">
                <a href="https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(businessName)}" class="whatsapp-btn" target="_blank">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    Chat on WhatsApp
                </a>
            </div>

            ${Object.keys(socialMedia).length > 0 ? `
            <div class="social-links">
                ${socialMedia.facebook ? `
                <a href="${socialMedia.facebook}" target="_blank" class="social-link">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                </a>
                ` : ''}
                ${socialMedia.instagram ? `
                <a href="${socialMedia.instagram}" target="_blank" class="social-link">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                    </svg>
                </a>
                ` : ''}
                ${socialMedia.twitter ? `
                <a href="${socialMedia.twitter}" target="_blank" class="social-link">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                </a>
                ` : ''}
                ${socialMedia.linkedin ? `
                <a href="${socialMedia.linkedin}" target="_blank" class="social-link">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                </a>
                ` : ''}
            </div>
            ` : ''}
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; ${new Date().getFullYear()} ${businessName}. All rights reserved.</p>
        </div>
    </footer>

    <script>
        function toggleMenu() {
            const navLinks = document.getElementById('navLinks');
            const hamburger = document.querySelector('.hamburger');
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        }

        function closeMenu() {
            const navLinks = document.getElementById('navLinks');
            const hamburger = document.querySelector('.hamburger');
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    </script>
</body>
</html>`;

    const previewContainer = document.getElementById('previewContainer');
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.height = '600px';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '8px';
    
    previewContainer.innerHTML = '';
    previewContainer.appendChild(iframe);
    
    iframe.contentDocument.open();
    iframe.contentDocument.write(generatedWebsiteHTML);
    iframe.contentDocument.close();
}

downloadBtn.addEventListener('click', () => {
    const blob = new Blob([generatedWebsiteHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${businessData.businessName.replace(/\s+/g, '-').toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

installBtn.addEventListener('click', () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
            }
            deferredPrompt = null;
        });
    }
});