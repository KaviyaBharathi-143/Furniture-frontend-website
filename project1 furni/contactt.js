// Dynamically generate the Contact page content

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Create container div
  const container = document.createElement('div');
  container.className = 'contact-container';

  // Title
  const title = document.createElement('div');
  title.className = 'contact-title';
  title.textContent = 'Contact Us';
  container.appendChild(title);

  // Contact details
  const details = document.createElement('div');
  details.className = 'contact-details';

  const addressLines = [
    { tag: 'div', text: 'FurniHome Store', bold: true },
    { tag: 'div', text: '123 Maple Avenue, Bengaluru, Karnataka 560001' },
    { tag: 'div', text: 'Email: info@furnihome.com' },
    { tag: 'div', text: 'Phone: +91 98765 43210' },
    { tag: 'div', text: 'Hours: Mon-Sat, 10AM - 8PM' }
  ];

  addressLines.forEach(line => {
    const el = document.createElement(line.tag);
    if (line.bold) {
      const strong = document.createElement('b');
      strong.textContent = line.text;
      el.appendChild(strong);
    } else {
      el.textContent = line.text;
    }
    details.appendChild(el);
  });

  container.appendChild(details);

  // Form
  const form = document.createElement('form');
  form.className = 'contact-form';

  // Helper function to create label and input
  function createInput(labelText, type, id, name, required = false) {
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = labelText;

    let input;
    if (type === 'textarea') {
      input = document.createElement('textarea');
      input.rows = 4;
    } else {
      input = document.createElement('input');
      input.type = type;
    }
    input.id = id;
    input.name = name;
    if (required) input.required = true;

    form.appendChild(label);
    form.appendChild(input);
  }

  createInput('Your Name', 'text', 'name', 'name', true);
  createInput('Your Email', 'email', 'email', 'email', true);
  createInput('Subject', 'text', 'subject', 'subject', false);
  createInput('Message', 'textarea', 'message', 'message', true);

  // Submit button with corrected spelling
  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.textContent = 'Submit';
  form.appendChild(submitBtn);

  container.appendChild(form);

  body.appendChild(container);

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
