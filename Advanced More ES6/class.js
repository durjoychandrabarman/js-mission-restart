class Player {
    constructor (name , age){
        this.name = name;
        this.age = age ;
        // console.log('Argentina Win the Match',name)
    }
    goal (){
        console.log('Goal by messi')
    }
    hitTheBAll (){
        console.log('lets go messi magic')
    }

}

const player1 = new Player('Virat kohli', 37);
const player2 = new Player('Litton Das' ,32)
player1.goal()
player1.hitTheBAll()
console.log(player1)
console.log(player2)