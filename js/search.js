const SearchController = (() => {
  const input = document.getElementById('globalSearch');
  const suggestions = document.getElementById('searchSuggestions');

  function buildSuggestion(item) {
    const suggestion = document.createElement('a');
    suggestion.className = 'search-suggestion';
    suggestion.href = item.url;
    suggestion.textContent = item.label;
    suggestion.addEventListener('click', (event) => {
      event.preventDefault();
      window.location.href = item.url;
    });
    return suggestion;
  }

  function getPageSuggestions(query) {
    const pages = [
      { label: 'Home', url: 'index.html' },
      { label: 'About Us', url: 'about.html' },
      { label: 'Products', url: 'product.html' },
      { label: 'Cart', url: 'cart.html' },
      { label: 'Contact', url: 'contact.html' }
    ];
    if (!query) return pages;
    return pages.filter((page) => page.label.toLowerCase().includes(query.toLowerCase()));
  }

  function updateSuggestions(query) {
    if (!suggestions) return;
    suggestions.innerHTML = '';
    const products = ProductStore.searchProducts(query).slice(0, 6);
    if (products.length === 0) {
      suggestions.innerHTML = `<p>No product results found.</p>`;
      return;
    }
    products.forEach((product) => {
      const label = `${product.name} · ${product.price}`;
      const item = buildSuggestion({ label, url: `product.html?id=${product.id}` });
      suggestions.appendChild(item);
    });
    const pageMatches = getPageSuggestions(query);
    if (pageMatches.length) {
      pageMatches.forEach((page) => suggestions.appendChild(buildSuggestion(page)));
    }
  }

  function updateSearch(query) {
    updateSuggestions(query);
    if (window.FilterController) {
      FilterController.updateSearch(query);
    }
  }

  return {
    init() {
      if (!input) return;
      input.addEventListener('input', (event) => updateSearch(event.target.value.trim()));
      updateSuggestions('');
    },
    updateSearch
  };
})();

window.SearchController = SearchController;

window.addEventListener('DOMContentLoaded', () => SearchController.init());
