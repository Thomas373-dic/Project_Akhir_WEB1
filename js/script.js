function toggleDropdown(event) {
  event.preventDefault();
  dropdown.classList.toggle('hidden');
}

window.addEventListener('click', function(e) {
  if (!e.target.closest('.relative' )) {
    dropdown.classList.add('hidden');
  }
});