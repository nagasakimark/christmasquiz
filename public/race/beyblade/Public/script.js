


var Engine = Matter.Engine,
Render = Matter.Render,
Runner = Matter.Runner,
Bodies = Matter.Bodies,
Events = Matter.Events,
Composite = Matter.Composite;

// create an engine
var engine = Engine.create();


engine.world.gravity.x = 0;
engine.world.gravity.y = 0;
engine.enableSleeping = false;
engine.positionIterations = 10;
/*
var render = Render.create({
    element: document.body,
    engine: engine   
   
});
render.canvas.height = 800;
render.canvas.width = 1200;
render.context.translate(600, 400);
render.context.scale(0.5,0.5);
Render.run(render);*/

const boxpointlist =
[
    {x:	0	,y:	753	,a:	0	,bs:	522	},
    {x:	-198.03	,y:	544.082	,a:	0.349066	,bs:	174	},
    {x:	-570.204	,y:	-100.543	,a:	1.74533	,bs:	174	},
    {x:	-653	,y:	-376	,a:	2.094396	,bs:	522	},
    {x:	-372.174	,y:	-443.54	,a:	2.443462	,bs:	174	},
    {x:	198.03	,y:	544.082	,a:	-0.349066	,bs:	174	},
    {x:	570.204	,y:	-100.543	,a:	-1.74533	,bs:	174	},
    {x:	653	,y:	-376	,a:	-2.094396	,bs:	522	},
    {x:	372.174	,y:	-443.54	,a:	-2.443462	,bs:	174	}   
 
];
boxpointlist.forEach(function(point){

    let box = Bodies.rectangle(point.x, point.y, point.bs, point.bs);
    box.restitution = 0;
    Matter.Body.setAngle(box, point.a);
    Matter.Body.setStatic(box, true);

    Composite.add(engine.world, box);
});

window.addEventListener('keydown', function(event) {
    const key = event.key; // "ArrowRight", "ArrowLeft", "ArrowUp", or "ArrowDown"


    switch (event.key) {
    case "ArrowLeft":
        
        break;
    case "ArrowRight":
        
        break;  
    case "ArrowUp":
        
        break;
    case "ArrowDown":

        break;

    case "r":
        break;

    case "F5":
        
  
        break;   

    case "Enter":
       

        break;
                
    
}
});

 

var Target = Matter.Vector.create(0,0);

var isTouch, isMouse;

document.onpointermove  = (event) => {
    if(!isTouch && !isMouse){
        isMouse = event.pointerType == "mouse";
        isTouch = !isMouse;
    }
    if(isMouse) mousemove(event);
    if(isTouch) ontouch(event);
}
document.onlostpointercapture  = () => {lx = null; ly = null;
}

function mousemove(event){
        

    if(!S || !Xo || !Yo || !app) return;

    Target.x = (event.clientX-Xo) / S;
    Target.y = (event.clientY-Yo) / S;

    pointerGreen.position.x = event.clientX;
    pointerGreen.position.y = event.clientY;

    if(Matter.Vector.magnitudeSquared(Target) > 160000){ 
        Target = Matter.Vector.mult(Matter.Vector.normalise(Target), 400);        
    }

    pointerGrey.position.x = Target.x * S + Xo;
    pointerGrey.position.y = Target.y * S + Yo;

}

var dx, dy, lx, ly;

function ontouch(event){

    if(!S || !Xo || !Yo || !app) return;

    if(!dx || !dy) {dx = Xo; dy = Yo;}

    
    if(!lx || !ly) {lx = event.clientX; ly = event.clientY; return;}

    dx += (event.clientX - lx); dy += (event.clientY - ly);    

    dx = Math.max(0, dx); dy = Math.max(0, dy);
    dx = Math.min(X2o, dx); dy = Math.min(Y2o, dy);


    Target.x = (dx-Xo) / S;
    Target.y = (dy-Yo) / S;

    pointerGreen.position.x = dx;
    pointerGreen.position.y = dy;

    if(Matter.Vector.magnitudeSquared(Target) > 160000){ 
        Target = Matter.Vector.mult(Matter.Vector.normalise(Target), 400);        
    }

    pointerGrey.position.x = Target.x * S + Xo;
    pointerGrey.position.y = Target.y * S + Yo;

    lx = event.clientX; ly = event.clientY;
}

