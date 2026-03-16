function randomNumber(){

    let number = Math.floor(Math.random()*100);

    console.log("Random son:", number);

}

function generateMany(){

    for(let i=0;i<5;i++){

        randomNumber();

    }

}

console.log("Tasodifiy sonlar:");
generateMany();