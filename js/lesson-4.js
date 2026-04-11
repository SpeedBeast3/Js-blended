// 1 - отримай body елемент і виведи його в консоль;
// 2 - отримай елемент id="title" і виведи його в консоль;
// 3 - отримай елемент class="list" і виведи його в консоль;
// 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;
// 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;
// 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;
// 9 - для кожного елмента h3 додай class="active", який змінить колір заголовка на червоний колір
// 10 - знайти елемент li який має атрибут data-topic з значенням "navigation" і виведи його в консоль;
// 11 - додай для знайденого елемента data-topic="navigation" атрибут style і зроби його backgroundColor жовтим
// 12 - у елемента data-topic="navigation" знайди елемент р і зміни його текст на "Я змінив тут текст!".
// 13 - створи const currentTopic = "manipulation"; після цього знайди елемент у якогоо атрибут data-topic має значення, яке зберігається у змінній currentTopic і виведи його в консоль;
// 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;
// 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;
// 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"
// 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"
// 18 - додай новий елемент списку у кінець списка, його заголовок це - "Властивість innerHTML" а опис (р) - "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу". тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку
// 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()
// 20 - очисти список


const body = document.querySelector("body");
console.log(body);



const title = document.querySelector("#title");
console.log(title);

const list = document.querySelector(".list")

const dataTopic = document.querySelectorAll("[data-topic]");
console.log(dataTopic);


const subTitle = document.querySelectorAll("h3");
console.log(subTitle);

subTitle.forEach(item => item.classList.add("active"))

const navTopic = document.querySelector('li[data-topic = "navigation"]')
console.log(navTopic);

navTopic.style.backgroundColor = "yellow";
navTopic.textContent = "Я змінив тут текст";

const currentTopic = "manipulation";

const currentElement = document.querySelector(`[data-topic="${currentTopic}"]`);

console.log(currentElement);

currentElement.style.backgroundColor = "lightblue";

const findCompleted = document.querySelector(".completed");
console.log(findCompleted);

findCompleted.parentNode.remove()

const newElemest = document.createElement("p");
newElemest.textContent = "Об'єктна модель документа (Document Object Model)";

title.after(newElemest);

// const newList = document.createElement('li');
// const newH3 = document.createElement('h3')
// newH3.textContent = "Властивість innerHtml"
// const newP = document.createElement('p');
// newP.textContent = "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу."
// newList.append(newH3, newP);
// document.querySelector('.list').append(newList);

const markup = `<li><h3>"Властивість innerHtml"</h3>
<p>"Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу."
</p></li>`;

document.querySelector('.list').insertAdjacentHTML('beforeend', markup);

list.innerHTML = "";



const arr = [];
const container = document.querySelector('.number-container');
const randomNumber = () => Math.floor(Math.random() * 100) + 1;

for(let i = 0; i < 100; i++){
    const el = document.createElement('div');
   el.classList.add('number')
    const number = randomNumber();
  el.textContent =  number;

  if(number % 2 === 0){
el.classList.add('even')
  } else{
    el.classList.add('odd')
  }

  arr.push(el);
}

container.append(...arr)


const form = document.querySelector('.js-contact-form')
const span = document.querySelector('.js-username-output')
// const input1 = document.querySelector('.js-username-input')
// form.addEventListener('input', handleInput);

// function handleInput(event) {
//   const form = event.currentTarget;
//   const input = form.elements.userName;
//   const value = input.value;
//   if(value.length >= 6){
//     input.classList.add("success");
//     input.classList.remove("error");
//   } else{
//   input.classList.add("error");
//     input.classList.remove("success")
//   }
// }


// input1.addEventListener('focus', handleFocus);

// function handleFocus(event){
//   // const form = event.currentTarget;
//   // const input = form.elements.userName;
//   const value = input1.value;

//   if(value.length === 0){
// input1.style.outline = "3px solid red"
//   } else{
//     input1.style.outline = "3px solid green"
//   }
// }



form.addEventListener('submit', handleSubmit);
form.addEventListener("input", handleInput);
function handleSubmit(event){
  event.preventDefault();


  const {userName, accept } = event.currentTarget.elements;
  if(userName.value.trim() === "" || accept.checked === false){
    alert("Anonymous")
    return;
  }

  console.log({username: userName.value.trim()});
  span.textContent = "Anonymos";
  event.currentTarget.reset();
}


function handleInput (event) {
   const input = event.currentTarget.elements.userName;
   if(input.value.trim() === ""){
    span.textContent = "Anonymos";
   } else{
    span.textContent = input.value.trim();
   }
}




const box = document.querySelector(".box");
const btnDecrease = document.querySelector(".js-decrease");
const btnIncrease = document.querySelector(".js-increase");

let size = 100;

// Збільшити
btnIncrease.addEventListener("click", () => {
  size += 20;
  box.style.width = size + "px";
  box.style.height = size + "px";
});

// Зменшити
btnDecrease.addEventListener("click", () => {
  size -= 20;

  // щоб не зменшувався до від'ємних значень
  if (size < 20) size = 20;

  box.style.width = size + "px";
  box.style.height = size + "px";
});

