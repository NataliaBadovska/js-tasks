let user = {
    name: "Микола",
    age: 30,
    phone: +380501234567,
    hobbies: ['Reading', 'Programming'],
    address: {
        city: "Kyiv",
        street: "Khreshchatyk",
    }
};



const deepCloneRecursive = (original) => {

    const clone = {};

    if (typeof original !== 'object' || original === null) {
        return original;
    }

    for (const key in original) {
        if (Object.prototype.hasOwnProperty.call(original, key)) {
            clone[key] = deepCloneRecursive(original[key]);
        }
    }
    
    return clone;

    
}

const clonedUser = deepCloneRecursive(user);

