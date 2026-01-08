import GameSavingLoader from './js/GameSavingLoader';

GameSavingLoader.load().then((saving) => {
    // saving объект класса GameSaving
    console.log(saving);
}, (error) => {
    console.error(error);
});