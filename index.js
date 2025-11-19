// let a = 1
// while (a < 100){

//     console.log(a)
//     a += 2
// }

// for (let i = 0; i < 10; i += 1){

//     if (i ===5){
//         console.log('continue')
//         continue
//     }
//     console.log(i)
// }

// В объекте (словаре) есть значения - ключ и значение
// и методы - Функции внутри объектов

let userData = {
    name: 'Ashot',
    age: '25',
    getAge(){
        console.log(`Age of user ${this.age} years.`)
    }
}
userData.getAge()

let UserInfo = 'age'
console.log(userData[UserInfo])

console.log(userData.name)

userData.gender = 'woman'
console.log(userData)
console.log(userData.gender)

userData.city = 'Paris'
console.log(userData.city)

delete userData.age
console.log(userData)




let rocket = {
    name: 'Proton',
    country: 'Russia',
    mass: 12,
    newInfo: [1,2,3,4],
    getMass(){
        console.log(`The ${this.name} mass is ${this.mass} tonn`)
    },
    getNew(action){
        console.log(`You can ${action}`)
    }
}
rocket.getMass()
rocket.strong = 24
console.log(rocket.strong)
// rocket.getNew(phrases[randIndex])
console.log(rocket)
console.log(rocket.newInfo[2])
let rocketInfo = 'mass'
console.log(rocket[rocketInfo])




let phrases = [
    {text: 'отправить другу гифку', image: './image/1.gif'},
    {text: 'посмотреть сериал',  image: './image/2.png'},
    {text: 'разобраться о мысли философоф', image: './image/3.png'},
    {text: 'смотреть интернет уроки', image: './image/4.png'},
    {text: "прочитать книги", image: './image/5.png'},
    {text: 'chating with fritnds in telegram', image: './image/6.png'}
]

console.log(phrases)

console.log(phrases[1].text)




let button = document.querySelector('.button');
console.log(button)

let phrase = document.querySelector('.phrase');
console.log(phrase)

let image = document.querySelector('.image')
console.log(image)


let randIndex = Math.floor(Math.random() * phrases.length)
// console.log(phrases[randIndex])



function getRandEl(a){
    let randIndex = Math.floor(Math.random() * phrases.length)
    // console.log(phrases[randIndex+1])
    // if (randIndex == 0){
    //     image.src = `/image/${randIndex + 1}.gif`
    // }
    // else{
    //     image.src =`/image/${randIndex +1}.png`
    // }

    phrase.textContent = a[randIndex].text
    image.src = a[randIndex].image


}
// console.log(getRandEl(phrases))

button.addEventListener('click', function(){getRandEl(phrases)})














function perim(a,b){
    // console.log(2 * (a+b))
    return (2 * (a+b))
}
a = perim(7,5)
b = perim(4,8)
c = perim(5,5)
d = perim(2,5)
e = perim(4,2)
function rooms(a,b,c,d,e, f){
    console.log('Периметр 1 комнаты',a)
    console.log('средний периметр всех комнат',(a+b+c+d+e)/f)
}
// rooms(perim(2,3),perim(5,3),perim(2,7),perim(8,1),perim(5,3), 5)
// rooms(a,b,c,d,e, 5)
function twice(a,b){
    console.log(a + b)
}
// twice(perim(5,5) * perim(5,5), perim(6,5)*perim(6,5))
// let a = randIndex * 10
// let b
// if (a < 6){
//     b = Math.floor(a)
// }
// console.log(b)


// for (let i=0; i< phrases.length; i++) {
//     console.log(phrases[i])
//     if (i === 0){
//         continue
//     }
//     if (i===2){
//         break
//     }
// }


// function setHello(action){
//     console.log('Не писать код, а', action)
// }


// let i = 0
// while (i < phrases.length){
//     setHello(phrases[i])
//     i++
// }


// for (let i = phrases.length-1; i >=0; i-- ){
    // setHello(phrases[i])
// }





// WHILE = создаем переменную заранее
// FOR = в цикле создаем переменную, 3 аргумента : for (let i = phrases.length-1; i >=0; i-- ){





// let i =phrases.length - 1
// while (i>=0){
//     setHello(phrases[i]);
//     i --;
// }


// function sq(a,b){
//     s = a * b
//     return s
//     // console.log(a * b)
// }

// room_square = sq(20,30) + sq(10,30) + sq(5,1)
// console.log('Room square:',room_square)