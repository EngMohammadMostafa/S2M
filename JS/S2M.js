// Language Switcher
const enBtn = document.getElementById('en-btn');
const arBtn = document.getElementById('ar-btn');

enBtn.addEventListener('click', () => {
    enBtn.classList.add('active');
    arBtn.classList.remove('active');
    document.body.dir = 'ltr';
    // Add more language switching logic here
});

arBtn.addEventListener('click', () => {
    arBtn.classList.add('active');
    enBtn.classList.remove('active');
    document.body.dir = 'rtl';
    // Add more language switching logic here
});

// Search Bar (basic interaction)
document.querySelector('.search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const query = document.getElementById('search-input').value;
    alert('Search for: ' + query);
});
