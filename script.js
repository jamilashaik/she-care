// USERS
let currentUser = JSON.parse(localStorage.getItem("sheUser")) || null;

// HEALTH DATA
const healthData = {

    "PCOD": {
        problem: "PCOD is a hormonal condition where ovaries produce immature eggs.",
        precautions: "Exercise daily, avoid stress, sleep properly.",
        eat: "Spinach, flax seeds, fruits, nuts.",
        avoid: "Junk food, sugary drinks, oily food.",
        types: "Insulin resistant PCOD, inflammatory PCOD.",
        video: "https://www.youtube.com/results?search_query=pcod+exercise+for+women",

        seasons: {
            summer: {
                eat: [
                    "Coconut water",
                    "Cucumber",
                    "Watermelon",
                    "Buttermilk",
                    "Sprouts",
                    "Millet foods",
                    "Leafy vegetables"
                ],
                avoid: [
                    "Soft drinks",
                    "Ice creams regularly",
                    "White bread",
                    "Fried foods",
                    "Excess sugar"
                ]
            },

            rainy: {
                eat: [
                    "Ginger tea",
                    "Warm soups",
                    "Moong dal",
                    "Steamed foods",
                    "Garlic"
                ],
                avoid: [
                    "Street food",
                    "Oily snacks",
                    "Uncovered foods"
                ]
            },

            winter: {
                eat: [
                    "Ragi",
                    "Nuts",
                    "Sesame seeds",
                    "Eggs",
                    "Palak",
                    "Protein-rich foods"
                ],
                avoid: [
                    "Too many sweets",
                    "Heavy fried foods",
                    "Late-night overeating"
                ]
            }
        }
    },

    "PCOS": {
        problem: "PCOS is a hormonal disorder causing irregular periods.",
        precautions: "Maintain healthy weight and regular exercise.",
        eat: "Protein foods, vegetables, omega 3 foods.",
        avoid: "Sugar, bakery items, processed food.",
        types: "Insulin resistant, adrenal PCOS.",
        video: "https://www.youtube.com/results?search_query=pcos+exercise+for+women",

        seasons: {
            summer: {
                eat: [
                    "Coconut water",
                    "Cucumber",
                    "Watermelon",
                    "Buttermilk",
                    "Sprouts",
                    "Millet foods",
                    "Leafy vegetables"
                ],
                avoid: [
                    "Soft drinks",
                    "Ice creams regularly",
                    "White bread",
                    "Fried foods",
                    "Excess sugar"
                ]
            },

            rainy: {
                eat: [
                    "Ginger tea",
                    "Warm soups",
                    "Moong dal",
                    "Steamed foods",
                    "Garlic"
                ],
                avoid: [
                    "Street food",
                    "Oily snacks",
                    "Uncovered foods"
                ]
            },

            winter: {
                eat: [
                    "Ragi",
                    "Nuts",
                    "Sesame seeds",
                    "Eggs",
                    "Palak",
                    "Protein-rich foods"
                ],
                avoid: [
                    "Too many sweets",
                    "Heavy fried foods",
                    "Late-night overeating"
                ]
            }
        }
    },

    "Heavy Bleeding": {
        problem: "Heavy bleeding means excessive blood flow during periods.",
        precautions: "Consult doctor if severe, stay hydrated.",
        eat: "Iron rich foods, dates, spinach.",
        avoid: "Caffeine and processed foods.",
        types: "Hormonal bleeding, fibroid bleeding.",
        video: "https://www.youtube.com/results?search_query=exercise+for+heavy+periods",

        seasons: {
            summer: {
                eat: [
                    "Watermelon",
                    "Coconut water",
                    "Spinach",
                    "Dates",
                    "Beetroot",
                    "Pomegranate"
                ],
                avoid: [
                    "Too much tea/coffee",
                    "Salty junk foods",
                    "Skipping meals"
                ]
            },

            rainy: {
                eat: [
                    "Warm iron-rich soups",
                    "Moong dal",
                    "Amla",
                    "Raisins"
                ],
                avoid: [
                    "Excess oily foods",
                    "Very spicy foods"
                ]
            },

            winter: {
                eat: [
                    "Jaggery",
                    "Sesame seeds",
                    "Palak",
                    "Eggs",
                    "Warm healthy meals"
                ],
                avoid: [
                    "Heavy sweets",
                    "Excess bakery foods"
                ]
            }
        }
    },

    "White Discharge": {
        problem: "White discharge is normal unless it smells or causes itching.",
        precautions: "Maintain hygiene and drink water.",
        eat: "Yogurt, fruits, vegetables.",
        avoid: "Too much sugar and junk food.",
        types: "Normal discharge, infection discharge.",
        video: "https://www.youtube.com/results?search_query=women+pelvic+exercise",

        seasons: {
            summer: {
                eat: [
                    "Curd",
                    "Water-rich fruits",
                    "Coconut water",
                    "Fresh vegetables"
                ],
                avoid: [
                    "Too much sugar",
                    "Tight synthetic clothes",
                    "Dehydration"
                ]
            },

            rainy: {
                eat: [
                    "Garlic",
                    "Herbal tea",
                    "Warm homemade foods",
                    "Probiotic foods"
                ],
                avoid: [
                    "Wet clothes for long time",
                    "Street food",
                    "Excess moisture"
                ]
            },

            winter: {
                eat: [
                    "Soup",
                    "Fruits",
                    "Protein foods",
                    "Warm water"
                ],
                avoid: [
                    "Poor hygiene",
                    "Excess junk food"
                ]
            }
        }
    },

    "Brown Discharge": {
        problem: "Brown discharge is usually old blood leaving body.",
        precautions: "Track periods and consult doctor if frequent.",
        eat: "Vitamin C fruits and iron foods.",
        avoid: "Stress and unhealthy diet.",
        types: "Before periods, after periods.",
        video: "https://www.youtube.com/results?search_query=women+health+exercise",

        seasons: {
            summer: {
                eat: [
                    "Water-rich fruits",
                    "Iron foods",
                    "Coconut water"
                ],
                avoid: [
                    "Dehydration",
                    "Junk foods"
                ]
            },

            rainy: {
                eat: [
                    "Fresh homemade foods",
                    "Ginger tea",
                    "Fruits"
                ],
                avoid: [
                    "Oily foods",
                    "Unhygienic foods"
                ]
            },

            winter: {
                eat: [
                    "Iron-rich foods",
                    "Warm balanced meals",
                    "Nuts and seeds"
                ],
                avoid: [
                    "Excess sweets",
                    "Overeating late night"
                ]
            }
        }
    },

    "Thyroid": {
        problem: "Thyroid affects metabolism and hormones.",
        precautions: "Take medicines regularly and monitor hormones.",
        eat: "Whole grains, nuts, eggs.",
        avoid: "Processed foods and excess soy.",
        types: "Hypothyroidism and Hyperthyroidism.",
        video: "https://www.youtube.com/results?search_query=thyroid+exercise+for+women",

        seasons: {
            summer: {
                eat: [
                    "Coconut water",
                    "Fruits",
                    "Curd",
                    "Lemon water",
                    "Light homemade meals"
                ],
                avoid: [
                    "Processed foods",
                    "Excess caffeine",
                    "Very oily foods"
                ]
            },

            rainy: {
                eat: [
                    "Warm soups",
                    "Herbal tea",
                    "Protein foods",
                    "Fresh cooked meals"
                ],
                avoid: [
                    "Junk food",
                    "Cold stale foods"
                ]
            },

            winter: {
                eat: [
                    "Eggs",
                    "Fish",
                    "Nuts",
                    "Seeds",
                    "Iron-rich foods",
                    "Warm meals"
                ],
                avoid: [
                    "Excess sugary foods",
                    "Too much raw cabbage/broccoli daily"
                ]
            }
        }
    }

};
    

