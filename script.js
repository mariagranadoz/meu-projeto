


document.getElementById('showGallery').addEventListener('click', function(){
document.querySelector('#gallery').scrollIntoView({behavior:'smooth'});
});



const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');
document.querySelectorAll('.open-img').forEach(btn => {
btn.addEventListener('click', (e) => {
const card = e.target.closest('.card');
const img = card.querySelector('img').cloneNode(true);
modalBody.innerHTML = '';
modalBody.appendChild(img);
modalTitle.textContent = card.querySelector('h3').textContent;
modal.classList.add('open');
});
});


document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });



const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
document.body.classList.toggle('dark');
if (document.body.classList.contains('dark')) {
document.body.style.background = 'linear-gradient(180deg,#0f172a,#0b1220)';
document.body.style.color = '#e6eef8';
} else {
document.body.style.background = 'linear-gradient(180deg,#f8fafc,#eef2ff)';
document.body.style.color = '#0f172a';
}
});



document.getElementById('downloadBtn').addEventListener('click', () => {
const html = '<!doctype html>\n' + document.documentElement.outerHTML;
const blob = new Blob([html], {type: 'text/html'});
const a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = 'site-exemplo.html';
a.click();
URL.revokeObjectURL(a.href);
});