const dotenv = require('dotenv')
dotenv.config()
const prompt = require('prompt-sync')()
const mongoose = require('mongoose')
const User = require('./models/user.js')

const connect = async () => {
    await mongoose.connect(process.env.MONGODB_URI)

    await runQueries()

    await mongoose.disconnect()
    console.log('exiting...')
    process.exit()
    
}

const runQueries = async () => {
    try {
    await firstQ()
    await quit()
    await createUser()
    await findUsers()
    await updateUser()
    await deleteUser()
    await deleteAll()
    } catch (error) {
        console.log(error, error.message)
    }
}

connect() 

console.log('\nWelcome to the CRM\n \nWhat would you like to do?\n \n1. Create a customer\n2. View all customers\n3. Update a customer\n4. Delete a customer\n5. Quit\nEnter "delete" to wipe data')


let actionNum
const firstQ = () => {
    console.log('\n')
    actionNum = prompt('Enter number of action to run: ')
}

const createUser = async () => {
    if (actionNum == 1) {
        let namePrompt
        let agePrompt
        namePrompt = prompt('Enter name for User: ')
    if (namePrompt) {
        agePrompt = prompt('Enter age for User: ')
    }else {
        console.log('\nFailed to enter name')
        console.log('\n')
    }
    const formData = {
        name: namePrompt,
        age: agePrompt,
        }
    if (namePrompt && agePrompt) {
        const createUser = await User.create(formData)
        }
    else if (!namePrompt || !agePrompt) {
        console.log('\n')
        console.log(`Incorrect input - Name: ${namePrompt}`)
        console.log(`Incorrect input - Age: ${agePrompt}`)
    }
    if (createUser) {
        console.log('\n')
        const findUser = await User.findOne({name: namePrompt})
        console.log(`\nNew User: "${findUser}"`)
    }
    }
}

const quit = () => {
    if (actionNum == 5) {
        console.log('\n')
        const quit = prompt('Press ENTER to quit - Press B to return: ')
        if (quit == 'B') {
            return firstQ()
        }else {
            console.log('\nThankyou for using CRM system')
        } 

    }   

}

const findUsers = async () => {
    if (actionNum == 2) {
        const users = await User.find()
        console.log('\n')
        users.forEach(one => {
        console.log(one)
        })
        console.log('\n')
    }
}

const updateUser = async () => {
    if (actionNum == 3) {
        console.log('\n')
        const idName = prompt('Enter users name: ')
        const uName = await User.findOne({name: idName})
        console.log(uName)
        console.log('\n')
        const iUpdate = prompt('Enter what to update: ')
        console.log('\n')
        const update = prompt (`Enter what to update ${iUpdate} to: `)
        let updater
        let updatedUser
        if (iUpdate == 'name') {
            updater = {name: update}
        }
        else if (iUpdate == 'age') {
            updater = {age : update}
        }
        const users = await User.findByIdAndUpdate(uName, updater)
        if (iUpdate == 'name') {
            updatedUser = await User.findOne({name: update})
        }
        else if (iUpdate == 'age') {
            updatedUser = await User.findOne({name: idName})
        }
        console.log('\nUpdated User: ', updatedUser, '\n')
    }
}

const deleteUser = async () => {
    if (actionNum == 4) {
        console.log('\n')
        const users = await User.find()
        users.forEach(one => {
            console.log(one)
        })
        console.log('\n')
        const idName = prompt('Enter users name: ')
        console.log('\n')
        const uName = await User.findOne({name: idName})
        const delUser = await User.findByIdAndDelete(uName)
        console.log('\n')
        users.forEach(one => {
            console.log(one)
        })
        console.log('\n')
    }
}

const deleteAll = async () => {
    if (actionNum == 'delete') {
        const Q = prompt('Y/n to wipe data: ')
        if (Q == 'Y') {
        try {
        const delAll = await User.deleteMany({})
        console.log('Data Reset')
        } catch (error) {
            console.log(error, error.message)
        }
        }else {
            return
        }
    }
}

