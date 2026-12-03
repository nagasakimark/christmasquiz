


   
var PlayerNameField = document.getElementById("fname"),
    HostNameField = document.getElementById("lname"),
    LocalPlayerDot = document.getElementById("playerCol"),
    LocalPlayerName = document.getElementById("localplname"),
    winnerName = document.getElementById("winner"),
    hostID = document.getElementById("hostID");



var SetupScreen = document.getElementById("SetupScreen");

var Pannels = [SetupScreen,                                                //0 (Now setup screen)
    document.getElementById("JoinScreen"),                                 //1
    document.getElementById("LobbyHost"),                                  //2
    document.getElementById("StartConfirm"),                               //3
    document.getElementById("CountDown"),                                  //4
    document.getElementById("LobbyClient"),                                //5
    document.getElementById("GameEnd")]                                    //6


var Rounds = document.getElementById("rounds");


var clientMessage = document.getElementById("clientmessage");
clientMessage.innerHTML = "Loading ..";   

switchPannel(5);  

var interval = setInterval(function() {
    if(document.readyState === 'complete') {
        clearInterval(interval);
        switchPannel(0);
    }    
}, 300);

function switchPannel(int){
    
    for(var i = 0; i <Pannels.length; i++){
        if(i == int) {
            Pannels[i].style.display = "flex";
            Pannels[i].style.flexDirection = "column"; 
            Pannels[i].style.alignItems = "center";
        }
        else Pannels[i].style.display = "none";
    }
}

function onHostClicked(){

    let pname = PlayerNameField.value;

    if(pname.length < 4){ 
        showToast("Player name needs to be at least 4 characters long");
        return;
    }

    Host(pname);

    switchPannel(2);

    setHostUI(true);
}

function OnPracticeClicked(){
    let pname = PlayerNameField.value;

    if(pname.length < 4){ 
        showToast("Player name needs to be at least 4 characters long");
        return;
    }

    Host(pname);

    addCPUplayer();

    switchPannel(2);

    setHostUI(true);
}


function onJoinClicked(){

    let pname = PlayerNameField.value;

    if(pname.length < 4){ 
        showToast("Player name needs to be at least 4 characters long");
        return;
    }

    Create(pname);

    switchPannel(1);    

    setHostUI(false);

}

function onConnectClicked(){

    let hname = HostNameField.value;

    let pname = PlayerNameField.value;

    

    clientMessage.innerHTML = "Connecting ..";    


    Join(pname, hname);

    switchPannel(5);  
}



function setHostID(id){
    hostID.innerHTML = "Host ID : " + id ;
}
function copyHostID(){

    if(peer && peer.id){
        navigator.clipboard.writeText(peer.id).then(() => {
            alert("ID copied");
        });

        
    }
}



function handlevaluechanged1(){
    
    let str = PlayerNameField.value;
    str = str.replace(/[\W_]+/g,"");
    PlayerNameField.value = str;
    
}

function handlevaluechanged2(){
    return;
    let str = HostNameField.value;
    str = str.replace(/[\W_]+/g,"");
    HostNameField.value = str;
    
}



var rnds = 1;
if(Rounds) Rounds.style.display = "none"; // Hide rounds button entirely

function onRoundInc(){
    // Disabled (always 1)
}

function onStartHost(){

    // SKIP StartConfirm (Panel 3)
    onConfirmStart();
}


function onConfirmStart(){
    // Ensure all players appear alive
    // But they aren't crossed out because `game` hasn't started or increased round count yet
    // Actually, sendCountdown will init game.
    sendCountdown();     
    // UI update to clear crossouts?
    updateLeaderboard([SCORE]); 
}

function onRejectStart(){
    switchPannel(2);
}




var Toast = document.getElementById("toastBack"),
    ToastText = document.getElementById("toast");
function showToast(message){

    Toast.style.display = "block";
    
    ToastText.innerHTML = "⚠<br>" + message;
}
function toastclicked(){
    Toast.style.display = "none";
    ToastText.innerHTML = "";
}

