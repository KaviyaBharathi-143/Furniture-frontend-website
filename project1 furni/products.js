// Dynamically generate Elegant Wooden Furniture page content

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Data for products
  const products = [
    {
      imgSrc: 'image/furni1.jpg',
      altText: 'Elegant Wooden Chair',
      title: 'Classic Wooden Armchair',
      price: '₹19,999',
      description:
        'Experience pure comfort and timeless style with our <b>Classic Wooden Armchair</b>, hand-crafted from sustainable oak and finished with organic natural oils for a smooth, warm touch.',
      features: [
        'Premium, eco-friendly solid oak wood',
        'Comfort curved seat & backrest',
        'Durable, easy-to-clean finish',
        'Minimalist Scandinavian design',
        'Perfect for living or reading spaces',
      ],
    },
    {
      imgSrc: 'image/img 3.jpg',
      altText: 'Modern Wooden Coffee Table',
      title: 'Modern Wooden Coffee Table',
      price: '₹14,999',
      description:
        'Elevate your living space with this <b>Modern Wooden Coffee Table</b>, crafted from solid walnut and finished in a matte oil for a contemporary yet natural look.',
      features: [
        'Sustainably sourced American walnut',
        'Sleek, minimalist silhouette',
        'Easy assembly, sturdy construction',
        'Scratch-resistant finish',
        'Spacious lower shelf for storage',
      ],
    },
    {
      imgSrc: 'image/kavim2.webp',
      altText: 'Rustic Wooden Bookshelf',
      title: 'Rustic Wooden Bookshelf',
      price: '₹43,999',
      description:
        'Organize in style with our <b>Rustic Wooden Bookshelf</b>, built from reclaimed pine for unique character and lasting durability.',
      features: [
        'Handmade from reclaimed pine wood',
        'Natural rustic finish',
        'Five roomy shelves for books and decor',
        'Sturdy metal frame for support',
        'Eco-friendly and sustainable',
      ],
    },
    {
      imgSrc: 'image/img5.jpg',
      altText: 'Scandinavian Dining Table',
      title: 'Scandinavian Dining Table',
      price: '₹28,999',
      description:
        'Host in elegance with this <b>Scandinavian Dining Table</b>, blending clean lines and warm beech wood for a welcoming dining experience.',
      features: [
        'Premium solid beech wood',
        'Seats 6 comfortably',
        'Matte, scratch-resistant finish',
        'Contemporary Nordic design',
        'Expertly crafted for stability',
      ],
    },
  ];

  // Helper: create product card element
  function createProduct(product) {
    const container = document.createElement('div');
    container.className = 'container1';

    const productHeader = document.createElement('div');
    productHeader.className = 'product-header';

    const img = document.createElement('img');
    img.className = 'product-image';
    img.src = product.imgSrc;
    img.alt = product.altText;

    const details = document.createElement('div');
    details.className = 'product-details';

    const h1 = document.createElement('h1');
    h1.textContent = product.title;

    const priceDiv = document.createElement('div');
    priceDiv.className = 'price';
    priceDiv.textContent = product.price;

    const btn = document.createElement('a');
    btn.className = 'btn';
    btn.href = '#';
    btn.textContent = 'Add to Cart';

    const description = document.createElement('div');
    description.className = 'description';
    description.innerHTML = product.description;

    const ul = document.createElement('ul');
    ul.className = 'features';
    product.features.forEach(feature => {
      const li = document.createElement('li');
      li.textContent = feature;
      ul.appendChild(li);
    });

    details.appendChild(h1);
    details.appendChild(priceDiv);
    details.appendChild(btn);
    details.appendChild(description);
    details.appendChild(ul);

    productHeader.appendChild(img);
    productHeader.appendChild(details);
    container.appendChild(productHeader);

    return container;
  }

  // Append all products to body
  products.forEach(product => {
    const productElem = createProduct(product);
    body.appendChild(productElem);
  });

  // Footer
  const footer = document.createElement('footer');
  footer.className = 'bg-dark text-white text-center py-4';

  const footerContainer = document.createElement('div');
  footerContainer.className = 'container';

  const footerText = document.createElement('p');
  footerText.innerHTML = '&copy; 2025 FurniHome. All rights reserved.';

  footerContainer.appendChild(footerText);
  footer.appendChild(footerContainer);
  body.appendChild(footer);
});
