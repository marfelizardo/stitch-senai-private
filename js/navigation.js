(function () {
  const path = window.location.pathname;

  // Header "Anunciar Equipamento" buttons -> Sell Gear page
  const btnAnunciar = document.getElementById('btn-anunciar');
  if (btnAnunciar) {
    btnAnunciar.addEventListener('click', () => {
      window.location.href = '../sell-gear/StageGearSellGear.html';
    });
  }

  document.querySelectorAll('header button').forEach((btn) => {
    const label = (btn.textContent || '').trim();
    if (label.includes('Anunciar Equipamento') && btn.id !== 'btn-anunciar') {
      btn.addEventListener('click', () => {
        window.location.href = '../sell-gear/StageGearSellGear.html';
      });
    }
  });

  // Header Cart button -> Shopping Cart page (except when already on Shopping Cart)
  const btnCart = document.getElementById('btn-cart');
  if (btnCart && !path.includes('StageGearShoppingCart.html')) {
    btnCart.addEventListener('click', () => {
      window.location.href = '../shopping-cart/StageGearShoppingCart.html';
    });
  }

  // Shopping Cart "Finalizar Compra" button -> Checkout page
  const btnCheckout = document.getElementById('btn-checkout');
  if (btnCheckout) {
    btnCheckout.addEventListener('click', () => {
      window.location.href = '../checkout/StageGearCheckout.html';
    });
  }
})();
