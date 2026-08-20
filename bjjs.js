class Card{
    constructor(suit, rank){
        this.suit = suit;
        this.rank = rank;
    }

    cardValue(prev,card){
        let value = prev;
        if(card.rank === "ace" && prev+11 <= 21){
            value += 11;
        } else if(card.rank === "ace" && prev+11 > 21){
            value += 1;
        } else if(card.rank ==="jack" || card.rank === "queen" || card.rank === "king"){
            value += 10;
        } else {
            value += parseInt(card.rank);
        }
        return value;
    }
}
class Deck{
    constructor(){
        let suits = ["hearts", "diamonds", "clubs", "spades"];
        let ranks = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"];
        let deck = [];
        for(let i = 0; i < 4; i++){
            for(let j = 0; j < 13; j++){
                let card = new Card(suits[i], ranks[j]);
                deck.push(card);
            }
        }
        this.deck = deck;
    }

    shuffle(){
        for(let i = this.deck.length -1; i > 0; i--){
            let j = Math.floor(Math.random() * (i+1));
            let k = this.deck[i];
            this.deck[i] = this.deck[j];
            this.deck[j] = k;
        }
    }

    draw(){
        return this.deck.pop();
    }
}

class Player{
    constructor(name){
        this.value = 0;
    }

    addCardPlayer(){
        let card = deck.draw();
        this.value = card.cardValue(this.value, card);
        document.getElementById("player").textContent = "Player: " + this.value;
    }
}
class Dealer{
    constructor(){
        this.value = 0;
    }

    addCardDealer(){
        let card = deck.draw();
        this.value = card.cardValue(this.value, card);
        document.getElementById("dealer").textContent = "Dealer: " + this.value;
    }

    finishGame(){
        while(this.value < 17){
            this.addCardDealer();
            document.getElementById("dealer").textContent = "Dealer: " + this.value;
        }
    }
}


//what actually runs

let deck = new Deck();
deck.shuffle();
let dealer = new Dealer();
let player = new Player();
dealer.addCardDealer();
player.addCardPlayer();
window.hit = function() {
    player.addCardPlayer();
};
window.stand = function() {
    dealer.finishGame();
    document.getElementById("hit").disabled = true;
    document.getElementById("stand").disabled = true;
};