var strikes = [];

function strike(_bodyA, _bodyB){
    
    this. bodyA = _bodyA;
    this.bodyB = _bodyB;
}

function applystrike(bodyA, bodyB, forceScale){
    if(!bodyA || !bodyB) return;
    if(forceScale === undefined) forceScale = 1.0;

    let dd = Matter.Vector.normalise(Matter.Vector.sub(bodyB.position, bodyA.position)),
        ff = Matter.Vector.magnitude(Matter.Vector.sub(bodyB.velocity, bodyA.velocity));

    Matter.Body.applyForce(bodyA,
        bodyA.position,
        Matter.Vector.mult(dd, -0.005 * ff * forceScale) 
    );
    
    Matter.Body.applyForce(bodyB,
        bodyB.position,
        Matter.Vector.mult(dd, 0.005 * ff * forceScale) 
    );      
    

}

function addCustomCPUPlayer(name, color){

    var cpu = new Player(null, name);
    cpu.isCpu = true;
    cpu.color = color;
    Players.push(cpu);
    gPlayers.push(new gPlayer(name, color)); 
    cpu.target = Matter.Vector.create(0, 0);

    var plist = [];
        plist.push(PLIST);

        Players.forEach(function (item)
        {
            plist.push({id: item.ID});
        });        

        sendScores();

}

setInterval(UpdatePhysics, 25);

var lastT = Date.now();

function UpdatePhysics(){


    var tnow = Date.now();
    Matter.Engine.update(engine, tnow - lastT, 1);
    lastT = tnow;

}



