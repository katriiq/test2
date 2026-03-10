import { catalog } from './catalog.js';

const input_century = 20;
const search = 'История';


function findUniqueLanguages(catalog) {
    const uniqueLanguages = [];
    for (const book of catalog) {
        if (!uniqueLanguages.includes(book.language)) {
            uniqueLanguages.push(book.language)
        }
    }
    console.log('Уникальные языки в каталоге:')
    console.log(uniqueLanguages)
}
findUniqueLanguages(catalog)



function booksOfCentury(catalog) {
    let year = (x) => Number(String(x.year).substring(0, 2)) + 1
    console.log('книги указанного века')
    for (const book of catalog) {
        if (input_century === year(book)) {           
            console.log(book)
        }
    }
}
booksOfCentury(catalog)