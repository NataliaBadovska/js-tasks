const elements = [1, 2, 2, 3, 4, 4, 5];

const uniqueElementsSet = (elements) => {
    return uniqueSet = new Set(elements)
}

uniqueElementsSet(elements);



const uniqueElements = (elements) => {
   const uniqueArray = [];
   for (let i = 0; i < elements.length; i++) {
     if (!uniqueArray.includes(elements[i])) {
       uniqueArray.push(elements[i]);
     }
   }
}

uniqueElements(elements)



const uniqueElementsFilter = (elements) => {
   return elements.filter((item, index) => elements.indexOf(item) === index);
   
}

uniqueElementsFilter(elements);
