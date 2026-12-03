

const loader = PIXI.Loader.shared;

var frames = [], frames00 = [], Rim1, RimBurst, framesCrash = [];
var loaded = false;

loadSprites();
function loadSprites() {
    if(loaded) return;
    loaded = true;

    // Load SparkSeq (Standard Sparks)
    for (var i = 1; i <= 24; i++) {
        let n = i < 10 ? '0' + i : i;
        frames.push(PIXI.Texture.from('Public/Assets/SparkSeq/00' + n + '.png'));
    }

    // Load Spark00Seq (Primary Contact Sparks)
    for (var i = 1; i <= 10; i++) {
        let n = i < 10 ? '000' + i : '00' + i; 
        frames00.push(PIXI.Texture.from('Public/Assets/Spark00Seq/' + n + '.png'));
    }

    // Load CrashSeq (Explosions)
    for (var i = 0; i <= 8; i++) {
        framesCrash.push(PIXI.Texture.from('Public/Assets/CrashSeq/tile00' + i + '.png'));
    }

    // Load Rim Effects
    Rim1 = PIXI.Texture.from('Public/Assets/RimSpark/Rim1.png');
    RimBurst = PIXI.Texture.from('Public/Assets/RimSpark/RimBurst.png');
}

function makeSpark(parent, delta, collider) {     
  if(parent && parent.dummy) {
      if(!loaded) loadSprites();
      // Trigger sprite effects
      _makeSpark00(parent.dummy.position, delta);  
      _makeSparkRotate(parent.dummy.position, delta, parent, collider);
  }
}

function _makeSpark00(pos, delta) {
    if(!frames00 || frames00.length === 0) return;

    let perp = { x: -delta.y, y: delta.x };
    // Add some random velocity variation
    let velocity = {
        x: (-0.5 * perp.x) + (5 - 10 * Math.random()), 
        y: (-0.5 * perp.y) + (5 - 10 * Math.random()) 
    };
    let decay = 0.4 + 0.5 * Math.random();

    let anim = new PIXI.AnimatedSprite(frames00);
    anim.blendMode = PIXI.BLEND_MODES.SCREEN;
    
    // Scale relative to screen size S (defaulting to 1 if undefined)
    let sVal = (typeof S !== 'undefined') ? S : 1;
    anim.scale.set(sVal * 0.4); 
    
    anim.position.x = pos.x + delta.x;
    anim.position.y = pos.y + delta.y;
    
    anim.anchor.set(0.5, 0.6);
    anim.animationSpeed = 0.5;
    anim.rotation = Math.atan2(delta.y, delta.x); 

    anim.loop = false;
    anim.play();

    if(typeof app !== 'undefined' && app.stage) {
        app.stage.addChild(anim);
        
        // Manual ticker for movement
        let ticker = new PIXI.Ticker();
        ticker.autoStart = true;
        
        let updateFn = (dt) => {
             if(!anim || !anim.transform) { 
                 ticker.remove(updateFn);
                 ticker.destroy(); 
                 return; 
             }
             anim.position.x += decay * velocity.x;
             anim.position.y += decay * velocity.y;
        };
        
        ticker.add(updateFn);

        anim.onComplete = function () {
            ticker.remove(updateFn);
            ticker.destroy();
            if(anim.parent) anim.parent.removeChild(anim);
            anim.destroy();
        };
    }
}

const rimLife = 20;

function _makeSparkRotate(pos, delta, parent, collider){
   if(parent.lastCollider == collider) return;

   parent.lastCollider = collider;
   
   let life = rimLife;
   let sVal = (typeof S !== 'undefined') ? S : 1;

   let rim1 = new PIXI.Sprite(Rim1);
   let rimb = new PIXI.Sprite(RimBurst);

   rim1.blendMode = PIXI.BLEND_MODES.ADD;
   rimb.blendMode = PIXI.BLEND_MODES.ADD;

   rim1.anchor.set(0.5);
   rim1.scale.set(0.7);

   rimb.scale.set(sVal * 0.12);
   rimb.anchor.set(0.5);
   
   rimb.x = pos.x;
   rimb.y = pos.y;
   
   rimb.rotation = 1.57 + Math.atan2(delta.y, delta.x);

   if(parent.dummy) parent.dummy.addChild(rim1);
   if(typeof app !== 'undefined' && app.stage) app.stage.addChild(rimb);

   let ticker = new PIXI.Ticker();
   ticker.autoStart = true;
   
   let updateFn = (dt) => {
        if(life > 0 && parent.dummy && parent.dummy.transform) {
             rimb.position.x = parent.dummy.position.x;
             rimb.position.y = parent.dummy.position.y;

             let a = life / rimLife;
             rimb.alpha = a;
             rim1.alpha = a;

             life--;
        } else {
             ticker.remove(updateFn);
             ticker.destroy();
             parent.lastCollider = undefined;
             
             if(rim1.parent) rim1.parent.removeChild(rim1);
             if(rimb.parent) rimb.parent.removeChild(rimb);
             
             rim1.destroy();
             rimb.destroy();
        }
   };
   
   ticker.add(updateFn);
}

function getPerpendicular(v) {
  return { x: -v.y, y: v.x };
}