var ldb = document.getElementById("leaderboard").getElementsByTagName("tr");

function tEntry(_name, _score, ){
    this.name = _name;
    this.score = _score;
}



function updateLeaderboard(data){
    
    // Data comes as [SCORE, p1Score, p2Score...] which is useful for remote, but we have local State in Players array
    // Let's use Players array directly for more rich data (dead/alive status)
    
    var tbody = document.getElementById("leaderboardBody");
    if(!tbody) return;
    tbody.innerHTML = "";

    // Show All Players
    // Visual indicators for Dead vs Alive
    
    var sorted = Players.slice().sort((a,b) => b.score - a.score); // Keep it sorted by score? Or just list?
    // User asked "track beyblades as they're knocked out". 
    // Maybe sort by: Alive first, then Dead? OR just Score?
    // Let's stick to Score for now as it usually correlates
    
    sorted.forEach((p) => {
         var row = document.createElement("tr");
         
         var colorCell = document.createElement("td");
         
         var dot = document.createElement("div");
         dot.style.width = "10px";
         dot.style.height = "10px";
         dot.style.borderRadius = "50%";
         dot.style.backgroundColor = p.color || hexGenerator(p.ID, false);
         dot.style.margin = "0 auto";
         colorCell.appendChild(dot);
         
         var nameCell = document.createElement("td");
         nameCell.textContent = p.ID;
         nameCell.style.paddingLeft = "10px";

         // Determine alive status
         var isAlive = false;
         
         // If game hasn't started yet, everyone is alive
         // Checking round count or just general 'pre-game' state
         // 'game' object might exist but round might be 0 during setup
         if(typeof game === 'undefined' || !game || (game.roundno === 0 && !game.startTime)){
             isAlive = true;
         } else if(typeof isHost !== 'undefined' && isHost) {
             isAlive = !!p.PlayerObj;
         } else {
             // Client verification via gPlayers
             if(typeof gPlayers !== 'undefined'){
                 var g = gPlayers.find(gp => gp.id === p.ID);
                 if(g && g.dummy) isAlive = true;
             }
         }

         if(!isAlive) {
             nameCell.style.textDecoration = "line-through";
             nameCell.style.color = "rgba(255, 100, 100, 0.7)";
         } else {
             nameCell.style.color = "rgba(150, 242, 255, 0.9)";
         }
         
         var scoreCell = document.createElement("td");
         scoreCell.textContent = p.score;
         scoreCell.style.textAlign = "right";
         scoreCell.style.paddingRight = "10px";
         
         row.appendChild(colorCell);
         row.appendChild(nameCell);
         row.appendChild(scoreCell);
         tbody.appendChild(row);
    });
}

function clearLeaderboard(){

    for(let i = 0; i < ldb.length; i++){
    
        ldb[i].cells[0].style.backgroundColor = "transparent";
        ldb[i].cells[1].innerHTML = "";
        ldb[i].cells[2].innerHTML = "";
    }

}




var ctdntext = Pannels[4].getElementsByClassName("ctdn");

function startCountdown(){
    // Reset countdown index
    ct = 1; // Skip the "Round" text which is usually index 0 [index 0 is #ror]
    // Hide all first
    for(var i=0; i<ctdntext.length; i++) ctdntext[i].style.display = "none";
    
    switchPannel(4);
    UIcountdown();
}

let ct = 0;
function UIcountdown(){

    if(ct-1 >= 0) ctdntext[ct-1].style.display = "none";
    
    if(ct >= ctdntext.length) { 
        ct = 0; 
        return;
    }
    
    ctdntext[ct].style.display = "block";
    
    ct++;    
    // The last element is "Let It Rip" (index 4), maybe faster for that one?
    // Indices: 0=Round, 1=3, 2=2, 3=1, 4=LetItRip
    setTimeout(UIcountdown, ct > 4 ? 400 : 1000); 
}

