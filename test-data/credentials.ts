export const credentials = {
    validUser :{
        username : process.env.TEST_USERNAME || 'standard_user',
        password : process.env.TEST_PASSWORD || 'secret_sauce',

    },
    invalidUser:{
        username:'invalid_user',
        password : 'wrong_password'
    },
}