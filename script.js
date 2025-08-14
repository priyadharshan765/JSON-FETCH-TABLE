const data = [
    { col1: "Apple", col2: "Red", col3: "Fruit", col4: "Sweet" },
    { col1: "Carrot", col2: "Orange", col3: "Vegetable", col4: "Crunchy" },
    { col1: "Banana", col2: "Yellow", col3: "Fruit", col4: "Soft" },
    { col1: "Spinach", col2: "Green", col3: "Vegetable", col4: "Leafy" }
];
const box = document.getElementById("box");
data.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${item.col1}</td>
        <td>${item.col2}</td>
        <td>${item.col3}</td>
        <td>${item.col4}</td>
    `;
    box.appendChild(tr);
});
