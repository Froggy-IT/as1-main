const axios = require('axios');

async function getRandomUser() {
    const res = await axios.get('https://randomuser.me/api/');
    const data = res.data.results[0];
    return {
        firstName: data.name.first,
        lastName: data.name.last,
        gender: data.gender,
        picture: data.picture.large,
        age: data.dob.age,
        dob: data.dob.date.split('T')[0],
        city: data.location.city,
        country: data.location.country,
        address: `${data.location.street.number} ${data.location.street.name}`
    };
}

module.exports = { getRandomUser };
