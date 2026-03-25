/*
Name: [Dipasha Dayani]
Date: [March 25th 2026]
Program: "SURVIVAL OF THE FITTEST" Survival game
Description: This is a game where, 
*/


const { question } = require('readline-sync'); // import question function from readline-sync to get user input

let health = 20; //set health to 20 points
let stamina = 10; // set stamina to 10 points
let inventory = 5; // set inventory to 5 points



function AnimalEvent1(){ // function to call the first animal event
    let choice = question("You encountered a wild rabid dog! Do you\nA) try to feed it\nB) slowly fast-walk away or\nC) Run as fast as you can!").toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You try to feed it, but it bites you :( (-10 Health)") // the user loses 10 health
            health -= 10;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You successfully feed the dog, and train with it! It brings you some food as a thank-you gift(+2 Stamina, +1 Inventory)") // the user gains stamia and inventory
            stamina += 2; 
            inventory += 1; 
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You try to slowly walk away, but it sees you and lashes at you (-10 Health)") // the user loses 10 health
            health -= 10; 
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You manage to get away from the dog unharmed") // the user survives
        }
    } else if (choice == "C") { // if the user types C
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You try to run and run out of breath(-2 Stamina, -1 Health)") // the user loses stamina and health
            health -= 1; 
            stamina -= 2; 
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You manage to get away from the dog, but only after it scratches you (-3 Health)") // the user loses health
            health -= 3; 
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`)
}
function AnimalEvent2(){ // function to call the second animal event
    let choice = question("You find a cat! Do you\nA) try to befriend it\nB) ignore it or\nC) Run as fast as you can!").toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You try to give it food, but it bites you :( (-10 Health)") 
            health -= 10; 
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You feed and get to pet it for a whole(-1 Inventory)") 
            inventory -= 1 
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You ignore it, but it brings you some food") 
            inventory += 1 } 
            else { // if the random number does not meet the condition above, the user gets attacked by the cat's family (50% chance)
            console.log("It gets mad at you for ignoring it and brings its family (who lash at you while you sleep) (-20 Health)") // the user loses 20 health
            health -= 20; 
        }
    } else if (choice == "C") { // if the user types C
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You try to run and it chases you for a while(-5 Stamina)") // the user loses stamina
            stamina -= 5; 
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You manage to get away from it unharmed, and find some firewood ahead")
            inventory += 2;
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`) 
}
function weatherEvent1(){ // function to call the first weather event
    let choice = question(`You see an incoming thunderstorm. Do you:
    A) Take cover in a nearby cave
    B) Try to tough it out
    C) Try to outrun the storm
    > `).toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You find an unfriendly creature in the cave (-10 Health)") // the user loses 10 health
            health -= 10;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You successfully hide in the cave, and find some food!(+1 Inventory)") // the user gains inventory
            inventory += 1;
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You get struck by lightning (-20 Health)") // the user loses 20 health
            health -= 20;
        } else {//  if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You get wet in the rain and catch a cold, but survive (-5 Health)")// the user loses 5 health
            health -= 5;
        }
    } else if (choice == "C") { // if the user types C
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You try to outrun the storm, but trip and injure your leg (-5 Stamina, -5 Health)") // the user loses stamina and health
            health -= 5;
            stamina -= 5;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You realize that there wasn't a storm at all, and that you actually just went on a run") // the user gains stamina
            stamina += 5;
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`)
}
function weatherEvent2(){ // function to call the second weather event
    let choice = question("It starts to snow! Do you:\nA) Try to make a jacket out of leaves?\nB)Rummage through a local dumpster for winter equipment\nC)Accept your fate").toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You make a jacket, but it's flimsy and doesn't help too much (-15 Health)") // the user loses 15 health
            health -= 15;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You make the jacket, but realize that you used POISON IVY (-30 Health)") // the user loses 30 health
            health -= 30;
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You find some ice skates, but they don't help you too much... (-20 Health)") // the user loses 20 health
            health -= 20;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You find a winter jacket and some winter boots (+2 Inventory)") // the user gains inventory
            inventory += 2;
        }
    } else if (choice == "C") { // if the user types C
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You accept your fate and freeze your legs (-30 Health, -8 Stamina)") // the user loses health and stamina
            health -= 30;
            stamina -= 8;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("The snow actually passes quickly and you get a slight cold (-5 Health)") // the user loses 5 health
            health -= 5;
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`)
}
function staminaEvent1(){ // function to call the first stamina event
    let choice = question("You decide to workout! Do you:\nA) Try to do some jumping jacks?\nB) Go on a run?\nC) Kick some trees").toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You do some jumping jacks and feel refreshed (+10 Health)(+5 Stamina)") // the user gains health and stamina
            health += 10;
            stamina += 5;
        } else { // if the random number does not meet the condition above, the user gets injured (50% chance)
            console.log("You do some jumping jacks, but stumble and chip a tooth (-5 Health)") // the user loses health
            health -= 5;
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You go on a run and feel great! (+10 Health)(+5 Stamina)") // the user gains health and stamina
            health += 10;
            stamina += 5;
        } else { // if the random number does not meet the condition above, the user finds some matches in the forest (50% chance)
            console.log("You go on a run, and find some matches in the forest (+10 Health)(+5 Stamina)(+1 Inventory)") // the user gains health, stamina, and inventory
            health += 10;
            stamina += 5;
            inventory += 1;
        }
    } else if (choice == "C") { // if the user types C 
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You kick some trees, but injure your foot (-5 Health)") // the user loses health
            health -= 5;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You kick some trees, and STRENGHTEN your leg power(+5 Health)(+5 Stamina)")// the user gains health and stamina
            health += 5;
            stamina += 5;
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`)
}
function staminaEvent2(){ // function to call the second stamina event
    let choice = question("You meet a fellow human being! Do you:\nA)Share some food with them?\nB) Sit down and have a meaningful talk?\nC) Challenge them to a duel?").toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You share some food, and both of you take a second to rest (+10 Health)(-2 Inventory)") // the user gains health and loses inventory
            health += 10;
            inventory -= 2;
        } else { // if the random number does not meet the condition above, the user gets food poisoning (50% chance)
            console.log("You share some food, and both of you end up with food poisoning (-20 Health)") // the user loses health
            health -= 20;
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You both talk together and they give you some clothes (+1 Inventory)") // the user gains inventory
            inventory += 1;
        } else { // if the random number does not meet the condition above, the user offends them and they attack you (50% chance)
            console.log("You both talk together, but you somehow offend them and they attack you and steal your stuff (-15 Health)(-2 Inventory)") // the user loses health and inventory
            health -= 15;
            inventory -= 2;
        }
    } else if (choice == "C") { // if the user types C
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You challenge them to a duel, and WIN (+3 Inventory)(+5 Stamina)") // the user gains inventory and stamina
            stamina += 5
            inventory += 3
        } else { // if the random number does not meet the condition above, the user gets attacked and robbed (50% chance)
            console.log("You challenge them to a duel, but they kick you, steal your stuff, and leave (-10 Health)(-2 Stamina)(-1 Inventory)")// the user loses health, stamina, and inventory
            health -= 10;
            stamina -= 2;
            inventory -= 1;
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`)
}
function ResourcesEvent1(){ // function to call the first resources event
    let choice = question("You find some firewood! Do you:\nA) Use some, and bury the rest for later\nB) Put it all in your backpack?\nC) Leave it alone?").toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You create a fire, but accidentally burn yourself (-5 Health)(+5 Inventory)") // the user loses health and gains inventory
            health -= 5;
            inventory += 5;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You create a fire and recover some health, but forget where you buried the wood (+20 Health)(-3 Inventory)") // the user gains health and loses inventory
            health += 20;
            inventory -= 3;
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You put it all in your bag, but end up hurting your back (-5 Health)(+5 Inventory)") // the user loses health and gains inventory
            health -= 5;
            inventory += 5;
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You put it all in your bag, but it ends up breaking it open and you lose some materials :(, at least it's easier to walk now.... (-5 Inventory)(+5 Stamina)")// the user loses inventory and gains stamina
            inventory -= 5;
            stamina += 5;
        }
    } else if (choice == "C") { // if the user types C
        if (Math.random() < 0.5) {
            console.log("You leave it alone, but in the end you end up cold (-5 Health)") // the user loses health
            health -= 5
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You leave it alone, making it easier to walk (+5 Stamina)") // the user gains stamina
            stamina += 5;
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`)
}
function ResourcesEvent2(){ // function to call the second resources event
    let choice = question("You find some berries! Do you:\nA) Eat some?\nB) Use them to cover and heal your wounds?\nC) Leave it alone?").toUpperCase();

    if (choice == "A") { // if the user types A
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You eat some, and they're delicious! (+10 Health)(+5 Stamina)") // the user gains health and stamina
            health += 10;
            stamina += 5;
        } else { // if the random number does not meet the condition above, the user gets food poisoning (50% chance)
            console.log("You eat some, and start to throw up (-20 Health)(-5 Stamina)") // the user loses health and stamina
            health -= 20;
            stamina -= 5;
        }
    } else if (choice == "B") { // if the user types B
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You put them on your wounds, but they only worsen them (-10 Health)") // the user loses health
            health -= 10;
        } else {
            console.log("You put them on your wounds, and they help heal them :), so you put some in your bag too! (+5 Health)(+5 Inventory)")// the user gains health and inventory
            health += 5;
            inventory += 5;
        }
    } else if (choice == "C") { // if the user types C
        if (Math.random() < 0.5) { // if a random number between 0 and 1 is less than 0.5 (50% chance)
            console.log("You leave them alone, and find some strawberries up ahead (+10 Health)") // the user gains health
            health += 10
        } else { // if the random number does not meet the condition above, the user survives (50% chance)
            console.log("You leave it alone, but you end up starving (-5 Health)(-5 Stamina)") // the user loses health and stamina
            health -= 5;
            stamina -= 5;
        }
    }

    console.log(`Health: ${health}, Stamina: ${stamina}, Inventory: ${inventory}`)
}

// Array to store all the events, so code can randomly select one for each day
let events = [ 
    AnimalEvent1, AnimalEvent2,
    weatherEvent1, weatherEvent2,
    staminaEvent1, staminaEvent2,
    ResourcesEvent1, ResourcesEvent2
];

// Function to reset all main stats to their original values, used for after a player dies and restarts the game
function resetStats(){
    health = 20;
    stamina = 10;
    inventory = 5;
}

// Function to randomly select an event from the events array 
function getRandomEvent() {
    let index = Math.floor(Math.random() * events.length); // generates a random index based on events in array ***********
    return events[index]();  // calls the function and executes the event at the random index
}

function displayStats(day) { //displays the current stats of the players at the start of each day
    console.log(`\n--- Day ${day} ---`);
    console.log(`Health: ${health}`);
    console.log(`Stamina: ${stamina}`);
    console.log(`Inventory: ${inventory}`);
}

function isAlive(currenthealth) { //checks if player is alive
    return currenthealth > 0; // if player's health is > 0, they are alive, else they're dead
}
function startGame() { //function to start game (main game loop)
    let day = 1; // start at day 1

    while (day <= 10 && isAlive(health)) { // while the number of days are less than 10 and the player is alive, the game continues onwards
        displayStats(day); // display the stats at the start of each day
        getRandomEvent(); // get a random event for the day
        day++; // move onto the next day
    }

    if (isAlive(health)) { // if (after 10 days), the player's health is above 0, end game with a congrats message
        console.log("\nYou survived 10 days!");
    } else {
        console.log("\nGame Over."); // if the player's health went under 0 before the 10 days were up, end game with a loss message
    }
}

let playing = true; // boolean variable to check if the player is playing, used for the while loop to restart the game if they want to play again

while (playing) { // while the varible playing is true, start the game (use startGame function)
    startGame();

    let Useranswer = question("\nDo you want to play again? (Y/N): ").toUpperCase(); // After finsihing a round, ask the user if they want to play again

    if (Useranswer === "Y") { // if the yser types "Y", reset all stats and start the game again
        resetStats();
    } else if (Useranswer === "N") { // if the user types "N", end the game and display a goodbye message.
        console.log("Awe thx for playing!");
        playing = false; // set playing boolean to false to end loop and outputs
    }
}
