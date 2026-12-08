import {Player} from "./Player";
import {settings} from "./settings";

const app = {
    init() {
        this.players = [new Player(settings.jsName), new Player(settings.loveName)];
        this.resultItems = document.querySelectorAll(settings.resultItemSelector);
        this.currentPlayer = 0;
        this.timerElement = document.querySelector(settings.timerSelector);
        this.remainingTotalSeconds = settings.maxTime;
        this.appContainer = document.getElementById(settings.listContainerId);
        document.documentElement.classList.add(settings.jsClass);
        this.gridItemElements = [];


        this.displayTime();

        this.intervalID = setInterval(() => {
            this.updateTime();
        }, 1000);

        this.generateItems();
        this.addEventListeners()

    },
    generateItems() {
        for (let i = 0; i < settings.maxItemElements; i++) {
            const currentItem = document.createElement('li');
            currentItem.className = settings.listItemClass;
            this.appContainer.insertAdjacentElement('beforeend', currentItem);
            this.gridItemElements[i] = currentItem;

        }
    },
    displayTime() {
        // 100 secondes -> 01:40
        const seconds = this.remainingTotalSeconds % 60;
        const minutes = Math.trunc(this.remainingTotalSeconds / 60);
        this.timerElement.textContent = (minutes < 10 ? '0' : '') + minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
        //this.timerElement.textContent = `${(minutes < 10 ? '0' : '')}${minutes}:${(seconds < 10 ? '0' : '')}${seconds}`;
    },
    updateTime() {
        this.remainingTotalSeconds--;
        this.displayTime();
        if (this.remainingTotalSeconds === 0) {
            clearInterval(this.intervalID);
        }
    },
    addEventListeners() {
        for (const item of this.gridItemElements) {
            item.addEventListener('click', (evt) => {
                this.play(evt.currentTarget)
            });
        }
    },
    play(clickedItem) {
        clickedItem.classList.add(settings.listItemPrefix + this.players[this.currentPlayer].name);
        if (this.checkWin()) {
            console.log("Yes" + this.players[this.currentPlayer].name);
        }
        this.currentPlayer = 1 - this.currentPlayer;
    },
    checkWin() {
        return this.checkHorizontal() || this.checkVertical() || this.checkDiagonal();
    },
    checkHorizontal() {
        if (this.gridItemElements[0].className === this.gridItemElements[1].className &&
            this.gridItemElements[1].className === this.gridItemElements[2].className) {
            return this.gridItemElements[0].className !== settings.listItemClass;
        }

        if (this.gridItemElements[3].className === this.gridItemElements[4].className &&
            this.gridItemElements[4].className === this.gridItemElements[5].className) {
            return this.gridItemElements[3].className !== settings.listItemClass;
        }

        if (this.gridItemElements[6].className === this.gridItemElements[7].className &&
            this.gridItemElements[7].className === this.gridItemElements[8].className) {
            return this.gridItemElements[6].className !== settings.listItemClass;
        }
        return false;
    },
    checkVertical() {
        if (this.gridItemElements[0].className === this.gridItemElements[3].className &&
            this.gridItemElements[3].className === this.gridItemElements[6].className) {
            return this.gridItemElements[0].className !== settings.listItemClass;
        }

        if (this.gridItemElements[1].className === this.gridItemElements[4].className &&
            this.gridItemElements[4].className === this.gridItemElements[7].className) {
            return this.gridItemElements[1].className !== settings.listItemClass;
        }

        if (this.gridItemElements[2].className === this.gridItemElements[5].className &&
            this.gridItemElements[5].className === this.gridItemElements[8].className) {
            return this.gridItemElements[2].className !== settings.listItemClass;
        }
        return false;
    },
    checkDiagonal() {
        if (this.gridItemElements[0].className === this.gridItemElements[4].className &&
            this.gridItemElements[4].className === this.gridItemElements[8].className) {
            return this.gridItemElements[0].className !== settings.listItemClass;
        }

        if (this.gridItemElements[2].className === this.gridItemElements[4].className &&
            this.gridItemElements[4].className === this.gridItemElements[6].className) {
            return this.gridItemElements[2].className !== settings.listItemClass;
        }
        return false;
    }
}

app.init();