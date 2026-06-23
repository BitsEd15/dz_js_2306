// - Последний элемент

//     Напиши программу, которая выводит последний элемент массива без использования pop().
let arr = [10, 20, 30, 40]
console.log(arr[arr.length - 1])

// - Подсчет элементов
//     Есть массив:
//     let colors = ["красный", "синий", "зелёный", "синий", "жёлтый"];
//     — Выведи, сколько раз встречается слово "синий".
let colors = ["красный", "синий", "зелёный", "синий", "жёлтый"];
let countBlue = 0
for (let i = 0; i < colors.length; i++) {
    if (colors[i] === 'синий') {
        countBlue += 1
    }
}
console.log(countBlue)
// 
// через for of
// for(let color of colors){
//     if (color==='синий'){
//         countBlue++
//     }
// }
// console.log(countBlue)


// - Разверни массив
//     Напиши программу, которая выводит массив в обратном порядке (не используя встроенный метод `reverse()`).
let colorss = ["красный", "синий", "зелёный", "синий", "жёлтый"];
console.log(colorss.reverse())


// - Изменение данных
//     Дан массив цен:
//     let prices = [100, 250, 350, 400];
//     Создай новый массив, где каждая цена увеличена на 10%.
let prices = [100, 250, 350, 400];
let newPrices = prices.map(el => {
    return Math.round(el * 1.1)
})
console.log(newPrices)
