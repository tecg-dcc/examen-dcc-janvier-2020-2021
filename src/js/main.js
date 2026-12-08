import {Player} from "./Player";
import {settings} from "./settings";

const app = {
    init() {
        this.players = [new Player(), new Player()];
        this.resultItems = document.querySelectorAll(settings.resultItemSelector);
        this.currentPlayer = 0;
        this.timerElement = document.querySelector(settings.timerSelector);
        this.remainingTotalSeconds = settings.maxTime;
        this.appContainer = document.getElementById(settings.listContainerId);
        document.documentElement.classList.add(settings.jsClass);

        this.generateItems();
        this.displayTime();

        this.intervalID = setInterval(() => {
            this.updateTime();
        }, 1000)


        document.getElementsByClassName(settings.listItemClass).forEach((item) => {
            item.addEventListener('click', (evt) => {
                console.log(evt.currentTarget);
            });
        })


    },
    generateItems() {
        for (let i = 0; i < settings.maxItemElements; i++) {
            this.appContainer.insertAdjacentHTML('afterbegin', '<li class="grid__item"></li>');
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
}

app.init();