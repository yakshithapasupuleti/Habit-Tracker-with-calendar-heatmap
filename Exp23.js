const heatmap = document.getElementById("heatmap");
let data = JSON.parse(localStorage.getItem("habitData")) || {};

function formatDate(date){
  return date.toISOString().split("T")[0];
}

function generateHeatmap(){
  heatmap.innerHTML = "";

  let today = new Date();

  for(let i=89;i>=0;i--){
    let d = new Date();
    d.setDate(today.getDate()-i);

    let key = formatDate(d);
    let value = data[key] || 0;

    let box = document.createElement("div");
    box.classList.add("day");

    if(value===1) box.classList.add("level1");
    if(value===2) box.classList.add("level2");
    if(value===3) box.classList.add("level3");
    if(value>=4) box.classList.add("level4");

    box.title = key + " : " + value;
    heatmap.appendChild(box);
  }

  updateInsights();
}

function logHabit(){
  let date = document.getElementById("dateInput").value;
  if(!date) return alert("Select a date!");

  data[date] = (data[date] || 0) + 1;

  localStorage.setItem("habitData", JSON.stringify(data));
  generateHeatmap();
}
function updateInsights(){
  let keys = Object.keys(data);
  document.getElementById("totalDays").innerText = keys.length;

  let streak = 0;
  let today = new Date();

  for(let i=0;i<365;i++){
    let d = new Date();
    d.setDate(today.getDate()-i);

    let key = formatDate(d);
    if(data[key]) streak++;
    else break;
  }

  document.getElementById("streak").innerText = streak;

  let success = Math.round((keys.length/90)*100);
  document.getElementById("successRate").innerText = success+"%";
}

function clearData(){
  if(confirm("Clear all data?")){
    localStorage.removeItem("habitData");
    data={};
    generateHeatmap();
  }
}

generateHeatmap();
