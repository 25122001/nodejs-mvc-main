const fs = require('fs');
const path = require('path')

exports.getUser = (email) => {

    const bufferData = fs.readFileSync(path.join(__dirname, '..', 'data','users.json' ))   // FETCHING THE DATA FROM JSON
    // Note: In json file we doesnot able to comment 
    const jsonData = JSON.parse(bufferData);


    const filteredUser =  jsonData.filter((user) => {
        return user.email == email   // user.email ==> 
    })


    if(filteredUser.length > 0) 
    {
        return filteredUser[0];
    }

    return null
}
