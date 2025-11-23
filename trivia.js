const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const questions = [
    {
        question: "What is the largest mammal on the planet?",
        options: ["Blue Whale", "Elephant", "Sperm Whale", "Giraffe"],
        answer: "Blue Whale"
    },
    {
        question: "What is the fastest land mammal?",
        options: ["Horse", "Cheetah", "Greyhound", "Roadrunner"],
        answer: "Cheetah"
    },
    {
        question: "What is a group of lions called?",
        options: ["A herd", "A family", "A pack", "A pride"],
        answer: "A pride"
    }
];

// Ask questions
function askQuestion(q, timeLimit, callback) {
    console.log(`\n${q.question}`);
    q.options.forEach((opt, i) => console.log(`${i + 1}. ${opt}`));

    let answered = false;

    const timer = setTimeout(() => {
        if (!answered) {
            console.log(`\n⏰ Uh oh, your time ran out! The correct answer is: ${q.answer}`);
            answered = true;
            callback(false);
        }
    }, timeLimit);

    rl.question(`Your answer (enter the number) [${timeLimit / 1000} sec]: `, (input) => {
        if (answered) return;
        answered = true;
        clearTimeout(timer);

        const choice = parseInt(input);
        if (!isNaN(choice) && choice >= 1 && choice <= q.options.length) {
            const selected = q.options[choice - 1];
            if (selected === q.answer) {
                console.log("✅ Correct, way to go!");
                callback(true);
            } else {
                console.log(`❌ Whoops, that's incorrect! The correct answer is: ${q.answer}`);
                callback(false);
            }
        } else {
            console.log("❌ Invalid choice. Question marked incorrect.");
            callback(false);
        }
    });
}

// Start the game
function startGame() {
    console.log("🎉 Welcome to Melissa's Trivia Game! 🎉");
    console.log("Instructions: Please enter the number of your choice.");

    let score = 0;
    let index = 0;
    const results = [];
    const startTime = Date.now();

    function nextQuestion() {
        if (index < questions.length) {
            askQuestion(questions[index], 10000, (correct) => {
                if (correct) score++;
                results.push({ question: questions[index].question, correct });
                index++;
                nextQuestion();
            });
        } else {
            const endTime = Date.now();
            const timeTaken = ((endTime - startTime) / 1000).toFixed(2);

            console.log("\n🏁 Quiz Complete!");
            console.log(`Score: ${score}/${questions.length}`);
            console.log(`Percentage: ${((score / questions.length) * 100).toFixed(2)}%`);
            console.log(`Time taken: ${timeTaken} seconds`);

            console.log("\nQuestion Results:");
            results.forEach((res, i) => {
                console.log(`${i + 1}. ${res.question} - ${res.correct ? "✅ Correct" : "❌ Incorrect"}`);
            });

            rl.question("\nWould you like to play again? (yes/no): ", (answer) => {
                if (answer.toLowerCase() === "yes") startGame();
                else {
                    console.log("Thank you for playing Melissa's Trivia Game. Come back soon!");
                    rl.close();
                }
            });
        }
    }

    nextQuestion();
}

//Let's go. Good luck!
startGame();