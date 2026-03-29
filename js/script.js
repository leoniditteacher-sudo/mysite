const title = document.querySelector('h1');
console.log(title.textContent);

const nastia = document.getElementById('nastia');
console.log(nastia.textContent);

document.querySelector('h1').textContent = 'Моє перше JS!';

document.querySelector('.olga').style.color = 'red';

document.getElementById('nastia').style.fontWeight = 'bold';

document.querySelector('.status.active').style.display = 'none';

const btn = document.getElementById('myBtn');
const result = document.getElementById('result');

btn.addEventListener('click', function() {
  result.textContent = 'Привіт від JavaScript!';
  result.style.color = 'green';
  btn.textContent = 'Натиснуто ✓';
});