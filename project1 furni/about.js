// Dynamically generate the furniture website content

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Create main title
  const mainTitle = document.createElement('h1');
  mainTitle.className = 'main-title';
  mainTitle.textContent = 'Furnihome Collection';
  body.appendChild(mainTitle);

  // Data for the sections describing furniture types and features
  const sections = [
    {
      title: 'Seating:',
      content: 'Chairs, sofas, stools, benches, and recliners are designed for sitting and relaxing.'
    },
    {
      title: 'Sleeping:',
      content: 'Beds, including platform beds, bunk beds, and waterbeds, provide spaces for sleeping.'
    },
    {
      title: 'Tables:',
      content: 'Dining tables, coffee tables, side tables, and desks are used for various purposes, including eating, working, and placing objects.'
    },
    {
      title: 'Storage:',
      content: 'Dressers, cabinets, shelves, and wardrobes provide storage solutions for clothing, books, and other items.'
    },
    {
      title: 'Other:',
      content: 'Desks, nightstands, ottomans, and entertainment centers are also common types of furniture.'
    },
    {
      title: 'Materials:',
      content: `Wood:<br>A traditional material for furniture, offering durability and a classic aesthetic.<br>
Metal:<br>Used for legs, frames, and decorative elements, often found in modern and industrial designs.<br>
Plastic:<br>Lightweight and versatile, plastic is often used for outdoor furniture and modern designs.<br>
Glass:<br>Glass is used for tabletops and decorative elements, offering a sleek and modern look.<br><br>`
    },
    {
      title: 'Ergonomics:',
      content: 'Focus on comfort and support for the body, especially in chairs and beds.'
    },
    {
      title: 'Sustainability:',
      content: 'Using eco-friendly materials and production processes.'
    },
    {
      title: 'Smart furniture:',
      content: 'Integrating technology into furniture, such as charging stations and smart home controls.'
    },
    {
      title: 'Customization:',
      content: 'Offering a wide range of options to personalize furniture to individual preferences.'
    },
  ];

  // Add the sections
  sections.forEach(sec => {
    const h2 = document.createElement('h2');
    h2.textContent = sec.title;
    body.appendChild(h2);

    const p = document.createElement('p');
    p.innerHTML = sec.content;
    body.appendChild(p);
  });

  // Create catalog container
  const catalog = document.createElement('div');
  catalog.className = 'catalog';
  body.appendChild(catalog);

  // Product 1
  const container1 = document.createElement('div');
  container1.className = 'container1';

  const productHeader = document.createElement('div');
  productHeader.className = 'product-header';

  // Product Image - Note: Use relative path or URL for images in production, local absolute paths won't work on servers
  const productImg = document.createElement('img');
  productImg.className = 'product-image';
  productImg.src = 'image/kavim.jpg'; // Adjust path as needed
  productImg.alt = 'Elegant Wooden Chair';

  productHeader.appendChild(productImg);

  const productDetails = document.createElement('div');
  productDetails.className = 'product-details';

  const productTitle = document.createElement('h1');
  productTitle.textContent = 'Classic Wooden Armchair';

  const price = document.createElement('div');
  price.className = 'price';
  price.textContent = '₹14,199';

  const addToCartBtn = document.createElement('a');
  addToCartBtn.className = 'btn';
  addToCartBtn.href = '#';
  addToCartBtn.textContent = 'Add to Cart';

  const description = document.createElement('div');
  description.className = 'description';
  description.innerHTML = `Experience pure comfort and timeless style with our <b>Classic Wooden Armchair</b>, hand-crafted from sustainable oak and finished with organic natural oils for a smooth, warm touch.`;

  const featuresUl = document.createElement('ul');
  featuresUl.className = 'features';
  const features = [
    'Premium, eco-friendly solid oak wood',
    'Comfort curved seat & backrest',
    'Durable, easy-to-clean finish',
    'Minimalist Scandinavian design',
  ];
  features.forEach(feature => {
    const li = document.createElement('li');
    li.textContent = feature;
    featuresUl.appendChild(li);
  });

  productDetails.appendChild(productTitle);
  productDetails.appendChild(price);
  productDetails.appendChild(addToCartBtn);
  productDetails.appendChild(description);
  productDetails.appendChild(featuresUl);

  productHeader.appendChild(productDetails);
  container1.appendChild(productHeader);
  catalog.appendChild(container1);

  // Create item containers with "View More"
  const itemsData = [
    {
      title: 'Wooden Window',
      brief: 'Elegant and traditional wooden windows perfect for natural ventilation and classic aesthetics.',
      more: 'Crafted from premium teak or Sheesham wood, these windows provide durability and charm to any room or façade.',
      colClass: 'col1',
    },
    {
      title: 'Study Table',
      brief: 'Solid wood study tables built for productivity and timeless style.',
      more: 'Ergonomically designed for daily use, with smart storage options, made from Sheesham or engineered wood to suit all decors.',
      colClass: 'col2',
    },
    {
      title: 'Wooden Doors',
      brief: 'Sturdy and stylish wooden doors for entrances and interiors.',
      more: 'Choose from carved, panel, or flush wooden doors, custom made with anti-termite treatments and luxurious finishes.',
      colClass: 'col1',
    },
    {
      title: 'Wooden Vessels',
      brief: 'Handcrafted wooden vessels: decor, bowls, and vessels for traditional kitchens or modern homes.',
      more: 'Each vessel is made by artisans, with smooth surfaces and food-safe finishes, bringing rustic beauty to your table.',
      colClass: 'col2',
    },
  ];

  // Wrapper div for items
  const wrapperDiv = document.createElement('div');
  wrapperDiv.className = 'container';

  // Two rows, each with two items
  for (let i = 0; i < 2; i++) {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'row align-items-' + (i === 0 ? 'start' : 'end');

    // two items per row
    for (let j = 0; j < 2; j++) {
      const index = i * 2 + j;
      const item = itemsData[index];

      const colDiv = document.createElement('div');
      colDiv.className = item.colClass;

      const itemContainer = document.createElement('div');
      itemContainer.className = 'item-container';

      const h3 = document.createElement('h3');
      h3.textContent = item.title;

      const p = document.createElement('p');
      p.innerHTML = item.brief + ' ';

      const moreSpan = document.createElement('span');
      moreSpan.className = 'more-content';
      moreSpan.textContent = item.more;

      p.appendChild(moreSpan);

      const btn = document.createElement('button');
      btn.className = 'view-more-btn';
      btn.textContent = 'View More';
      btn.addEventListener('click', function() {
        const isVisible = moreSpan.style.display === 'inline';
        moreSpan.style.display = isVisible ? 'none' : 'inline';
        btn.textContent = isVisible ? 'View More' : 'View Less';
      });

      p.appendChild(btn);

      itemContainer.appendChild(h3);
      itemContainer.appendChild(p);

      colDiv.appendChild(itemContainer);
      rowDiv.appendChild(colDiv);
    }
    wrapperDiv.appendChild(rowDiv);
  }

  body.appendChild(wrapperDiv);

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
