const arr1 = [1, [2, [3, 4]], 5]
const arr2 = [1, 2, 3, 4, 5]

const flattenArrayConcat = (arr1, arr2) => {
    let result = arr1.concat(arr2).flat(Infinity);
    return result
}

flattenArrayConcat(arr1, arr2);

const flattenArray = (arr1, arr2) => {
    let result = [...arr1, ...arr2].flat(Infinity);
    return result
}

flattenArray (arr1, arr2)