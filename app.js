const pokemon = require("./data.js");

const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
};
//=====================================================================//
//Exercise 1
// console.dir(pokemon, { maxArrayLength: null })
//=====================================================================//
//Exercise 2
// console.log(game)
//=====================================================================//
//Exercise 3

game.difficulty = "Medium";

// console.log(game)
//=====================================================================//
//Exercise 4
game.party.push(pokemon[0]);

// console.log(game)
//=====================================================================//
//Exercise 5
game.party.push(pokemon[3]);
game.party.push(pokemon[6]);
game.party.push(pokemon[24]);
// console.log(game)
//=====================================================================//
//Exercise 6

game.gyms.forEach((gym) => {
  if (gym.difficulty <= 3) {
    gym.completed = true;
  }
});

// console.log(game);
//=====================================================================//

//Exercise 7
for (let i = 0; i < game.party.length; i++) {
  const pokemonObj = game.party[i];

  if (pokemonObj.starter === true) {
    const evolvedPokemon = pokemon[pokemonObj.number];
    game.party.splice(i, 1, pokemon[pokemonObj.number]);
  }
}
// console.log(game.party)
//=====================================================================//
//Exercise 8
game.items.forEach((pokemen) => console.log(pokemen.name));

//=====================================================================//

// Exercise 9

pokemon.forEach((pokemen) => {
  if (pokemen.starter === true) {
    console.log(pokemen.name);
  }
});

//=====================================================================//

//Exercise 10
game.catchPokemon = function (pokemonObj) {
  this.party.push(pokemonObj);
};

game.catchPokemon(pokemon[20]);

//=====================================================================//

// Exercise 11
game.catchPokemon = function (pokemonObj) {
  this.party.push(pokemonObj);

  const pokeballs = this.items.find((items) => {
    items.name === "pokeball";
  });

  if (pokeballs) {
    pokeballs.quantity -= 1;
  }
};

// Exercise 12

game.gyms.forEach((gym) => {
  if (gym.difficulty < 6) {
    gym.completed = true;
  }
});
//=====================================================================//

// Exercise 13
game.gymStatus = function () {
  const gymTally = {
    completed: 0,
    incomplete: 0,
  };

  this.gyms.forEach((gym) => {
    if (gym.completed === true) {
      gymTally.completed += 1;
    } else {
      gymTally.incomplete += 1;
    }
  });

  console.log(gymTally);
};

game.gymStatus();

//=====================================================================//
//exercise 14
// game.partyCount = function () {
//   return this.party.length;
// };
// console.log(game.partyCount());

//=====================================================================//

// Exercise 15
game.gyms.firEach((gym) => {
  if (gym.difficulty < 8) {
    gym.completed = true;
  }
});

//=====================================================================//

// Exercise 16
console.log(game);
