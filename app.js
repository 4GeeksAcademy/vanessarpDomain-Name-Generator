/*arrays*/
let pronoun = ['the', 'our', 'my', 'this', 'your', 'that'];
let adj = ['great', 'big', 'fast', 'funny', 'strong', 'smart'];
let noun = ['jogger', 'racoon', 'dog', 'cat', 'fox', 'bear'];

for (let i = 0; i < pronoun.length; i++) { //primer array
    for (let j = 0; j < adj.length; j++) {   //segundo array
        for (let k = 0; k < noun.length; k++) {    //
            if (noun[k] == "dog") {
                console.log(pronoun[i] + adj[j] + noun[k] + '.es');//dominio . es
            } else {
                console.log(pronoun[i] + adj[j] + noun[k] + '.com');//dominio .com
            }
        }
    }
}
