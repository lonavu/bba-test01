function createCharacters() {
    const characters = [
        { name: "Mario", level: 20, health: 900 },
        { name: "Alex", level: 22, health: 200 },
        { name: "Noah", level: 21, health: 300 }
    ];

    // Create new array 
    const charactersPowerUp = characters.map(char => ({
        name: char.name.toUpperCase(), level: char.level * 2, health: char.health * 3
    }));

    // Filter health > 1000
    const possibleWinners = charactersPowerUp.filter(char => char.health > 1000);

    console.log("Character Power Up: ", charactersPowerUp);
    console.log("Possible Winners: ", possibleWinners);
}
createCharacters();

function printLeaderboard() {
    const players = [
        { name: "Mario", score: 1000 },
        { name: "Luigi", score: 900 },
        { name: "Peach", score: 850 },
        { name: "Yoshi", score: 800 },
        { name: "Phong", score: 500 }
    ]

    // Sort DESC
    const sortedPlayers = players.sort((a, b) => b.score - a.score);

    // Print rank players
    sortedPlayers.forEach((players, index) => {
        let rank = index + 1;
        let medal = "";

        if (rank === 1) {
            medal = "🥇";
        } else if (rank === 2) {
            medal = "🥈";
        } else if (rank === 3) {
            medal = "🥉";
        }

        console.log(`${medal} ${rank}. ${players.name} - ${players.score} pts`);
    });
}
printLeaderboard();