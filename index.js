// 1
let a = document.querySelectorAll('.item');
console.log(`У списку ${a.length} категорії`);
for (let element of a) {
    let title = element.querySelector('h2');
    let list = element.querySelector('ul');
    let item = list.querySelectorAll('li');
    console.log(`Категорія:${title.textContent} , Кількість елементів:${item.length}`)
}


// 2
const ingredients = [
 'Картопля',
 'Гриби',
 'Часник',
 'Помідори',
 'Зелень',
 'Приправи',
];

let box = document.createDocumentFragment();
for (let element of ingredients) {
    let li = document.createElement('li');
    li.textContent = element;
    box.append(li);
}
let list = document.querySelector('#ingredients');
list.append(box);



// 3
const images = [
 {
  url:
   'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'White and Black Long Fur Cat',
 },
 {
  url:
   'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
 },
 {
  url:
   'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Group of Horses Running',
 },
];
let listImg = document.querySelector('#gallery');
let makeList = images.map(element => {
    return `<li><img src='${element.url}' alt = '${element.alt}'  width='400'></img></li>`;
})


listImg.insertAdjacentHTML('afterbegin', makeList);


let value = document.querySelector('#value');
let btnMin = document.querySelector('button[data-action="decrement"]');
let btnAdd = document.querySelector('button[data-action="increment"]');
let total = 0;
function add() {
    total += 1;
    value.textContent = total;
}
function min() {
    total -= 1;
    value.textContent = total;
}
btnAdd.addEventListener('click', add);
btnMin.addEventListener('click', min);