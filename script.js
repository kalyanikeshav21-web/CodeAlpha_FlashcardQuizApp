const initialCards = [
    { question: "What is HTML?", answer: "HyperText Markup Language" },
    { question: "What is CSS?", answer: "Cascading Style Sheets" },
    { question: "What is JavaScript?", answer: "A programming language used to make web pages interactive." }
];

const get = id => document.getElementById(id);

let cards = JSON.parse(localStorage.getItem("flashcards") || "null")
    || initialCards;
let current = 0;
let editing = false;

function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(cards));
}

function resetForm() {
    get("card-form").reset();
    editing = false;
    get("save").textContent = "Add Card";
}

function showCard() {
    const empty = cards.length === 0;
    get("count").textContent = empty ? "0 cards" :
        `Card ${current + 1} of ${cards.length}`;
    get("question").textContent = empty ?
        "Add a new flashcard to begin." : cards[current].question;
    get("answer").textContent = empty ? "" : cards[current].answer;
    get("answer").hidden = true;
    get("show").textContent = "Show Answer";

    ["show", "previous", "next", "edit", "delete"].forEach(id => {
        get(id).disabled = empty;
    });
}

get("show").onclick = () => {
    get("answer").hidden = !get("answer").hidden;
    get("show").textContent = get("answer").hidden ?
        "Show Answer" : "Hide Answer";
};

get("next").onclick = () => {
    current = (current + 1) % cards.length;
    resetForm();
    showCard();
};

get("previous").onclick = () => {
    current = (current - 1 + cards.length) % cards.length;
    resetForm();
    showCard();
};

get("card-form").onsubmit = event => {
    event.preventDefault();
    const question = get("new-question").value.trim();
    const answer = get("new-answer").value.trim();
    if (!question || !answer) return;

    if (editing) {
        cards[current] = { question, answer };
    } else {
        cards.push({ question, answer });
        current = cards.length - 1;
    }

    saveCards();
    resetForm();
    showCard();
};

get("edit").onclick = () => {
    get("new-question").value = cards[current].question;
    get("new-answer").value = cards[current].answer;
    editing = true;
    get("save").textContent = "Save Changes";
    get("new-question").focus();
};

get("delete").onclick = () => {
    if (!confirm("Delete this flashcard?")) return;
    cards.splice(current, 1);
    current = Math.max(0, Math.min(current, cards.length - 1));
    saveCards();
    resetForm();
    showCard();
};

showCard();