function gameEnded(){
    
    // Sort players by score (which now reflects survival order: 1pt for first out, max pts for winner)
    // Actually, players array contains Player objects.
    // We need to display the results clearly.
    
    var winnerEl = document.getElementById("winner");
    // Override the massive font size for winner
    winnerEl.style.fontSize = "30px"; 
    winnerEl.style.lineHeight = "1.5";
    winnerEl.style.height = "auto";
    winnerEl.style.marginTop = "20px";
    winnerEl.innerHTML = "";
    
    // Create a container for the list
    var container = document.createElement("div");
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.alignItems = "center";
    container.style.width = "100%";
    
    // Header
    var title = document.createElement("h2");
    title.textContent = "Standings";
    title.style.color = "#e7fbfe";
    title.style.marginBottom = "20px";
    container.appendChild(title);

    // Sort descending by score
    var sorted = Players.slice().sort(function(a, b){return b.score - a.score});
    
    sorted.forEach(function(p, i){
        var row = document.createElement("div");
        row.style.display = "flex";
        row.style.alignItems = "center";
        row.style.justifyContent = "space-between";
        row.style.width = "400px"; // Fixed width for alignment
        row.style.marginBottom = "10px";
        row.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
        row.style.padding = "5px";
        
        // Rank & Name container
        var left = document.createElement("div");
        left.style.display = "flex";
        left.style.alignItems = "center";
        
        var rank = document.createElement("span");
        rank.textContent = (i+1) + ".";
        rank.style.width = "30px";
        rank.style.marginRight = "10px";
        if(i===0) rank.style.color = "gold";
        
        // Colored marker
        var marker = document.createElement("div");
        marker.style.width = "15px";
        marker.style.height = "15px";
        marker.style.borderRadius = "50%";
        // Fix color access: p has no color property directly on it sometimes depending on how it was created
        // But addCustomCPUPlayer sets p.color.
        // Let's ensure fallback.
        marker.style.backgroundColor = p.color || hexGenerator(p.ID, false);
        marker.style.marginRight = "10px";
        
        var name = document.createElement("span");
        name.textContent = p.ID; // Name
        
        left.appendChild(rank);
        left.appendChild(marker);
        left.appendChild(name);
        
        // Score
        var right = document.createElement("span");
        right.textContent = p.score + " pts";
        right.style.fontWeight = "bold";
        
        row.appendChild(left);
        row.appendChild(right);
        container.appendChild(row);
    });
    
    winnerEl.appendChild(container);

    switchPannel(6);
}


function roundUI(data){
    if(!data[1]) return;

    ctdntext[0].innerHTML = data[1];
    ctdntext[0].style.display = "block";

    switchPannel(4);

}

function onBackToMainMenu(){
    window.location.reload();
}

var playagain = document.getElementById("playagain");

function setHostUI(isHost){ playagain.style.display = isHost ? "block" : "none"; }

function onRestartGame(){

    if(!game) return;

    Players.forEach(function(item) {
        item.score = 0;
    });     


    game = null;
    
    onConfirmStart();

    
}

// NEW GAME MODE LOGIC
var setupMode = 'individual';
var individualList = [];
var teamCount = 2;
var currentColorIdx = 0;
var colorOptions = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#00ffff", "#ff00ff", "#ffffff", "#000000", "#ffa500", "#800080"];
var currentCpuColor = colorOptions[0];

function setMode(mode){
    setupMode = mode;
    if(mode == 'individual'){
        document.getElementById('IndividualSetup').style.display = 'flex'; // Changed to flex to use my centering layout
        document.getElementById('TeamSetup').style.display = 'none';
        
        // Fix background color override
        document.getElementById("modeIndividual").style.backgroundColor = '#4CAF50';
        document.getElementById("modeIndividual").style.setProperty('background-color', '#4CAF50', 'important');
        
        document.getElementById("modeTeams").style.backgroundColor = 'transparent';
        document.getElementById("modeTeams").style.setProperty('background-color', 'transparent', 'important');
    } else {
        document.getElementById('IndividualSetup').style.display = 'none';
        document.getElementById('TeamSetup').style.display = 'flex'; // Changed to flex
        
        document.getElementById("modeIndividual").style.backgroundColor = 'transparent';
        document.getElementById("modeIndividual").style.setProperty('background-color', 'transparent', 'important');
        
        document.getElementById("modeTeams").style.backgroundColor = '#4CAF50';
        document.getElementById("modeTeams").style.setProperty('background-color', '#4CAF50', 'important');
        updateTeamPreview();
    }
}