Events.on(engine,"beforeUpdate", function(event){

    
if(isHost){
   
    // Compute time-based force escalation:
    // 0-10s: normal force (1x), 10-25s: ramp to 2x, 25s+: stay at 2x
    let forceScale = 1.0;
    if(game && game.startTime){
        let elapsed = Date.now() - game.startTime;
        if(elapsed > 10000){
            let t = Math.min(1.0, (elapsed - 10000) / 15000); // 0→1 over 15s window
            forceScale = 1.0 + t; // 1x → 2x
        }
    }
          
    while(strikes.length > 0){

        applystrike(strikes[0].bodyA, strikes[0].bodyB, forceScale);
       
        strikes.shift();
    }

    // Collect all deaths in this frame, then shuffle before processing
    // so simultaneous ring-outs are resolved randomly (fair tie-break)
    let pendingDeaths = [];

    Players.forEach(function(item)
    {
        item.checkSpawn();
        // Check game start time and calculate a ramp-up factor
        let intensity = 1.0;
        let isWarmup = false;
        
        if(game && game.startTime){
            let elapsed = Date.now() - game.startTime;
            if(elapsed < 2500) {
                intensity = 0.05; // Very low control during spin-up
                isWarmup = true;
            } else {
                // Smooth ramp: 0.2 at 2500ms → 1.0 at 12000ms
                let t = Math.min(1.0, (elapsed - 2500) / 9500);
                intensity = 0.2 + 0.8 * t;
            }
        }
        
        if(item.PlayerObj && item.target)
        {
            if(isWarmup){
                // Just gently guide to center to prevent fly-outs
                 let centerDir = Matter.Vector.normalise(Matter.Vector.sub(Matter.Vector.create(0,0), item.PlayerObj.position));
                 Matter.Body.applyForce(item.PlayerObj, item.PlayerObj.position, Matter.Vector.mult(centerDir, 0.0005));
            } else {
                 // Apply normal logic with intensity factor
                 perObj(item.PlayerObj, item.target, intensity);
            }
            
             // Queue for death rather than killing immediately, so ties are shuffled
             if(Matter.Vector.magnitudeSquared(item.PlayerObj.position) > 250000) pendingDeaths.push(item);
        }

        // CPU Logic
        if(item.isCpu && item.PlayerObj){
             if(!item.target) item.target = Matter.Vector.create(0,0);
             
             // State management
             if(!item.cpuState) item.cpuState = { mode: 'attack', timer: 0, targetOffset: {x:0, y:0} };
             item.cpuState.timer++;
             
             // Switch modes periodically or based on conditions
             if(item.cpuState.timer > 100 + Math.random()*100) {
                 item.cpuState.timer = 0;
                 var rand = Math.random();
                 if(rand < 0.6) item.cpuState.mode = 'attack';
                 else if(rand < 0.9) {
                     item.cpuState.mode = 'orbit';
                     // Pick a random orbit point relative to center or target
                     var angle = Math.random() * Math.PI * 2;
                     var dist = 100 + Math.random() * 200;
                     item.cpuState.targetOffset = {x: Math.cos(angle)*dist, y: Math.sin(angle)*dist};
                 }
                 else item.cpuState.mode = 'retreat'; 
             }

             // Find nearest opponent
             var bestTarget = null;
             var minD = Infinity; // Squared distance
             
             Players.forEach(function(other){
                 if(other !== item && other.PlayerObj){
                     var d = Matter.Vector.magnitudeSquared(Matter.Vector.sub(item.PlayerObj.position, other.PlayerObj.position));
                     if(d < minD){
                         minD = d;
                         bestTarget = other.PlayerObj.position;
                     }
                 }
             });
             
             // Avoid walls (ring out)
             var pos = item.PlayerObj.position;
             var distFromCenterSq = pos.x*pos.x + pos.y*pos.y;
             if(distFromCenterSq > 160000) { // If getting close to edge (radius 400^2 = 160000)
                 item.cpuState.mode = 'retreat'; // Panic retreat to center
             }

             if(item.cpuState.mode === 'retreat') {
                 // Retreat to center
                 item.target.x = 0;
                 item.target.y = 0;
             } else if(bestTarget){
                 if(item.cpuState.mode === 'attack') {
                     // Aggressive tracking
                     item.target.x = bestTarget.x;
                     item.target.y = bestTarget.y;
                 } else if(item.cpuState.mode === 'orbit') {
                     // Circle around the center or opponent
                    // For now, orbit around center with offset
                    item.target.x = item.cpuState.targetOffset.x;
                    item.target.y = item.cpuState.targetOffset.y;
                 }
             } else {
                 // Return to center if no target
                 item.target.x = 0;
                 item.target.y = 0;
             }
        }
    });  

    // Shuffle simultaneous deaths randomly, then process them
    for(let i = pendingDeaths.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        let tmp = pendingDeaths[i]; pendingDeaths[i] = pendingDeaths[j]; pendingDeaths[j] = tmp;
    }
    pendingDeaths.forEach(function(item){ if(!rimSave(item)) item.kill(); });
        

    nn++;
    if(nn<2) return;    

    // Only control Player 0 if it's NOT a CPU
    if(Players[0] && !Players[0].isCpu)
    { 
        if(!Players[0].target)   Players[0].target = Matter.Vector.create(0,0);
        Players[0].target.x = Target.x;  
        Players[0].target.y = Target.y;    
        
        // Manual control always gets full power regardless of game phase
        perObj(Players[0].PlayerObj, Players[0].target, 1.0);
    }

    // REMOVED OLD CPUPLAYER LOGIC BLOCK


    sendPosData();
    nn = 0;
        
    }
    else if(unreliableToServ)
    { 
        nn++;
        if(nn<2) return;

        unreliableToServ.send({X:Target.x, Y:Target.y});
        nn = 0;
    
    }
});

// Race drama: a top about to fly out sometimes bounces off the rim instead. Teams the quiz
// gives a higher weight (losing lately, or behind) are saved more often; nobody more than twice.
function rimSave(item){
    var luck = {};
    try { luck = JSON.parse(localStorage.getItem('cqRaceLuck') || '{}'); } catch (e) {}
    var ids = Object.keys(luck);
    if(!game || !ids.length || !item.PlayerObj) return false;
    if(item.savesIn !== game.startTime){ item.savesIn = game.startTime; item.saves = 0; }
    var mean = ids.reduce(function(a, k){ return a + luck[k]; }, 0) / ids.length;
    if(item.saves >= 2 || Math.random() > Math.min(0.8, 0.3 * (luck[item.ID] || 1) / mean)) return false;
    item.saves++;
    var dir = Matter.Vector.normalise(item.PlayerObj.position);
    Matter.Body.setPosition(item.PlayerObj, Matter.Vector.mult(dir, 480));
    Matter.Body.setVelocity(item.PlayerObj, Matter.Vector.mult(dir, -10));
    return true;
}

