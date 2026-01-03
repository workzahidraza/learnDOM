// let progress=document.querySelector('.progress')
// let percentage=document.querySelector('.lower h3')
// let btn=document.querySelector('button')

// btn.addEventListener('click',()=>{
//     a=0
//     setTimeout(()=>{
//         a++
//         percentage.innerHTML=a+'%'
//         progress.style.width='100%'
//         btn.innerHTML='Downloded'
//     },1000)
//     var a=setInterval(()=>{
//         a++
        
//             percentage.innerHTML=a+'%';
//             progress.style.width=a+'%';
        
       
        
//     },100)
//     setTimeout(()=>{
//         clearInterval(a)
//     },1000)
//     // btn.innerHTML='Downloded'
// })
let progress = document.querySelector('.progress');
let percentage = document.querySelector('.lower h3');
let btn = document.querySelector('button');

btn.addEventListener('click', () => {
    let a = 0;
    btn.disabled = true;

    let interval = setInterval(() => {
        a++;
        percentage.innerHTML = a + '%';
        progress.style.width = a + '%';

        if (a === 100) {
            clearInterval(interval);
            btn.innerHTML = 'Downloaded';
            btn.style.backgroundColor='grey'
        }
    }, 70);
});
