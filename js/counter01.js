
// Действия: найти на странице кнопку "-", 
// найти на странице кнопку "+", 
// отследить действия (клики) по этим кнопкам. 
// После кликов найти блок в котором находится цифра "1" - затем увеличить или уменьшить ее


//находим первый элемент на странице (сверху вниз)
const btnMinus = document.querySelector('[data-action="minus"]');

const btnPlus = document.querySelector('[data-action="plus"]');

//находим блок в котором находится цифра "1"
const counter = document.querySelector('[data-counter]');

//Отслеживаем клики по этим кнопкам и задаем действия, которые будут выполнены после отслеживания
btnMinus.addEventListener('click', function(){
    //Проверка: чтобы счетчик был больше единицы
    if (parseInt(counter.innerText) > 1) {
        //изменяем текст в счетчика на 1
        counter.innerText = --counter.innerText;
    }

});
btnPlus.addEventListener('click', function(){
    //изменяем текст в счетчика на 1
    counter.innerText = ++counter.innerText;
});


