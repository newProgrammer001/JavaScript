let health = 100;
let gold = 50;
let xp = 0;
let strength = 10;

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const button4 = document.querySelector("#button4");
const text = document.querySelector("#text");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const strengthText = document.querySelector("#strengthText");

let currentInventoryIndex=0;
let monsterIndex=0; //need to fix when fighting it always shows goblin even if fighting hobGoblin
let bossIndex=0;
let monsterHealth;
let monsterPower;
let currentWeapon;


const random = ()=> Math.random();
const monsters = [
    {
        name: "Goblin",
        health: 50,
        power: 5
    },
    {
        name: "hobGoblin",
        health: 100,
        power: 15,
    },
    {
        name: "bossGoblin",
        health: 200,
        power: 50
    }
];
const bossMonsters = [
    {
        name: "Titan",
        health: 1000,
        power: 5000
    },
    {
        name: "Dragon",
        health: 10000,
        power: 20000
    },
    {
        name: "MonsterKing",
        health: 100000,
        power: 200000
    },
    {
        name: "hiddenBoss",
        health: health + 10000,
        power: strength + 10000
    }
];
const locations= [
    {
        name: "Town",
        "Button text": ["Go to Shop", "Go to labyrinth","Fight boss","reset"],
        "Button functions": [goShop, goLabyrinth,fightBoss,restart],
        text: "You are at town"
    },
    {
        name: "Shop",
        "Button text": ["Buy 10 health","Buy weapon", "Upgrade Player", "Go to Town"],
        "Button functions": [buyHealth, buyWeapon, upgradePlayer, goTown],
        text: "You are at shop"
    },
    {
        name: "Labyrinth",
        "Button text": ["Fight Goblin","Fight Hobgoblin","Fight Boss Goblin","Go to Town"],
        "Button functions": [fightGoblin,fightHobGoblin,fightBossGoblin,goTown],
        text: "You are fighting "+ monsters[monsterIndex]
    },
    {
        name: "Fight boss",
        "Button text": ["Fight Titan","Fight Dragon","Fight Monster King","Go to Town"],
        "Button functions": [fightTitan,fightDragon,fightMonsterKing,goTown],
        text: "pick which boss you want to fight"
    },
    {
        name: "Upgrade Shop",
        "Button text": ["Buy strength","Go to Shop", "Go to Town","restart"],
        "Button functions": [buyStrength,goShop,goTown,restart],
        text: "You are at upgrade shop."
    },
    {
        name: "fight",
        "Button text": ["Attack","Dodge","Run","restart"],
        "Button functions": [attack, dodge, run,restart],
        text: "You are fighting "+ monsters[monsterIndex].name
    },
    {
        name: "Fight Boss",
        "Button text": ["Attack","Dodge","Run","restart"],
        "Button functions":[attackBoss,bossAttackDodge,goTown,restart],
        text: "You are fighting "+ bossMonsters[bossIndex].name
    },
    {
        name: "lose",
        "Button text": ["Try again","Try again","Try again","Try again"],
        "Button functions": [restart, restart, restart,restart],
        text: "You  lost the game"
    },
    {
        name: "Win",
        "Button text": ["Play again","Play again","Play again","Play again"],
        "Button functions": [restart, restart, restart,restart],
        text: "You  won the game"
    }
]
const weapons = [
    {
        name: "Sword",
        power: 100,
    },
    {
        name: "Dragonic claw",
        power: 1500
    },
    {
        name: "Apex Weapon",
        power: Infinity
    }
]
const inventory = ["Sword"]

function goTown(){
    update(locations[0])
}
function goShop(){
    update(locations[1])
}
function goLabyrinth(){
    update(locations[2])
}
function fightBoss(){
    update(locations[3])
}
function upgradePlayer(){
    update(locations[4])
}
function restart(){
    health = 100
    xp= 0
    gold = 50
    strength = 10
    healthText.innerText = health;
    xpText.innerText = xp
    goldText.innerText = gold
    strengthText.innerText = strength
    currentInventoryIndex= 0;
    goTown();

}
function attack() {
    if (Math.random() <= 0.3) {
        let damage = strength + inventory[currentInventoryIndex].power;
        monsters[monsterIndex].health -= damage;
        text.innerText += `You hit ${monsters[monsterIndex].name} for ${damage} damage.`;
        monsterHealth.innerText = monsters[monsterIndex].health;
        if (monsters[monsterIndex].health <= 0) {
            defeatMonster();
            lose()
        } else {
            monsterAttack();
            lose();
        }
    } else {
        text.innerText = "You missed!";
        monsterAttack();
    }
}