function updateTeamPreview(){
    var count = parseInt(document.getElementById('teamCount').value);
    
    // Safety check just in case
    if(count < 2 || count > 10) return;

    // Add CSS for spinning
    if(!document.getElementById("spinStyle")){
        var style = document.createElement('style');
        style.id = "spinStyle";
        style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } } .spinning-blade { animation: spin 0.2s linear infinite; }`;
        document.head.appendChild(style);
    }
    
    var div = document.getElementById('teamPreview');
    div.innerHTML = "";
    
    for(var i=0; i<count; i++){
        var color = colorOptions[i % colorOptions.length];
        
        var p = document.createElement('div');
        
        // Image Container for Preview
        var imgContainer = document.createElement('div');
        imgContainer.style.position = "relative";
        imgContainer.style.width = "60px";
        imgContainer.style.height = "60px";
        imgContainer.style.border = "2px solid white";
        imgContainer.style.borderRadius = "50%";
        // Use background color to tint the area
        imgContainer.style.backgroundColor = color;
        imgContainer.style.display = "flex";
        imgContainer.style.justifyContent = "center";
        imgContainer.style.alignItems = "center";
        imgContainer.style.overflow = "hidden";
        imgContainer.style.marginBottom = "5px";

        // Spinner Wrapper
        var spinner = document.createElement('div');
        spinner.className = "spinning-blade";
        spinner.style.width = "100%";
        spinner.style.height = "100%";
        spinner.style.position = "relative";

        var baseImg = document.createElement('img');
        baseImg.src = "Public/Assets/Dragoon.png";
        baseImg.style.width = "100%";
        baseImg.style.height = "100%";
        baseImg.style.objectFit = "cover";
        // Multiply effect darkens the image against the background color
        baseImg.style.mixBlendMode = "multiply"; 
        
        var bitChip = document.createElement('img');
        bitChip.src = "Public/Assets/bitchip0.png";
        bitChip.style.position = "absolute";
        bitChip.style.width = "30%";
        bitChip.style.top = "35%";
        bitChip.style.left = "35%";
        bitChip.style.zIndex = "2";

        spinner.appendChild(baseImg);
        spinner.appendChild(bitChip);
        imgContainer.appendChild(spinner);

        var text = document.createElement('span');
        text.textContent = "Team " + (i+1);
        text.style.fontFamily = 'Chathura';
        text.style.fontSize = "20px";
        text.style.textAlign = "center";
        
        p.appendChild(imgContainer);
        p.appendChild(text);

        p.style.display = "flex";
        p.style.flexDirection = "column"; 
        p.style.alignItems = "center";
        p.style.margin = "0 10px";
        
        div.appendChild(p);
    }
}

function cycleColor(){
    currentColorIdx = (currentColorIdx + 1) % colorOptions.length;
    currentCpuColor = colorOptions[currentColorIdx];
    document.getElementById('colorBtn').style.backgroundColor = currentCpuColor;
}

function addIndividualCpu(){
    var name = document.getElementById('cpuName').value;
    if(!name) name = "CPU " + (individualList.length + 1);
    
    individualList.push({name: name, color: currentCpuColor});
    
    var div = document.getElementById('addedList');
    // Changed layout for horizontal display
    var p = document.createElement('div'); 
    
    // Create Beyblade Image
    var imgContainer = document.createElement('div');
    imgContainer.style.position = "relative";
    imgContainer.style.width = "60px";
    imgContainer.style.height = "60px";
    imgContainer.style.marginBottom = "5px";

    var baseImg = document.createElement('img');
    baseImg.src = "Public/Assets/Dragoon.png";
    baseImg.style.width = "100%";
    baseImg.style.height = "100%";
    // Tint using filter drop-shadow or similar is tricky in simple HTML without proper masking
    // A simpler trick: use a colored circle behind a transparent cutout, but Dragoon.png is the blade.
    // Let's use mask-image if possible, or just a background color blend.
    // Easiest reliable way: Separate colored div masked by image, or just a colored background circle 
    // and the image on top with some transparency if it's grayscale.
    
    // BETTER APPROACH: A colored container div, with the image inside using mix-blend-mode
    imgContainer.style.backgroundColor = currentCpuColor;
    imgContainer.style.borderRadius = "50%";
    imgContainer.style.overflow = "hidden";
    imgContainer.style.border = "2px solid white";
    imgContainer.style.display = "flex";
    imgContainer.style.justifyContent = "center";
    imgContainer.style.alignItems = "center";
    
    baseImg.style.mixBlendMode = "multiply"; // Or hard-light depending on asset
    
    imgContainer.appendChild(baseImg);

    // BitChip
    var bitChip = document.createElement('img');
    bitChip.src = "Public/Assets/bitchip0.png";
    bitChip.style.position = "absolute";
    bitChip.style.width = "30%";
    bitChip.style.top = "35%";
    bitChip.style.left = "35%";
    bitChip.style.zIndex = "2";
    imgContainer.appendChild(bitChip);
    
    
    var text = document.createElement('span');
    text.textContent = name;
    text.style.fontFamily = 'Chathura';
    text.style.fontSize = "20px";
    text.style.textAlign = "center";
    text.style.width = "80px";
    text.style.overflow = "hidden";
    text.style.whiteSpace = "nowrap";
    text.style.textOverflow = "ellipsis";
    
    p.appendChild(imgContainer);
    p.appendChild(text);
    p.style.display = "flex";
    p.style.flexDirection = "column";
    p.style.alignItems = "center";
    p.style.margin = "0 10px";
    
    div.appendChild(p);
    
    // Auto scroll to right
    var container = document.getElementById('addedListContainer');
    if(container) container.scrollLeft = container.scrollWidth;

    document.getElementById('cpuName').value = "";
    cycleColor(); 
}


function startCpuGame(){
    
    isHost = true; // We are hosting the local game
    
    // Clear existing players just in case
    // Do NOT clear the stage, just remove the players
    if(gPlayers){
        gPlayers.forEach(function(p){
            if(p.clear) p.clear();
        });
    }
    gPlayers = [];
    Players = [];
    
    // Actually, let's just use the existing addCPUPlayer function which we will define soon.
    
    if(setupMode == 'individual'){
        if(individualList.length < 2){
            alert("Please add at least 2 Beyblades!");
            return;
        }
        individualList.forEach(function(cpu){
            addCustomCPUPlayer(cpu.name, cpu.color);
        });
    } else {
        var count = parseInt(document.getElementById('teamCount').value);
        if(count < 2 || count > 10) {
            alert("Please choose between 2 and 10 teams.");
            return;
        }
        for(var i=0; i<count; i++){
            // Use predefined colors for teams
            var color = colorOptions[i % colorOptions.length];
            addCustomCPUPlayer("Team " + (i+1), color);
        }
    }

    // Set spawn positions evenly around the arena
    // Use a slightly varied radius to prevent perfect symmetry if desired, but fixed for fairness
    var radius = 350; 
    Players.forEach(function(p, i){
        // Start angle offset by -90 deg (top) or random
        var angleOffset = -Math.PI/2; 
        var angle = angleOffset + (i / Players.length) * Math.PI * 2;
        
        if(!p.target) p.target = Matter.Vector.create(0, 0);
        p.target.x = Math.cos(angle) * radius;
        p.target.y = Math.sin(angle) * radius;
        
        // Also reset CPU state so they don't immediately target center
        if(p.isCpu && p.cpuState){
             p.cpuState.mode = 'attack'; 
             p.cpuState.timer = 0;
        }
    });

    onConfirmStart(); 
}

