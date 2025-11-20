// INSANE MODE V10 — Web-Safe Version
// This build is guaranteed to run online with no browser restrictions.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// player
let player = {x:500, y:500, w:30, h:30, speed:4, color:"cyan"};

// keys
let keys = {};
document.addEventListener("keydown", e=>keys[e.key]=true);
document.addEventListener("keyup", e=>keys[e.key]=false);

// camera
let cam = {x:0, y:0};

// world
const world = {w:5000, h:5000};

// npc
let npcs = [
  {x:900, y:900, w:30, h:30, color:"yellow",
   dialog:["Hello king!","We need your help.","Take this quest!"]}
];

// minimap
function drawMinimap(){
  const size=140;
  ctx.fillStyle="#0007";
  ctx.fillRect(10,10,size,size);
  ctx.fillStyle="cyan";
  ctx.fillRect(10+(player.x/world.w)*size,10+(player.y/world.h)*size,5,5);
}

// movement
function updatePlayer(){
  if(keys["w"]) player.y-=player.speed;
  if(keys["s"]) player.y+=player.speed;
  if(keys["a"]) player.x-=player.speed;
  if(keys["d"]) player.x+=player.speed;

  cam.x = player.x - canvas.width/2;
  cam.y = player.y - canvas.height/2;
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // world
  ctx.fillStyle="#223322";
  ctx.fillRect(-cam.x, -cam.y, world.w, world.h);

  // npcs
  npcs.forEach(n=>{
    ctx.fillStyle=n.color;
    ctx.fillRect(n.x-cam.x, n.y-cam.y, n.w,n.h);
  });

  // player
  ctx.fillStyle=player.color;
  ctx.fillRect(player.x-cam.x, player.y-cam.y, player.w, player.h);

  drawMinimap();
  requestAnimationFrame(loop);
}

function loop(){
  updatePlayer();
  requestAnimationFrame(draw);
}
loop();