function sendPosData(){

    let plist = [];   

    plist.push(Date.now());

    Players.forEach(function(pyr){
        if(pyr.PlayerObj) {plist.push(pyr.PlayerObj.position.x); plist.push(pyr.PlayerObj.position.y);}
        else {plist.push(undefined); plist.push(undefined)}
    });

    updateGlist(plist);
        
    // SEND TO ALL
    
        Players.forEach(function(item)
        {      
            if(item.UnreliableConnection) item.UnreliableConnection.send(plist);
        });
    
}

var nn = 0;


function perObj(bdy, tgate, intensity = 1.0){

    let dir = Matter.Vector.sub(bdy.position, tgate),
        rsq = Matter.Vector.magnitudeSquared(dir);   

    Matter.Body.applyForce(bdy,
        bdy.position,
        Matter.Vector.mult(Matter.Vector.normalise(dir), -0.0008 * intensity * (Math.min(rsq,12))) 
        );
    
}


var peer;

const BladeSize = 30;


var game;

function sndround(rno, total){
    let message = [];

    message.push(ROUND);

    message.push("Round " + (rno + 1) + " of " + total);

    Players.forEach(function(item){        
        if(item.ReliableConnection) item.ReliableConnection.send(message);
    });
    roundUI(message);

    setTimeout(cdwnEnd, 4000);

}

function cdwnEnd(){
    if(game) game.cdwn();
}

function codown(){
    let message = [];
    message.push(STARTCOUNTDOWN);
    
    startCountdown();
    Players.forEach(function(item){        
        if(item.ReliableConnection) item.ReliableConnection.send(message);
    });
    setTimeout(startGame, 4000);
}

function Game(_rounds){   

    this.rounds = _rounds;
    this.roundno = 0;

    this.startTime;
    this.deathOrder = 0;
    this.eliminated = [];

    var parent = this; 
    

    this.start = function(){

        if(parent.roundno < parent.rounds)
        {
            parent.roundno ++;            
            parent.deathOrder = 0;
            parent.eliminated = [];
            
            if(parent.roundno === 1){
                 Players.forEach(function(item){ item.score = 0; });
            }

            Players.forEach(function(item){
                item.spawnedOnce = false;
                item.PlayerObj = null; // Ensure clean state
                // Reset standard physics properties if needed
            });
            
            // Re-add to world? No, checkSpawn does that later.
            // But checkSpawn relies on target...

            // Reset targets to random positions around circle to avoid stacking?
            Players.forEach((p, i) => {
                 let angle = (i / Players.length) * Math.PI * 2;
                 p.target = {x: Math.cos(angle) * 200, y: Math.sin(angle) * 200};
            });

            parent.startTime = Date.now();            
        }

    }

    this.cdwn = function(){
        Players.forEach(function(item){item.kill();});       
        codown();
    }

    this.endround = function(){

        if(parent.roundno < parent.rounds) { 
            // start next round
            sndround(parent.roundno, parent.rounds);

        }
        else{
            // Game Over
            // Construct results in winning order (First place -> Last place)
            // parent.eliminated contains [Loser, ..., Winner]
            // We want [Winner, ..., Loser]
            const results = [...parent.eliminated].reverse();
            console.log("Race Results:", results);
            
            if(window.parent && window.parent.raceFinished) {
                // Map names back to IDs if possible, but names are IDs here
                window.parent.raceFinished(results);
            } else {
                console.warn("window.parent.raceFinished not found");
            }

            sendScores();

            let d = [];
            d.push(GAMEENDED);
            Players.forEach(function(item){if(item.ReliableConnection) item.ReliableConnection.send(d)});
            // gameEnded(); // UI function, ignore
        }

    }

    
    this.playerdie = function(dyingPlayer){
        
        if(!parent.startTime) return;

        parent.deathOrder++;
        const total = Players.length;
        if(dyingPlayer){
            dyingPlayer.score += parent.deathOrder;
            parent.eliminated.push(dyingPlayer.ID); // Record elimination
            // Notify score tracker UI: points = deathOrder (last = 1pt)
            if(window.updateScoreTracker) window.updateScoreTracker(dyingPlayer.ID, parent.deathOrder, total);
        }
    
        let survivors = [];
        Players.forEach(function(item){
            if(item.PlayerObj) survivors.push(item);
        });
        
        // If 1 or 0 survivors left
        if(survivors.length <= 1){
            
            if(survivors.length === 1) {
                // The last survivor is the winner of this round
                let winner = survivors[0];
                let winnerPoints = parent.deathOrder + 1;
                winner.score += winnerPoints;
                parent.eliminated.push(winner.ID);
                // Notify score tracker UI of the winner
                if(window.updateScoreTracker) window.updateScoreTracker(winner.ID, winnerPoints, total);
            }
            
            // End round immediately
            parent.startTime = undefined;
            setTimeout(() => parent.endround(), 1000); // Small delay to see victory

        } 
    }


}

