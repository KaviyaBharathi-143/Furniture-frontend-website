// Dynamic Furniture Store page content creation

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // -- Navbar --
  const navbar = document.createElement('div');
  navbar.className = 'navbar';

  const links = [
    { href: 'furniture.html', text: 'FurniHome', isLogo: true },
    { href: 'products.html', text: 'Products' },
    { href: 'about.html', text: 'About' },
    { href: 'contact.html', text: 'Contact' },
  ];

  links.forEach(link => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.text;
    if (link.isLogo) a.className = 'logo';
    navbar.appendChild(a);
  });

  body.appendChild(navbar);

  // -- Main Container --
  const container = document.createElement('div');
  container.className = 'container';

  // Page heading
  const h2 = document.createElement('h2');
  h2.textContent = 'Our Featured Furniture';
  container.appendChild(h2);

  // Products container
  const productsDiv = document.createElement('div');
  productsDiv.className = 'products';

  // Products data
  const products = [
    {
      imgSrc: 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&w=600&h=400&fit=crop',
      altText: 'Modern Sofa',
      title: 'Modern Sofa',
      description: 'A comfortable and stylish sofa, perfect for living rooms.',
      price: '₹25,999',
    },
    {
      imgSrc: 'image/kavim1.jpg', // Updated path relative, no absolute local path
      altText: 'Wooden Dining Table',
      title: 'Wooden Dining Table',
      description: 'Solid wood, seats six. Adds elegance to your dining area.',
      price: '₹48,500',
    },
    {
      imgSrc: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&w=600&h=400&fit=crop',
      altText: 'Accent Chair',
      title: 'Accent Chair',
      description: 'Upholstered comfort with a modern look. Available in 5 colors.',
      price: '₹17,200',
    },
    {
      imgSrc: 'image/img7.webp',
      altText: 'Velvet Living Room Furniture',
      title: 'Velvet Living Room Furniture',
      description: 'Upholstered comfort with a modern look. Available in 5 colors.',
      price: '₹90,500',
    },
    {
      imgSrc: 'image/img4.jpg',
      altText: 'Modern Sofa',
      title: 'Modern Sofa',
      description: 'A comfortable and stylish sofa, perfect for living rooms.',
      price: '₹14,999',
    },
    {
      imgSrc: 'image/img6.jpg',
      altText: 'Wooden Dining Table',
      title: 'Wooden Dining Table',
      description: 'Solid wood, seats six. Adds elegance to your dining area.',
      price: '₹38,500',
    },
    {
      imgSrc: 'image/kavim3.jpg',
      altText: 'Velvet Living Room Furniture',
      title: 'Velvet Living Room Furniture',
      description: 'Upholstered comfort with a modern look. Available in 5 colors.',
      price: '₹1,00,200',
    },
    {
      imgSrc: 'image/img8.avif',
      altText: 'Wooden door',
      title: 'Wooden door',
      description: 'Used mainly for main/exterior doors and typically finished with a melamine polish.',
      price: '₹20,500',
    },
  ];

  // Function to create product card
  function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const img = document.createElement('img');
    img.src = product.imgSrc;
    img.alt = product.altText;
    card.appendChild(img);

    const infoDiv = document.createElement('div');
    infoDiv.className = 'product-info';

    const titleDiv = document.createElement('div');
    titleDiv.className = 'product-title';
    titleDiv.textContent = product.title;

    const descDiv = document.createElement('div');
    descDiv.className = 'product-desc';
    descDiv.textContent = product.description;

    const priceDiv = document.createElement('div');
    priceDiv.className = 'product-price';
    priceDiv.textContent = product.price;

    infoDiv.appendChild(titleDiv);
    infoDiv.appendChild(descDiv);
    infoDiv.appendChild(priceDiv);

    card.appendChild(infoDiv);

    return card;
  }

  // Append product cards
  products.forEach(product => {
    const card = createProductCard(product);
    productsDiv.appendChild(card);
  });

  container.appendChild(productsDiv);
  body.appendChild(container);

  // View More button container
  const viewMoreContainer = document.createElement('div');
  viewMoreContainer.className = 'view-more-container';

  const viewMoreBtn = document.createElement('button');
  viewMoreBtn.className = 'view-more-btn';
  viewMoreBtn.textContent = 'View More';

  // Optional: You can add logic here for expanding more products or feedback, currently just dummy
  viewMoreBtn.addEventListener('click', () => {
    alert('More products will be loaded soon!');
  });

  viewMoreContainer.appendChild(viewMoreBtn);
  body.appendChild(viewMoreContainer);

  // Footer
  const footer = document.createElement('footer');
  footer.className = 'bg-dark text-white text-center py-4';

  const footerContainer = document.createElement('div');
  footerContainer.className = 'container';

  const footerPara = document.createElement('p');
  footerPara.innerHTML = '&copy; 2025 FurniHome. All rights reserved.';

  footerContainer.appendChild(footerPara);
  footer.appendChild(footerContainer);
  body.appendChild(footer);
});
