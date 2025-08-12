
                                            // TIMER


function timer (num){
    let m = num;
    let s = 1;

    let interval = setInterval(() => {
        s--;
        console.log(`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);

        if(s === 0){
            s = 60;
            m--;
        } if(m < 0){
            clearInterval(interval);
            console.log("Timer tugadi");
        }
    },1000)
}

timer(10)