function sendScores(){
    
    let data = [];   
    data.push(SCORE);

    Players.forEach(function(item){
        data.push(item.score);        
    });    

    Players.forEach(function(item){
        if(item.ReliableConnection) item.ReliableConnection.send(data);         
    });
    updateLeaderboard(data);

}


function sendCountdown(){
    if(game) return;
    game = new Game(rnds);

    sendScores();
    sndround(game.roundno, game.rounds);   
}

function startGame(){
    if(game) game.start();
    // Send scores shortly after start to update "Alive" status once players have spawned
    setTimeout(sendScores, 1500); 
    setTimeout(sendScores, 3000); // Redundancy
}


function Player(relConnection, _name){   
    
    var parent = this;

    this.PlayerObj;    

    this.target;
    
    //game params
        this.score = 0;

        this.lasthit;

        this.spawnedOnce = true;
    ////

    this.checkSpawn = function(){
        if(!parent.spawnedOnce && !parent.PlayerObj && parent.target){
            // Ensure space is clear before spawning
            var clear = true;
            Players.forEach(function(plyr){
                if(plyr.PlayerObj && Matter.Vector.magnitudeSquared(Matter.Vector.sub(plyr.PlayerObj.position, parent.target)) < 7000) clear = false;
            });
            if(!clear) return;
            
            parent.PlayerObj = spawnPlayer(parent.target.x, parent.target.y);
            
            // Initial Momentum (Clockwise)
            // Tangent vector (-y, x) relative to center (0,0) gives clockwise direction
            // Position is (x,y), tangent is (-y, x)
            var tangent = Matter.Vector.normalise(Matter.Vector.create(-parent.target.y, parent.target.x));
            var speed = 15; // Initial launch speed
            Matter.Body.setVelocity(parent.PlayerObj, Matter.Vector.mult(tangent, speed));
            
            parent.spawnedOnce = true;
        }
    }

    this.kill = function(){
        
        if(!parent.PlayerObj)return;
        Matter.Composite.remove(engine.world, parent.PlayerObj);
        parent.PlayerObj = null;  
        
        if(game) game.playerdie(parent); // Pass the dying player reference
    }
    

    this.ID = _name;

    if(!relConnection) return;
     // If local player, end here


    this.ID = relConnection.label;

    this.ReliableConnection = relConnection;
    
    this.UnreliableConnection = peer.connect(relConnection.peer, {reliable: false, serialization: "json"});

    this.UnreliableConnection.on('data', function(data)
    {
        //control
        if(!data.X || !data.Y) return;

        if(!parent.target) parent.target = Matter.Vector.create(0, 0);
        
        parent.target.x = data.X;
        parent.target.y = data.Y;

    });
    

}


var Players = [];


function spawnPlayer(x, y){

    var Obj = Bodies.circle(x, y, BladeSize);
    Obj.restitution = 1;
    Obj.mass = 5;
    Obj.friction = 0;
    Obj.frictionAir = 0.05;

    Composite.add(engine.world, Obj);

    return Obj;
}


const PLIST = "PLIST", SCORE = "SCORE", ROUND = "ROUND", STARTCOUNTDOWN = "STARTCOUNTDOWN", CONNECTIONFAILURE = "CONNECTFAIL", GAMEENDED = "GAMEENDED";

