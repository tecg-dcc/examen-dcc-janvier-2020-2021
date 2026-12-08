import {Player} from "./Player";
import {settings} from "./settings";

const app = {
    init() {
        this.players = [new Player(settings.jsName), new Player(settings.loveName)];
        this.resultItems = document.querySelectorAll(settings.resultItemSelector);
        this.lostTemplate = document.querySelector(settings.lostFormTemplateSelector);
        this.lostForm = this.lostTemplate.content.cloneNode(true);
        this.currentPlayer = 0;
        this.timerElement = document.querySelector(settings.timerSelector);
        this.remainingTotalSeconds = settings.maxTime;
        this.appContainer = document.getElementById(settings.listContainerId);
        document.documentElement.classList.add(settings.jsClass);
        this.gridItemElements = [];
        this.intervalID = null;

        this.displayTime();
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
            this.intervalID = null;
            document.body.appendChild(this.lostForm);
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
        if (this.intervalID === null) {
            this.intervalID = setInterval(() => {
                this.updateTime();
            }, 1000);
        }
        this.players[this.currentPlayer].score++;

        this.resultItems[this.currentPlayer].textContent =   this.resultItems[this.currentPlayer].dataset.text + this.players[this.currentPlayer].score;

        clickedItem.classList.add(settings.listItemPrefix + this.players[this.currentPlayer].name);
        if (this.checkWin()) {
            console.log("Yes" + this.players[this.currentPlayer].name);
            clearInterval(this.intervalID);
            this.intervalID = null;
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