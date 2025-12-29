const hideInput = document.querySelector('#hiding');
const titleMain = document.querySelector('#title');
const ul = document.querySelector('ul');

const input1New = document.querySelector('#dateadd');
const input2New = document.querySelector('#moneyadd');
const buttonAdd = document.querySelector('#addbtn');

const search = document.querySelector('#search');

const sel = document.querySelector('#sel');

// hiding buttons / input

hideInput.addEventListener('click', (e) => {
    if (hideInput.checked) {
        ul.style.display = "none";
        titleMain.display = 'none';
        document.querySelector('#detail').style.display = 'none'
    }
    else {
        ul.style.display = "initial";
        titleMain.display = 'block'
        // document.querySelector('#detail').style.display = 'block'
    }
})

// adding a day

const deletespan = "<span class='deletespan'>حذف</span>";

function returning() {
    if (!input1New.value) {
        input1New.style.borderColor = 'red'
        document.getElementById('s1').style.display = 'block'
    }
    if (!input2New.value) {
        input2New.style.borderColor = 'red'
        document.getElementById('s2').style.display = 'block'
    }
    setTimeout(() => {
        input1New.style.borderColor = 'white'
        input2New.style.borderColor = 'white'
        document.getElementById('s1').style.display = 'none';
        document.getElementById('s2').style.display = 'none'
    }, 2500)
}

// in front

buttonAdd.addEventListener('click', (e) => {
    e.preventDefault();

    if (!input1New.value || !input2New.value) {
        return returning();
    }

    document.querySelector('#pt').style.display = 'none'


    const datespan = document.createElement('span');
    datespan.className = 'datespan';
    datespan.innerText = input1New.value;

    const moneyspan = document.createElement('span');
    moneyspan.classList = 'moneyspan';
    moneyspan.innerText = input2New.value;

    const li = document.createElement('li');

    li.appendChild(moneyspan)
    li.appendChild(datespan)
    li.lastElementChild.insertAdjacentHTML('afterend', deletespan)


    ul.appendChild(li)

    addinlocalstirage(input1New.value, input2New.value);

    input1New.value = '';
    input2New.value = '';

    let newarr = arraysmoney;
    let counter = 0;
    newarr.map((m) => {
        m = parseInt(m)
        counter += m;
    })
    // console.log(counter)

    let 
    midCounter = counter / arraysmoney.length;

    

    document.querySelector('#tr').innerHTML = arraysmoney.length;

    
    

    if(arraydays.length !== 0){
        document.querySelector('#d1').innerHTML = arraydays[0];
        document.querySelector('#d2').innerHTML = arraydays[arraydays.length - 1];

        document.querySelector('#da').innerHTML = midCounter;

        document.querySelector('#m').innerHTML = counter;

        document.querySelector('#detail').style.display = 'block'
    }
    
})

// in back 

let arraydays;
let arraysmoney = [];

// Function
function addinlocalstirage(inputdate, inputmoney) {
    if (localStorage.getItem('d') === null) {
        arraydays = [];
    } else {
        arraydays = localStorage.getItem('d').split(',');
    }
    arraydays.push(inputdate);
    
    if (localStorage.getItem('mon') === null) {
        arraysmoney = [];
    } else {
        arraysmoney = localStorage.getItem('mon').split(',');
    }
    arraysmoney.push(inputmoney)
    
    localStorage.setItem('d', arraydays)
    localStorage.setItem('mon', arraysmoney)

    
    
}

document.addEventListener('DOMContentLoaded', (e) => {
    if (localStorage.getItem('d') === null) {
        arraydays = [];
    } else {
        arraydays = localStorage.getItem('d').split(',');
    }
    
    if (arraydays.length === 0) {
        document.querySelector('#pt').style.display = 'block'
    }

    if (localStorage.getItem('mon') === null) {
        arraysmoney = [];
    } else {
        arraysmoney = localStorage.getItem('mon').split(',');
    }

    for (let index = 0; index < arraydays.length; index++) {
        const datespan = document.createElement('span');
        datespan.className = 'datespan';
        datespan.innerText = arraydays[index];
        
        const moneyspan = document.createElement('span');
        moneyspan.classList = 'moneyspan';
        moneyspan.innerText = arraysmoney[index];
        
        const li = document.createElement('li');
        
        li.appendChild(moneyspan)
        li.appendChild(datespan)
        li.lastElementChild.insertAdjacentHTML('afterend', deletespan)


        ul.appendChild(li)
        
        
    }
    let newarr = arraysmoney;
    let counter = 0;
    newarr.map((m) => {
        m = parseInt(m)
        counter += m;
    })
    // console.log(counter)

    let 
    midCounter = counter / arraysmoney.length;

    document.querySelector('#tr').innerHTML = arraysmoney.length;
    

    if(arraydays.length !== 0){
        document.querySelector('#d1').innerHTML = arraydays[0];
        document.querySelector('#d2').innerHTML = arraydays[arraydays.length - 1];

        document.querySelector('#da').innerHTML = midCounter;

        document.querySelector('#m').innerHTML = counter;

    }else{
        document.querySelector('#detail').style.display = 'none'
    }

})

// removing day

// remove day in front

ul.addEventListener('click', (e) => {
    if (e.target.className === 'deletespan') {
        e.target.parentElement.remove();
        // in back is in this function
        removefromlocalstorage(e.target.parentElement.children[1].innerText)

        let newarr = arraysmoney;
        let counter = 0;
        newarr.map((m) => {
            m = parseInt(m)
            counter += m;
        })
        // console.log(counter)
    
        
        let midCounter = counter / arraysmoney.length;

        document.querySelector('#tr').innerHTML = arraysmoney.length;
        
    
        if(arraydays.length !== 0){
            document.querySelector('#d1').innerHTML = arraydays[0];
            document.querySelector('#d2').innerHTML = arraydays[arraydays.length - 1];
    
            
            document.querySelector('#m').innerHTML = counter;
            
            document.querySelector('#da').innerHTML = midCounter;
        }else{
            document.querySelector('#detail').style.display = 'none'
            document.querySelector('#da').innerHTML = '';
        }
    }
})

// remove book in back

function removefromlocalstorage(input) {
    if (localStorage.getItem('d') === null) {
        arraydays = [];
    } else {
        arraydays = localStorage.getItem('d').split(',');
    }

    for (let i = 0; i < arraydays.length; i++) {
        if (arraydays[i] === input) {
            arraydays.splice(i, 1);
            arraysmoney.splice(i, 1);
        }
    }

    if (arraydays.length === 0) {
        localStorage.clear();
        document.querySelector('#pt').style.display = 'block'
    } else {
        localStorage.setItem('d', arraydays);
    }

}

// searching day

search.addEventListener('keyup', (e) => {
    for (let index of ul.children) {
        if (sel.value === 'date') {
            if (index.children[1].textContent.indexOf(search.value) !== -1) {
                index.style.display = 'block'
            } else {
                index.style.display = 'none'
            }
        }
        if (sel.value === 'money') {
            if (index.children[0].textContent.indexOf(search.value) !== -1) {
                index.style.display = 'block'
            } else {
                index.style.display = 'none'
            }
        }

    }
})


// footer showing

const showingf = document.querySelector('#showf');
const hidingf = document.querySelector('#hidingf');
const footer = document.querySelector('footer');

showingf.addEventListener('click', (e) => {
    footer.style.display = 'block'
    showingf.style.display = 'none'
})
hidingf.addEventListener('click', (e) => {
    footer.style.display = 'none';
    showingf.style.display = 'block';
})