function Host(_name){

    if(peer) return;

    peer = new Peer(); 

    
    LocalPlayerName = _name;

    let hostPl = new Player(null, _name);
    Players.push(hostPl);
    gPlayers.push(new gPlayer(_name)); 
    hostName = _name;    
    
    sendScores();

    peer.on('error', function(e){console.log(e.type)});

    peer.on('open', function(){
        setHostID(peer.id);
    });

   
    peer.on('connection', function(conn){

        conn.on('data', function(data)
        {

            if(data == "ASKLIST"){
                if(game && game.roundno > 0){
                    let fail = [];
                    fail.push(CONNECTIONFAILURE);
                    conn.send(fail);
                    //conn.close();                    
                    return;
                }
                
                Players.push(new Player(conn, conn.label));  
                gPlayers.push(new gPlayer(conn.label));      
        
        //update playerlist
        var plist = [];
        plist.push(PLIST);

        Players.forEach(function (item)
        {
            plist.push({id: item.ID});
        });

        //send playerslist to all players
        Players.forEach(function (item)
        {
            if(item.ReliableConnection) item.ReliableConnection.send(plist);            
        });

        sendScores();

            }

            else if (data == PING){
                conn.send(PING);
            }

        });         
        

    });
    
    isHost = true;
}

var isHost;

function Create(_name){

    peer = new Peer(); 

    LocalPlayerName = _name;

}


var unreliableToServ, reliableToServ;
var LocalPlayerName;

function Join(_name, _hname){ 

    peer.on('connection', function(unreliableConnection){

        unreliableToServ = unreliableConnection;

        unreliableConnection.on('data', function(data){
              
                updateGlist(data);            
            
        });
    });


    
    reliableToServ = peer.connect(_hname, {label: _name, reliable: true});

    reliableToServ.on('open', function(){

        reliableToServ.send("ASKLIST");

        clientMessage.innerHTML = "Waiting for Host to start the game";

    });

    reliableToServ.on('data', function(data){
        

        if(data[0] && data[0]==CONNECTIONFAILURE){
            //connection rejected
            reliableToServ.close();
        }

        else if(data[0] && data[0]==PLIST){

            data.shift();
            gPlayers = [];
            data.forEach(function(item){
                gPlayers.push(new gPlayer(item.id));                
            });
        }
        else if(data[0] && data[0] == SCORE){            

            updateLeaderboard(data);

        }
        else if(data[0] && data[0] == ROUND){            
            
            roundUI(data);

        }
        else if(data[0] && data[0] == STARTCOUNTDOWN){            
            
            startCountdown();

        }
        else if(data[0] && data[0] == GAMEENDED){            
            
            gameEnded();

        }
        else if(data == PING){
            console.log(Date.now() - sendT);
        }
    });

    


}


function getScore(){
    let n = 0;
    Players.forEach(function(item){if(!item.PlayerObj) n++;});

    return n;
}


function SendData(){

    var string = document.getElementById("data").value;

Peerlist.forEach(function(item){
    item.sendRD(string);
});

  


}


Matter.Events.on(engine, 'collisionStart', function(event) {

    let pairs = event.pairs.slice()[0];

    if(pairs && !pairs.bodyA.isStatic && !pairs.bodyB.isStatic) {
        lhit(pairs.bodyA, pairs.bodyB);
        //add collision force
        strikes.push(new strike(pairs.bodyA, pairs.bodyB));
    }

    sendPosData();
});


function lhit(bodyA, bodyB){

    if(!bodyA || !bodyB) return;

    let pA, pB;

    Players.forEach(function(item){
        if(item.PlayerObj == bodyA) pA = item;
        else if(item.PlayerObj == bodyB) pB = item;
    });

    if(!pA || !pB) return;

    pA.lasthit = pB;
    pB.lasthit = pA;

}


/// Values


  function hexGenerator(str, ox) {

    if(str.length < 4){
        return ox ? "0xffffff" : "#ffffff";
    }
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      hash += str.charCodeAt(i);
    }
    
    return hslToHex(hash%360,100,50, ox);
  }

  function hslToHex(h, s, l, ox) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');   // convert to Hex and prefix "0" if needed
    };
    if(ox) return `0x${f(0)}${f(8)}${f(4)}`;
    else return `#${f(0)}${f(8)}${f(4)}`;
  }

  const PING = "PING";
  var sendT;
function ping(){
    if(!isHost){
        sendT = Date.now();
        reliableToServ.send(PING);
    }
}

