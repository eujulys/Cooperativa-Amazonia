const productModal = document.getElementById('productModal');

productModal.addEventListener('show.bs.modal', function (event) {
  
  const button = event.relatedTarget;
  
  const productName = button.getAttribute('data-name');
  const productPrice = button.getAttribute('data-price');
  const productImg = button.getAttribute('data-img');
  const productDesc = button.getAttribute('data-desc');
  
  const modalTitle = productModal.querySelector('.modal-title');
  const modalImg = productModal.querySelector('#modalProductImg');
  const modalDesc = productModal.querySelector('#modalProductDesc');
  const modalPrice = productModal.querySelector('#modalProductPrice');

  modalTitle.textContent = productName;
  modalImg.src = productImg;
  modalDesc.textContent = productDesc;
  modalPrice.textContent = productPrice;
});