function dodge() {
    if (Math.random() <= 0.5) {
        text.innerText = "You successfully dodged the attack!";
    } else {
        health -= monsters[monsterIndex].power;
        healthText.innerText = health;
        text.innerText = `You failed to dodge. ${monsters[monsterIndex].name} hits you!`;
        monsterAttack();
        lose()
    }
}
function attackBoss(){
    if (Math.random() <= 0.4) {
        let damage = strength + inventory[currentInventoryIndex].power;
        bossMonsters[bossIndex].health -= damage
        monsterHealth.innerText = bossMonsters[bossIndex].health
        text.innerText = `${bossMonsters[monsterIndex].name} has taken damage.`
        defeatBoss();
    } else {
        bossAttack();
        text.innerText = "You missed"
        lose();
    }
}
function bossAttack(){
    if(Math.random()<= 0.3){
        health-=bossMonsters[bossIndex].power;
        healthText.innerText = health;
        lose()
    }else{
        text.innerText = "Boss Monster missed the attack";
    }
}
function bossAttackDodge(){
    if (Math.random() <= 0.5) {
        text.innerText = "You successfully dodged the attack!";
    } else {
        health -= bossMonsters[monsterIndex].power;
        healthText.innerText = health;
        text.innerText = `You failed to dodge. ${bossMonsters[monsterIndex].name} hits you!`;
        bossAttack();
        lose()
    }
}
function run(){
    goTown()
}
function defeatMonster(){
    if(monsters[monsterIndex].health <=0){
        text.innerText= `You have defeated a ${monsters[monsterIndex].name}`
        gold += 1000
        xp += 100
        strength += monsters[monsterIndex].power;
        goldText.innerText = gold
        xpText.innerText = xp
        strengthText.innerText = strength
        update(locations[0]);
    }
}
function defeatBoss(){
    if(bossMonsters[bossIndex].health <=0){
        text.innerText = `You have defeated ${bossMonsters[bossIndex].name}`;
        update[locations[0]]
    }
}
function absorbStrength(){
    if(monsterHealth<=0&&Math.random <4){
        strength += monsters.power;
    }
}
function buyHealth(){
    if(gold>=10){
    health += 10;
    gold -=10;
    healthText.innerText = health;
    goldText.innerText = gold
    }else{
        text.innerText= "Not enough Gold"
    }
}
function buyStrength(){
    if(gold >=25){
    strength += 50;
    gold -= 25
    strengthText.innerText = strength;
    goldText.innerText = gold
    }else{
        text.innerText = "Not enough Gold"
    }
}
function buyWeapon(){

        if (currentInventoryIndex >= weapons.length - 1) {
            text.innerText = "You already have the best weapon!";
            return;
        }
        
        if (gold >= 30) {
            gold -= 30;
            currentInventoryIndex++;
            goldText.innerText = gold;
            let newWeapon = weapons[currentInventoryIndex].name;
            text.innerText = "You bought a " + newWeapon + "!";
            inventory.push(newWeapon);
            text.innerText += " In your inventory you have: " + inventory.join(", ");
        } else {
            text.innerText = "You do not have enough gold to buy a weapon.";
        }
    }
function monsterAttack(){
    if(Math.random()< .3){
    health-=monsters[monsterIndex].power;
    healthText.innerText=health
    }else{
        text.innerText = "Monster missed the attack"
    }
}
function replay(){}
function fightGoblin(){
    monsterIndex=0;
    monsterHealth = monsters[monsterIndex].health;
    monsterPower = monsters[monsterIndex].power;
    update(locations[5])
}
function fightHobGoblin(){
    monsterIndex = 1
    monsterHealth = monsters[monsterIndex].health;
    monsterPower = monsters[monsterIndex].power;
    update(locations[5])
}
function fightBossGoblin(){
    monsterIndex=2
    monsterHealth = monsters[monsterIndex].health;
    monsterPower = monsters[monsterIndex].power;
    update(locations[5])
}
function fightTitan(){
    monsterIndex=0
    monsterHealth = bossMonsters[monsterIndex].health;
    monsterPower = bossMonsters[monsterIndex].power;
    update(locations[6])
}
function fightDragon(){
    monsterIndex=1
    monsterHealth = bossMonsters[monsterIndex].health;
    monsterPower = bossMonsters[monsterIndex].power;
    update(locations[6])
}
function fightMonsterKing(){
    monsterIndex=2
    monsterHealth = bossMonsters[monsterIndex].health;
    monsterPower = bossMonsters[monsterIndex].power;
    update(locations[6])
}
function lose(){
    if(health<=0){
        update(locations[7])
    }
}
function win(){
    update(locations[8])
}

function update(locations){
    button1.innerText= locations["Button text"][0];
    button2.innerText= locations["Button text"][1];
    button3.innerText= locations["Button text"][2];
    button4.innerText= locations["Button text"][3];
    button1.onclick = locations["Button functions"][0];
    button2.onclick = locations["Button functions"][1];
    button3.onclick = locations["Button functions"][2];
    button4.onclick = locations["Button functions"][3];
    text.innerText = locations.text
    if(locations.name=="Labyrinth"){
        text.innerText= "You are fighting "+ monsters[monsterIndex].name;
    }else if(locations.name=="Fight Boss"){
        text.innerText= "You are fighting "+ bossMonsters[monsterIndex].name;
    }else{
        text.innerText= locations.text;
    }
    if (location.name === "fight") {
        const currentMonster = monsterHealth > monsters[2].health ? bossMonsters[monsterIndex] : monsters[monsterIndex];
        showMonsterStats(currentMonster);
    } else {
        document.querySelector("#monsterStats").style.display = "none";
    }
}
/*function update(location) {
    button1.innerText = location["Button text"][0];
    button2.innerText = location["Button text"][1];
    button3.innerText = location["Button text"][2];
    button4.innerText = location["Button text"][3];
    button1.onclick = location["Button functions"][0];
    button2.onclick = location["Button functions"][1];
    button3.onclick = location["Button functions"][2];
    button4.onclick = location["Button functions"][3];

    if (location.name === "Labyrinth") {
        text.innerText = "You are fighting " + monsters[monsterIndex].name;
    } else if (location.name === "Fight boss") {
        text.innerText = "You are fighting " + bossMonsters[monsterIndex].name;
    } else if (location.name === "fight") {
        const currentMonster = monsterHealth > monsters[2].health ? bossMonsters[monsterIndex] : monsters[monsterIndex];
        text.innerText = "You are fighting " + currentMonster.name;
    } else {
        text.innerText = location.text;
    }
}*/
/*document.addEventListener("DOMContentLoaded", function() {
    goTown();
}); */
goTown();