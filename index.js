const grid = document.getElementById("grid");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const activities=[
    "Football",
    "Study",
    "Rest",
    "bathing",
    "Eat",
    "Play",
    "Work",
    "Music"
    
];

activities.forEach(activity => {
    const div = document.createElement("div");
    div.classList.add("item");
    div.textContent = activity;
    grid.appendChild(div);
});

btn.addEventListener("click",() => {
    const items = document.querySelectorAll(".item");

    const randomIdex = Math.floor(Math.random() * activities.length);
    const chosen = activities[randomIdex];

    items.forEach(item => item.classList.remove("active"));
    items[randomIdex].classList.add("active");
    result.textContent = " you have to do : " + chosen;
})