// ---------- ACCOUNT INFORMATION CONTAINER ----------
const acctDetails = document.querySelector('.acctInfoDetails')
const acctInfo = document.querySelector('.acctInfo')
acctDetails.addEventListener('click' , ()=>{
    acctInfo.style.display = (acctInfo.style.display === 'grid')? 'none' : 'grid'
})

// ---------- HAMBURGER ELEMENTS ----------
// Declared here (near the top) so every part of the code below can safely use them
const hamburger = document.querySelector('.hamburger')
const hamburgerContent = document.querySelector('.hamContent')
const acctInfo2 = document.querySelector('.acctInfoDetails2')

// ---------- BALANCE CONTAINER VISIBILITY ----------
const removeBalanceDiv = document.getElementById('removeBal')
const addBalanceDiv = document.getElementById('addToBalance')
const sendMoneyTrigger = document.getElementById('sendMoneyTrigger')
const addMoneyTrigger = document.getElementById('addMoneyTrigger')
sendMoneyTrigger.addEventListener('click' , ()=>{
    removeBalanceDiv.style.display = (removeBalanceDiv.style.display === 'block') ? 'none' : 'block'
    acctInfo.style.display = 'none'
    hamburgerContent.style.display = 'none'
})
addMoneyTrigger.addEventListener('click' , ()=>{
    addBalanceDiv.style.display = (addBalanceDiv.style.display === 'block') ? 'none' : 'block'
    acctInfo.style.display = 'none'
    hamburgerContent.style.display = 'none'
})

// ---------- PAYMENT HISTORY AND BALANCE ELEMENTS ----------
const history = document.querySelector('.history')
const historyClick = document.querySelector('.historyClick')

// The balance on the page
const acctBalance = document.getElementById('mainBalance')
// The input fields where the user types an amount
const removeBalanceInput = document.getElementById('removeBalanceInput')
const addBalanceInput = document.getElementById('addBalanceInput')

// The buttons that add and remove balance
const removeBalBtn = document.getElementById('removeBalBtn')
const addBalBtn = document.getElementById('addBalBtn')

// ---------- LOCAL STORAGE PART ----------
let historyArray = []
try {
    historyArray = JSON.parse(localStorage.getItem('historyArray')) || []
} catch (error) {
    historyArray = []
}

// This function saves the current balance and history to local storage
function saveData(){
    localStorage.setItem('balance', acctBalance.innerHTML)
    // JSON.stringify turns the array into text so it can be stored
    localStorage.setItem('historyArray', JSON.stringify(historyArray))
}

// This function creates one history line and shows it on the page
function showHistory(message){
    const theHistory = document.createElement('b')
    theHistory.innerHTML = message
    history.prepend(theHistory) // newest goes on top
}

// When the page loads: bring back the saved balance (only if it is a real number)
const savedBalance = localStorage.getItem('balance')
if(savedBalance !== null && !isNaN(Number(savedBalance))){
    acctBalance.innerHTML = savedBalance
}

// When the page loads: bring back the saved history
// The array is saved oldest to newest, so prepending each one leaves the newest on top
historyArray.forEach((message)=>{
    showHistory(message)
})

// ---------- WITHDRAW ----------
removeBalBtn.addEventListener('click' , ()=>{
    const amount = Number(removeBalanceInput.value)

    // Stop if the input is empty, zero or negative
    if(amount <= 0 || isNaN(amount)){
        alert('Please enter a valid amount')
    }
    else if(amount > Number(acctBalance.innerHTML)){
        alert('Not Enough Balance to perform the operation')
    }
    else{
        // Subtract the amount and show the new balance
        const newBalance = Number(acctBalance.innerHTML) - amount
        acctBalance.innerHTML = newBalance.toFixed(2)

        // Create the history message, show it and store it
        const message = `You withdraw $${amount} out of your account.`
        showHistory(message)
        historyArray.push(message)

        // Save the new balance and history
        saveData()

        removeBalanceDiv.style.display = 'none'
        removeBalanceInput.value = ''
    }
})

// ---------- ADD MONEY ----------
addBalBtn.addEventListener('click' , ()=>{
    const amount = Number(addBalanceInput.value)

    // Stop if the input is empty, zero or negative
    if(amount <= 0 || isNaN(amount)){
        alert('Please enter a valid amount')
    }
    else{
        // Add the amount and show the new balance
        const newBalance = Number(acctBalance.innerHTML) + amount
        acctBalance.innerHTML = newBalance.toFixed(2)

        // Create the history message, show it and store it
        const message = `You add $${amount} to your account.`
        showHistory(message)
        historyArray.push(message)

        // Save the new balance and history
        saveData()

        addBalanceInput.value = ''
        addBalanceDiv.style.display = 'none'
    }
})

// ---------- HIDE AND UNHIDE BALANCE ----------
const bal = document.querySelector('.bal')
const hideBal = document.querySelector('.hideBal')
const hideEye = document.querySelector('.crossedEye')

hideEye.addEventListener('click', () => {
    const toHide = bal.style.display === 'none'
    if(toHide){
        bal.style.display = 'block'
        hideBal.style.display = 'none'
        hideEye.setAttribute('src' , 'crossed-eye.png')
    }
    else{
        bal.style.display = 'none'
        hideBal.style.display = 'block'
        hideEye.setAttribute ('src' , 'eye.png')
    }
});



// ---------- HAMBURGER MENU ----------
hamburger.addEventListener('click' , ()=>{
    hamburgerContent.style.display = (hamburgerContent.style.display == 'block') ? 'none' : 'block'
    acctInfo.style.display = 'none'
})
acctInfo2.addEventListener('click' , ()=>{
    acctInfo.style.display = (acctInfo.style.display === 'grid')? 'none' : 'grid'
})