// PAGE NAVIGATION
function showPage(id){

    document.querySelectorAll(".page").forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// DASHBOARD NAVIGATION
function showSection(id){

    document.querySelectorAll(".dash-section").forEach(sec=>{
        sec.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// REGISTER
document.getElementById("registerForm").addEventListener("submit",function(e){

    e.preventDefault();

    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const pass = document.getElementById("regPass").value;

    const user = {
        name,
        email,
        pass
    };

    localStorage.setItem("sheUser",JSON.stringify(user));

    alert("Registration Successful");

    showPage("loginPage");
});

// LOGIN
document.getElementById("loginForm").addEventListener("submit",function(e){

    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPass").value;

    const storedUser = JSON.parse(localStorage.getItem("sheUser"));

    if(
        storedUser &&
        storedUser.email === email &&
        storedUser.pass === pass
    ){

        currentUser = storedUser;

        document.getElementById("navButtons").classList.add("hidden");

        document.getElementById("userNav").classList.remove("hidden");

        document.getElementById("userName").innerText =
        currentUser.name;

        document.getElementById("welcomeUser").innerText =
        currentUser.name;

        showPage("dashboardPage");

    }else{
        alert("Invalid Email or Password");
    }
});

// LOGOUT
function logout(){

    localStorage.removeItem("sheUser");

    location.reload();
}
// HEALTH DETAILS
function openHealth(name){

    const data = healthData[name];

    document.getElementById("modalBody").innerHTML = `

        <div class="health-header">
            <h1>${name}</h1>
            <p class="health-subtitle">
                Personalized women's wellness guidance 💜
            </p>
        </div>

        <div class="health-section glass-card">

            <div class="health-icon">
                <i class="fas fa-heartbeat"></i>
            </div>

            <div>
                <h3>What Problem Is It?</h3>
                <p>${data.problem}</p>
            </div>

        </div>

        <div class="health-section glass-card">

            <div class="health-icon">
                <i class="fas fa-shield-heart"></i>
            </div>

            <div>
                <h3>Precautions</h3>
                <p>${data.precautions}</p>
            </div>

        </div>

        <div class="health-section glass-card">

            <div class="health-icon">
                <i class="fas fa-apple-whole"></i>
            </div>

            <div>
                <h3>Foods To Eat</h3>
                <p>${data.eat}</p>
            </div>

        </div>

        <div class="health-section glass-card">

            <div class="health-icon">
                <i class="fas fa-ban"></i>
            </div>

            <div>
                <h3>Foods To Avoid</h3>
                <p>${data.avoid}</p>
            </div>

        </div>

        <div class="health-section glass-card">

            <div class="health-icon">
                <i class="fas fa-notes-medical"></i>
            </div>

            <div>
                <h3>Types Of Problems</h3>
                <p>${data.types}</p>
            </div>

        </div>

        <br>

        <div class="season-title">
            <h2>🌸 Season-Wise Food Chart</h2>
        </div>

        <br>

        <!-- SUMMER -->
        <div class="season-card summer-card">

            <div class="season-head">
                ☀️ Summer
            </div>

            <div class="season-content">

                <div class="season-list">
                    <h4>Eat</h4>

                    <ul>
                        ${data.seasons.summer.eat.map(item =>
                            `<li>${item}</li>`).join("")}
                    </ul>
                </div>

                <div class="season-list avoid-list">
                    <h4>Avoid</h4>

                    <ul>
                        ${data.seasons.summer.avoid.map(item =>
                            `<li>${item}</li>`).join("")}
                    </ul>
                </div>

            </div>

        </div>

        <br>

        <!-- RAINY -->
        <div class="season-card rainy-card">

            <div class="season-head">
                🌧️ Rainy Season
            </div>

            <div class="season-content">

                <div class="season-list">
                    <h4>Eat</h4>

                    <ul>
                        ${data.seasons.rainy.eat.map(item =>
                            `<li>${item}</li>`).join("")}
                    </ul>
                </div>

                <div class="season-list avoid-list">
                    <h4>Avoid</h4>

                    <ul>
                        ${data.seasons.rainy.avoid.map(item =>
                            `<li>${item}</li>`).join("")}
                    </ul>
                </div>

            </div>

        </div>

        <br>

        <!-- WINTER -->
        <div class="season-card winter-card">

            <div class="season-head">
                ❄️ Winter
            </div>

            <div class="season-content">

                <div class="season-list">
                    <h4>Eat</h4>

                    <ul>
                        ${data.seasons.winter.eat.map(item =>
                            `<li>${item}</li>`).join("")}
                    </ul>
                </div>

                <div class="season-list avoid-list">
                    <h4>Avoid</h4>

                    <ul>
                        ${data.seasons.winter.avoid.map(item =>
                            `<li>${item}</li>`).join("")}
                    </ul>
                </div>

            </div>

        </div>

    `;

    document.getElementById("exerciseLink").href =
    data.video;

    document.getElementById("healthModal").style.display =
    "flex";
}

// CHAT
function sendMessage(){

    const input = document.getElementById("chatInput");

    const message = input.value.trim();

    if(message === "") return;

    const chat = document.getElementById("chatHistory");

    chat.innerHTML += `
        <div class="chat-msg user">
            ${message}
        </div>
    `;

    let reply =
    "Stay hydrated, eat healthy food, and consult a doctor for proper medical advice.";

    Object.keys(healthData).forEach(key=>{

        if(message.toLowerCase().includes(key.toLowerCase())){

            reply =
            `${healthData[key].problem}
            Eat: ${healthData[key].eat}
            Avoid: ${healthData[key].avoid}`;
        }
    });

    setTimeout(()=>{

        chat.innerHTML += `
            <div class="chat-msg ai">
                ${reply}
            </div>
        `;

        chat.scrollTop = chat.scrollHeight;

    },700);

    input.value = "";
}

// CALENDAR
let currentDate = new Date();

const monthNames = [
    "January","February","March","April",
    "May","June","July","August",
    "September","October","November","December"
];

function renderCalendar(){

    const calendarGrid =
    document.getElementById("calendarGrid");

    const monthYear =
    document.getElementById("monthYear");

    if(!calendarGrid || !monthYear) return;

    calendarGrid.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.innerText =
    `${monthNames[month]} ${year}`;

    const firstDay =
    new Date(year,month,1).getDay();

    const totalDays =
    new Date(year,month + 1,0).getDate();

    for(let i=0;i<firstDay;i++){

        const empty =
        document.createElement("div");

        calendarGrid.appendChild(empty);
    }

    for(let day=1;day<=totalDays;day++){

        const dayBox =
        document.createElement("div");

        dayBox.classList.add("cal-day");

        const event =
        localStorage.getItem(
        `event-${month}-${day}`);

        if(event){

            dayBox.classList.add("event-day");

            dayBox.innerHTML =
            `${day}<br><small>📌</small>`;
        }else{

            dayBox.innerText = day;
        }

        dayBox.onclick = ()=>{

            const eventText =
            prompt("Enter Event");

            if(eventText){

                localStorage.setItem(
                `event-${month}-${day}`,
                eventText);

                renderCalendar();
            }
        };

        const today = new Date();

        if(
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ){

            dayBox.classList.add("today");
        }

        calendarGrid.appendChild(dayBox);
    }
}

function prevMonth(){

    currentDate.setMonth(
    currentDate.getMonth()-1);

    renderCalendar();
}

function nextMonth(){

    currentDate.setMonth(
    currentDate.getMonth()+1);

    renderCalendar();
}

renderCalendar();

// REMINDER
function addReminder(){

    const text =
    document.getElementById("reminderText").value;

    const time =
    document.getElementById("reminderTime").value;

    if(text === "" || time === "") return;

    const reminderList =
    document.getElementById("reminderList");

    const div =
    document.createElement("div");

    div.classList.add("reminder-item");

    div.innerHTML =
    `<b>${text}</b><br>${time}`;

    reminderList.appendChild(div);

    setInterval(()=>{

        const now = new Date();

        const currentTime =
        now.toTimeString().slice(0,5);

        if(currentTime === time){

            alert(text);
        }

    },60000);

    document.getElementById("reminderText").value = "";
    document.getElementById("reminderTime").value = "";
}

// AUTO LOGIN
if(currentUser){

    document.getElementById("navButtons").classList.add("hidden");

    document.getElementById("userNav").classList.remove("hidden");

    document.getElementById("userName").innerText =
    currentUser.name;

    document.getElementById("welcomeUser").innerText =
    currentUser.name;

    showPage("dashboardPage");
}
// CLOSE MODAL
function closeModal(){

    document.getElementById("healthModal").style.display = "none";

}
