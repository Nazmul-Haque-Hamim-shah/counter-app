
let plus = document.getElementById('add')
let minus = document.getElementById('minus')



const add = () => {

  let count = document.getElementById('count')

  let current = Number(count.innerText) // string → number convert
  count.innerText = current + 1

  
}

const dec = () => {

  let count = document.getElementById('count')

  let current = Number(count.innerText) // string → number convert
  count.innerText = current - 1

 
}




 plus.addEventListener('click', add)
 minus.addEventListener('click', dec)