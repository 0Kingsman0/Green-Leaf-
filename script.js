// 1. Filter Plant Cards on categories.html
function filterPlants() {
  let selected = document.getElementById("catSelect").value;
  let cards = document.querySelectorAll(".plant-card");

  for (let i = 0; i < cards.length; i++) {
    let category = cards[i].getAttribute("data-cat");
    if (selected === "all" || category === selected) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

// 2. Water Volume Calculator on watering.html
function calculateWater() {
  let pot = Number(document.getElementById("potSize").value);
  let rate = Number(document.getElementById("plantType").value);

  if (pot <= 0) {
    document.getElementById("waterOutput").innerText = "Please enter a valid pot diameter.";
    return;
  }

  let totalWater = pot * rate;
  document.getElementById("waterOutput").innerText = "Recommended Water: " + totalWater + " ml per session.";
}

// 3. DOM Manipulation (Add/Remove Task) on tips.html
function addTask() {
  let input = document.getElementById("taskInput");
  if (input.value.trim() === "") {
    alert("Please enter a task first!");
    return;
  }

  let li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";
  li.innerText = input.value;

  let delBtn = document.createElement("button");
  delBtn.className = "btn btn-danger btn-sm";
  delBtn.innerText = "Remove";
  delBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

// 4. Fetch API JSON Demo on tips.html
function loadJsonTips() {
  let sampleData = [
    { season: "Summer", tip: "Water plants early in the morning before 8 AM." },
    { season: "Winter", tip: "Reduce watering frequency and keep plants away from cold drafts." }
  ];
  let url = "data:application/json," + encodeURIComponent(JSON.stringify(sampleData));

  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      let html = "<ul>";
      for (let i = 0; i < data.length; i++) {
        html += "<li><strong>" + data[i].season + ":</strong> " + data[i].tip + "</li>";
      }
      html += "</ul>";
      document.getElementById("jsonTipsBox").innerHTML = html;
    });
}

// 5. Well-Formed XML String & DOMParser on xml-contact.html
const xmlText = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE garden [
  <!ELEMENT garden (plant+)>
  <!ELEMENT plant (name, category, water)>
  <!ATTLIST plant id ID #REQUIRED>
  <!ELEMENT name (#PCDATA)>
  <!ELEMENT category (#PCDATA)>
  <!ELEMENT water (#PCDATA)>
]>
<garden>
  <plant id="P1">
    <name>Snake Plant</name>
    <category>Indoor</category>
    <water>150 ml</water>
  </plant>
  <plant id="P2">
    <name>Hibiscus</name>
    <category>Outdoor</category>
    <water>500 ml</water>
  </plant>
  <plant id="P3">
    <name>Aloe Vera</name>
    <category>Succulent</category>
    <water>100 ml</water>
  </plant>
</garden>`;

window.onload = function () {
  let codeBox = document.getElementById("xmlCodeDisplay");
  if (codeBox) {
    codeBox.textContent = xmlText;
  }
};

function parseXmlData() {
  let parser = new DOMParser();
  let xmlDoc = parser.parseFromString(xmlText, "text/xml");
  let plants = xmlDoc.getElementsByTagName("plant");

  let table = "<table class='table table-bordered'><tr><th>ID</th><th>Plant Name</th><th>Category</th><th>Water</th></tr>";
  for (let i = 0; i < plants.length; i++) {
    let id = plants[i].getAttribute("id");
    let name = plants[i].getElementsByTagName("name")[0].textContent;
    let cat = plants[i].getElementsByTagName("category")[0].textContent;
    let water = plants[i].getElementsByTagName("water")[0].textContent;
    table += "<tr><td>" + id + "</td><td>" + name + "</td><td>" + cat + "</td><td>" + water + "</td></tr>";
  }
  table += "</table>";
  document.getElementById("xmlTableOutput").innerHTML = table;
}

// 6. Form Validation on xml-contact.html
function validateForm() {
  let name = document.getElementById("userName").value.trim();
  let email = document.getElementById("userEmail").value.trim();
  let msg = document.getElementById("userMsg").value.trim();
  let output = document.getElementById("formMessage");

  if (name.length < 3) {
    output.style.color = "red";
    output.innerText = "Error: Name must be at least 3 characters.";
    return false;
  }
  if (!email.includes("@") || !email.includes(".")) {
    output.style.color = "red";
    output.innerText = "Error: Enter a valid email address.";
    return false;
  }
  if (msg.length < 10) {
    output.style.color = "red";
    output.innerText = "Error: Question must be at least 10 characters.";
    return false;
  }

  output.style.color = "green";
  output.innerText = "Success! Thank you, " + name + ". Your question has been submitted.";
  return false;
}
