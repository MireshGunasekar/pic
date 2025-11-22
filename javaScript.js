let button = document.getElementById('button');
let QuoteDisplay = document.getElementById('QuoteDisplay');
let StorieQuotes = ['love you baby ', 'love you baby', 'love you baby', 'love you baby', 'love you baby', 'love you baby', 'love you baby', 'love you baby'];

button.addEventListener('click', randQuote)

function randQuote() {
    var randQuote = StorieQuotes[Math.floor(Math.random() * StorieQuotes.length)]
    QuoteDisplay.innerHTML = randQuote;
}

let pics = [
    'one.jpg',
    'two.jpg',
    'three.jpg',
    'four.jpg',
    'five.jpg',
    'six.jpg',
    'seven.jpg',
    'eight.jpg',
    'nine.jpg',
    'ten.jpg',
    'eleven.jpg',
    'twelve.jpg',
];

button.addEventListener('click', randPic)

function randPic() {
    // get random index
    random_index = Math.floor(Math.random()*pics.length);

    // get an image at the random index
    selected_image = pics[random_index]
    console.log(selected_image);

    // display the image
    document.getElementById('imageDisplay').src = `./images/${selected_image}`
}

