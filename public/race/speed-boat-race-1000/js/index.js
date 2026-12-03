(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.window = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(8));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AF1CAIrplhIB8HDg");
	this.shape.setTransform(42.2,37.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B3D2FF").s().p("Al0jhILpFhIptBig");
	this.shape_1.setTransform(42.2,37.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2,1,1).p("AF1CAQj9lPnsgSQCvDhgzDig");
	this.shape_2.setTransform(42.2,37.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B3D2FF").s().p("Al0jhQHsASD9FPIptBiQAzjiivjhg");
	this.shape_3.setTransform(42.2,37.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2,1,1).p("ALTCEQpXlLsphkQGSFsm3Drg");
	this.shape_4.setTransform(67.3,31.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B3D2FF").s().p("AqtkrQMpBkJXFLI2lCoQG3jrmSlsg");
	this.shape_5.setTransform(67.3,31.6);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(2,1,1).p("AF1CCIptlpQCoDmkkDpg");
	this.shape_6.setTransform(42.2,37.15);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#B3D2FF").s().p("Aj4jnIJtFpIrpBmQEkjpiojmg");
	this.shape_7.setTransform(42.2,37.15);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(2,1,1).p("AJ0BtIzmlEIEUGug");
	this.shape_8.setTransform(67.7,36.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#B3D2FF").s().p("ApzjXITmFEIvRBqg");
	this.shape_9.setTransform(67.7,36.35);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(2,1,1).p("AGNDKIsZn1ICtJXg");
	this.shape_10.setTransform(39.725,29.975);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#B3D2FF").s().p("AmMkrIMZH1IpsBig");
	this.shape_11.setTransform(39.725,29.975);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(3,1,1).p("AkvGLIhjmLIhjmKAEYmKIAxCYICtJXAmSAAIBEmK");
	this.shape_12.setTransform(-32.875,24.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().s("#000000").ss(2,1,1).p("ArNlYIN3AAIATAAIgThHIuMAAgAFjGgIGAhCIotoU");
	this.shape_13.setTransform(-18.225,18.325);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#666666").s().p("AmxAjIgVhGIONAAIAABGg");
	this.shape_14.setTransform(-46.675,-19.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#B3D2FF").s().p("AkWkrIItIUImABDg");
	this.shape_15.setTransform(27.85,29.975);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#000000").ss(3,1,1).p("AkFGGIhkmKIi2jeAFFmFIAuCOICtJWAlpgEIA7kU");
	this.shape_16.setTransform(-37.05,24.825);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#000000").ss(2,1,1).p("At6hpIGShGIJzhtIBWgPIg9icIxIEaIgGACgAFmHIIJFhfQkelYnVig");
	this.shape_17.setTransform(-18.45,14.35);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#B3D2FF").s().p("Al4krQHTChEeFWIpEBgg");
	this.shape_18.setTransform(37.725,29.975);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#666666").s().p("ApCBsIRIkaIA9CcIhWAPIp0BsImRBGg");
	this.shape_19.setTransform(-53.8125,-13.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-113.3,-32.2,253.89999999999998,97.5);


(lib.waterline = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3296CD").s().p("AjiBSQgTgCgdgGIgxgKQgkgGhJgCIiEgFQgogCgWAEIgtAKQhUAThXgNQgZgDgygLQgtgIgfACQgWABgrAIQg+AKg/gIIhFgLQgngEgcAHQgRAEghANQghAKgUgJIgPgIQgJgFgGgBQgJgBgSADQgUACgQgLQgNgKgEgMQgXgiAXgPIgBgGQgBgPAMgOQALgMASgGQAggKAoANQAUAHAHAAQAGAAAVgHQAzgRBaALIBGAIQAoAEAfgDIApgHIAogGQArgEBcASQBYARAvgHQAPgCAhgKQAfgIASgCQAUgCAbACIAuADQAUACBqABQBOABAwAJQAyAMAaADQAkAEA2gIIBagOQA3gFB4AMQBzALA8gIQA+gNAfgDQAxgGBnAMQBdALAygFQBngZBvAOQBwAOBUgMQBVgLAxAEIA9AHIA9gJQBPgKAuAUQATAIAMANQAKALACAMQARAggRAYQgCAQgQALQgQAMgTgCQgRgCgegOQgZgHgkAFQgVADgqAJQgMACgTgLQhOAdg8gTQhZAOhggSQhLAGg5gFQgTgIggAHIgxAKQg1AHhYgJQhogLglABQggABhAAKQhAAJghABQgpABhXgKQhUgKgrACQgXABhYAOQgwAIgjAAIgcgCg");
	this.shape.setTransform(153.525,8.3303);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3296CD").s().p("AgrBSQgUgCgdgGIgxgKQgkgGhJgCIiEgFQgngCgXAEIgtAKQhUAThXgNQgZgDgygLQgtgIgeACQgWABgsAIQg+AKg/gIIhEgLQgogEgcAHQgRAEghANQghAKgUgJIgPgIQgIgFgHgBQgJgBgSADQgTACgRgLQgNgKgDgMQgYgiAYgPIgBgGQgBgPAMgOQAKgMASgGQAhgKAnANQAUAHAHAAQAHAAAUgHQAzgRBaALIBHAIQAoAEAegDIApgHIAogGQArgEBcASQBYARAvgHQAPgCAigKQAegIASgCQAUgCAbACIAuADQAVACBqABQBNABAwAJQAyAMAaADQAkAEA1gIIBagOQA4gFB5AMQBzALA7gIQA/gNAegDQAxgGBnAMQBdALAygFQBxgcCAATIAAgBIA9gIQBPgKAuAUQASAIANANQAKALABAMQARAggRAYQgBAQgQALQgQAMgUgCQgQgCgegOQgZgHglAFQgVADgqAJQgnAGhSgIQgSgIghAHIgxAKQg0AHhZgJQhogLglABQgfABhBAKQhAAJghABQgpABhWgKQhUgKgtACQgXABhYAOQgwAIgiAAIgbgCg");
	this.shape_1.setTransform(135.3,8.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.9,0,308.9,16.7);


(lib.volumeLine__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AkMAUIAAgnIIZAAIAAAng");
	this.shape.setTransform(26.925,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.volumeLine__vol_bar, new cjs.Rectangle(0,-2,53.9,4), null);


(lib.volumeBall__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AgzA0QgWgVAAgfQAAgeAWgVQAVgWAeAAQAfAAAVAWQAVAVAAAeQAAAfgVAVQgVAVgfAAQgeAAgVgVg");
	this.shape.setTransform(-0.0001,-0.0001,1.0884,1.0884);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.volumeBall__vol_bar, new cjs.Rectangle(-8,-8,16,16), null);


(lib.Tween8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.5,1,1).p("AgKAJQAPgFAGgM");
	this.shape.setTransform(-1.275,1.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(0.5,1,1).p("AgEAJQACgJAHgH");
	this.shape_1.setTransform(2.2,-0.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.5,1,1).p("AgPAKQANgCAKgHQAHgEABgG");
	this.shape_2.setTransform(6.225,-3.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(0.5,1,1).p("AAAAbQAAgBgBgHIABgLQAAgCgBAAIgBgBIgEgCQgCgCAAgCIAAgCIgCgCIgGgEQgEgCgBgCQgCgEACgEIADgCIAHgFIAEgCQACgBACACIADAEQACAEgBAFQgBAFABACIABAAQADACABADIAAAFIABABIAHAHQAGAFABABQADAEgCADIgDACIgOAHQgDAAgCgEg");
	this.shape_3.setTransform(-3.9294,3.455);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#DC0006").s().p("AAAAbIgBgIIABgLIgBgCIgBgBIgEgCQgBgBAAAAQAAgBgBAAQAAgBAAAAQAAAAAAgBIAAgCIgCgCIgGgEIgFgEQgCgEACgEIADgCIAHgFIAEgCQAAAAABAAQABAAAAAAQABAAAAAAQABABAAAAIADAEQACAEgBAFQgBAFABACIABAAQADACABADIAAAFIABABIAHAHIAHAGQADAEgCADIgDACIgOAHQgDAAgCgEg");
	this.shape_4.setTransform(-3.9294,3.455);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(0.5,1,1).p("AArg6QAGgGALgBQALgBAIAEQAKAEAEAKQAEAJgEAIQgEAHgJAEQgFACgNAEQgIACgIALQgHAKgHADQgIABgEACQgGACgHAGQgHAIgFACQgEACgMABQgLAAgFACQgNAGgDAWQgFAAgDgFQgCgEACgDQgIAGgLADQACgIAGgFQgKAGgLgFIASgIQgLABgIgFQAGgHAVABQAXAAAGgGQAAgBAGgJQAHgMANgEQAKgDABgBQABgBACgHQAEgMAPgCQAHgBABgBQABgBABgEQADgMABgCQADgIAFgEg");
	this.shape_5.setTransform(0.025,0.0295);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#DDA903").s().p("Ag9A9QgCgEACgDQgIAGgLADQACgIAGgFQgKAGgLgFIASgIQgLABgIgFQAGgHAVABQAXAAAGgGIAGgKQAHgMANgEIALgEIADgIQAEgMAPgCIAIgCIACgFIAEgOQADgIAFgEQAGgGALgBQALgBAIAEQAKAEAEAKQAEAJgEAIQgEAHgJAEIgSAGQgIACgIALQgHAKgHADIgMADQgGACgHAGQgHAIgFACQgEACgMABQgLAAgFACQgNAGgDAWQgFAAgDgFg");
	this.shape_6.setTransform(0.025,0.0295);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#000000").ss(1.5).p("ABUg/QgJgEgKACQgLABgGAFQgFAFgDAIQgBABgDANQgBADgCACQgBABgHABQgOABgFAMQgCAHgBACQgBABgKADQgNADgHAMQgCAGgCACIgBAAQgBgCABgFQABgFgCgEIgEgEQgCgCgCABIgEACIgHAFIgDACQgCAEACAEQABACAEACIAGAEIACACIAAABQgDABgWAAQgQAAgGAGQAIAGALgCIgRAIQALAFAKgGQgGAGgDAHQALgDAIgGQgCAEADAEQACAEAFABQACgUALgGQABAAAAACIgBALQABAHABABQACAEADAAIAOgHIADgCQACgDgDgEQgBgBgGgFIgHgHIAAAAQADAAALgBQAIgBAFgCQADgCAIgHQAHgHAGgCQAEgBAJgCQAGgCAIgLQAHgKAIgCQANgEAFgCQAKgFAEgHQAEgHgEgKQgFgKgJgEg");
	this.shape_7.setTransform(-0.4291,0.0649);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E9B182").s().p("Ag9A9QgCgEACgDQgIAGgLADQACgIAGgFQgKAGgLgFIASgIQgLABgIgFQAFgGAQAAQAWAAAEgBIgBgCIgCgCIgGgDIgEgFQgDgEACgDIADgDIAHgEIAEgCQABgBAAAAQABAAABAAQAAAAABABQAAAAABAAIADAEQADAFgBAEQgCAGACABIAAABIAFgIQAHgMANgEIALgEIADgIQAEgMAPgCIAIgCIACgFIAEgOQADgIAFgEQAGgGALgBQALgBAIAEQAKAEAEAKQAEAJgEAIQgEAHgJAEIgSAGQgIACgIALQgHAKgHADIgMADQgGACgHAGQgHAIgFACQgEACgJAAIgOACIABAAIAHAHIAHAGQADAEgCADIgDACIgOAGQgDAAgCgDIgCgIIAAgLIgBgDQgKAHgCATQgFAAgDgFg");
	this.shape_8.setTransform(0.025,0.0295);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-11.2,-7.6,21.799999999999997,15.3);


(lib.tree1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#87B902","#A0DC03"],[0,1],0,-2.1,-0.5,1.5).s().p("AgQAQQABgLAGgOIAHgOIACgEIAKgIIACgBIAAAAIABAAIAAABIAAgBIABAAIABAAIABAAIADACIAAABIgBABQgZAcgLApIACgVg");
	this.shape.setTransform(15.0775,44.2048,2.4685,2.4685);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#87B902","#A0DC03"],[0,1],-2.6,-1.5,2.7,-1.5).s().p("AgZAQQACgIADgGQAIgHAIgGIABgBQALgOAPgEIACAAIACACIgLAIIgCAEQgXASgPAdQgCgGABgJg");
	this.shape_1.setTransform(11.0584,42.5385,2.4685,2.4685);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#87B902","#A0DC03"],[0,1],0.6,-1.4,-1,0.9).s().p("AgaAIQAGgMANgJQAKgHALgBIAGAAIABAAIAJACIgBABIgFABIgCAAQgPAEgLANIgBABQgIAGgIAHIgHAIQgBgHADgHg");
	this.shape_2.setTransform(11.2855,39.422,2.4685,2.4685);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#87B902","#A0DC03"],[0,1],2.4,-0.2,-1.6,-0.4).s().p("AgTAAQALgJAQAAIAHAAIAPAKIgOAAQgFABgGACQgQAAgSAFQAEgFAGgEg");
	this.shape_3.setTransform(5.8822,30.4427,2.4685,2.4685);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["#87B902","#A0DC03"],[0,1],2.8,-1,-1.2,-0.1).s().p("AgaAAQAHgFAIgDQAGgCAFAAIANAAIANAMIgBAAIgGAAIgBAAQgbgBgZALQACgHAGgFgAAigBIAAAAIABABIAAAAIgBgBg");
	this.shape_4.setTransform(10.017,33.6209,2.4685,2.4685);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#87B902","#A0DC03"],[0,1],1.5,0.3,-2,-0.6).s().p("AAcAVIAFgBIgBABIAAAAIAAAAIAAAAIgCACIgCgCgAAgAWIABAAIgBAAgAAZARIgNgNIgOgKQgOgJgSgHIAVAFQALADAMAIIAFADIALAGIABABIACADIAEAGIAAADIABABIAAABIgBABIAAAAIgIgCg");
	this.shape_5.setTransform(10.3255,29.7638,2.4685,2.4685);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["#87B902","#A0DC03"],[0,1],-2.2,-1.1,1.8,1.2).s().p("AAMAJQgOgOgUgIQAFgDAHABQALABAKAJQAHAFAEAGIAAAEIABAGIgLgHg");
	this.shape_6.setTransform(11.0661,26.5812,2.4685,2.4685);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#87B902","#A0DC03"],[0,1],-1.9,-0.2,1.4,-0.2).s().p("AgOAYIgBgBIgBgGIAAgEQAAgKAGgIQAGgMAJgGQAHgEAFABQgRASgIAWIgDAKIgBADIgCgDg");
	this.shape_7.setTransform(20.7551,24.819,2.4685,2.4685);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#87B902","#A0DC03"],[0,1],-3.5,-0.6,2.4,-0.6).s().p("AAbAMQgUgNgQgFIgFgCIgNgDIAIgBQAOAAANADQALAGAGAJIADAHg");
	this.shape_8.setTransform(26.4327,37.9012,2.4685,2.4685);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["#87B902","#A0DC03"],[0,1],-2.8,-0.3,2.2,-0.3).s().p("AAZAXQgXgagWgOIACgCIgBAAIgCgDIACAAIANADIAEACQAIAEAHAIQAJAKADAKIABAIgAgZgWIAAAAIAAAAg");
	this.shape_9.setTransform(24.5402,40.5637,2.4685,2.4685);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["#87B902","#A0DC03"],[0,1],1.3,0.2,-1.9,-0.1).s().p("AALADQgNgDgOABIgIAAIgCABIgBAAIgBAAIgBAAIAAAAIgBAAIAAAAIABAAIAAgBIAAAAIABgBIAAAAIABgBIAAAAIAEgDIAFgCIAIgCIAKAAQAOABAJAHQAGAEACAFQgKgEgKgCg");
	this.shape_10.setTransform(25.6922,34.6083,2.4685,2.4685);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["#87B902","#A0DC03"],[0,1],1,-1.4,-1.6,0.9).s().p("AgRAJQABgIAGgFQAGgFAIgBIACAAIABAAQAGAAAFACQgRAFgJAJIgEACIgGADIABgCg");
	this.shape_11.setTransform(25.0133,28.0359,2.4685,2.4685);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.lf(["#87B902","#A0DC03"],[0,1],-3.1,-0.3,2.4,-0.3).s().p("AgXAXIAAgBIgEgGIABgDIADgKQAEgHAHgGQAMgLANgCQAJgBAGADQgLAFgIAGIgDACQgHABgGAFQgHAFAAAIIgBACQgGAFgBAGIgBgBg");
	this.shape_12.setTransform(24.3962,27.5113,2.4685,2.4685);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.lf(["#87B902","#A0DC03"],[0,1],-4.2,-0.2,3.7,-0.2).s().p("AgoAKIABgBQABgGAGgEIAFgCIAFgCQALgGAOAAQARAAANAIIAHADQgmgCgYAHIgIACIgEACIgFADIgBgCg");
	this.shape_13.setTransform(28.5927,31.1832,2.4685,2.4685);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#7B5C2B").s().p("AgoDBQBRjQg7i7IAWAAQA/CQgtD9QgMAIgOAAQgQAAgUgKg");
	this.shape_14.setTransform(19.2308,54.4975);

	this.timeline.addTween(cjs.Tween.get(this.shape_14).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tree1, new cjs.Rectangle(-1.4,18.1,40,56.699999999999996), null);


(lib.top5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(15));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape.setTransform(106.125,21.949);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_1.setTransform(106.125,21.949);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_2.setTransform(106.125,21.949);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D8D819").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_3.setTransform(106.125,21.949);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_4.setTransform(106.125,21.949);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_5.setTransform(106.125,21.949);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_6.setTransform(106.125,21.949);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_7.setTransform(106.125,21.949);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_8.setTransform(106.125,21.949);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_9.setTransform(106.125,21.949);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_10.setTransform(106.125,21.949);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_11.setTransform(106.125,21.949);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_12.setTransform(106.125,21.949);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_13.setTransform(106.125,21.949);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF0000").s().p("AvTAMQBuizAegWQAdgWC7gGQC7gHHGApQHHAoJMCLMghJADgQAHhNBKiDg");
	this.shape_14.setTransform(106.125,21.949);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,212.3,43.9);


(lib.top4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(15));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape.setTransform(105.325,20);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AF0202").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_1.setTransform(105.325,20);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#AC5A01").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_2.setTransform(105.325,20);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#89A700").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_3.setTransform(105.325,20);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D8D819").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_4.setTransform(105.325,20);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#48A000").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_5.setTransform(105.325,20);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#00C725").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_6.setTransform(105.325,20);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#007D56").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_7.setTransform(105.325,20);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#7A0086").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_8.setTransform(105.325,20);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A700A8").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_9.setTransform(105.325,20);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#A30045").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_10.setTransform(105.325,20);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F800DF").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_11.setTransform(105.325,20);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#00FB35").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_12.setTransform(105.325,20);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF5400").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_13.setTransform(105.325,20);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF9900").s().p("ArEiFIXrhCID2D4Mgg5ACXg");
	this.shape_14.setTransform(105.325,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,210.7,40);


(lib.top2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape.setTransform(103.025,15.5582);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_1.setTransform(103.025,15.5582);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_2.setTransform(103.025,15.5582);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D8D819").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_3.setTransform(103.025,15.5582);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_4.setTransform(103.025,15.5582);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_5.setTransform(103.025,15.5582);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_6.setTransform(103.025,15.5582);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_7.setTransform(103.025,15.5582);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_8.setTransform(103.025,15.5582);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_9.setTransform(103.025,15.5582);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_10.setTransform(103.025,15.5582);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_11.setTransform(103.025,15.5582);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_12.setTransform(103.025,15.5582);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("AwFhGQGZhGHUgKQJwgdIuClI/JCpg");
	this.shape_13.setTransform(103.025,15.5582);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,206.1,31.1);


(lib.top1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape.setTransform(102.25,12.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_1.setTransform(102.25,12.775);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_2.setTransform(102.25,12.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D8D819").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_3.setTransform(102.25,12.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_4.setTransform(102.25,12.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_5.setTransform(102.25,12.775);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_6.setTransform(102.25,12.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_7.setTransform(102.25,12.775);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_8.setTransform(102.25,12.775);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_9.setTransform(102.25,12.775);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_10.setTransform(102.25,12.775);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_11.setTransform(102.25,12.775);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_12.setTransform(102.25,12.775);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("Av+AJIXDiIII5BgI/8Cfg");
	this.shape_13.setTransform(102.25,12.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,204.5,25.6);


(lib.top0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape.setTransform(115.5694,20.7277);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_1.setTransform(115.5694,20.7277);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_2.setTransform(115.5694,20.7277);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D8D819").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_3.setTransform(115.5694,20.7277);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_4.setTransform(115.5694,20.7277);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_5.setTransform(115.5694,20.7277);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_6.setTransform(115.5694,20.7277);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_7.setTransform(115.5694,20.7277);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_8.setTransform(115.5694,20.7277);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_9.setTransform(115.5694,20.7277);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_10.setTransform(115.5694,20.7277);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_11.setTransform(115.5694,20.7277);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_12.setTransform(115.5694,20.7277);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("AKtjDQJlgti5CMIjjCtI/5CGQEzjsX9img");
	this.shape_13.setTransform(115.5694,20.7277);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,231.2,41.5);


(lib.timerclockbg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("An8ATIAAgzQAChhBiAAIMxAAQBiAAACBhAH9gdIAAAwIAAAOQAAADAAADQgFBbhfAAIsxAAQhfAAgEhbQAAgDgBgDIAAgOAn8AnIAAgG");
	this.shape.setTransform(50.85,13);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AmYCCQhfAAgEhcIgBgFIABAFIgBAAIAAgFIAAgOIP4AAIv4AAIAAgzQAChhBiAAIMxAAQBiAAABBhIAAADIAAAwIAAAOIAAAFQgEBchfAAg");
	this.shape_1.setTransform(50.85,13);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(-1.5,-1.5,104.7,29), null);


(lib.timerclock = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AApBWQgDgBgCgDIgFgIQgOAGgRAAQgPAAgOgGIgFAIQgCADgEABQgEAAgDgCQgDgCgBgEQgBgEACgDIAFgHIgHgGQgWgXAAgfQAAgfAWgVQAVgWAegBIAAgEIgKAAIAAgKIAZAAIAAAKIgJAAIAAAEQAdACAUAVQAWAVAAAfQAAAfgWAXIgHAGIAFAHQABADAAAEQgBAEgDACQgDACgDAAIgCAAgAgngjQgRARAAAWQAAAYARAQIAMAKIAAAAQANAHAOAAQAQAAANgHQAGgEAGgGQAQgQAAgYQAAgWgQgRQgRgRgYAAQgWAAgRARgAgDAQIgCgCQgCgCAAgEIgdgcQAAgBgBAAQAAAAAAgBQAAAAgBgBQAAAAAAgBQAAAAAAgBQABAAAAgBQAAAAAAgBQABAAAAgBQABAAAAgBQAAAAABAAQAAAAABgBQAAAAABAAQAAAAABAAQABABAAAAQABAAAAAAQABABAAAAIAcAcIAAAAIACAAIAOgNQABgBAAAAQABAAAAgBQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABABAAQAAAAABABIABADIgBAEIgQAPIgDAFIgBACIgFABIgDgBgAhLg9QABgKAIgFIAGgEQAIgGAJACQAKABAFAIIAAAAIgsAfQgFgIACgJgAAdhLQAFgIAKgCQAJgBAIAFIAGAEQAIAGABAKQACAJgGAHIAAABg");
	this.shape.setTransform(15.3467,17.1762,2,2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclock, new cjs.Rectangle(0,0,30.7,34.4), null);


(lib.timerbgsc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("A4wnHMAxhAAAQCWAAAACWIAAJjQAACWiWAAMgxhAAAQiWAAAAiWIAApjQAAiWCWAAg");
	this.shape.setTransform(173.5,45.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("A4wHIQiWAAAAiWIAApjQAAiWCWAAMAxhAAAQCWAAAACWIAAJjQAACWiWAAg");
	this.shape_1.setTransform(173.5,45.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerbgsc, new cjs.Rectangle(-2,-2,351,95.2), null);


(lib.timdf = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("ABbC7QgJgCgEgHIgLgQQgeANgkAAQgiAAgegNIgLAQQgFAHgJACQgIABgHgEQgHgFgCgJQgBgIAEgHIAKgOIgQgOQgwgxAAhFQAAhDAwgwQAvgvBBgCIAAgJIgVAAIAAgWIA2AAIAAAWIgSAAIAAAJQA9AEAtAtQAwAwAABDQAABFgwAxIgQAOIAKAOQAFAHgCAIQgCAJgHAFQgFADgGAAIgEAAgAhVhNQglAkAAAyQAAA0AlAkQALAMAOAJIABAAQAbAQAhAAQAiAAAcgQIAAAAQAOgJAMgMQAkgkAAg0QAAgygkgkQglglgzAAQgyAAgkAlgAgHAiIgEgDQgFgFAAgIIg/g+QgEgEAAgFQAAgFAEgDQADgEAFAAQAFAAAEAEIA+A9IABAAIAEAAIAfgeQADgEAFAAQAFAAAEAEQAEADAAAFQAAAFgEAEIghAhQgBAGgFAFIgDADQgFADgFAAQgEAAgEgDgAiliGQADgVARgMIANgJQARgMAVAEQAVADAMARIAAAAIhgBEQgMgRAEgVgAA/ilQAMgRAUgDQAVgEARAMIANAJQARAMADAVQAFAVgNARIAAAAg");
	this.shape.setTransform(24.1346,28.6792);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DFE2F8").s().p("AjKEXQgzAAAAgzIAAnHQAAgzAzAAIGWAAQAxAAAAAzIAAHHQAAAzgxAAgABBC7QAFAGAJACQAIABAHgEQAHgFACgIQABgIgEgIIgKgOIAQgOQAwgxAAhEQAAhEgwgwQgtgtg9gDIAAgKIARAAIAAgWIg1AAIAAAWIAUAAIAAAJQhAACgvAvQgwAwAABEQAABEAwAxIAQAOIgKAOQgEAIABAIQACAIAGAFQAIAEAIgBQAJgCAEgGIAMgQQAeAMAjAAQAjAAAdgMgAiQioIgNAJQgRAMgEAWQgEAUAMARIBhhDIAAgBQgMgRgWgDIgKgBQgPAAgMAJgABTixQgVADgLARIBfBEIAAAAQAMgRgEgUQgDgWgRgMIgNgJQgNgJgQAAIgJABgAhHB+IgBAAQgOgJgMgLQglglAAgzQAAgzAlgkQAlglAzAAQAyAAAlAlQAkAkAAAzQAAAzgkAlQgNALgNAJIAAAAQgcAQghAAQgiAAgbgQgAhbg1QgEAEAAAFQAAAEAEAEIA/A/QAAAHAFAFIAEAEQAEACAFAAQAFAAAEgCIADgEQAFgFABgGIAhghQADgDAAgGQAAgFgDgDQgEgEgFAAQgFAAgDAEIgfAeIgDAAIgCAAIg+g9QgEgEgFAAQgFAAgDAEg");
	this.shape_1.setTransform(25.35,27.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timdf, new cjs.Rectangle(0,0,50.7,55.7), null);


(lib.tick = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AhWAAIAjgiIAjAiIBEhEIAjAiIhoBng");
	this.shape.setTransform(8.4777,7.0133,0.9798,1.0108);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tick, new cjs.Rectangle(0,0,17,14), null);


(lib.an_TextInput = function(options) {
	this.initialize();
	this._element = new $.an.TextInput(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.an_TextArea = function(options) {
	this.initialize();
	this._element = new $.an.TextArea(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.tarmac = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#55BBFF").s().p("AiyAKIAbgMIAggNIAngKIA/gIIBAACQAgAEAJADQASADAUAGQAUAHANAGIAbAMIAUAMIAIAGIgSAAIgPgEIgcgGIgQgDIg2gGIgngEIh3ADIglAEIhlAWg");
	this.shape.setTransform(19.475,65.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#55BBFF").s().p("AEBFgIgIgDIhGgMIhGgCIgXABIg5AKIgDABIgEAAIgFADIgMACIAVgOIAPgIIAqgNIASgDIAmgCIArAFIAWAGIAjAOIAMAIIAGAFIADACgAKkBpIhTgPIgkgFIh5gDIgnACIgkAFIhDAMIgFACIgdAIIAPgMQAEgCAFgEIAlgUIAhgNQAbgIALgCIA/gIIBBADIAqAGIAmAKQASAFAPAHIAaANIAUANIALAJIAEADgAnfhNIg/gHIhHABIg4AJIgYAHIAOgLIAGgDIAQgIIATgIIAogIIATgCIAmABIAZAEIApANIAIADIAIAFIALAGIAJAIgAC2kgIhSgQIhMgHIhQgBIgnADIglAFIhCAMIgFACIgeAIIAjgYIAbgOIAhgMIAmgKIA/gJIBAADQAYACASAEQASADAUAHQASAGAPAGIAaANQALAFAJAIIALAJIAEADg");
	this.shape_1.setTransform(86.325,39.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmac, new cjs.Rectangle(-1.9,4.2,157.70000000000002,70.39999999999999), null);


(lib.Symbol47 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgwEtQhygDgkhPIgPAAIgCAAIgiAAIAAgeIAiAAIACAAIAZAAQAFAAAEADQAEADACAEQAYA8BOAKQgLglAVgjQACgEAEgCQADgCAEAAICNAAQB8gDADh9IAAjFQAAiDiDgDIgEAAIlOAAIAAgeIFWAAQCZAEAECZIAADNQgDCbieACIgEAAIh8AAQgMAdAQAeQADAFgBAGQgBAFgFADQgEAEgFAAIAAAAg");
	this.shape.setTransform(25,30.0753);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AihDzIgVgiQgMgJgTgBIgaAAIAAnfIFOAAIAEAAQCNACAACOIAADGQgDCFiGAEIh3AAQgKABgLALIgOAOIAIA3IhBABg");
	this.shape_1.setTransform(24,30.1);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol47, new cjs.Rectangle(0,0,50,60.2), null);


(lib.Symbol46 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhFEEIAAgeICLAAIAAAegAhFjlIAAgeICLAAIAAAeg");
	this.shape.setTransform(7,26);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhFDwIAAnfICLAAIAAHfg");
	this.shape_1.setTransform(7,25.975);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol46, new cjs.Rectangle(0,0,14,52), null);


(lib.Symbol45 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ABREEQiigCgDibIAAjNQADiZCfgEIAHAAIAAAeIgEAAQiGADAACDIAADFQADB8CAAEIAHAAIAAAeIgEAAg");
	this.shape.setTransform(8.5,26);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("ABCDwQiKgDgDiHIAAjFQAAiOCRgCIAEAAIACAAIAAHfg");
	this.shape_1.setTransform(9.425,25.95);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol45, new cjs.Rectangle(0,0,17,52), null);


(lib.Symbol17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,1,1).p("AxXsmQAAhkBkAAIfuAAQBdADAABhIAAZNQAABhhdADI/uAAQhkAAAAhkg");
	this.shape.setTransform(111.225,90.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AvzOLQhkAAAAhkIAA5NQAAhkBkAAIfuAAQBdADAABhIAAZNQAABhhdADg");
	this.shape_1.setTransform(111.225,90.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("AvzOLQhkAAAAhkIAA5NQAAhkBkAAIfuAAQBdADAABhIAAZNQAABhhdADg");
	this.shape_2.setTransform(116.725,95.775);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol17, new cjs.Rectangle(-2,-2,230,188.5), null);


(lib.Symbol13__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AAWh1QAoAyAABDQAABEgpAyAg9g1QATAYAAAdQAAAfgTAXAgUhUQAdAlAAAwQAAAxgcAk");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol13__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol12__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AAFhVQAfAlAAAxQAAAwgdAlAgjg1QATAXAAAeQAAAfgTAX");
	this.shape.setTransform(3.55,11.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AgTh1QAnAyAABDQAABEgoAy");
	this.shape_1.setTransform(10.3,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol12__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol11__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AgIg1QARAYAAAdQAAAfgRAX");
	this.shape.setTransform(0.925,11.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AABh1QAoAyAABDQAABEgpAyAgohUQAeAlAAAwQAAAxgdAk");
	this.shape_1.setTransform(8.225,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol11__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol10__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("Ag9g1QATAYAAAdQAAAfgTAXAAWh1QAoAyAABDQAABEgpAyAgUhUQAdAlAAAwQAAAxgcAk");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol10__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol9__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AqiDXIAAmtIVFAAIAAGtg");
	this.shape.setTransform(67.5,21.475);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol9__vol_bar, new cjs.Rectangle(0,0,135,43), null);


(lib.Symbol8__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(250,250,250,0.98)").s().p("AAAgDIhbBaIgqgpICFiFIApArIAAAAIBdBaIgrApg");
	this.shape.setTransform(13.35,8.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol8__vol_bar, new cjs.Rectangle(0,0,26.7,17.5), null);


(lib.Symbol7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#3296CD","#2B81B1"],[0,1],-1.5,24,-1.5,-40.4).s().p("EhJlAGeIAAs7MCTLAAAIAAM7g");
	this.shape.setTransform(471,41.425);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3296CD").s().p("EhJlAikMAAAhFHMCTLAAAMAAABFHg");
	this.shape_1.setTransform(471,221.175);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,0,942,442.4), null);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AnaCbIAAk1IO1AAIAAE1g");
	this.shape.setTransform(47.5,15.5);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,95,31);


(lib.Symb143232 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhjhnIDHBnIjHBog");
	this.shape.setTransform(21.925,20.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#7FCC37").s().p("AjHDIIAAmPIGPAAIAAGPgAhQBsIDIhpIjIhmg");
	this.shape_1.setTransform(20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symb143232, new cjs.Rectangle(0,0,40,40), null);


(lib.Symb15212 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhGBHIAAiNICNAAIAACNg");
	this.shape.setTransform(19.975,20.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#588F26").s().p("AjHDIIAAmPIGPAAIAAGPgAhGBMICNAAIAAiNIiNAAg");
	this.shape_1.setTransform(20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symb15212, new cjs.Rectangle(0,0,40,40), null);


(lib.something2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#DADADA").ss(3,1,1).p("AAAjHIAAGP");
	this.shape.setTransform(437.15,30.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(4,1,1).p("EArpgErQB3ADBVBVQBYBYAAB7QAAB8hYBYQhVBWh3ACMhXRAAAQh3gChVhWQhYhYAAh8QAAh7BYhYQBVhVB3gDg");
	this.shape_1.setTransform(308.525,30);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("EgroAEsQh3gDhVhVQhYhYAAh8QAAh7BYhYQBVhVB3gDMBXRAAAQB3ADBVBVQBYBYAAB7QAAB8hYBYQhVBVh3ADg");
	this.shape_2.setTransform(308.525,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.something2, new cjs.Rectangle(-2,-2,621.1,64), null);


(lib.shuffle_button_graphic = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(2.5,0,1).p("ABkg3IgZAAIgJAAQAAAAgBAAQgBAAgCAAQgIABgHACQgJADgIAHQgIAIgJANQgDAFgEAFQgCAEgDAFQgBABAAABABkA4IgZAAIgJAAQAAAAgBAAQgBAAgCgBQgIAAgHgCQgJgDgIgHQgIgIgJgNQgDgFgEgGQgCgEgDgEQgBgCAAgBQAAAAAAgBQgHgKgFgIQgJgOgIgHQgJgHgIgDQgHgDgIAAQgCAAgBAAIgjAAAhjA2IAjAAQABAAACAAQAIAAAHgDQAIgDAJgHQAIgHAJgOQAFgIAHgLQAAAAAAgB");
	this.shape.setTransform(9.95,8.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#FFFFFF").ss(2,1,1).p("AAZg3IgxAdIAAgdIAAgdgAAZA4IgxgdIAAAdIAAAdg");
	this.shape_1.setTransform(19.95,8.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgYA4IAYAAIgYAAIAAgdIAxAdIgxAdgAgYA4gAgYg3IAAgdIAxAdIgxAdgAAAg3IgYAAg");
	this.shape_2.setTransform(19.95,8.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shuffle_button_graphic, new cjs.Rectangle(-1.2,-1,24.7,19), null);


(lib.rails = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(6));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AFtBSQgqjaC8gVIjBARQi0AZAqDVACMh9QikAfAnDOACMh9IiXAOQi8AWAqDZAjlhcQieAiAnDIAjlhcIh/ALQi8AWAqDZAgLhvIjaATAE+iMIiyAP");
	this.shape.setTransform(50.7379,26.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AHRhrIhzCTAHRhrIjMAUIh0CVABThFIhzCWABThFIjnAXIjnAXQiXAWh/CAAEFhXIiyASAIeAWIB0iUIjBATAiUguIh0CV");
	this.shape_1.setTransform(23.7,36.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2,1,1).p("ALqkOQApATgmAWIh0AMAC4CsIBolgIDHgWICSgPAF+CWIBplgAjWDVIBplfIDUgXAgBC9IBoleIC5gTAIRCFIBoleApHD7IBpleIC2gTAr+EPIBpleIC3gUAmRDnIBpldIC7gU");
	this.shape_2.setTransform(29.531,21.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2,1,1).p("AE1iGQA9gFBDgGABjhzIhsD4AhohhQBTgIB4gKQBegIB0gLIiFEQAm0CSQATg6AQggQBCiDBWgIQAvgFBigJIhtDv");
	this.shape_3.setTransform(61.65,24.175);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2,1,1).p("AFJjEIiaF5AB3ixQBegIB0gLQA9gFBDgGAB3ixIiLFSAhVifIh5E7AnIDQQAehjAIgZQAQgwAVgpQBCiEBWgIQAvgFBhgJQBUgIB4gK");
	this.shape_4.setTransform(45.675,20.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-48.2,-6.5,155.5,56.4);


(lib.otherbg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,1,1).p("Ac8krQB2ADBWBVQBYBYAAB7QAAB8hYBYQhWBWh2ACMg52AAAQh3gChWhWQhYhYAAh8QAAh7BYhYQBWhVB3gDg");
	this.shape.setTransform(214.35,30);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("A86EsQh3gDhVhVQhZhYAAh8QAAh7BZhYQBVhVB3gDMA52AAAQB2ADBWBVQBXBYAAB7QAAB8hXBYQhWBVh2ADg");
	this.shape_1.setTransform(214.35,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.otherbg, new cjs.Rectangle(-2,-2,432.7,64), null);


(lib.os_ticklock = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#999999").s().p("AhUAAIAhgiIAjAiIBDhFIAiAjIhmBog");
	this.shape.setTransform(8.5,7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_ticklock, new cjs.Rectangle(0,0,17,14), null);


(lib.os_tick = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AhWAAIAjgiIAjAiIBEhEIAjAiIhoBng");
	this.shape.setTransform(8.4775,7.0133,0.9798,1.0108);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_tick, new cjs.Rectangle(0,0,17,14), null);


(lib.os_Symbol63 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(5,1,1).p("EA1FgH6QAsABAoAIQCVAbBwBxQCVCUAADRQAADRiVCVQiQCQjJAEMhqJAAAQjJgEiQiQQiViVAAjRQAAgUACgUQAMi3CHiGQCQiQDJgFg");
	this.shape.setTransform(459.4,260.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Eg1EAH6QjJgEiQiQQiUiVAAjRQAAgUABgTQANi4CGiGQCQiQDJgEMBqJAAAQAsABAoAHQCVAbBwBxQCUCUAADRQAADRiUCVQiPCQjKAEg");
	this.shape_1.setTransform(459.4,260.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("Eg1EAH6QjJgEiQiQQiUiUAAjSQgBgTACgVQAMi3CHiGQCQiQDJgEMBqKAAAQAqABApAHQCUAbBxBxQCUCVAADQQAADSiUCUQiQCQjIAEg");
	this.shape_2.setTransform(462.2,270.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.698)").s().p("EhKSAqMMAAAhUXMCUlAAAMAAABUXg");
	this.shape_3.setTransform(471.5,266);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol63, new cjs.Rectangle(-4,-4,951,540), null);


(lib.os_Symbol62 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCCCCC").s().p("Eg2rADWIAAmrMBtXAAAIAAGrg");
	this.shape.setTransform(350,21.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol62, new cjs.Rectangle(0,0,700,42.8), null);


(lib.os_Symbol61 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgzbAGBQifAAhwhwQhzh0ABibIAAgCIAAAAIAAAAQAAiaBshuIAEgEIADgDIAFgEQBuhtCbABMBm3AAAIABAAQCegBByByIABABIAAABQBuBvABCdIAAAAIAAABQABCahuByIAAAAIgIAHIAAABQhwBricABgEg1bgCCIgDADQg2A1AABKQAABMA3A3QA2A2BMAAMBm3AAAQBMAAA2g1IACgCQA1g3AAhLQAAhKg1g2IgBAAQg3g4hMABMhm3AAAIgCgBQhKAAg0A2g");
	this.shape.setTransform(367.675,38.4495);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol61, new cjs.Rectangle(0,0,735.4,76.9), null);


(lib.os_Symbol59 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF3333").s().p("ApfEQQivAAgBivIAAjBQABivCvAAITAAAQAgAAAaAGQB0AaAACPIAADBQAACPh0AaQgaAGggAAgABHCPIBIhIIhIhHIBIhHIhHhHIhIBHIhGhHIhIBIIBHBGIhHBHIBHBIIBHhIg");
	this.shape.setTransform(91.15,230.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CC66").s().p("ApiEQQgfAAgZgFQh3gaAAiQIAAjBQAAiQB3gaQAZgFAfAAITFAAQCvAAAACvIAADBQAACvivAAgAiKAAICOCOIDVjVIhHhHIiOCOIhGhHg");
	this.shape_1.setTransform(258.025,230.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AtCREIhIBIIhHhIIBHhHIhHhHIBIhIIBHBHIBIhHIBHBHIhIBIIBIBHIhIBIgAK3P8IBHhHIBHBHICOiOIBHBHIjVDWgAyNpqIhQAAIjGAAQivAAAAivIAAjDQAAivCvAAIDGAAIAAABIBQgBMAoxAAAQCvAAAACvIAADDQAACvivAAg");
	this.shape_2.setTransform(174.7,128.225);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCCCCC").s().p("A3yVHQjdAAAAjdMAAAgjTQAAjdDdAAMAvmAAAQDcAAAADdMAAAAjTQAADdjcAAgACpKuQh3AZAACQIAADDQAACQB3AZQAZAGAfAAITGAAQCvAAAAivIAAjDQAAivivAAIzGAAQgfAAgZAGgA5PNXIAADDQAACvCvAAITBAAQAgAAAbgGQB0gbAAiOIAAjDQAAiOh0gbQgbgGggAAIzBAAQivAAAACvgA5PwgIAADCQAACvCvAAIDGAAIBQAAMAoxAAAQCvAAAAivIAAjCQAAivivAAMgoxAAAIhQAAIAAAAIjGAAQivAAAACvg");
	this.shape_3.setTransform(174.425,135.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol59, new cjs.Rectangle(0,0,348.9,270.2), null);


(lib.os_Symbol58__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#868686").s().p("ADXDhIAAnBIAUAAIAAHBgAjqDhIAAnBIAUAAIAAHBg");
	this.shape.setTransform(67.5,22.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("ADrDhIAAnBIG4AAIAAHBgAjWDhIAAnBIGtAAIAAHBgAqiDhIAAnBIG4AAIAAHBg");
	this.shape_1.setTransform(67.5,22.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol58__vol_bar, new cjs.Rectangle(0,0,135,45), null);


(lib.os_Symbol57__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.988)").s().p("AgQCeIgDAAIgEgFQgFgHgMgfIgNgFQglARgGAAIgCAAIgbgaIgCgEQgBgCACgDQACgJANgeIgFgNQgfgLgIgEQgEgCgBgCIgBgDIAAghIABgEIAFgDQAHgFAfgMIAGgNQgOgdgDgIIAAgHIACgCIAagaIADAAQAGAAAlAPIAOgFQALgeAFgIIAEgFIADgBIAhAAIADABIAFAFQAEAIAMAeIAOAFQAkgQAGAAIADAAIAbAZIACAEQAAABgBAEQgCAJgOAeIAGAMQAfAMAIAEIAFAEIABAEIAAAgIgBAEIgFADQgIAFgfAMIgFANQAOAdACAJIABAFIgCAEIgaAZIgEABQgGAAglgQIgNAFQgMAegEAIIgEAFIgEAAgAgngmQgRAQAAAWQAAAXARAQQARARAWAAQAXAAARgRQAQgQAAgXQAAgWgQgQQgRgQgXgBQgWABgRAQg");
	this.shape.setTransform(16.175,15.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol57__vol_bar, new cjs.Rectangle(0,0,32.4,31.7), null);


(lib.os_Symbol56__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(250,250,250,0.98)").s().p("AAAAUIgtAuIgUgUIAtguIgtgtIAUgUIAtAtIAtgtIAVAUIguAtIAuAuIgVAUg");
	this.shape.setTransform(6.625,6.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol56__vol_bar, new cjs.Rectangle(0,0,13.3,13.2), null);


(lib.os_Symbol54__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgYBrQgHgHgCgJIBCAAQgCAJgHAHQgKAKgOAAQgNAAgLgKgABABSIh+AAQgLABgHgGIgFgEQgFgLAJgPQATgeAAglQAAgSAOgTIAJgKIAIgFIAAgNQAAgMAJgKQAKgJAMAAQANAAAJAJQAJAJABANIgBAMIAJAGQAFAFAEAFQAOATAAASQAAAlAUAeQAJAPgGALIgEAEQgHAFgKAAIgBAAgAARhOIAAgEIAAgCIAAgBQAAgGgFgFQgFgFgHAAQgGAAgFAFQgFAFAAAHIAAAGQAIgCAIAAQAJAAAIACg");
	this.shape.setTransform(8.7907,11.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol54__vol_bar, new cjs.Rectangle(0,0,17.6,23.5), null);


(lib.os_Symbol53__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(250,250,250,0.98)").s().p("AAAAUIgtAuIgUgUIAtguIgtgtIAUgUIAtAtIAtgtIAVAUIguAtIAuAuIgVAUg");
	this.shape.setTransform(6.625,6.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol53__vol_bar, new cjs.Rectangle(0,0,13.3,13.2), null);


(lib.os_Symbol51__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAiBdQgMgJAAgNQAAgNAMgJQALgKARAAQAJAAAIAEIAAhgIhkAAIAAB8QAAANgMAJQgLAKgRAAQgQAAgMgKQgMgJAAgNQAAgNAMgJQAMgKAQAAQAJAAAIAEIAAiRICSAAIAACtQAAANgMAJQgMAKgQAAQgRAAgLgKgAgVhAIBkAAIAAgSIhkAAg");
	this.shape.setTransform(10.2,10.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol51__vol_bar, new cjs.Rectangle(0,0,20.4,20.6), null);


(lib.os_Symbol50 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,0,1).p("AlhlOILEAAQCRAAAACSIAAADIAAD4QAACSiRAAIjmAAIgyAyIhLBMIhKhMIgygyIjlAAQh4AAgWhjQgEgVAAgaIAAj7QAAiSCSAAg");
	this.shape.setTransform(50,33.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhKEDIgygyIjlAAQh4ABgWhkQgEgVAAgaIAAj7QAAiRCSgBILDAAQCSABAACRIAAADIAAD4QAACSiSAAIjlAAIgyAyIhLBLg");
	this.shape_1.setTransform(50,33.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("ABHDfIAxgyIDmAAQCRAAAAiSIAAj5QAFAWAAAZIAAD8QAACSiSAAgAlhDfQiSAAAAiSIAAgDQAVBjB4AAIDmAAIAxAyg");
	this.shape_2.setTransform(50.45,37.0875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol50, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.os_Symbol49 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AiuCyIgCgBQhJhKAAhnQAAhaA4hDIARgTQBKhJBmAAQBnAABKBJIARATQA4BDAABaQAABnhJBKIgCABQhJBIhmAAQhmAAhIhIg");
	this.shape.setTransform(25,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol49, new cjs.Rectangle(0,0,50,50), null);


(lib.os_Symbol44 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(5,0,1).p("AL88jMgX3A5H");
	this.shape.setTransform(-2.65,-0.2,1,1,0,0,0,-79,-183);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol44, new cjs.Rectangle(-2.5,-2.5,157.8,370.6), null);


(lib.os_slowWarning = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgbBKIAAgaIAnAAIAAAagAgZAjIAAghIANgDQAFgBAGgFQAGgEACgFQAEgFAAgHQAAgKgHgEQgFgEgLAAQgHAAgJADQgJADgHAFIgEAAIAAgeIATgFQANgDANAAQAXAAAOAKQAPALAAARQAAAKgDAIQgDAHgFAGQgFAFgIAEQgHAEgJAEIAAAWg");
	this.shape.setTransform(16.3,15.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhKBLQgggfAAgsQAAgrAggfQAfgfArAAQAsAAAfAfQAfAfAAArQAAAsgfAfQgfAggsgBQgrABgfggg");
	this.shape_1.setTransform(15.9,16.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.info = new cjs.Text("Running Slow?", "22px 'Verdana'", "#FFFFFF");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 29;
	this.info.lineWidth = 204;
	this.info.parent = this;
	this.info.setTransform(124.3,2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AvZCWQg9gBgqgrQgsgsAAg+QAAg9AsgsQAqgqA9gCIe0AAQA8ACAqAqQAsAsAAA9QAAA+gsAsQgqArg8ABg");
	this.shape_2.setTransform(113.3,16.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.info}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_slowWarning, new cjs.Rectangle(0,0,228.1,31.4), null);


(lib.os_siteLogo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAcg1QgEAAgCADQgDADAAADIAJA5IgRAAQgDAAgCADQgDACAAAFQAAADADACIApA1QADAEAEAAQAFAAACgEIArg1QABgCAAgDQAAgFgCgCQgCgDgDAAIgRAAIAIg5QAAgDgDgDQgBgDgEAAgAgaA2QADAAACgDQADgCAAgFIgJg4IARAAQADAAACgCQADgDAAgEQAAgDgCgDIgqg2QgDgDgFAAQgEAAgCADIgrA2QgBADAAADQAAAEACADQACACADAAIARAAIgIA4QAAAFACACQADADADAAg");
	this.shape.setTransform(10.5,8.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3EFC64").s().p("AgaBFQgDAAgCgDQgDgCAAgEIAJg6IgRAAQgDAAgCgCQgDgCAAgEQAAgCACgDIAqg2QADgDADgBQAEABADADIAqA2QACADAAACQAAAEgDACQgCACgCAAIgRAAIAIA6QAAAEgDACQgCADgDAAg");
	this.shape_1.setTransform(5.075,6.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FE3535").s().p("AgGBCIgqg1QgCgDAAgDQAAgEADgDQACgBADAAIAQAAIgIg6QAAgDADgDQACgDADgBIA1AAQADABACADQADADAAADIgIA6IAQAAQADAAADABQACADAAAEQAAADgCADIgqA1QgCADgFABQgDgBgDgDg");
	this.shape_2.setTransform(15.925,10.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_siteLogo, new cjs.Rectangle(-1,-1,23,19), null);


(lib.os_showWinners = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhqDLQgGAAgFgFQgFgFAAgHIAAgNQAAgIAFgEQAFgFAGAAIAUAAQAYAAALgNQARgRgCgcQgigJgbgbQgbgcgKgiQgjgBgZgZQgbgaAAgmIAAhAQAAgHAGgEQAFgGAGAAIBCAAIAAgOQAAgGAEgFQAGgGAHAAID0AAQAHAAAGAGQAEAFAAAGIAAAOIBBAAQAHAAAEAGQAGAEAAAHIAABAQgBAmgaAaQgZAZgiABQgKAigbAcQgbAbgjAJQgBAcARARQALANAYAAIATAAQAIAAAEAFQAFAEAAAIIAAANQAAAHgFAFQgEAFgIAAgAA4ARIgUhBIA3grIhFgBIgWhCIgXBCIhGABIA3ArIgTBBIA5gmgACMglQARgCANgNQAPgPABgXIAAgsIguAAgAi4haQABAXAOAPQAOANARACIAAhhIguAAg");
	this.shape.setTransform(38.925,41.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(5,1,1).p("AGBAAQAACghxBxQhwBwigAAQifAAhxhwQhwhxAAigQAAifBwhxQBxhwCfAAQCgAABwBwQBxBxAACfg");
	this.shape_1.setTransform(38.525,38.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AkQERQhwhxAAigQAAifBwhxQBxhwCfAAQCgAABwBwQBxBxAACfQAACghxBxQhwBwigAAQifAAhxhwg");
	this.shape_2.setTransform(38.525,38.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_3
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AkQEQQhwhwAAigQAAieBwhxQBxhxCfAAQCgAABwBxQBxBxAACeQAACghxBwQhwBxigAAQifAAhxhxg");
	this.shape_3.setTransform(42.275,44.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_showWinners, new cjs.Rectangle(-2.5,-2.5,83.3,85.1), null);


(lib.os_showWinnerPopup = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(5,1,1).p("ASezjMAAAAv7QAACWiWAAMggPAAAQiWAAAAiWMAAAg4vQAAiWCWAAMAgPAAAQAuAAAgAOQBIAgAABoIAAIc");
	this.shape.setTransform(165.55,198.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AwHeuQiWAAAAiWMAAAg4vQAAiWCWAAMAgPAAAQAuAAAgAPQBIAfAABoIAAIdIAAAYMAAAAv6QAACWiWAAg");
	this.shape_1.setTransform(165.55,198.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("AwHeuQiWAAAAiWMAAAg4vQAAiWCWAAMAgPAAAQAuAAAgAPQBIAfAABoMAAAA4vQAACWiWAAg");
	this.shape_2.setTransform(171.15,204.2);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_showWinnerPopup, new cjs.Rectangle(44.9,-0.9,244.49999999999997,401.7), null);


(lib.os_showNos = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AraZBICSlhQgqAUg+ASQhAAUgwAKIAXg2QBXgWBJgfQBGgeAkgdIA8AAIi6HDgAorKIQAGgUAVgSQAgggA3gcQA3gdBggnQCVg8A7gjIAJgEQA0ghAMgeQANgggdgVQgWgTgsgEQgOgBgOAAQhDgBg0AZQgyAXgSArIhegGQAmg/BOghQBOgiBtAAIABAAQBrgBAwAlQAwAjgWA2QgMAagdAbQgfAbg2AbIgZANQg3AbhiAoQhmApgeAQQgeAOgXAPIF1AAIgXA1gAiJjyQgwgiAUg4IBigIQgIAvAaAVQAcAUA2AAQBCAAA9gaQA6gbAWgnQAUgogdgXQgcgahBAAQgagBgqAIIAkgxIAOAAQA8ABA5gTQA6gSAUgmQAQgfgYgTQgYgVg3AAQg2ABgvAUQgvAUghAoIhXgJQAug4BOgeQBMgfBaAAQA+AAAsAQQAsAQAOAbQANAbgRAfQgPAegoAXQgnAXg7APQA+AJAWAdQAWAdgXAsQggA5hfApQheAphuAAQhkABgugkgAH8x/IAwhqIlJAAIAVg0IHdkjIBMAAIiCEjIBmAAIgVA0IhmAAIgxBqgAFU0dIDuAAIBbjJg");
	this.shape.setTransform(84.075,198.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AqqYNICRlhQgqAUg+ATQhAATgvAKIAWg1QBXgXBJgfQBHgeAjgdIA9AAIi7HDgAmLEWQAGgUAVgSQAfgfA4gcQA3geBfgnQCVg8A7gjIAIgEQA1ggALgeQAPgfgfgWQgVgTgsgEQgOgBgPAAQhBAAg0AYQgzAYgRAqIhegGQAmg/BOghQBNgiBsAAIABAAQBsAAAxAkQAwAjgWA2QgMAageAaQgfAbg2AbIgZANQg4AbhgAoQhmAqgeAPQgeAOgXAPIF0AAIgXA1gADDxlQgwgiAVg4IBhgIQgIAuAbAWQAcAUA3AAQBBAAA9gbQA7gaAWgoQAUgngdgYQgdgahAAAQgbAAgqAHIAlgwIAOAAQA8AAA5gSQA5gSAVgnQAQgegYgTQgYgVg3AAQg3AAguAVQgvATgiApIhXgKQAug3BOgeQBNgfBZAAQA/AAAsAPQAsARANAbQAOAagRAfQgQAegnAYQgnAXg8APQA/AJAWAdQAVAcgXAtQggA5heApQheAphvAAQhkAAgvgjg");
	this.shape_1.setTransform(91.6738,192.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("An4P9ICSlhQgqATg+ATQhAATgwAKIAXg1QBXgXBJgfQBGgeAkgdIA8AAIi6HEgAhIo4QAGgUAVgSQAfgfA3gdQA3geBfgmQCWg9A7giIAIgEQA1ghALgeQAPgggfgVQgVgTgsgEQgOgBgPgBQhCABg0AYQgzAYgRAqIhegGQAmg/BOghQBNgiBtgBIABAAQBsAAAxAkQAwAkgWA1QgMAbgeAbQgfAag2AcIgZANQg4AbhhAoQhmAqgeAPQgeAOgXAPIF1AAIgXA1g");
	this.shape_2.setTransform(97.4707,185.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4,37.4,163,321.20000000000005);


(lib.os_saveListCover = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(249,249,249,0.949)").s().p("EhKTAqUMAAAhUnMCUnAAAMAAABUng");
	this.shape.setTransform(475.6,270.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,951.2,541.5);


(lib.os_premiumBlock = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.info = new cjs.Text("Premium Users Only!", "17px 'Arial'", "#FFFFFF");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 21;
	this.info.lineWidth = 254;
	this.info.parent = this;
	this.info.setTransform(128.85,15.65);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Ag0BSQgDAAgDgDQgCgCAAgEIAAhIQAAgCACgDQADgDADAAIAHAAIAAgfQABgRANgNQAOgNARAAQATAAANANQAMANABARIAAAfIAHAAQAFAAACADQACADAAACIAABIQAAAEgCACQgCADgFAAgAgIAVQgEAEAAAFQAAAGAEADIACACIAAAAIABAAIAAACIAAAAIgDAPIAAABIABACIACABIAKAAIADgBIAAgCIAAgBIgDgPIAAAAIABgCIAAAAIADgCQADgDABgGQgBgFgDgEQgEgEgFAAQgFAAgDAEgAgSg2QgIAHAAALIAAAdIA0AAIAAgaIAAgCIAAgDQAAgJgHgHQgIgIgLAAQgKAAgIAIg");
	this.shape.setTransform(19.7,23.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.info}]}).wait(1));

	// Layer_4
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#7FCC37").s().p("Aw6CWQg8gBgqgrQgsgsAAg+QAAg9AsgsQAqgqA8gCMAh2AAAQA7ACAqAqQAsAsAAA9QAAA+gsAsQgqArg7ABg");
	this.shape_1.setTransform(126.9,24.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_premiumBlock, new cjs.Rectangle(0,9.5,257.7,30), null);


(lib.os_mn12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFF900").s().p("AhvCBQhghfAAiFQAAhDAYg5IGHAAIAAGzQgrAMgwAAQiGAAhehfg");
	this.shape.setTransform(189.125,21.875);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(230,253,0,0.2)").s().p("AC/HSIW4s+Iw8OXgAPHIIIKwt0IldN0gAyWFqMAqpgLUMgtpAFxIkoi3MAywgDBIARgDIv3i2IJBAAIHHCyIArgKIAAALIgVAHIANAEIgRgDIgFACIAWABIgcAAMgkxANMgAWUHcIDjtIIAANIgAZ3lsgAZ3lsgAZ3lsg");
	this.shape_1.setTransform(36.1,54.475);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn12, new cjs.Rectangle(-130.2,-1,340.1,111), null);


(lib.os_mn4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("AHeCvIAAldQAAgygyAAItXAAQgyAAAAAyIAAFdQAAAyAyAAINXAAQAyAAAAgyg");
	this.shape.setTransform(47.8,22.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_1.setTransform(47.8,22.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#303030").ss(3,1,1).p("AndCvIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAItXAAQgyAAAAgyg");
	this.shape_2.setTransform(47.8,22.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#60C000").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_3.setTransform(47.8,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-1.5,98.6,48.1);


(lib.os_mn3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("AHeCvIAAldQAAgygyAAItXAAQgyAAAAAyIAAFdQAAAyAyAAINXAAQAyAAAAgyg");
	this.shape.setTransform(47.8,22.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B6B6B6").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_1.setTransform(47.8,22.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A9A9A9").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_2.setTransform(47.8,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_2},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-1.5,98.6,48.1);


(lib.os_mn2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("AkkjgIJJAAQA5AAAAA5IAAFPQAAA5g5AAIpJAAQg5AAAAg5IAAlPQAAg5A5AAg");
	this.shape.setTransform(34.95,22.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("AkkDhQg5AAAAg5IAAlPQAAg5A5AAIJJAAQA5AAAAA5IAAFPQAAA5g5AAg");
	this.shape_1.setTransform(34.95,22.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#60C000").s().p("AkkDhQg5AAAAg5IAAlPQAAg5A5AAIJJAAQA5AAAAA5IAAFPQAAA5g5AAg");
	this.shape_2.setTransform(34.95,22.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape,p:{y:22.525}}]}).to({state:[{t:this.shape_2},{t:this.shape,p:{y:22.5}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-1.5,73,48.1);


(lib.os_mc_update = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7FCC37").s().p("Ar7C7IAAl1IX3AAIAAF1g");
	this.shape.setTransform(76.425,18.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mc_update, new cjs.Rectangle(0,0,152.9,37.4), null);


(lib.os_mc_save = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7FCC37").s().p("ArtC7IAAl1IU6AAIANABQA6AHAqAvQAQATAMAXQAUAoAAAxQAAAzgUAoQgMAWgQATQgbAfghANQgYALgdAAg");
	this.shape.setTransform(75,18.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mc_save, new cjs.Rectangle(0,-0.1,150,37.5), null);


(lib.os_mc_delete = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CC3B3B").s().p("AkyC7QgcAAgZgLQghgNgagfQgRgTgLgWQgVgoAAgzQAAgxAVgpQALgWARgTQAvg1BBgCIMFAAIAAF1g");
	this.shape.setTransform(44.7,19.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mc_delete, new cjs.Rectangle(-2,1,93.5,37.5), null);


(lib.os_lock = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhOB6QgEAAgEgEQgEgDAAgGIAAhrQAAgEAEgFQAEgDAEAAIAMAAIAAguQABgaATgTQAUgUAaAAQAcAAAUAUQASATACAaIAAAuIAKAAQAGAAADADQAEAFAAAEIAABrQAAAGgEADQgDAEgGAAgAgMAgQgGAFAAAIQAAAIAGAEIACADIABAAIAAABIABACIAAABIgEAWIAAACIABADQAAAAABAAQAAABAAAAQAAAAABAAQAAAAAAAAIARAAQABAAAAAAQABAAAAAAQABAAAAgBQAAAAABAAIABgDIAAgCIgFgWIAAgBIABgCIABgBIADgDQAGgEAAgIQAAgIgGgFQgGgGgHAAQgIAAgEAGgAgahRQgNALAAAQIAAAsIBOAAIAAgoIAAgDIAAgDQAAgPgLgKQgLgMgRAAQgPAAgLAMg");
	this.shape.setTransform(9.125,12.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_lock, new cjs.Rectangle(0,0,18.3,24.5), null);


(lib.os_editListButton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("EAi9AAAQAABohKBJQAAABgBAAQhGBGhjACMg+RAAAQhigChHhGQgBAAgBgBQhJhJAAhoQAAhaA4hDQAIgKAJgJQBIhHBkgCMA+QAAAQBkACBGBHQAKAJAIAKQA4BDAABag");
	this.shape.setTransform(223.675,25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("A/ID6QhigChHhGIgCgBQhJhKAAhnQAAhaA4hDIARgTQBIhHBkgCMA+QAAAQBkACBGBHIASATQA4BDAABaQAABnhKBKIgBABQhGBGhjACg");
	this.shape_1.setTransform(223.675,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_editListButton, new cjs.Rectangle(-1.5,-1.5,450.4,53), null);


(lib.os_dragBarCover = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AyQHGQh/AAgDh8IAAi4IrJAAQh3gDhVhVQhYhXAAh8QAAh8BYhYQBVhVB3gDMA+3AAAQB3ADBVBVQBYBYAAB8QAAB8hYBXQhVBVh3ADIrQAAIAACyQAACCiCAAg");
	this.shape.setTransform(230.425,45.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarCover, new cjs.Rectangle(0,0,460.9,90.8), null);


(lib.os_dragBarBG3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("Az1AyQgUAAgPgPQgPgOAAgVQAAgUAPgOQAPgPAUAAMAnrAAAQAUAAAPAPQAPAOAAAUQAAAVgPAOQgPAPgUAAg");
	this.shape.setTransform(131.975,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarBG3, new cjs.Rectangle(0,-5,264,10), null);


(lib.os_dragBarBG2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("At5AyIAAhjIbCAAQAUAAAPAPQAOAOAAAUQAAAVgOAOQgPAPgUAAg");
	this.shape.setTransform(172.9,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B3B3B3").s().p("Ap9AyQgVAAgOgPQgPgOAAgVQAAgUAPgOQAOgPAVAAIUtAAIAABjg");
	this.shape_1.setTransform(68.8,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarBG2, new cjs.Rectangle(0,-5,262,10), null);


(lib.os_dragBarBG = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("A+dAyQgVAAgOgPQgPgOAAgVQAAgUAPgOQAOgPAVAAMA87AAAQAUAAAPAPQAPAOAAAUQAAAVgPAOQgPAPgUAAg");
	this.shape.setTransform(200,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarBG, new cjs.Rectangle(0,-5,400,10), null);


(lib.os_crossLine = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AIg8jMgX3A5HIG4AAMAX3g5Hg");
	this.shape.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AsGckICAkzIDcAAIiAEzgAtcXxIgFgCIB1kYIACABIDZAAIh1EZgAoRTYIB1kYIDcAAIh1EYgAoRTYgAp4PAIBqj9IDcAAIhqD9gAkyLDIBqj+IjcAAIBqj9IDcAAIhqD9IDbAAIhpD+gAkyLDgAheDIIBpj8IDbAAIhpD8gAheDIgAjRg0IBqj+IAOAAIDNAAIhpD+gAB0kyIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstgAIc0oIBqj9IjcAAIBqj+IDcAAIhqD+IDcAAIhqD9gAIc0og");
	this.shape_1.setTransform(99.5375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AvXckMAX3g5HIG4AAMgX3A5Hg");
	this.shape_2.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_crossLine, new cjs.Rectangle(-1.5,-1.5,199.8,368.6), null);


(lib.os_cross = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CA0000").s().p("AAAA1Ig0A0Ig0g0IA0g1Ig0g0IA0g0IA0A0IA1g0IA0A0Ig0A0IA0A0Ig0A1g");
	this.shape.setTransform(7.9997,7.9997,0.7601,0.7601);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_cross, new cjs.Rectangle(0,0,16,16), null);


(lib.os_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("Eg2rADWIAAmrMBtXAAAIAAGrg");
	this.shape.setTransform(350,21.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_bar, new cjs.Rectangle(0,0,700,42.8), null);


(lib.os_backArrow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.988)").s().p("AhqAAICOiOIBHBIIhHBGIBHBHIhHBIg");
	this.shape.setTransform(19.9441,22.6305,1.1539,1.1539);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AjbDhIAAnBIG3AAIAAHBg");
	this.shape_1.setTransform(22,22.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_backArrow, new cjs.Rectangle(0,0,44,45), null);


(lib.os_additional_controls = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("ABUGaIAHgHQAjgjAAgwQAAgxgjgiIgJgIIAQgTIAMAKQAqAqAAA7QAAA7gqAqIgJAIgAhYGkQgHgHgCgJIBDAAQgCAJgHAHQgKAKgOAAQgOAAgLgKgAAAGLIh+AAQgLABgHgGIgFgEQgFgLAJgPQATgeAAgmQAAgSAOgTIAJgKIAIgFIAAgNQAAgMAJgKQAKgJANAAQANAAAJAJQAJAJABANIgBAMIAJAGQAFAFAEAFQAOATAAASQAAAmATAeQAJAPgGALIgEAEQgHAFgJAAIgCAAgAguDqIAAgEIAAgCIAAgBQAAgGgFgFQgFgFgHAAQgHAAgFAFQgFAFAAAHIAAAGQAIgCAJAAQAJAAAIACgAAzFxIADgDQAUgUAAgbQAAgcgUgTIgEgEIAQgUIAHAGQAaAbAAAmQAAAmgaAbIgGAFgAAahyQgGgEgEgFQgDgGAAgGQAAgDACgCQACgCADAAQADAAACACIADAFIAEAHIAFAEQAEACAFAAQAIAAAFgEQAFgDAAgGQAAgEgDgDQgCgCgFgCIgLgDQgJgCgGgDQgGgDgEgFQgEgFAAgHQAAgHAEgGQAEgFAHgDQAIgDAKAAQAHAAAGACQAGACAEADQAEADABAEQACADAAAEQAAADgCACQgCADgEAAQAAAAgBAAQgBAAAAgBQgBAAAAAAQgBAAAAgBIgDgEQgDgFgDgDQgDgDgIAAQgGAAgEADQgFADAAAEQAAABAAAAQAAABABABQAAAAAAABQAAAAABABIAEADIAFACIAIACIANAEQAGACAEADQAEADADAFQACAEAAAGQAAAIgEAGQgEAHgIADQgIAEgKAAQgNAAgIgFgAg1hyQgGgEgEgFQgDgGAAgGQAAgDACgCQACgCADAAQADAAACACIADAFIAEAHIAFAEQAEACAFAAQAIAAAFgEQAFgDAAgGQAAgEgDgDQgCgCgFgCIgLgDQgJgCgGgDQgGgDgEgFQgEgFAAgHQAAgHAEgGQAEgFAHgDQAIgDAKAAQAHAAAGACQAGACAEADQAEADABAEQACADAAAEQAAADgCACQgCADgEAAQAAAAgBAAQgBAAAAgBQgBAAAAAAQgBAAAAgBIgDgEQgDgFgDgDQgDgDgIAAQgGAAgEADQgFADAAAEQAAABAAAAQAAABABABQAAAAAAABQAAAAABABIAEADIAFACIAIACIANAEQAGACAEADQAEADADAFQABAEAAAGQAAAIgDAGQgEAHgIADQgIAEgKAAQgNAAgIgFgABUjiQgCgCAAgFIAAg7IgOA2IgCAIIgDAFQgDACgEAAQgDAAgCgCIgDgDIgCgEIgBgGIgOg2IAAA7QAAAFgCACQgDADgDAAQgEAAgCgDQgCgCAAgFIAAhEQAAgGADgCQADgCAFAAIAFAAIAHABIADADIADAIIAMAvIANgvIACgIIADgDIAHgBIAGAAQAFAAADACQADACAAAGIAABEQAAAFgCACQgDADgDAAQgEAAgCgDgAgPjiQgCgCAAgFIAAg7IgOA2IgCAIIgDAFQgDACgEAAQgDAAgCgCIgDgDIgCgEIgBgGIgOg2IAAA7QAAAFgCACQgDADgDAAQgEAAgCgDQgCgCAAgFIAAhEQAAgGADgCQADgCAFAAIAFAAIAHABIADADIADAIIAMAvIANgvIACgIIADgDIAHgBIAGAAQAFAAADACQADACAAAGIAABEQAAAFgCACQgDADgDAAQgEAAgCgDgABJlXQgCgDAAgFIAAgdIgmAAIAAAdQAAAFgCADQgDADgEAAQgEAAgCgDQgCgDAAgFIAAhEQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAAAZIAmAAIAAgZQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAABEQAAAFgCADQgDADgEAAQgEAAgCgDgAgRlXQgCgDAAgFIAAgdIgmAAIAAAdQAAAFgCADQgDADgEAAQgEAAgCgDQgCgDAAgFIAAhEQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAAAZIAmAAIAAgZQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAABEQAAAFgCADQgDADgEAAQgEAAgCgDg");
	this.shape.setTransform(25.8207,54.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// additonal_opts
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DFE2F8").s().p("AjKI7QgzAAAAgyIAAnJQAAgyAzAAIGWAAQAxAAAAAyIAAHJQAAAygxAAgAjKgNQgzAAAAgyIAAnJQAAgyAzAAIGWAAQAxAAAAAyIAAHJQAAAygxAAg");
	this.shape_1.setTransform(25.35,57.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_additional_controls, new cjs.Rectangle(0,0,50.7,114.2), null);


(lib.nsloop1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAWBNQgFgBgBgFQgBgEADgDQADgEADgBQAEAAAEACQAFAEAGAAQAHAAAEgFIAEgDQABgEAAgEQAAgGgDgEIgCgCIAAAAQgEgFgHAAQgFAAgDACIgBAAIgDAEIgxAqIgBAAQgIAFgLAAIgBAAQgKAAgJgFIgGgGQgIgJgBgMIgBgEQABgJADgHQACgGAEgFIAGgEQAIgGALAAIABAAQALAAAMAHQACACABAEQABADgCAEQgCAEgFABQgDABgEgDQgGgDgFAAIAAAAQgHAAgEAFIgBACQgEAEAAAGQAAAEADAEIACADQAEAFAHAAQAFAAADgCIAvgpIAGgEIABAAQAIgGALAAQAPAAAKAKIABAAIAHAIQAEAJAAAKIAAABQAAAOgLAKIgBAAQgKALgPAAQgLAAgKgIgAhZAoQgRgQAAgXIABgGQABgTAPgOQAPgQAVgBIAAAAIADAAIAaAAIgMgNQgCgDAAgEQAAgEADgCQAEgDADABQAEAAADADIAXAcQACACAAADIAAABIAAADIgEAEIgVAbQgDADgEAAQgEAAgDgCQgDgDAAgDQAAgEACgCIAMgOIgbAAQgPABgKALIAAgBQgKAKgBANIAAAAIgBAEQAAAQAMALIAAAAQgDAEgCAFQgCAEgBAFIgFgGgABUAcIgDgEQAIgKAAgNQAAgOgKgLIgCgCQgKgKgOgBIgCAAIAAAAIgBAAIgLAAIAAAWIgSAAIAAg+IASAAIAAAWIALAAIABAAIAAAAIACAAIACAAQAUABAOAPIABABQARAQAAAXQAAAXgRAQIgCADQgBgIgDgHg");
	this.shape.setTransform(10.7,8.4458);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nsloop1, new cjs.Rectangle(0,0,21.4,16.9), null);


(lib.nsloop0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAABPIAAgqQgGAGgIACIAAgKQAFgCAFgEQAEgEACgFIAJAAIAAA7gAA2A+IgBAAIgOAAIAAgSIAOAAQAJAAAIgEIAAgBIAHgGQAMgLAAgQQAAgOgKgLIgCgBQgKgKgOgCIgCAAIAAAAIgBAAIgLAAIAAAWIgSAAIAAg9IASAAIAAAVIALAAIABAAIAAAAIACAAIACAAQAUACAOAOIABABQARARAAAWQAAAYgRAQQgFAGgGADIAAAAQgLAGgNABgAg3A+QgNgBgKgGQgGgDgFgGQgRgQAAgYIABgGQABgTAPgOQAPgPAVgCIAAAAIADAAIAaAAIgMgNQgCgDAAgDIAAgBQABgEACgCQAEgCADAAQAEAAADAEIAXAcQACACAAADIAAABIAAACIgEAEIgVAcQgDACgEAAQgEABgDgDQgDgCAAgEQAAgEACgCIAMgOIgbAAQgPACgKAKIAAAAQgKAJgBAMIAAABIgBAEQAAAQAMALIAIAHIAAgBQAGAFALAAIASAAIAAASg");
	this.shape.setTransform(10.7,7.8958);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nsloop0, new cjs.Rectangle(0,0,21.4,15.8), null);


(lib.nscircle = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#00CC00").s().p("AhJBKQgegfgBgrQABgrAegeQAegeArgBQArABAfAeQAfAegBArQABArgfAfQgfAfgrgBQgrABgegfg");
	this.shape.setTransform(10.45,10.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nscircle, new cjs.Rectangle(0,0,20.9,20.9), null);


(lib.nsbgr = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("ACBB6IgMAAIjpAAIgIAAIgEAAQgzAAgkgkQgjgkAAgyQAAgyAjgkQAhggAtgCIAFgBIECAAIADAAQAyAAAkAjQAkAkAAAyQAAAygkAkQggAhgsADIgKAAg");
	this.shape.setTransform(25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nsbgr, new cjs.Rectangle(0,0,50.2,24.4), null);


(lib.notag = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.myNum = new cjs.Text("111", "28px 'Arial'");
	this.myNum.name = "myNum";
	this.myNum.textAlign = "center";
	this.myNum.lineHeight = 33;
	this.myNum.lineWidth = 56;
	this.myNum.parent = this;
	this.myNum.setTransform(30,2);

	this.timeline.addTween(cjs.Tween.get(this.myNum).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("Ak1izIJrAAIAAFnIprAAg");
	this.shape.setTransform(30.825,17.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ak1C0IAAlnIJrAAIAAFng");
	this.shape_1.setTransform(30.825,17.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.notag, new cjs.Rectangle(-1.1,-1.1,63.9,38), null);


(lib.no_hit_button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F4FF").s().p("EgthAJPIAAydMBbCAAAIAASdg");
	this.shape.setTransform(291.35,59.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.no_hit_button, new cjs.Rectangle(0,0,582.7,118.2), null);


(lib.nextRaceButton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,2,0,3).p("AJRizIyhAAQgqAAgeAeQgeAeAAArIAACZQAAArAeAeQAeAeAqAAIShAAAJRizQAqAAAeAeQAeAeAAArIAACZQAAArgeAeQgeAegqAA");
	this.shape.setTransform(69.525,15.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("ApQCzQgqAAgegeQgegdAAgrIAAiZQAAgrAegdQAegeAqAAIShAAQAqAAAeAeQAeAdAAArIAACZQAAArgeAdQgeAegqAAg");
	this.shape_1.setTransform(69.525,15.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nextRaceButton, new cjs.Rectangle(-1.5,-4.1,142.1,38.9), null);


(lib.hull3_color0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop()
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape.setTransform(190.875,45.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_1.setTransform(190.875,45.775);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_2.setTransform(190.875,45.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D8D819").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_3.setTransform(190.875,45.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_4.setTransform(190.875,45.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_5.setTransform(190.875,45.775);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_6.setTransform(190.875,45.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_7.setTransform(190.875,45.775);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_8.setTransform(190.875,45.775);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_9.setTransform(190.875,45.775);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_10.setTransform(190.875,45.775);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_11.setTransform(190.875,45.775);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_12.setTransform(190.875,45.775);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("A7/HKIh1oUICVgPIgThfIFQgkIgYhgIFFgmIAxDGMAu5gEtIzgOTg");
	this.shape_13.setTransform(190.875,45.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,381.8,91.6);


(lib.hull2_color2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape.setTransform(190.875,24.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_1.setTransform(190.875,24.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_2.setTransform(190.875,24.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D8D819").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_3.setTransform(190.875,24.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_4.setTransform(190.875,24.575);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_5.setTransform(190.875,24.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_6.setTransform(190.875,24.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_7.setTransform(190.875,24.575);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_8.setTransform(190.875,24.575);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_9.setTransform(190.875,24.575);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_10.setTransform(190.875,24.575);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_11.setTransform(190.875,24.575);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_12.setTransform(190.875,24.575);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("A90CJIHqgxIgwjAIFFgmIAxDFMAu5gEsIpMGvIDNkfMg1SAFbg");
	this.shape_13.setTransform(190.875,24.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,381.8,49.2);


(lib.hull1_color2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF9900").s().p("A8eBkILBg0Ih/jSIDIgvIA9D3MAr2gDSIhnB3Mg2+AEHg");
	this.shape.setTransform(182.275,21.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hull1_color2, new cjs.Rectangle(0,0,364.6,42.1), null);


(lib.hull1_color1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(15));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape.setTransform(182.275,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_1.setTransform(182.275,42.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#AC5A01").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_2.setTransform(182.275,42.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#89A700").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_3.setTransform(182.275,42.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D8D819").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_4.setTransform(182.275,42.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#48A000").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_5.setTransform(182.275,42.15);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#00C725").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_6.setTransform(182.275,42.15);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#007D56").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_7.setTransform(182.275,42.15);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#7A0086").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_8.setTransform(182.275,42.15);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A700A8").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_9.setTransform(182.275,42.15);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#A30045").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_10.setTransform(182.275,42.15);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F800DF").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_11.setTransform(182.275,42.15);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#00FB35").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_12.setTransform(182.275,42.15);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF5400").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_13.setTransform(182.275,42.15);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF9900").s().p("A6pGmIh1oUICYgLIHHjNIgdgwIDIgvIA9D5MAr2gDUIq4Mmg");
	this.shape_14.setTransform(182.275,42.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,364.6,84.3);


(lib.hull0_color1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQHwg4HxgpIBigIQGzgjFDgOIADAAIBHgDIACAAQEygMABAOQAAAFg/AKQg2AIhlALIg3AHIgdADIgCAAIgCAAIhHAIIgBAAQmwAvlCAjIgBABIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape.setTransform(194.1054,24.9795);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_1.setTransform(194.1054,24.9783);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_2.setTransform(194.1054,24.9783);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D8D819").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_3.setTransform(194.1054,24.9783);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_4.setTransform(194.1054,24.9783);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_5.setTransform(194.1054,24.9783);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_6.setTransform(194.1054,24.9783);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_7.setTransform(194.1054,24.9783);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_8.setTransform(194.1054,24.9783);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_9.setTransform(194.1054,24.9783);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_10.setTransform(194.1054,24.9783);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_11.setTransform(194.1054,24.9783);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_12.setTransform(194.1054,24.9783);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("A9/DrQgRgOgDgVQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQDggjDggfIgeiMQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCWQFggvFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKQg2AIhlALIg3AHIghADQnfA0lcAnIhiAMIqnBMQu6B2s9CCIh3ATIgKABQgWAAgQgPg");
	this.shape_13.setTransform(194.1054,24.9783);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,388.2,50);


(lib.hull0_color0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AF0202").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape.setTransform(194.1054,46.3533);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AC5A01").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_1.setTransform(194.1054,46.3533);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#89A700").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_2.setTransform(194.1054,46.3533);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#C4D900").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_3.setTransform(194.1054,46.3533);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#48A000").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_4.setTransform(194.1054,46.3533);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00C725").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_5.setTransform(194.1054,46.3533);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007D56").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_6.setTransform(194.1054,46.3533);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#7A0086").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_7.setTransform(194.1054,46.3533);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A700A8").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_8.setTransform(194.1054,46.3533);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A30045").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_9.setTransform(194.1054,46.3533);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F800DF").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_10.setTransform(194.1054,46.3533);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#00FB35").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_11.setTransform(194.1054,46.3533);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF5400").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_12.setTransform(194.1054,46.3533);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("A7kHPIhrmsIgKABQgWAAgQgPQgRgOgDgUQgDgQAFgOQADgIAFgHQAIgMALgGQAJgFALgBICKgWIBlgPQBhhPDIgyQBFgRA/gKIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXQFggwFggoIBGgIQIhg9IigsQGzgjFDgOIBKgDQE0gMABAOQAAAFg/AKIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAaEmeIgIACIAugFIARgEIg3AHg");
	this.shape_13.setTransform(194.1054,46.3533);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,388.2,92.7);


(lib.flatboat = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E08865").s().p("AgMALQgFgDgBgGQgBgEAFgFQAFgEAIgBQAHgBAGADQAGADABAGQABAEgGAFQgFAFgIAAIgCAAQgGAAgFgCg");
	this.shape.setTransform(140.7016,32.227,1.2613,1.2613);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E08865").s().p("AgBANQgJgBgFgEQgGgFABgEQAAgGAHgDQAGgDAIABQAJABAGAEQAGAFgBAEQgBAGgHADQgEACgGAAIgEAAg");
	this.shape_1.setTransform(126.8902,32.2287,1.2613,1.2613);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.5,1,1).p("AgFAIQAEACADgCQADgCABgDQACgFgHgG");
	this.shape_2.setTransform(136.483,32.7623,1.261,1.261);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E19F64").s().p("AgFAIIAGgQQAHAGgCAFQgBADgDACIgEABIgDgBg");
	this.shape_3.setTransform(136.483,32.7623,1.261,1.261);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgGAJQgEgEAAgFQAAgEAEgEQADgDADAAQAFAAADADQADAEAAAEQAAAFgDAEQgDADgFAAQgDAAgDgDg");
	this.shape_4.setTransform(140.3123,27.8986,1.261,1.261);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#996600").ss(0.1,1,1).p("AAWAAQAAAKgGAIQgHAHgJAAQgIAAgGgHQgHgIAAgKQAAgJAHgIQAGgGAIAAQAJAAAHAGQAGAIAAAJg");
	this.shape_5.setTransform(139.0675,27.0805,1.261,1.261);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgOARQgHgHAAgKQAAgJAHgIQAGgGAIgBQAJABAHAGQAGAIAAAJQAAAKgGAHQgHAIgJAAQgIAAgGgIg");
	this.shape_6.setTransform(139.0675,27.0805,1.261,1.261);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgHAJQgDgEAAgFQAAgEADgEQAEgDADAAQAEAAAEADQADAEAAAEQAAAFgDAEQgEADgEAAQgDAAgEgDg");
	this.shape_7.setTransform(130.8866,27.8986,1.261,1.261);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#996600").ss(0.1,1,1).p("AAWAAQAAAKgHAIQgGAHgJAAQgIAAgGgHQgHgIAAgKQAAgJAHgIQAGgGAIAAQAJAAAGAGQAHAIAAAJg");
	this.shape_8.setTransform(129.6734,27.0805,1.261,1.261);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgOARQgHgHAAgKQAAgJAHgIQAGgGAIgBQAJABAGAGQAHAIAAAJQAAAKgHAHQgGAIgJAAQgIAAgGgIg");
	this.shape_9.setTransform(129.6734,27.0805,1.261,1.261);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(0.5,1,1).p("AgHAPQAEgRALgM");
	this.shape_10.setTransform(113.4512,18.3845,1.2613,1.2613);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#000000").ss(0.5,1,1).p("AgRgPQALAWAYAJ");
	this.shape_11.setTransform(125.0235,12.8348,1.2613,1.2613);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(0.5,1,1).p("AgigYQAWAAATAOQASANAJAW");
	this.shape_12.setTransform(132.5596,12.8023,1.2613,1.2613);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().s("#000000").ss(0.5,1,1).p("AgYghQAVAIANASQAPATAAAW");
	this.shape_13.setTransform(141.1363,12.2042,1.2613,1.2613);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#000000").ss(0.5,1,1).p("AAegJQgKAGgRABQgQABgQgFQACAHAKAFQAIAEALAAQAWgBAGgSg");
	this.shape_14.setTransform(134.7038,35.7932,1.2613,1.2613);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#000000").ss(0.5,1,1).p("AALAPQgHAEgGgFQgHgFgBgNQgCgKAKgC");
	this.shape_15.setTransform(116.6867,29.8796,1.2613,1.2613);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#000000").ss(0.5,1,1).p("AARgPQgEgPgIgCQgFgCgFABIgFABQgOAFACAUQABAPAJAMQAGAHAIAEQAJAFAGgCQAIgDgBgL");
	this.shape_16.setTransform(116.8186,30.9243,1.261,1.261);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#E19F64").s().p("AACAfQgIgEgGgHQgJgMgBgPQgCgUAOgFIAFgBQAFgBAFACQAIACAEAPIAHAjQABALgIADIgEAAQgFAAgGgDg");
	this.shape_17.setTransform(116.8186,30.9243,1.261,1.261);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#000000").ss(0.5,1,1).p("AAYgSQgQgDgPAMQgQAMABAR");
	this.shape_18.setTransform(116.0359,11.6946,1.2613,1.2613);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#000000").ss(0.5,1,1).p("AghAJQAMgOAVgCQAUgCAOAM");
	this.shape_19.setTransform(128.1766,4.6895,1.2613,1.2613);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#000000").ss(0.5,1,1).p("AgEAVQALgUgCgV");
	this.shape_20.setTransform(116.4573,22.7043,1.2613,1.2613);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#000000").ss(2,1,1).p("ACPACQgEgggWgcQgXgbghgLQgWgJgbgFQALgEARgHQgggFgfAMQgGADgSAKQgVAMABADQgFgTAJgSQgYAUABARQgRgDgRAEQAPACAKAMQgcACgTARQAHgFAOgBQAHgBAPgCQgLACgNATQgLAPgDANQgFAWAEAbQAEAbANATQANAVATAUQgCgDADgGQAEgHABgCQACgIgFgLQAPAKAKAPQgHgKAUgkQAOgegKgdQAHARAbgBQAggCATAKQgDgRgRgFQAVABAWAQQAPAKAVAVQAGgPgDgRQgEgRgMgKQARAHAKAWQAFAKAHAeQAHgKABgCQAEgHACgJQAEgRgBgUg");
	this.shape_21.setTransform(128.2318,15.7043,1.2613,1.2613);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#6B370D").s().p("Ah5BTQgNgTgEgbQgEgbAFgWQADgNALgPQANgTALgCIgWADQgOABgHAFQATgRAcgCQgKgMgPgCQARgEARADQgBgRAYgUQgJASAFATQgBgDAVgMIAYgNQAfgMAgAFQgRAHgLAEQAbAFAWAJQAhALAXAbQAWAcAEAgQABAUgEARQgCAJgEAHIgIAMQgHgegFgKQgKgWgRgHQAMAKAEARQADARgGAPQgVgVgPgKQgWgQgVgBQARAFADARQgTgKggACQgbABgHgRQAKAdgOAeQgUAkAHAKQgKgPgPgKQAFALgCAIIgFAJQgDAGACADQgTgUgNgVg");
	this.shape_22.setTransform(128.2318,15.7043,1.2613,1.2613);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#6B370D").s().p("AAQAFIgPgFQgIgBgIACQgGACgCgCQgDgFAKgCQAJgDAIACQAIACAIAFQAGAFACADIgBAAIgIgDg");
	this.shape_23.setTransform(139.5986,22.6741,1.2613,1.2613);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#6B370D").s().p("AgYAHQABgCAHgFQAJgFAHgBQAJgBAJADQAKADgEAEQgCACgFgCQgJgDgIAAIgPAFIgJACIAAAAg");
	this.shape_24.setTransform(128.6255,22.5765,1.2613,1.2613);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgRAGQgKgFgCgHQAQAFAQgBQARgBAKgGQgGASgWABIgCAAQgKAAgHgEg");
	this.shape_25.setTransform(134.7038,35.7932,1.2613,1.2613);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#000000").ss(0.5,1,1).p("ABtgcQACgEgHgeQgHgfgGgHQgIgKgKgCQgBAAgVgCQgbgDgZAAQgMAAgLgHQgHgEgPAGQgNAGgWAOQgYARgCAJQgGApAYBPQAMAsAmAXQAmAXAtgMQA1gOAKhEQABhBABgDg");
	this.shape_26.setTransform(130.2719,27.1791,1.2613,1.2613);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#E19F64").s().p("AgnBvQgmgXgMgsQgYhPAGgpQACgJAYgRQAWgOANgGQAPgGAHAEQALAHAMAAQAZAAAbADIAWACQAKACAIAKQAGAHAHAfQAHAegCAEQgBADgBBBQgKBEg1AOQgPAEgPAAQgcAAgZgPg");
	this.shape_27.setTransform(130.2719,27.1791,1.2613,1.2613);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#000000").ss(1,1,1).p("AIomIQgBAHgCAGQAAAJAGAMQAHAJAMAIQARAKAMgFQAPgGACgaQAAgOAAgKQABgLAAgGQAAgBABAAAIumpQgCALgDANQgBAEAAAFAJsmIIANAAQAPABANARQAUAXAUA4AHQkJQACgbAEgdQACgxAqgWIAmAAAmYkHIAAghIjEAAIAAAhQABAAABAAIC/AAQABAAACAAQAnABAcAcQAdAdAAAoIAAAMApMBLIgOAAQgpAAgcgcQgdgdAAgoIAAiPQAAgoAdgdQAcgcAngBAm5BLIiTAAIBcFfIFNAAIAAgI");
	this.shape_28.setTransform(70.05,84.075);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f().s("#000000").ss(1.5,1,1).p("AC0g3QgDgbgMgXIgFgKIgbghQgZgWgfgKQgcgLgigHQAOgEAVgKQgogGgnAQQgIADgXANQgZAPAAADIgCgLQgBgSAJgRQgeAZABAVQgWgDgVAFIAJACQAPAFAHALQgjACgYAWQAJgHARgBQAJgCATgCQgKACgKALQgJAKgJAPQgIAOgCAKQgDAOAAAQQgCAvAWAmIAMATQgBAIAAAFIAAAAQAAAFADAJIAAAAIACAHIAAAAIAIAQQAHAJAMAGQAMAFAHgCIADgCIACgDIAMAYIAPAVIAOAPIAVAOIAFADIASAIIAZAGIAUABIAQgBIATgEQANgEAFgDIAJgEIAHgFIAAAAIANgMIAFgGIABgBIAEgGIABAAIADgHIABAAIADgHIABgBIADgHQAFgNACgLIAAAAQAHgeAAgmQgCghABgDIABAGQAJgLABgDQAFgJACgLQAFgQAAgTg");
	this.shape_29.setTransform(128.15,21.475);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#000000").ss(2,1,1).p("AYUlyQAEAAAFgBIA9gCAa2lRIgRAEIguAFIAIgCQgLABgLABIgCAAQgEABgDAAAa2lRQgaADgdAEAdRlkQgLABgMACQgzAHhRAJA9ZB+IAaBOIBWFXIC/AAMAjUAAAIDzhEQEShVCdhYQDriECYj0QBYiOAoiMIACgEQA+gKAAgFQAAgGg0gBIANgKQC5iMplAtQn0A2lyA+IodBwQgEABgDABQgUACgUACQiZAQiaARQggADggAFQgDAAgDAAQitAUitAWQh2AOh3AQQg8AIg9AIIggiXQgFgcgZgQQgYgPgdAFQgbAGgQAYQgQAZAGAcIALAzIATBbQBDgKBHgKAZhl1IDngGQADAAADAAQAEAAAEABQADAAACAAAK8k5IAXgCQAjgDAkgDQG0gjFDgOAMijsQgxAFgxAHIqmBMQi1AXixAXQgEAAgFABQisAWioAXQiMATiIATQmOA3l0A6QgPACgPADQgjAFgiAGIg4AIIAAADIABAEIgGgGIAEgBIABAAAAyj9IKCg7AyVB0IJrAAIAAFoIprAAgA55gjQgjAFgjAGQgPACgPACIhAAKQgEABgFAAQgBAAAAABIgBAAQggAFggAEQgIABgHADQhBBUBdAeAzMi/Qg/AKhFARQjIAyhhBPQC0gcEMglAJWlvQrDifmBgUQC9CWg4C8AZ3lIIu3Bo");
	this.shape_30.setTransform(211.4987,71.175);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#999999").s().p("AhRCqIgNAAQgpgBgdgcQgcgcgBgpIAAiPQABgoAcgdQAcgcAogBIACAAIC9AAIACAAQAoABAcAcQAcAdABAoIAAAMIgfAFIg/AKIgJAAIgCABIgBAAIhAAKQgIABgHAEIhiAAQgJgBABAIIAAABQgBAIAJAAIBOAAIgCADQgFAIgDAHIhEAAQgJgBABAIIAAAAQgBAIAJAAIBBAAIABANIAAABIABAFIhDAAQgJAAABAIIAAAAQAAAEADACQACADADgBIBJAAQAFAIAHAHIAGAEIhbAAQgDAAgCADQgDABAAADIAAABQgBAIAJAAIB6AAIAHAAIAZBPgAhhg1IAAABQAAADADACQACACADABICzAAQAIgBgBgHIAAgBQABgIgIAAIizAAQgJAAABAIgAhhhVIAAAAQgBAIAJAAICzAAQAIAAgBgIIAAAAQABgIgIABIizAAQgJgBABAIgAhhh1IAAABQAAADADACQACACADABICzAAQAIAAgBgIIAAgBQABgIgIAAIizAAQgJAAABAIgAAoBbIAGAAIAEASg");
	this.shape_31.setTransform(19.35,74.65);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#666666").s().p("AhwFqIhclfICTAAIBVFXIDAAAIAAAIgAgalHIi/AAIgCAAIAAgiIDDAAIAAAiIgCAAg");
	this.shape_32.setTransform(31.625,90.525);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("Ak1C0IAAlnIJrAAIAAFngAg1CDQAZAXAmAAQAwgBAbgiQAXgcAAgoIAAgCIAAgDQAAgpgagaQgagaglAAQgbABgZAQIAOhGIBxAAIAAgFIAAgiIiNAAIgcCSIABAAIgBAGIAhAEQAIgMAOgHQANgHAQgBQAcAAARARQAPAQABAcQgBAegQATQgSATgZAAQgUAAgPgOQgPgNgEgbIglACIABAHIgBAAQADAjAZAWg");
	this.shape_33.setTransform(125.025,100.8);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#000000").s().p("AHWD1QgXgTgEggIgBgHIAlgCQADAbAQANQAOAOAWAAQAZAAASgTQAQgTABgeIAAgCQAAgfgQgRQgSgRgbAAQgRAAgNAIQgOAHgIANIgggFIgBAAIAciSICOAAIAAAhIhyAAIgQBMIACgBQAZgQAcgBQAlAAAZAaQAbAbAAApIAAADQgCAlgVAaQgbAkgwAAQgoAAgYgXgApugxQgJAAABgIIAAgBQAAgDADgCQACgDADABIBcAAQAOAKARAAIAAAGgApuhUQgDAAgCgDQgDgBAAgEIAAAAQgBgJAJABIBDAAIAGAQIAAAAgAoth3IhBAAQgJAAABgIIAAAAQgBgIAJAAIBEAAIAAAQgApuiaQgJABABgJIAAgBQgBgHAJAAIBjAAIgVAQgApui6QgDAAgCgDQgDgBAAgDIAAgBQgBgJAJABIC0AAQAIgBgBAJIAAABQABAHgIAAgApujaQgJAAABgIIAAAAQgBgIAJAAIC0AAQAIAAgBAIIAAAAQABAIgIAAgApuj6QgDAAgCgCQgDgCAAgEIAAgBQgBgHAJgBIC0AAQAIABgBAHIAAABQABAIgIAAg");
	this.shape_34.setTransform(72.65,88.8);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#995425").s().p("AhwAIQADgxAqgVIAlAAIgCAMQAAAKAGALQAGAJANAIQAPAKANgFQAPgFACgbIAAgXIANAAQAOAAAOARQAUAYAUA2IjtAfIAGg4g");
	this.shape_35.setTransform(128.25,51.15);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#DA9A61").s().p("AgKAnQgNgIgGgJQgHgMABgJIACgMIABgJIAGgYIASAIIAYAGIAVABIgBABIgBARIgBAXQgCAagOAGQgFABgEAAQgJAAgKgGg");
	this.shape_36.setTransform(128.5982,45.9833);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#E08865").s().p("AAVDWIgZgGIgSgIIgFgDIgVgOIgOgPIgPgVIgMgYIgCADIgDACQgHACgMgFQgMgGgHgJIgIgQIAAAAIgDgHIAAAAQgCgJAAgFIAAAAIAAgNIgLgTQgWgmACgvQgBgQAEgOQACgKAHgOQAKgPAJgKQAJgLALgCIgdAEQgQABgKAHQAZgWAjgCQgHgLgQgFIgJgCQAWgFAVADQgBgVAegZQgIARABASIACALQAAgDAZgPQAXgNAHgDQAngQApAGQgVAKgOAEQAiAHAcALQAfAKAYAWIAcAhIAFAKQAMAXADAbIAAALQABATgFAQQgDALgFAJQAAADgJALIgBgGQgBADACAhQAAAmgHAeIAAAAIgIAYIgDAHIAAABIgDAHIgBAAIgEAHIgBAAIgDAGIgBABIgFAGIgNAMIAAAAIgHAFIgJAEQgFADgNAEIgTAEIgQABg");
	this.shape_37.setTransform(128.15,21.475);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#B3D2FF").s().p("AoiioQGBAULECeIodBxIgHACIgnADQiaAQiaASIhAAHQA3i7i9iWg");
	this.shape_38.setTransform(216.6,33.35);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#530000").s().p("ABtDaQgJgBgFgHQgGgHACgJQAAgEABgCIhcgxIhhAvQADAGgBAGQgBAIgGAFQgHAEgHgBQgIgBgFgGQgEgHABgIQABgHAFgEIgFAAQgJgCgFgHQgFgHABgJQACgJAHgFQAHgFAJACQAJABAFAHQADAEABAEIBGgiIhLgoQgDAGgGADQgGADgIgCQgHgCgEgHQgEgHADgHQACgIAHgEQAGgDAHACIgDgFQgEgIACgIQADgIAIgEQAIgFAIADQAJADAEAHQAEAIgDAJQgBAEgDAEIBcAvIBfguQgEgFAAgIQAAgHAFgGQAGgGAHAAQAIAAAGAGQAFAGAAAHQAAAIgEAFIAFgBQAJAAAGAGQAGAHAAAIQAAAJgGAGQgGAHgJAAQgJAAgGgHIgEgFIhJAjIBHAlQABgHAGgFQAGgEAIABQAIABAFAGQAEAGgBAIQgBAIgGAFQgGAEgHgBIAEAEQAFAHgBAJQgCAJgHAFQgFAEgHAAIgDAAgAhCAhIAKgnQgXgIgSgQQgnggAAgtQAAguAnggQAmggA2AAQA1AAAmAgQAnAgAAAuQAAAtgnAgQgTARgXAIIAOAmQgMAKgNgKQgIAFgKgFQgPAGgQgGQgKAGgNgGQgHAGgHAAQgGAAgHgGgAgLg3QgEAGgEAIQgEAIAEAFQAFAGAQgBQASgBAAgFQAAgGgEgHIgHgNQgFgFgFAAQgGAAgEAFgAAeiEQgLAMAAARQAAARALAMQAMAMARAAQARAAAMgMQAMgMAAgRQAAgRgMgMQgMgMgRAAQgRAAgMAMgAhdiEQgMAMAAARQAAARAMAMQALAMARAAQARAAAMgMQAMgMAAgRQAAgRgMgMQgMgMgRAAQgRAAgLAMg");
	this.shape_39.setTransform(263.2417,87.2161);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFCC00").s().p("A9ZD5IAEgBIgEABQgSAAgOgKIgGgFQgIgHgFgHIAAAAIgGgQIgBgGIAAgBIgBgMIADAAIAAgQQADgIAFgIIACgDIAVgQQgaAiAAAaQAAAkA3ASQg3gSAAgkQAAgaAagiIAQAAIAAgEIA/gKIACAAIABgBIAJgBIA/gKIAfgEIBGgLQCzgcENgmICKgTIB5gPIDtgeQCtgXCtgTIAGgBIBAgHQCagSCZgPIAngEIKCg7IAFgBIAEAAIAXgCIBHgGQGzgjFDgPIADAAIAJAAIA+gDIACAAIAFAAIDngFIAGAAIAIAAIAFAAQAzACABAGQAAAFg/AKIgWADIiFAQIg3AHIgWACIgBAAIgGAAIgCABIAAAAIgCAAIg7AHIgMABIgBAAQmxAvlBAjIgBAAIhiANIqnBMIllAsIgJACQitAWioAXIkTAmQmOA3l0A7IgfAFIhEALIg5AIIAAAAIAAAAIABADg");
	this.shape_40.setTransform(210.9167,58.3);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#AF0202").s().p("A43IJIjAAAIhWlXIgZhOIAKASIgEgSIgBgBIgGgDIgBgDIA5gIIBEgLIAfgFQF0g6GOg3IETgmQCogXCtgWIAJgBIFlguIKnhMIBigMIABAAQFBgkGxgvIABAAIAMgBIA7gHIACAAIAAAAIACAAIAGgBIABAAIAWgCIgIACIAIgCIA3gHIgRAEIguAFIAugFIARgEICFgQIAWgDIgBAEQgoCMhZCOQiYD0jrCEQidBYkSBVIjzBEgAyjHCIJsAAIAAloIpsAAgAJUFCQgBADAAADQgCAJAGAHQAFAHAJABQAIACAHgGQAHgFACgJQABgIgFgHIgEgEQAHAAAGgEQAGgFABgHQABgIgEgGQgFgHgIgBQgIgBgGAFQgGAEgBAHIhHgkIBJgjIAEAFQAGAGAJAAQAJAAAGgGQAGgGAAgJQAAgJgGgGQgGgGgJAAIgFAAQAEgFAAgHQAAgIgFgGQgGgFgIAAQgHAAgGAFQgFAGAAAIQAAAHAEAFIhfAvIhdgwQADgDABgFQADgIgEgIQgEgIgJgDQgIgCgIAEQgIAEgDAJQgCAIAEAIIADAEQgHgBgGADQgHAEgCAHQgDAHAEAHQAEAHAHADQAIACAGgEQAGgDADgFIBLAnIhGAjQgBgFgDgDQgFgIgJgBQgJgBgHAFQgHAFgCAJQgBAJAFAHQAFAHAJABIAFAAQgFAFgBAHQgBAIAEAGQAFAGAIABQAHACAHgFQAGgEABgIQABgHgDgFIBigvgAGWgyQgnAgAAAsQAAAuAnAgQASAQAXAIIgKAoQAOALANgLQANAFAKgFQAQAGAQgGQAKAEAIgEQANAKAMgKIgOgoQAXgIATgQQAnggAAguQAAgsgnggQgmghg2AAQg2AAgmAhgAKzj6IO2hogAZSlhIAIgBIgIABgAHkBqQgEgGAEgIQAEgIAEgFQAEgGAGAAQAGAAAFAGIAHANQAEAHAAAFQAAAFgSABIgFAAQgNAAgEgEgAIWA8QgLgMAAgRQAAgRALgMQAMgLARAAQARAAAMALQAMAMAAARQAAARgMAMQgMAMgRAAQgRAAgMgMgAGaA8QgMgMAAgRQAAgRAMgMQALgLARAAQARAAAMALQAMAMAAARQAAARgMAMQgMAMgRAAQgRAAgLgMgA+FgUQAHgDAJgBIAAAEgA1di+QBFgRA/gKIATBbIgThbIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXIiKAUQkNAlizAcQBhhPDIgygAArkZIIdhwQFyg+H1g2QJlgti5CMIgNAKIgFAAIgIgBIgGAAIjnAGIgFAAIgCAAIg+ACIgJABIgDAAQlDAOmzAjIhHAGIgXACIgEAAIgFABIqCA7IAHgCg");
	this.shape_41.setTransform(212.8194,73.7777);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatboat, new cjs.Rectangle(-1,-1,407.4,128.7), null);


(lib.engine = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhGAGQgGAAAAgGIAAAAQAAgFAGAAICNAAQAGAAAAAFIAAAAQAAAGgGAAg");
	this.shape.setTransform(14.913,27.3192,1.2715,1.2715);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhGAHQgGgBAAgGIAAAAQAAAAAAgBQAAAAABgBQAAAAAAgBQAAAAABAAQAAgBABAAQABgBAAAAQABAAAAAAQABgBAAAAICNAAQAGABAAAFIAAAAQAAAGgGABg");
	this.shape_1.setTransform(14.913,23.8543,1.2715,1.2715);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhGAGQAAAAgBAAQAAAAgBAAQAAAAgBgBQgBAAAAAAQgBgBAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAIAAgBQAAgFAGAAICNAAQAGAAAAAFIAAABQAAAFgGAAg");
	this.shape_2.setTransform(14.913,20.3576,1.2715,1.2715);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AhGAGQgGAAAAgGIAAAAQAAgFAGAAICNAAQAGAAAAAFIAAAAQAAAGgGAAg");
	this.shape_3.setTransform(14.913,16.8927,1.2715,1.2715);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AhGAHQgGAAAAgHIAAAAQAAgGAGAAICNAAQAGAAAAAGIAAAAQAAAHgGAAg");
	this.shape_4.setTransform(14.913,13.4278,1.2715,1.2715);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AhGAGQAAAAgBAAQAAAAgBAAQAAAAgBgBQgBAAAAgBQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAIAAgBQAAgFAGAAICNAAQAGAAAAAFIAAABQAAAFgGAAg");
	this.shape_5.setTransform(14.913,10.1854,1.2715,1.2715);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AhGAGQgGAAAAgGIAAAAQAAgFAGAAICNAAQAGAAAAAFIAAAAQAAAGgGAAg");
	this.shape_6.setTransform(14.913,6.9748,1.2715,1.2715);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AhGAGQAAAAgBAAQAAAAgBAAQAAAAgBgBQgBAAAAAAQgBgBAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAIAAgBQAAgFAGAAICNAAQAGAAAAAFIAAABQAAAFgGAAg");
	this.shape_7.setTransform(14.913,3.7641,1.2715,1.2715);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(1,1,1).p("AAXlHIAAgiIjCAAIAAAiQABAAABAAIC+AAQABAAABAAQAnAAAcAdQAdAcAAApIAACPQAAAQgFAOQgHAWgRARQgcAcgpAAIixAAIgNAAQgpAAgdgcQgcgcAAgpIAAiPQAAgpAcgcQAcgdAoAAAicALIBcFfIFMAAIgmmiIh0AA");
	this.shape_8.setTransform(22.425,31.425);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#666666").s().p("AhwFqIhclfICyAAQAoAAAcgcQARgRAHgWIB0AAIAmGigAgalHIi/AAIgCAAIAAgiIDDAAIAAAiIgCAAg");
	this.shape_9.setTransform(27.225,31.425);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#999999").s().p("AhRCpIgNAAQgpABgdgdQgcgdgBgpIAAiOQABgoAcgcQAcgdAogBIACAAIC9AAIACAAQAoABAcAdQAdAcgBAoIAACOQAAARgEAOQgHAWgRARQgdAdgpgBg");
	this.shape_10.setTransform(14.95,15.55);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#000000").ss(1,1,1).p("ADDiiIAWAAQADAAADACQACACAAAEIAAAOQAAADgCACQgDADgDAAIgWAAIAAA+QAAArggAfQgNANgQAIQgVAKgYAAIjNAAIggEoIGRAAIh3kyAjeiiIAAg+QAAgsAggeQAfggArAAIDNAAQArAAAfAgQAgAeAAAsIAAA+Ah0AjQgrAAgfgfQgggfAAgrIAAg+IgVAAQgEAAgDgDQgCgCAAgDIAAgOQAAgEACgCQADgCAEAAIAVAAIGhAAADDiEImhAA");
	this.shape_11.setTransform(20.625,33.75);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#666666").s().p("AiUD3IAgknIDNAAQAYAAAVgKIB3ExgADDjYImhAAIgVAAQgEAAgDgCQgCgCAAgEIAAgOQAAgDACgCQADgDAEAAIAVAAIGhAAIAWAAQADAAADADQACACAAADIAAAOQAAAEgCACQgDACgDAAg");
	this.shape_12.setTransform(20.625,42.125);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#999999").s().p("AhmC2QgrABgfgfQgggfAAgrIAAg/IGhAAIAAA/QAAArggAfQgNANgQAIQgVAJgYAAgAjQgOIAAg9QAAgtAggeQAfggArABIDNAAQArgBAfAgQAgAeAAAtIAAA9g");
	this.shape_13.setTransform(19.225,18.95);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#000000").ss(1,1,1).p("AC0hpIARAAQAHAAAEAFQAFAFAAAHQAAAHgFAEQgEAFgHAAIgRAAIAAACQAAAogbAdQgVAVgbAFQgJACgKAAIiVAAIghAAQgnAAgbgcQgcgdAAgoIAAgCIgQAAQgGAAgFgFQgFgEAAgHQAAgHAFgFQAEgFAHAAIAQAAIAAhJIgQAAQgHAAgEgFQgFgFAAgHQAAgGAFgFQAFgFAGAAIAQAAIAAgCQAAgoAcgdQAagcAmgBQABAAABAAIC2AAQACAAAAAAQAmABAbAcQAbAdAAAoIAAACIARAAQAHAAAEAFQAFAFAAAGQAAAHgFAFQgEAFgHAAIgRAAgABYk3IAAgZIi6AAIAAAZAC0iyIlyAAAi+jTIFyAAAi+hpIFyAAAC0hIIlyAAAg/AbIBOE2IDQAAIh2k4");
	this.shape_14.setTransform(22.425,33.825);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#666666").s().p("AAPFRIhOk2ICVAAQAKAAAJgCIB2E4gAC0hIIlyAAIgQAAQgGAAgFgFQgFgEAAgHQAAgHAFgFQAEgFAHAAIAQAAIFyAAIARAAQAHAAAEAFQAFAFAAAHQAAAHgFAEQgEAFgHAAgAC0iyIlyAAIgQAAQgHAAgEgFQgFgFAAgHQAAgGAFgFQAFgFAGAAIAQAAIFyAAIARAAQAHAAAEAFQAFAFAAAGQAAAHgFAFQgEAFgHAAgABWk3Ii2AAIgCAAIAAgZIC6AAIAAAZIgCAAg");
	this.shape_15.setTransform(22.425,33.825);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#999999").s().p("Ag6CpIghAAQgnAAgbgcQgbgdgBgpIAAgBIFyAAIAAABQAAApgbAdQgVAVgbAFQgJACgKAAgAi5AlIAAhIIFyAAIAABIgAi5hFIAAgBQABgpAbgcQAbgdAlAAIACAAIC2AAIACAAQAnAAAaAdQAbAcAAApIAAABg");
	this.shape_16.setTransform(21.9,19.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11}]},1).to({state:[{t:this.shape_16},{t:this.shape_15},{t:this.shape_14}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5.7,-5.7,56,74.3);


(lib.empty1000 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);


(lib.dsd = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("Ah4AAICgigIBQBQIhQBQIBQBQIhQBQg");
	this.shape.setTransform(23.75,27.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DFE2F8").s().p("AjKEXQgzAAAAgzIAAnHQAAgzAzAAIGWAAQAxAAAAAzIAAHHQAAAzgxAAg");
	this.shape_1.setTransform(25.35,27.85);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dsd, new cjs.Rectangle(0,0,50.7,55.7), null);


(lib.dot2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AiuCyIgCgBQhJhKAAhnQAAhaA4hDIARgTQBKhJBmAAQBnAABKBJIARATQA4BDAABaQAABnhJBKIgCABQhJBIhmAAQhmAAhIhIg");
	this.shape.setTransform(25,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dot2, new cjs.Rectangle(0,0,50,50), null);


(lib.dot1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("AiuCyIgCgBQhJhKAAhnQAAhaA4hDIARgTQBKhJBmAAQBnAABKBJIARATQA4BDAABaQAABnhJBKIgCABQhJBIhmAAQhmAAhIhIg");
	this.shape.setTransform(25,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dot1, new cjs.Rectangle(0,0,50,50), null);


(lib.an_Div = function(options) {
	this.initialize();
	this._element = new $.an.Div(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.decal = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(11));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("ABtDaQgJgBgFgHQgGgHACgJQAAgEABgCIhcgxIhhAvQADAGgBAGQgBAIgGAFQgHAEgHgBQgIgBgFgGQgEgHABgIQABgHAFgEIgFAAQgJgCgFgHQgFgHABgJQACgJAHgFQAHgFAJACQAJABAFAHQADAEABAEIBGgiIhLgoQgDAGgGADQgGADgIgCQgHgCgEgHQgEgHADgHQACgIAHgEQAGgDAHACIgDgFQgEgIACgIQADgIAIgEQAIgFAIADQAJADAEAHQAEAIgDAJQgBAEgDAEIBcAvIBfguQgEgFAAgIQAAgHAFgGQAGgGAHAAQAIAAAGAGQAFAGAAAHQAAAIgEAFIAFgBQAJAAAGAGQAGAHAAAIQAAAJgGAGQgGAHgJAAQgJAAgGgHIgEgFIhJAjIBHAlQABgHAGgFQAGgEAIABQAIABAFAGQAEAGgBAIQgBAIgGAFQgGAEgHgBIAEAEQAFAHgBAJQgCAJgHAFQgFAEgHAAIgDAAgAhCAhIAKgnQgXgIgSgQQgnggAAgtQAAguAnggQAmggA2AAQA1AAAmAgQAnAgAAAuQAAAtgnAgQgTARgXAIIAOAmQgMAKgNgKQgIAFgKgFQgPAGgQgGQgKAGgNgGQgHAGgHAAQgGAAgHgGgAgLg3QgEAGgEAIQgEAIAEAFQAFAGAQgBQASgBAAgFQAAgGgEgHIgHgNQgFgFgFAAQgGAAgEAFgAAeiEQgLAMAAARQAAARALAMQAMAMARAAQARAAAMgMQAMgMAAgRQAAgRgMgMQgMgMgRAAQgRAAgMAMgAhdiEQgMAMAAARQAAARAMAMQALAMARAAQARAAAMgMQAMgMAAgRQAAgRgMgMQgMgMgRAAQgRAAgLAMg");
	this.shape.setTransform(19.0917,25.0161);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.498)").s().p("AAAA2IjNhiIGdjAIBKA6IkZCFIC7BSInVDIg");
	this.shape_1.setTransform(18.875,23.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("AAABzIiHBeIAvieIiDhjIClgFIA2ibIA3CbIClAFIiEBjIAwCeg");
	this.shape_2.setTransform(19,23.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AkECAIhDgdIBGgUIAGhIIAoA8IBHgRIgtA5IAnA+IhEgYIgwA3gAjQA1IgEACIADgCIgCAAIADgCQCcivD/hLIA3AwQkrBRiZBwQDAh6ECgFIApA8QlEABiyBLQD6hUEDBAIAYBFQk8hUjcAlg");
	this.shape_3.setTransform(28.9,21.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.498)").s().p("AiyBKIhtgeIBpgsIgFhzIBLBWIBrgoIg6BhIBGBaIhugZIhABfgADVAtIgtgPIAtgPIAAgvIAdAkIAtgMIgaAlIAbAnIgtgNIgdAmgAA5AHIgqgLIAngSIgCgrIAdAgIApgQIgWAmIAcAgIgqgIIgYAkgABth/IgaASIAJgeIgYgSIAegBIALgdIAKAdIAfABIgZASIAJAeg");
	this.shape_4.setTransform(24.9,23.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(0,0,0,0.498)").s().p("AhXCpQglgKgTghQgOgYACgcIAbgOIgBADQgHAcANAYQAOAYAcAIQAbAHAZgOQAYgOAHgcIABgGIAmiOIhZgYIAIgcIBZAYIAIgeQgJgFgGgIQgKgNAEgOQAEgOAPgGQAOgGARAEQARAFAJANQAKAMgEAOQgEAOgOAHQgKAEgLgBIgHAeIBUAWIgIAdIhUgXIgmCNIgBAHIgDAIQgLAfgcARQgWANgYAAQgMAAgMgEgABBibQgJADgCAIQgCAIAGAHQAFAHAKACQAJADAIgDQAJgEACgHQACgIgGgIQgFgGgJgDIgIgBQgFAAgFACg");
	this.shape_5.setTransform(17.3129,23.2163);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.498)").s().p("AhJDPQgJgTAFgZQg1gYgfg1QgohEAUhLIADgHIBRAWIgCAGIgEASQgDAgARAdQANAYAVAMIAwiwIhGgTIAUhJIBEATIAPg2IBCARIgPA2IBGATIgUBJIhFgSIgwCwQAXAAAYgOQAlgWALgqIACgHIBRAVIgCAIQgUBLhEAoQg1Aeg4gFQgOAigkAKQgIgJgEgJg");
	this.shape_6.setTransform(21.6139,22.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape}]},4).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.3,-0.4,71,47.8);


(lib.cross = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CA0000").s().p("AAAA1Ig0A0Ig0g0IA0g1Ig0g0IA0g0IA0A0IA1g0IA0A0Ig0A0IA0A0Ig0A1g");
	this.shape.setTransform(7.9999,7.9999,0.7601,0.7601);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cross, new cjs.Rectangle(0,0,16,16), null);


(lib.an_ComboBox = function(options) {
	this.initialize();
	this._element = new $.an.ComboBox(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.clockset = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgDBlQgIgEgDgIQgEgHAAgXIAAhZIgTAAIAAgVIATAAIAAgmIAagQIAAA2IAaAAIAAAVIgaAAIAABaQAAALABADQABAEAEACQADABAGAAIALAAIAEAXQgLACgJAAQgOAAgHgFg");
	this.shape.setTransform(105.675,30.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgzA8QgUgVAAgmQAAgmAUgWQAVgVAfAAQAfAAAUAVQAUAVAAAmIgBAHIhzAAQACAZANAOQANAOATAAQAOAAAKgIQALgIAGgQIAbADQgHAYgRANQgSANgbAAQghAAgUgVgAgcguQgNAMgBAUIBWAAQgCgUgIgJQgNgQgUAAQgRAAgMANg");
	this.shape_1.setTransform(92.925,32.825);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgqBnQgUgJgKgRQgMgRgBgWIAbgCQACAQAHAKQAHALAPAGQAOAGARABQARAAANgFQAMgFAGgIQAGgJAAgKQAAgKgGgHQgFgIgOgFQgJgDgdgIQgdgGgMgGQgPgIgIgMQgHgMgBgPQAAgQAKgOQAJgPASgGQARgIAXAAQAWAAASAIQATAIAJAOQAKAQABASIgbACQgDgUgMgKQgNgLgYAAQgZAAgMAKQgMAJAAANQAAAMAIAHQAIAIAiAIQAjAHANAHQATAHAIANQAJAOAAARQAAARgKAPQgJAQgTAIQgSAIgXAAQgcAAgUgIg");
	this.shape_2.setTransform(74.55,29.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#66CC00").s().p("ApLDwQhfgChEhEQhGhHAAhjQAAhiBGhGQBEhEBegDISYAAQBfADBEBEQBGBGAABiQAABjhGBHIgDADQhCBBhdACg");
	this.shape_3.setTransform(88.15,30);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(4,1,1).p("AJNkrQB4ADBVBVQBYBYAAB7QAAB8hYBYQhVBWh4ACIyZAAQh3gChWhWQhYhYAAh8QAAh7BYhYQBWhVB3gDg");
	this.shape_4.setTransform(88.15,30);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("ApMEsQh3gDhVhVQhZhYAAh8QAAh7BZhYQBVhVB3gDISZAAQB4ADBUBVQBZBYAAB7QAAB8hZBYQhUBVh4ADg");
	this.shape_5.setTransform(88.15,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockset, new cjs.Rectangle(-2,-2,180.3,64), null);


(lib.clockicon = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("AA6B3QgFgBgDgFIgHgKQgTAIgXAAQgWAAgTgIIgHAKQgDAFgFABQgGABgEgDQgFgDgBgGQgBgFADgEIAHgJIgLgJQgeggAAgrQAAgrAegeQAegeApgCIAAgFIgNAAIAAgOIAiAAIAAAOIgLAAIAAAGQAnACAcAdQAfAeAAArQAAArgfAgIgKAJIAHAJQACAEgBAFQgBAGgEADQgEACgEAAIgCAAgAg2gxQgXAXAAAgQAAAhAXAXQAIAHAIAGIABAAQARAKAVAAQAVAAASgKQAJgGAIgHQAXgXAAghQAAgggXgXQgYgXggAAQggAAgXAXgAgEAWIgCgCQgEgEAAgEIgogoQgCgCAAgDQAAgDACgDQACgCADAAQAEAAACACIAnAnIABAAIACAAIAUgTQACgCADAAQADAAADACQACACAAADQAAAEgCACIgVAVQgBADgDAEIgCACQgDABgDAAIgFgBgAhphVQACgOALgHIAIgGQALgIANADQAOACAHALIAAAAIg9ArQgHgLACgNgAAohpQAIgKANgDQANgCALAIIAIAGQALAHACAOQADANgIAKIAAABg");
	this.shape.setTransform(10.6347,11.9164);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockicon, new cjs.Rectangle(0,0,21.3,23.8), null);


(lib.btns__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF93FC").s().p("AkMDKIAAmTIIZAAIAAGTg");
	this.shape.setTransform(26.925,20.2);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,53.9,40.4);


(lib.btn__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AxKF6IAArzMAiUAAAIAALzg");
	this.shape.setTransform(109.85,37.775);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,219.7,75.6);


(lib.btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AxKF6IAArzMAiUAAAIAALzg");
	this.shape.setTransform(109.85,37.775);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,219.7,75.6);


(lib.boye = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#EF7D00").ss(2,1,1).p("AAhAAQAAACAAABQgBAQgJAMQgJAMgOAAQgMAAgKgMQgKgMAAgQQAAgBAAgCQAAgRAKgNQAKgMAMAAQAOAAAJAMQAKANAAARg");
	this.shape.setTransform(17.2,4.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EF7D00").s().p("AiXBMQgCgNgBgOIAAgHQAAg/AugtQAhgiArgIQAQgEAQAAQASAAAQAEQArAJAgAhQAuAtAAA/IAAAIQgBAOgCAMQhMAlhMAAQhLAAhMglgAgWhRQAKANAMAAQAOAAAKgNQAIgLACgQQgCAQgIALQgKANgOAAQgMAAgKgNQgJgLgBgQQABAQAJALg");
	this.shape_1.setTransform(17.15,15.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#55BBFF").s().p("AgLApQhHgCgrgWQgsgWAAgRQAAgJAQgJQABAOADAOQCWBICYhIQADgNAAgNQAOAIAAAJQAAARg4AWQg1AXhCAAIgGAAg");
	this.shape_2.setTransform(17,24.4645);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.boye, new cjs.Rectangle(0,-1,34,29.6), null);


(lib.bodyb = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(9));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AEEAlIhIBEIhjgyQgngTgjgQQADAJACAKQAqC5hzAJIixAAQg+hsAkkeQACgxAqgWIB3AAQAPABAOARQAFAGAFAIQASAdASA6QADAJADAKAg2jIIFFDUIgLAZAAPAUQjhhrgBgCQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCD");
	this.shape.setTransform(27.0388,23.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#995425").s().p("AjmDpQg+hsAkkeQACgxAqgWIB3AAQAPABAOARIAKAOIFFDUIgLAZIkQiDIgGgTQgSg6gSgdQASAdASA6IAGATIh2g6QghgPgPAAQgTAAgOANQgNAOAAATQAAATANANIDiBtIjihtQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCDIhIBEIhjgyIhKgjIAFATQAqC5hzAJgAgMheg");
	this.shape_1.setTransform(27.0388,23.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AEBAlIhHBEIhjgyQgogTgigQQACAJACAKQArC5hzAJIiyAAQg+hsAkkeQADgxAqgWIB3AAQAOABAOARQAFAGAFAIQASAdATA6QACAJADAKAg5jIIFKDNIgQAgAANAUQjhhrgBgCQgOgNAAgTQAAgTAOgOQANgNATAAQAQAAAgAPIB2A6IEQCD");
	this.shape_2.setTransform(27.2888,23.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#948123").s().p("AjpDpQg+hsAkkeQADgxAqgWIB3AAQAOABAOARIAKAOIFKDNIgQAgIkQiDIgFgTQgTg6gSgdQASAdATA6IAFATIh2g6QgggPgQAAQgTAAgNANQgOAOAAATQAAATAOANIDiBtIjihtQgOgNAAgTQAAgTAOgOQANgNATAAQAQAAAgAPIB2A6IEQCDIhHBEIhjgyIhKgjIAEATQArC5hzAJgAgPheg");
	this.shape_3.setTransform(27.2888,23.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(1,1,1).p("AEAAlIhHBEIhjgyQgogTgigQQACAJACAKQArC5hzAJIiyAAQg+hsAkkeQADgxAqgWIB3AAQAOABAOARQAFAGAFAIQASAdATA6QACAJADAKAg6jIIFMDHIgSAmAAMAUQjhhrgBgCQgOgNAAgTQAAgTAOgOQANgNATAAQAQAAAgAPIB2A6IEQCD");
	this.shape_4.setTransform(27.3888,23.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#429723").s().p("AjqDpQg+hsAkkeQADgxAqgWIB3AAQAOABAOARIAKAOIFMDHIgSAmIkQiDIgFgTQgTg6gSgdQASAdATA6IAFATIh2g6QgggPgQAAQgTAAgNANQgOAOAAATQAAATAOANIDiBtIjihtQgOgNAAgTQAAgTAOgOQANgNATAAQAQAAAgAPIB2A6IEQCDIhHBEIhjgyIhKgjIAEATQArC5hzAJgAgQheg");
	this.shape_5.setTransform(27.3888,23.275);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(1,1,1).p("AEDAlIhIBEIhjgyQgngTgigQQACAJACAKQAqC5hzAJIixAAQg+hsAkkeQACgxAqgWIB3AAQAPABAOARQAFAGAFAIQASAdASA6QADAJADAKAg3jIIFGDMIgMAhAAPAUQjhhrgCgCQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCD");
	this.shape_6.setTransform(27.1138,23.275);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#229659").s().p("AjnDpQg+hsAkkeQACgxAqgWIB3AAQAPABAOARIAKAOIFGDMIgMAhIkQiDIgGgTQgSg6gSgdQASAdASA6IAGATIh2g6QghgPgPAAQgTAAgOANQgNAOAAATQAAATANANIDjBtIjjhtQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCDIhIBEIhjgyIhJgjIAEATQAqC5hzAJgAgNheg");
	this.shape_7.setTransform(27.1138,23.275);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(1,1,1).p("Ah6jIIHNCTIiTBaIhIBEIhjgyQgmgTgjgQQADAJACAKQAqC5h0AJIixAAQg+hsAkkeQACgxAqgWIB3AAQAPABAOARQAFAGAFAIQASAdASA6QADAJADAKAg0AUQjihrgBgCQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCD");
	this.shape_8.setTransform(33.8388,23.275);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#952189").s().p("AkqDpQg+hsAkkeQACgxAqgWIB3AAQAPABAOARIAKAOQASAdASA6IAGATIgGgTQgSg6gSgdIHNCTIiTBaIkQiDIh2g6QghgPgPAAQgTAAgOANQgNAOAAATQAAATANANIDjBtIjjhtQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCDIhIBEIhjgyIhJgjIAFATQAqC5h0AJgADAAlg");
	this.shape_9.setTransform(33.8388,23.275);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(1,1,1).p("AEJAlIhHBEIhjgyQgogTgigQQACAJACAKQArC5hzAJIiyAAQg+hsAkkeQADgxAqgWIB3AAQAOABAOARQAFAGAFAIQASAdATA6QACAJADAKAgxjIIE6DGIAAAnAAVAUQjhhrgBgCQgOgNAAgTQAAgTAOgOQANgNATAAQAQAAAgAPIB2A6IEQCD");
	this.shape_10.setTransform(26.4888,23.275);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#972121").s().p("AjhDpQg+hsAkkeQADgxAqgWIB3AAQAOABAOARIAKAOIE6DGIAAAnIkQiDIgFgTQgTg6gSgdQASAdATA6IAFATIh2g6QgggPgQAAQgTAAgNANQgOAOAAATQAAATAOANIDiBtIjihtQgOgNAAgTQAAgTAOgOQANgNATAAQAQAAAgAPIB2A6IEQCDIhHBEIhjgyIhKgjIAEATQArC5hzAJgAgHheg");
	this.shape_11.setTransform(26.4888,23.275);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(1,1,1).p("AEDAlIhIBEIhjgyQgngTgigQQACAJACAKQAqC5hzAJIixAAQg+hsAkkeQACgxAqgWIB3AAQAPABAOARQAFAGAFAIQASAdASA6QADAJADAKAg3jIIFGDJIgMAkAAPAUQjhhrgCgCQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCD");
	this.shape_12.setTransform(27.1138,23.275);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#210707").s().p("AjnDpQg+hsAkkeQACgxAqgWIB3AAQAPABAOARIAKAOIFGDJIgMAkIkQiDIgGgTQgSg6gSgdQASAdASA6IAGATIh2g6QghgPgPAAQgTAAgOANQgNAOAAATQAAATANANIDjBtIjjhtQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCDIhIBEIhjgyIhJgjIAEATQAqC5hzAJgAgNheg");
	this.shape_13.setTransform(27.1138,23.275);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#000000").ss(1,1,1).p("AEAAlIhIBEIhjgyQgngTgjgQQADAJACAKQAqC5hzAJIixAAQg+hsAkkeQACgxAqgWIB3AAQAPABAOARQAFAGAFAIQASAdASA6QADAJADAKAg6jIIFNDAIgTAtAALAUQjhhrgBgCQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCD");
	this.shape_14.setTransform(27.4388,23.275);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#666666").s().p("AjqDpQg+hsAkkeQACgxAqgWIB3AAQAPABAOARIAKAOIFNDAIgTAtIkQiDIgGgTQgSg6gSgdQASAdASA6IAGATIh2g6QghgPgPAAQgTAAgOANQgNAOAAATQAAATANANIDiBtIjihtQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCDIhIBEIhjgyIhKgjIAFATQAqC5hzAJgAgQheg");
	this.shape_15.setTransform(27.4388,23.275);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#000000").ss(1,1,1).p("AEDAlIhIBEIhjgyQgngTgigQQACAJACAKQAqC5hzAJIixAAQg+hsAkkeQACgxAqgWIB3AAQAPABAOARQAFAGAFAIQASAdASA6QADAJADAKAg3jIIFGDDIgMAqAAPAUQjhhrgCgCQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCD");
	this.shape_16.setTransform(27.1138,23.275);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AjnDpQg+hsAkkeQACgxAqgWIB3AAQAPABAOARIAKAOIFGDDIgMAqIkQiDIgGgTQgSg6gSgdQASAdASA6IAGATIh2g6QghgPgPAAQgTAAgOANQgNAOAAATQAAATANANIDjBtIjjhtQgNgNAAgTQAAgTANgOQAOgNATAAQAPAAAhAPIB2A6IEQCDIhIBEIhjgyIhJgjIAEATQAqC5hzAJgAgNheg");
	this.shape_17.setTransform(27.1138,23.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_15},{t:this.shape_14}]},1).to({state:[{t:this.shape_17},{t:this.shape_16}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,69.7,48.6);


(lib.bgforclockm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,1,1).p("EAyKgMkIAAWzQAACWiWAAMhfnAAAQiWAAAAiWIAA2z");
	this.shape.setTransform(320.975,80.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F4FF").s().p("EgvzAMlQiWAAAAiWIAA2zMBkTAAAIAAWzQAACWiWAAg");
	this.shape_1.setTransform(320.975,80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bgforclockm, new cjs.Rectangle(-2,-2,646,165), null);


(lib.timerclockbgNoStop = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgEAgIAAgJIAIAAIAAAJgAgBAQIgDghIAAgOIAJAAIAAAOIgDAhg");
	this.shape.setTransform(85.8,29.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgNAdQgFgDAAgIIAHABQABAEADABQADADAEAAQAFAAADgDQADgCABgEIABgKQgFAGgIAAQgJAAgFgHQgGgHAAgIQABgHACgGQACgFAFgDQAEgDAGAAQAIAAAFAGIAAgFIAIAAIAAAnQAAALgCAEQgDAFgEADQgGACgGAAQgIAAgFgEgAgIgWQgDAFgBAIQABAJADADQAEAFAFAAQAFAAAEgEQADgEAAgJQAAgIgDgFQgFgEgFAAQgEAAgEAEg");
	this.shape_1.setTransform(81.9,31.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AALAYIAAgcIgBgHIgDgEQgDgBgDAAQgEAAgDADQgEADAAAJIAAAZIgIAAIAAguIAHAAIAAAHQAFgIAJAAQAEAAAEACQADABACADIADAFIAAAIIAAAcg");
	this.shape_2.setTransform(77.05,30.725);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgDAgIAAgtIAHAAIAAAtgAgDgWIAAgJIAHAAIAAAJg");
	this.shape_3.setTransform(73.55,29.875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AALAYIAAgcIgBgHIgDgEQgCgBgEAAQgEAAgEADQgDADAAAJIAAAZIgIAAIAAguIAHAAIAAAHQAFgIAJAAQAEAAADACQAEABACADIADAFIAAAIIAAAcg");
	this.shape_4.setTransform(70.05,30.725);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgLAYIAAguIAHAAIAAAHQACgFACgBIAFgCQADAAAFADIgDAHIgGgCQgBAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAABQgCABAAADIgBAJIAAAYg");
	this.shape_5.setTransform(66.4,30.725);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgQAVQgEgEAAgGIABgGQACgDACgCQADgBADAAIAHgCIANgCIAAgCQAAgFgCgCQgDgDgGAAQgFAAgCACQgDACgBAFIgIgBQABgFACgDQADgDAEgCQAFgBAFAAIAKABIAFADIADAGIAAAHIAAAKQAAALABADQAAADABACIgIAAQgBgCAAgEQgFAEgEACQgDABgFAAQgHAAgEgDgAgBADIgHABIgDADIgBAEQAAADACACQADACAEAAQAEAAADgCQAEgCACgDIABgIIAAgDQgEACgIABg");
	this.shape_6.setTransform(62.025,30.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AAQAgIgOgwIgCgHIgBAHIgOAwIgJAAIgRg/IAJAAIAKApIADANIADgMIAMgqIAKAAIAJAfQADANABAKIAEgOIAKgoIAJAAIgSA/g");
	this.shape_7.setTransform(55.3,29.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgPASQgFgGAAgMQAAgKAFgHQAHgGAIAAQAJAAAHAGQAFAGABALIAAACIgiAAQAAAIAEAEQAEAEAEAAQAFAAADgCQADgDACgFIAIABQgCAHgFAEQgFAEgJAAQgJAAgGgGgAgIgNQgEADAAAGIAZAAQgBgFgCgDQgEgFgGAAQgFAAgDAEg");
	this.shape_8.setTransform(46.05,30.775);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AAAAfIgDgEQgCgCAAgHIAAgaIgFAAIAAgGIAFAAIAAgMIAHgFIAAARIAIAAIAAAGIgIAAIAAAaIAAAEIACACIADAAIADAAIABAHIgFABIgGgBg");
	this.shape_9.setTransform(42.35,29.975);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgKAWQgDgBgCgDIgDgGIAAgHIAAgcIAIAAIAAAZIAAAIQABADADACQACACAEAAQACAAADgCQADgCACgDIABgJIAAgYIAIAAIAAAuIgHAAIAAgHQgGAIgIAAQgEAAgEgCg");
	this.shape_10.setTransform(38.525,30.825);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AALAYIAAgcIgBgHIgDgEQgDgBgDAAQgEAAgEADQgDADAAAJIAAAZIgIAAIAAguIAHAAIAAAHQAFgIAJAAQAEAAADACQAEABACADIACAFIABAIIAAAcg");
	this.shape_11.setTransform(33.55,30.725);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AgDAgIAAgtIAHAAIAAAtgAgDgWIAAgJIAHAAIAAAJg");
	this.shape_12.setTransform(30.05,29.875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AAXAgIAAg1IgTA1IgHAAIgSg2IAAA2IgJAAIAAg/IANAAIAQAsIACAKIADgKIAPgsIAMAAIAAA/g");
	this.shape_13.setTransform(25.275,29.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AAEAgIAAgxQgDADgEACIgIAEIAAgHQAHgDAEgFQAFgEACgEIAFAAIAAA/g");
	this.shape_14.setTransform(16.225,29.875);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AgFAfIAAgMIALAAIAAAMgAgFgSIAAgMIALAAIAAAMg");
	this.shape_15.setTransform(90.7,13.15);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("AANArIgUggIgHAHIAAAZIgLAAIAAhVIALAAIAAAwIAYgYIANAAIgXAWIAaAng");
	this.shape_16.setTransform(86.375,11.95);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AgSAYQgIgJAAgPQAAgJADgHQAEgIAGgEQAHgDAHgBQAKAAAHAGQAGAEACAKIgKABQgCgFgDgEQgEgDgFAAQgHAAgFAGQgFAGAAALQAAANAFAFQAEAGAHgBQAGABAEgEQAFgEABgIIAKACQgCAKgHAHQgHAFgKAAQgMAAgHgIg");
	this.shape_17.setTransform(80.175,13.15);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#000000").s().p("AgUAYQgIgJAAgPQAAgRAJgHQAIgIALAAQANABAIAIQAIAIAAAPQAAALgEAHQgDAHgHAEQgHADgIAAQgMAAgIgIgAgMgRQgFAGAAALQAAAMAFAGQAFAGAHgBQAIABAFgGQAFgGAAgMQAAgLgFgGQgFgGgIAAQgHAAgFAGg");
	this.shape_18.setTransform(73.675,13.15);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AgEArIAAhVIAJAAIAABVg");
	this.shape_19.setTransform(68.975,11.95);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AgTAnQgJgGgEgKQgFgMAAgLQAAgNAFgKQAFgKAJgFQAKgGALAAQANAAAIAHQAJAHAEALIgMADQgCgJgHgEQgFgEgIgBQgJAAgHAFQgHAFgCAIQgDAIAAAIQAAALADAHQADAIAHAFQAGADAIAAQAJAAAGgFQAHgFACgLIAMADQgEAOgJAHQgJAHgNAAQgOABgIgGg");
	this.shape_20.setTransform(63.45,11.95);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AAfAgIAAgmIgBgKQAAgCgDgCQgDgCgEAAQgGAAgEAFQgFAEAAAKIAAAjIgJAAIAAgoQAAgHgCgDQgDgEgGAAQgFAAgEADQgDACgCAEQgCAFAAAIIAAAgIgKAAIAAg9IAJAAIAAAIQADgEAFgDQAFgDAGAAQAHAAAFADQADADACAFQAHgLAMAAQAKAAAEAFQAFAFAAALIAAAqg");
	this.shape_21.setTransform(50.7,13.075);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgQAgIAAg9IAKAAIAAAJQADgHADgCQACgCAEAAQAFAAAGAEIgEAJQgEgCgEAAQgDAAgCACQgCACgCAEQgBAFAAAHIAAAgg");
	this.shape_22.setTransform(44.175,13.075);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#000000").s().p("AgWAcQgGgGAAgIQABgEACgEQACgEADgCIAHgDIAKgBQAMgCAFgBIAAgDQAAgGgCgEQgEgDgIAAQgGAAgFACQgDADgBAHIgLgCQABgGAEgEQADgEAGgDQAGgCAHAAQAIABAFABQAFACACADQADADABAEIAAAKIAAANIABASQABAFACADIgLAAIgDgIQgGAGgFABQgEACgGAAQgLAAgFgEgAgCAEQgGABgDABQgDABgBADQgBACAAACQgBAFAEADQADACAGAAQAFAAAFgCQAEgDADgFQACgEgBgGIAAgEIgQAEg");
	this.shape_23.setTransform(38.35,13.15);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AgEArIAAhVIAJAAIAABVg");
	this.shape_24.setTransform(33.675,11.95);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#000000").s().p("AAbArIgKgaIgjAAIgJAaIgMAAIAhhVIALAAIAjBVgAgFgRIgKAYIAdAAIgJgWIgFgSQgCAJgDAHg");
	this.shape_25.setTransform(28.4,11.95);

	this.instance = new lib.timerclock();
	this.instance.setTransform(4.15,3.7,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#000000").ss(3,1,1).p("An8BsIAAjUQAChiBiAAIMxAAQBiAAACBiAH9hmIAADPQAAADAAADQgFBchfAAIsxAAQhfAAgEhcQAAgCgBgBAn8BvIAAgD");
	this.shape_26.setTransform(50.85,20.275);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FF4E4E").s().p("AmYDLQhfAAgEhcIgBgDIAAjUQAChiBiAAIMxAAQBiAAABBiIAAACIAADPIAAAGQgEBchfAAg");
	this.shape_27.setTransform(50.85,20.275);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#E6E9FF").s().p("AAAACIAAgCIAAACg");
	this.shape_28.setTransform(0.025,31.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_28},{t:this.shape_27},{t:this.shape_26}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbgNoStop, new cjs.Rectangle(-1.5,-1.5,104.7,43.6), null);


(lib.Symbol5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("ACTDkQgZgGgQgRQgMAEgOABQgfACgXgSIgKABQgMAAgKgEQgXAIgWgFIgBAAQgMAKgQAFQgcAIgdgMQgOgGgLgJQgKABgMgCQgSAPgWACQgdAEgagSQgSgLgJgQQgSgEgQgLQgagSgHgcQgIgcANgcQANgcAagNQAMgGANgBIAAgGQAEgXAOgSQARgVAdgHIAAAAQAGgNAKgMQAWgWAdgFQAFgBAGABQAFgXAQgSQATgUAYgFQAXgFAXAIQAFgJAIgHQATgTAcgEQAdgDAYAOQAWAOAMAZIADgBQAZgGAYAIQAXAJAQAVQAPAWABAZQAAAKgCAKIADACQALgEANABQAlABAXAbQAXAbgDAhIAGABQAeAHASAXQARAWAAAfQgBAfgTAVQgSAWgfAFIgJACQgHAIgJAHQgYAQgegCQgOARgUAHQgPAGgPAAQgJAAgKgCg");
	this.shape.setTransform(209.8483,39.5061);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.498)").s().p("EA/JAGaQgYgGgRgRQgMAEgNABQggACgXgSIgJABQgNAAgKgEQgXAIgXgFIAAAAQgNAKgPAFQgcAIgdgMQgPgGgKgJQgLABgLgCQgSAPgXACQgdAEgagSQgRgLgKgQQgSgEgQgLQgZgSgIgcQgIgcANgcQANgcAagNQANgGAMgBIABgHQADgXAOgSQASgVAcgHIABAAQAFgNALgMQAVgWAdgFQAGgBAGABQAEgXARgSQASgTAZgFQAXgFAWAIQAGgJAHgHQAUgTAdgEQAdgDAXAOQAXAOALAYIADgBQAagFAXAHQAYAJAPAVQAQAWAAAZQAAAKgCAKIAEACQALgEAMABQAlABAYAbQAXAbgDAiIAGABQAeAHARAXQASAWgBAfQgBAfgSAVQgTAWgeAFIgJACQgHAIgKAHQgXAQgfgCQgOARgUAHQgOAGgPAAQgKAAgKgCgEguwAEoQgYgGgRgRQgMAEgNABQggACgXgRIgJAAQgNAAgKgDQgXAHgXgFIAAAAQgNALgPAEQgcAJgdgNQgPgGgKgJQgLABgLgBQgSAOgXADQgdADgagRQgRgMgKgQQgSgDgQgLQgZgSgIgcQgIgcANgdQANgcAagMQANgGAMgCIABgGQADgYAOgRQASgVAcgGIABAAQAFgOALgLQAVgXAdgEQAGgBAGAAQAEgWARgSQASgUAZgGQAXgEAWAIQAGgJAHgIQAUgTAdgDQAdgEAXAOQAXAOALAaIADgBQAagHAXAJQAYAIAPAWQAQAVAAAZQAAALgCAKIAEABQALgDAMAAQAlABAYAbQAXAbgDAiIAGABQAeAHARAWQASAXgBAeQgBAfgSAWQgTAWgeAFIgJABQgHAJgKAGQgXARgfgDQgOARgUAIQgOAGgPAAQgKAAgKgDgEAthAAuQgYgGgRgRQgMAEgNABQggACgXgRIgJAAQgNAAgKgDQgXAHgXgFIAAAAQgNALgPAEQgcAJgdgNQgPgGgKgJQgLABgLgBQgSAOgXADQgdADgagRQgRgLgKgQQgSgDgQgLQgZgSgIgcQgIgcANgdQANgcAagMQANgGAMgCIABgGQADgYAOgRQASgVAcgHIABAAQAFgOALgLQAVgXAdgEQAGgBAGAAQAEgWARgSQASgUAZgGQAXgEAWAIQAGgJAHgIQAUgTAdgDQAdgEAXAOQAXAOALAaIADgBQAagHAXAJQAYAIAPAWQAQAVAAAZQAAALgCAKIAEABQALgDAMAAQAlABAYAcQAXAbgDAiIAGABQAeAHARAWQASAXgBAeQgBAfgSAWQgTAWgeAFIgJABQgHAJgKAFQgXARgfgDQgOARgUAIQgOAGgPAAQgKAAgKgDgEg6jAAuQgYgGgRgRQgMAEgNABQggACgXgSIgJABQgNAAgKgEQgXAIgXgFIAAAAQgNAKgPAFQgcAIgdgMQgPgGgKgJQgLABgLgCQgSAPgXACQgdAEgagSQgRgKgKgQQgSgEgQgLQgZgSgIgcQgIgcANgcQANgcAagNQANgGAMgBIABgHQADgXAOgSQASgVAcgHIABAAQAFgNALgMQAVgWAdgFQAGgBAGABQAEgXARgSQASgUAZgFQAXgFAWAIQAGgJAHgHQAUgTAdgEQAdgDAXAOQAXAOALAZIADgBQAagGAXAIQAYAJAPAVQAQAWAAAZQAAAKgCAKIAEACQALgEAMABQAlABAYAbQAXAbgDAiIAGABQAeAHARAXQASAWgBAfQgBAfgSAVQgTAWgeAFIgJACQgHAIgKAGQgXAQgfgCQgOARgUAHQgOAGgPAAQgKAAgKgCg");
	this.shape_1.setTransform(439.7983,44.7061);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.instance = new lib.os_mn12();
	this.instance.setTransform(776,48.4,1,1,0,0,0,43.9,47.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#54E4FE","#FFFFFF"],[0,1],0,-86.6,0,86.7).s().p("EhJlANjIAA7FMCTLAAAIAAbFg");
	this.shape_2.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,942,173.4), null);


(lib.shuffle_button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.shuffle_button_graphic();
	this.instance.setTransform(12.45,10.55,0.6258,0.6258,0,0,0,11.1,8.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.text = new cjs.Text("Shuffle Characters", "12px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 15;
	this.text.lineWidth = 111;
	this.text.parent = this;
	this.text.setTransform(77.5003,3.9);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("ApXBnQhJgCgChIIAAg5QAChIBJgDISvAAQBJADACBIIAAA5QgCBIhJACg");
	this.shape.setTransform(67.5,10.35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shuffle_button, new cjs.Rectangle(0,0,135,20.7), null);


(lib.showNumbers = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.txt = new cjs.Text("1y", "40px 'Arial'");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 47;
	this.txt.lineWidth = 77;
	this.txt.parent = this;
	this.txt.setTransform(40.4,1.8);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// Layer_5
	this.center = new lib.Symbol46();
	this.center.name = "center";
	this.center.setTransform(18,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.center).wait(1));

	// Layer_2
	this.left = new lib.Symbol45();
	this.left.name = "left";
	this.left.setTransform(2,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.left).wait(1));

	// Layer_3
	this.instance = new lib.Symbol47();
	this.instance.setTransform(31,26.5,1,1,0,0,0,0,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.showNumbers, new cjs.Rectangle(-0.2,-0.2,81.2,64.8), null);


(lib.previewSound = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_3
	this.instance = new lib.Symb143232();
	this.instance.setTransform(20,20,1,1,0,0,0,20,20);

	this.instance_1 = new lib.Symb15212();
	this.instance_1.setTransform(20,20,1,1,0,0,0,20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,40,40);


(lib.os_tickcross = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// hitSpace
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AyTCYIAAhwIh8AAIAAi/MAofAAAIAADiIhJAAIAABNg");
	this.shape.setTransform(129.575,11);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.cross = new lib.os_cross();
	this.cross.name = "cross";
	this.cross.setTransform(235,3);

	this.timeline.addTween(cjs.Tween.get(this.cross).wait(1));

	// Layer_6
	this.tick = new lib.os_tick();
	this.tick.name = "tick";
	this.tick.setTransform(235,5);

	this.timeline.addTween(cjs.Tween.get(this.tick).wait(1));

	// Layer_1
	this.tickLock = new lib.os_ticklock();
	this.tickLock.name = "tickLock";
	this.tickLock.setTransform(235,5);
	this.tickLock.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.tickLock).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AB4ABQAAAygjAiQgkAjgwAAQgxAAgkgjQgjgiAAgyQAAgyAjgjQAkgjAxAAQAwAAAkAjQAjAjAAAyg");
	this.shape_1.setTransform(243,11);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_tickcross, new cjs.Rectangle(0,-4.2,259.2,30.4), null);


(lib.os_Symbol52__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_3 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3).call(this.frame_3).wait(1));

	// Layer_10
	this.instance = new lib.Symbol11__vol_bar();
	this.instance.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(2));

	// Layer_11
	this.instance_1 = new lib.Symbol12__vol_bar();
	this.instance_1.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_7
	this.instance_2 = new lib.Symbol13__vol_bar();
	this.instance_2.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-2.5,15.8,26.6);


(lib.os_stopwatchLogo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgdA5IAAhYIAMAAIAAAHQAEgEAGgCQAFgDAFAAQAMAAAGAJQAHAJAAAPQAAAIgDAGQgBAHgFAEQgDAFgGACQgFADgFAAQgFAAgEgCQgEAAgEgDIAAAbgAgIgUIgJAFIAAAkIAHADIAIABQAIAAAGgGQAEgGAAgMQAAgMgDgFQgEgHgJAAQgDABgFACgAH+AaQgJgJAAgQQAAgPAJgJQAIgKAOAAQANAAAJAKQAIAJAAAPQAAAQgIAJQgJAKgNAAQgOAAgIgKgAIGgRQgFAGAAAMQAAAMAFAHQAFAGAJAAQAIAAAGgGQAFgHAAgMQAAgMgFgGQgFgGgJAAQgJAAgFAGgACRAeQgHgHAAgJQABgHADgEQADgEAGgDQAGgDAIAAIASgBIAAgDIgBgFIgEgFIgFgCIgIAAIgJABIgLADIAAAAIAAgLIAJgCIALAAIANAAQAFACADACQAFADACAEQABAFAAAGIAAArIgLAAIAAgGIgDADIgGACIgGACIgJACQgIgBgGgFgACsAAIgMACQgEABgDADQgDADAAAFQAAAFAEADQADADAHAAQAGAAAEgCIAJgFIAAgSIgLAAgAhiAaQgJgJABgQQgBgPAJgJQAIgKAOAAQANAAAJAKQAIAJAAAPQAAAQgIAJQgJAKgNAAQgOAAgIgKgAhagRQgFAGAAAMQAAAMAFAHQAFAGAJAAQAIAAAGgGQAFgHAAgMQAAgMgFgGQgFgGgJAAQgJAAgFAGgAqKAgQgHgDgGgGQgFgFgDgJQgDgJAAgJQAAgLADgIQADgJAGgFQAEgHAIgCQAHgDAJgBQAKABAHADQAIACAFAHQAGAFACAIQAEAJAAALQAAAJgEAJQgCAJgGAFQgFAHgIACQgHADgKABQgJgBgHgDgAqOgjQgHAJgBARQABAQAHAJQAIAKANgBQANABAHgKQAIgJAAgQQAAgRgIgJQgHgJgNAAQgNAAgIAJgAHLAhQgGgCgFgEQgEgFgCgGQgDgHAAgIQABgPAIgJQAJgKAPABQAFgBAGACIAJAEIAAAMIAAAAIgKgGQgGgCgEAAQgKAAgGAHQgFAFAAAMQAAAMAFAGQAGAHAKgBIAGgBIAGgCIAFgCIADgCIAAAAIAAAMIgKADQgEACgGAAQgHAAgGgCgAEVAhQgGgCgEgEQgEgFgCgGQgDgHAAgIQAAgPAJgJQAJgKAPABQAFgBAFACIAKAEIAAAMIgBAAIgKgGQgFgCgFAAQgJAAgGAHQgGAFABAMQgBAMAGAGQAFAHAKgBIAHgBIAGgCIAFgCIACgCIABAAIAAAMIgKADQgFACgFAAQgIAAgGgCgADdAeQgGgGABgMIAAgiIgIAAIAAgJIAIAAIAAgTIALAAIAAATIAWAAIAAAJIgWAAIAAAdIAAAIQAAADABADIAEADIAHABIAGgBIADgBIABAAIAAAKIgGABIgHABQgKAAgFgFgAiPAeQgGgGAAgMIAAgiIgIAAIAAgJIAIAAIAAgTIALAAIAAATIAXAAIAAAJIgXAAIAAAdIAAAIQABADABADIAEADIAHABIAFgBIAEgBIABAAIAAAKIgHABIgHABQgKAAgEgFgAjbAhIgPgFIAAgPIABAAQAGAGAJADQAJADAHAAQALAAAGgEQAGgEAAgHQAAgFgDgDQgCgCgHgCIgJgCIgLgBQgMgDgFgGQgGgGABgKQAAgLAJgHQAJgGAOgBQAJABAIACQAHABAHADIAAAOIgBAAQgFgFgJgCQgIgDgIAAQgJAAgGAEQgFAEAAAFQAAAGACADQADADAHACIALACIAMACQAKADAEAFQAFAFAAAJQAAAEgCAGQgCAFgFADQgEAEgHACQgGACgJAAQgKAAgHgCgAlhAaQgJgJAAgQQAAgPAJgJQAIgKAPAAQAOAAAGAIQAIAIAAAOIAAAFIgwAAQAAAGABAEQACAFADADQADADAEABQAEABAFAAQAIAAAGgCIAKgFIABAAIAAAMIgMADIgMACQgRAAgJgJgAlZgTQgFAFAAAJIAlAAQAAgJgFgFQgEgEgIAAQgJAAgGAEgAKYAhIAAgkIgBgIIgBgGIgEgEQgDgBgEgBQgFABgEACIgKAGIABADIAAAEIAAAoIgLAAIAAgkIgBgIQAAgEgCgCQgBgDgDgBQgCgBgFgBQgEABgFACIgJAGIAAAvIgLAAIAAhAIALAAIAAAIQAGgFAEgDQAGgCAGAAQAGAAAFADQAFADACAFQAHgGAFgCQAFgDAHAAQALAAAFAHQAFAHAAALIAAApgAGVAhIAAgQIAOAAIAAAQgAFxAhIAAgkIgBgIIgCgGQgBgDgDgBQgDgBgFgBQgEABgFACQgEACgFAEIAAAvIgLAAIAAhaIALAAIAAAiQAFgFAFgDQAGgCAGAAQAKAAAGAHQAFAGABAMIAAApgABlAhIgRgxIgRAxIgKAAIgShAIAMAAIAMAyIAQgyIAJAAIARAyIAMgyIALAAIgRBAgAmGAhIAAgkIAAgIIgCgGQgCgDgCgBQgDgBgEgBQgFABgEACQgGACgEAEIAAAvIgLAAIAAhAIALAAIAAAIQAFgFAGgDQAFgCAGAAQAKAAAGAHQAGAGgBAMIAAApgAnSAhIAAhAIALAAIAABAgAnzAhIAAhaIALAAIAABagAoUAhIAAgkIAAgIIgCgGQgCgDgCgBQgDgBgEgBQgFABgEACQgFACgFAEIAAAvIgLAAIAAhAIALAAIAAAIQAFgFAGgDQAFgCAGAAQALAAAFAHQAGAGAAAMIAAApgAkfABIAAgKIAkAAIAAAKgAnSgqIAAgLIALAAIAAALg");
	this.shape.setTransform(94.15,12.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_4
	this.instance = new lib.os_siteLogo();
	this.instance.setTransform(11.5,11.5,1,1,0,0,0,10.5,8.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_stopwatchLogo, new cjs.Rectangle(0.5,2,164.2,18.5), null);


(lib.os_startLine = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// numbers
	this.showNos = new lib.os_showNos();
	this.showNos.name = "showNos";
	this.showNos.setTransform(162.05,182.9,1,1,0,0,0,90.5,182.9);
	this.showNos.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.showNos).wait(1));

	// checker
	this.crossline = new lib.os_crossLine();
	this.crossline.name = "crossline";

	this.timeline.addTween(cjs.Tween.get(this.crossline).wait(1));

	// mainline
	this.mainLine = new lib.os_Symbol44();
	this.mainLine.name = "mainLine";

	this.timeline.addTween(cjs.Tween.get(this.mainLine).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_startLine, new cjs.Rectangle(-2.5,-2.5,238.2,370.6), null);


(lib.os_showWinOrder = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// button
	this.clicker = new lib.os_showWinners();
	this.clicker.name = "clicker";
	this.clicker.setTransform(34.9,21.25);

	this.timeline.addTween(cjs.Tween.get(this.clicker).wait(1));

	// Layer_8
	this.popup = new lib.os_showWinnerPopup();
	this.popup.name = "popup";
	this.popup.setTransform(-50.15,-181.8,1,1,0,0,0,121,201.3);
	this.popup.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.popup).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_showWinOrder, new cjs.Rectangle(-126.3,-384,244.5,487.8), null);


(lib.os_premiumBlockoo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.os_lock();
	this.instance.setTransform(87.9,19.25,0.7062,0.7062,0,0,0,9.2,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.info = new cjs.Text("Premium Users Only!", "12px 'Arial'", "#FFFFFF");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 15;
	this.info.lineWidth = 255;
	this.info.parent = this;
	this.info.setTransform(191.3239,9.7,1.4837,1.4837);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7FCC37").s().p("AxuCdQg+gBgtgtQguguAAhBQAAhAAuguQAtgsA+gCMAjeAAAQA+ACAtAsQAtAuAABAQAABBgtAuQgtAtg+ABg");
	this.shape.setTransform(192.625,19.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.info}]}).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.698)").s().p("A8dC7QhBgBgug2Qgxg2AAhOQAAhMAxg3QAug1BBgCMA47AAAQBBACAwA1QAvA3AABMQAABOgvA2QgwA2hBABg");
	this.shape_1.setTransform(191.45,19.925);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_premiumBlockoo, new cjs.Rectangle(-6.7,1.2,396.4,37.5), null);


(lib.os_mn9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sun
	this.instance = new lib.os_mn12();
	this.instance.setTransform(43.9,47.4,1,1,0,0,0,43.9,47.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// sky
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C6E9FD").s().p("EhJlApaMAAAhSzMCTLAAAMAAABSzg");
	this.shape.setTransform(471,265);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn9, new cjs.Rectangle(-130.2,-1,1072.2,531), null);


(lib.os_loadBar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.os_Symbol61();
	this.instance.setTransform(347.7,18.5,1,1,0,0,0,367.7,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.resizable = new lib.os_bar();
	this.resizable.name = "resizable";
	this.resizable.setTransform(-1.45,18.8,0.05,1,0,0,0,-1,21.4);

	this.timeline.addTween(cjs.Tween.get(this.resizable).wait(1));

	// Layer_3
	this.instance_1 = new lib.os_Symbol62();
	this.instance_1.setTransform(348.55,18.8,1,1,0,0,0,350,21.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_loadBar, new cjs.Rectangle(-20,-20,735.4,76.9), null);


(lib.os_hasMusicShow__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// Layer_6
	this.volumeBall = new lib.volumeBall__vol_bar();
	this.volumeBall.name = "volumeBall";
	this.volumeBall.setTransform(31.55,53.95);
	this.volumeBall._off = true;

	this.timeline.addTween(cjs.Tween.get(this.volumeBall).wait(2).to({_off:false},0).wait(1));

	// Layer_5
	this.volumeLine = new lib.volumeLine__vol_bar();
	this.volumeLine.name = "volumeLine";
	this.volumeLine.setTransform(-22.95,53.95);

	this.showVolume = new cjs.Text("100", "14px 'Arial'", "#FFFFFF");
	this.showVolume.name = "showVolume";
	this.showVolume.textAlign = "center";
	this.showVolume.lineHeight = 18;
	this.showVolume.lineWidth = 29;
	this.showVolume.parent = this;
	this.showVolume.setTransform(66.85,47.25);

	this.vol1_mc = new lib.os_Symbol52__vol_bar();
	this.vol1_mc.name = "vol1_mc";
	this.vol1_mc.setTransform(44.5,54.3,0.5917,0.5917,0,0,0,5,11.1);

	this.instance = new lib.os_Symbol53__vol_bar();
	this.instance.setTransform(-40.5,54.5,0.6202,0.6202,0,0,0,6.9,7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance},{t:this.vol1_mc},{t:this.showVolume},{t:this.volumeLine}]},2).wait(1));

	// Layer_12
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(4,1,1).p("Ak/AAIJ/AA");
	this.shape.setTransform(3.625,53.95);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2).to({_off:false},0).wait(1));

	// Layer_11
	this.jump_pos = new lib.btns__vol_bar();
	this.jump_pos.name = "jump_pos";
	this.jump_pos.setTransform(-31.05,34.9,1.3062,1,0,0,0,-0.2,-0.2);
	new cjs.ButtonHelper(this.jump_pos, 0, 1, 2, false, new lib.btns__vol_bar(), 3);

	this.jump_up = new lib.btn__vol_bar();
	this.jump_up.name = "jump_up";
	this.jump_up.setTransform(42.55,35,0.196,0.5419,0,0,0,0.5,-0.2);
	new cjs.ButtonHelper(this.jump_up, 0, 1, 2, false, new lib.btn__vol_bar(), 3);

	this.jump_down = new lib.btn__vol_bar();
	this.jump_down.name = "jump_down";
	this.jump_down.setTransform(-49.45,34.95,0.0786,0.542,0,0,0,0,-0.2);
	new cjs.ButtonHelper(this.jump_down, 0, 1, 2, false, new lib.btn__vol_bar(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.jump_down},{t:this.jump_up},{t:this.jump_pos}]},2).wait(1));

	// Layer_15
	this.instance_1 = new lib.Symbol8__vol_bar();
	this.instance_1.setTransform(18.45,10.95,1,1,0,0,0,13.3,8.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).wait(1));

	// Layer_14
	this.instance_2 = new lib.os_Symbol53__vol_bar();
	this.instance_2.setTransform(29.65,10.85,1,1,0,0,0,6.6,6.6);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_2
	this.vol0_mc = new lib.os_Symbol52__vol_bar();
	this.vol0_mc.name = "vol0_mc";
	this.vol0_mc.setTransform(26.4,11,1,1,0,0,0,5,11);

	this.timeline.addTween(cjs.Tween.get(this.vol0_mc).to({_off:true},1).wait(2));

	// Layer_3
	this.instance_3 = new lib.os_Symbol51__vol_bar();
	this.instance_3.setTransform(8.8,10.3,1,1,0,0,0,10.2,10.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},2).wait(1));

	// Layer_4
	this.instance_4 = new lib.Symbol9__vol_bar();
	this.instance_4.setTransform(18.05,54.5,1,1,0,0,0,67.5,21.4);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-49.4,0,135,76.1);


(lib.os_hasAlarmShow__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_6
	this.instance = new lib.Symbol10__vol_bar();
	this.instance.setTransform(28.55,11.95,1,1,0,0,0,6.2,11.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

	// Layer_2
	this.instance_1 = new lib.os_Symbol56__vol_bar();
	this.instance_1.setTransform(27.9,11.8,1,1,0,0,0,6.6,6.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(1));

	// Layer_4
	this.instance_2 = new lib.os_Symbol54__vol_bar();
	this.instance_2.setTransform(8.8,11.7,1,1,0,0,0,8.8,11.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-1.3,36.2,26.6);


(lib.os_dragBarAll = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_7
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AyMClQh/AAgDh8IAAjNMAodAAAIAADHQAACCiCAAg");
	this.shape.setTransform(234.075,105.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_8
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AyMCmQisAAgDinIAAifQAAgBAAAAQAAAAAAgBQAAAAABgBQAAAAAAgBQABAAAAAAQAAAAABgBQAAAAABAAQAAAAABAAMAptAAAQABAAAAAAQABAAAAAAQABABAAAAQAAAAABAAQAAABAAAAQABABAAAAQAAABAAAAQAAAAAAABIAACYQAACuivAAg");
	this.shape_1.setTransform(234.075,109.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_3
	this.instance = new lib.os_dragBarBG();
	this.instance.setTransform(234.6,61.65,1,1,0,0,0,200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_9
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B3B3B3").s().p("AivCyIgBgCQhJhIAAhoQAAhaA4hDIARgTQBKhJBmAAQBoAABIBJIASATQA4BDAABaQAABohKBIIgBACQhJBIhmAAQhlAAhKhIg");
	this.shape_2.setTransform(432.75,61.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_4
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("A/bEsQh3gChVhWQhYhYAAh8QAAh7BYhYQBVhVB3gDMA+3AAAQB3ADBVBVQBYBYAAB7QAAB8hYBYQhVBWh3ACg");
	this.shape_3.setTransform(234.425,61.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_5
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("A/cFUQiHgDhhhhIAAABQhjhkAAiNQAAiLBhhiIADgCIACgDIACgCQBfhcCEgDMA+5AAAQCHADBhBhIAAAAQBjBjAACMQAACLhhBkIgCABIgCACIgCACQhfBdiEADg");
	this.shape_4.setTransform(234.425,61.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// Layer_6
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(0,0,0,0.498)").s().p("A/cFUQiHgChhhiIAAABQhjhkAAiNQAAiKBhhkIADgCIACgCIACgBQBfhcCEgEMA+5AAAQCHADBhBgIAAAAQBjBkAACMQAACMhhBjIgCABIgCADIgCABQhfBdiEADg");
	this.shape_5.setTransform(237.875,65.9);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarAll, new cjs.Rectangle(0,27.5,472.3,98.9), null);


(lib.os_cogandeye__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.sfx = new lib.os_hasAlarmShow__vol_bar();
	this.sfx.name = "sfx";
	this.sfx.setTransform(96.55,10.6);

	this.music = new lib.os_hasMusicShow__vol_bar();
	this.music.name = "music";
	this.music.setTransform(49.45,11.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.music},{t:this.sfx}]}).wait(1));

	// Layer_2
	this.instance = new lib.os_Symbol57__vol_bar();
	this.instance.setTransform(22.35,22.55,1,1,0,0,0,16.1,15.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_3
	this.instance_1 = new lib.os_Symbol58__vol_bar();
	this.instance_1.setTransform(67.5,22.5,1,1,0,0,0,67.5,22.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_cogandeye__vol_bar, new cjs.Rectangle(0,0,135,45), null);


(lib.os_characterLoader = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.bar = new lib.os_loadBar();
	this.bar.name = "bar";
	this.bar.setTransform(459.65,260.85,1,1,0,0,0,347.7,18.4);

	this.timeline.addTween(cjs.Tween.get(this.bar).wait(1));

	// bg
	this.instance = new lib.os_Symbol63();
	this.instance.setTransform(471,265,1,1,0,0,0,471,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_characterLoader, new cjs.Rectangle(-4,-4,951,540), null);


(lib.os_bigDragShow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// txt
	this.txt = new cjs.Text("", "45px 'Arial'");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 52;
	this.txt.lineWidth = 92;
	this.txt.parent = this;
	this.txt.setTransform(49.8,2);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// bubble
	this.bubble = new lib.os_Symbol50();
	this.bubble.name = "bubble";
	this.bubble.setTransform(50,33.5,1,1,0,0,0,50,33.5);

	this.timeline.addTween(cjs.Tween.get(this.bubble).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_bigDragShow, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.old = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.timdf();
	this.instance.setTransform(28.4,101.35,1,1,0,0,0,25.4,27.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.txt_clear = new cjs.Text("Clear", "22px 'Arial'");
	this.txt_clear.name = "txt_clear";
	this.txt_clear.textAlign = "center";
	this.txt_clear.lineHeight = 25;
	this.txt_clear.lineWidth = 87;
	this.txt_clear.parent = this;
	this.txt_clear.setTransform(580.2,230.45,1.2769,1.2769);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AAYCJIAAhBIh2AAIAAggIB8iwIAcAAIAACwIAlAAIAAAgIglAAIAABBgAg9AoIBVAAIAAh6g");
	this.shape.setTransform(461.475,246.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag9B3QgYgWgEgiIAigFQAGAdAOANQAOAMAUAAQAWAAARgQQAQgRAAgYQAAgXgPgPQgPgPgYAAQgIAAgOADIADgcIAGAAQAUAAASgLQARgLAAgYQAAgSgNgMQgMgMgTAAQgUAAgNAMQgNAMgEAZIghgGQAGgiAWgSQAWgTAgAAQAWAAATAKQASAJALARQAJAQAAATQAAASgJAPQgKAOgSAJQAYAFANARQAOASAAAaQAAAkgaAZQgaAZgoAAQgkAAgXgVg");
	this.shape_1.setTransform(357.125,246.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhaCKQAAgMAEgMQAHgSAQgSQAPgSAcgYQAsgkAQgVQAQgVAAgTQAAgUgPgOQgOgOgXAAQgXAAgPAPQgPAOAAAaIgigDQADgnAXgUQAYgVAmAAQAnAAAXAWQAXAWAAAhQAAAQgHAQQgGAQgQAQQgPASglAfQgdAZgJAJQgIAJgGAJICGAAIAAAhg");
	this.shape_2.setTransform(253.0225,246.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AARCKIAAjWQgMAMgTALQgTAMgQAGIAAghQAcgNAVgTQAUgTAJgSIAWAAIAAETg");
	this.shape_3.setTransform(146.95,246.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("Ag9BwQgbgjAAhNQAAgvAKgeQAKgdATgQQAUgRAdAAQAWAAARAJQAQAJALARQALAQAGAYQAGAYAAAoQAAAxgJAdQgKAegUAQQgUAQgeAAQgnAAgWgcgAgkhcQgSAaAABCQAABEAQAWQAQAXAWAAQAXAAAQgXQAQgXAAhDQAAhDgQgWQgQgWgXAAQgXAAgNATg");
	this.shape_4.setTransform(44.175,246.5);

	this.txt_set = new cjs.Text("Set", "30px 'Arial'");
	this.txt_set.name = "txt_set";
	this.txt_set.textAlign = "center";
	this.txt_set.lineHeight = 34;
	this.txt_set.lineWidth = 87;
	this.txt_set.parent = this;
	this.txt_set.setTransform(580.2,154.45,1.2769,1.2769);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ag8B6QgUgRgEghIAggDQAEAXAMAKQALAKATAAQAPABALgIQAMgGAHgNQAHgMAGgTQAEgVAAgVIAAgHQgKARgRAJQgSAKgTAAQgiAAgXgYQgYgYAAgoQAAgqAZgZQAYgaAlAAQAaAAAWAPQAWAOAMAaQALAcAAAyQAAAzgLAfQgMAggWAQQgWAQgeAAQggAAgVgSgAgmhdQgQATAAAdQgBAaARAQQAPAQAXAAQAXAAAPgQQAPgQAAgdQAAgdgQgRQgPgRgWAAQgVAAgRASg");
	this.shape_5.setTransform(462.1,177.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AhAB0QgZgYAAgkQAAgbANgSQAOgQAZgHQgVgIgKgOQgKgPAAgTQAAgeAVgVQAWgUAjAAQAjAAAWAVQAWAVAAAeQAAATgKAOQgKAOgUAIQAZAIANARQANATAAAZQAAAjgYAYQgZAYgpAAQgnAAgZgYgAgnARQgQAQAAAXQAAAPAHANQAHANANAIQAOAHAOAAQAZAAAPgPQAQgPAAgZQAAgYgQgPQgQgRgYABQgXAAgQAPgAgfhjQgNAMAAASQAAATANAMQAMANATAAQAUAAAMgNQANgLAAgTQAAgSgNgMQgNgNgTAAQgSAAgNAMg");
	this.shape_6.setTransform(357.875,177.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgxCHQAAggAMguQANguAWgpQAWgrAagdIiGAAIAAggICxAAIAAAaQgaAcgaAuQgaAtgNAxQgKAigDApg");
	this.shape_7.setTransform(252.625,177.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("Ag/BuQgagfAAhIQAAhPAdgjQAZggArAAQAgAAAVASQAVATADAgIghACQgEgUgJgIQgNgPgVAAQgPAAgMAJQgPALgKAXQgIAWgBApQAMgTASgJQARgJATAAQAhAAAYAaQAXAXABAoQgBAagKAVQgMAXgUALQgSAMgaAAQgpAAgagegAgjAEQgQAQAAAbQAAARAIAQQAHAQANAIQAOAJANgBQAVABAPgSQAQgRAAgeQAAgcgPgQQgPgQgXAAQgWAAgQAQg");
	this.shape_8.setTransform(148.25,177.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("Ag/B0QgXgUgEgjIAjgDQAEAaAPANQAOANAUAAQAYAAAQgSQARgTAAgeQAAgdgQgQQgQgQgZAAQgRAAgNAHQgNAHgHALIgggDIAbiNICHAAIAAAhIhsAAIgPBJQAZgRAaAAQAkAAAYAZQAZAYAAAnQAAAlgWAbQgaAigtAAQglAAgYgWg");
	this.shape_9.setTransform(43.875,177.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.txt_set},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.txt_clear}]}).wait(1));

	// Layer_1
	this.display = new cjs.Text("00:00:00", "90px 'Arial'");
	this.display.name = "display";
	this.display.textAlign = "center";
	this.display.lineHeight = 101;
	this.display.lineWidth = 495;
	this.display.parent = this;
	this.display.setTransform(321.2296,2.55,1.2769,1.2769);

	this.btnset = new lib.os_mn4();
	this.btnset.name = "btnset";
	this.btnset.setTransform(519.8,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btnset, 0, 1, 1);

	this.btnclear = new lib.os_mn3();
	this.btnclear.name = "btnclear";
	this.btnclear.setTransform(519.8,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btnclear, 0, 1, 1);

	this.btn4 = new lib.os_mn2();
	this.btn4.name = "btn4";
	this.btn4.setTransform(417.3,218.05,1.2769,1.2769,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.btn4, 0, 1, 1);

	this.btn3 = new lib.os_mn2();
	this.btn3.name = "btn3";
	this.btn3.setTransform(312.85,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn3, 0, 1, 1);

	this.btn2 = new lib.os_mn2();
	this.btn2.name = "btn2";
	this.btn2.setTransform(208.6,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn2, 0, 1, 1);

	this.btn1 = new lib.os_mn2();
	this.btn1.name = "btn1";
	this.btn1.setTransform(104.35,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn1, 0, 1, 1);

	this.btn0 = new lib.os_mn2();
	this.btn0.name = "btn0";
	this.btn0.setTransform(0.05,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn0, 0, 1, 1);

	this.btn9 = new lib.os_mn2();
	this.btn9.name = "btn9";
	this.btn9.setTransform(417.3,147.75,1.2769,1.2769,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.btn9, 0, 1, 1);

	this.btn8 = new lib.os_mn2();
	this.btn8.name = "btn8";
	this.btn8.setTransform(312.85,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn8, 0, 1, 1);

	this.btn7 = new lib.os_mn2();
	this.btn7.name = "btn7";
	this.btn7.setTransform(208.6,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn7, 0, 1, 1);

	this.btn6 = new lib.os_mn2();
	this.btn6.name = "btn6";
	this.btn6.setTransform(104.35,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn6, 0, 1, 1);

	this.btn5 = new lib.os_mn2();
	this.btn5.name = "btn5";
	this.btn5.setTransform(0.05,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn5, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn5},{t:this.btn6},{t:this.btn7},{t:this.btn8},{t:this.btn9},{t:this.btn0},{t:this.btn1},{t:this.btn2},{t:this.btn3},{t:this.btn4},{t:this.btnclear},{t:this.btnset},{t:this.display}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.old, new cjs.Rectangle(-1.9,0,645.6999999999999,277.5), null);


(lib.nslenLoop = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgJA0IAAgUIATAAIAAAUgAgJgfIAAgUIATAAIAAAUg");
	this.shape.setTransform(-5.2,13.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgCBEQgFgDgCgFQgCgFAAgQIAAg7IgNAAIAAgNIANAAIAAgaIAQgLIAAAlIASAAIAAANIgSAAIAAA8IABAKQAAAAABABQAAAAAAAAQABABAAAAQABAAAAABQACABAEAAIAIAAIACAPIgNACQgJAAgFgDg");
	this.shape_1.setTransform(-10.675,12.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AglAuQgKgJAAgNQAAgHAEgGQADgHAGgEQAGgCAHgCIAPgDQAVgDAKgDIAAgFQAAgKgFgFQgHgGgNAAQgMAAgGAFQgFAEgDALIgRgCQACgLAFgHQAGgHAKgEQAKgDAMAAQAOAAAIADQAIADAEAFQAEAEACAIIAAAQIAAAWQAAAZACAGQABAHADAGIgSAAQgDgGgBgHQgKAIgJAEQgIADgKAAQgRAAgJgIgAgDAGQgLACgEACQgFACgCAEQgDADAAAFQAAAHAGAFQAFAEAKAAQAJAAAIgEQAIgFAEgHQADgGAAgMIAAgGQgKAEgSACg");
	this.shape_2.setTransform(-19.175,13.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgiAoQgNgOAAgZQAAgZAOgPQANgOAVAAQAUAAANAOQAOAOAAAZIAAAEIhNAAQABARAJAKQAJAJAMAAQAJAAAHgFQAHgGAEgLIASADQgEAQgMAIQgLAJgTAAQgVAAgOgOgAgTgfQgIAIgBAOIA5AAQgBgNgGgHQgIgKgNAAQgLAAgJAIg");
	this.shape_3.setTransform(-30.225,13.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgsBJIAAiOIAQAAIAAANQAGgIAHgEQAHgEAKAAQAMAAAKAHQALAHAFAMQAFANAAAPQAAAQgFALQgGANgLAHQgLAHgMAAQgIAAgGgEQgIgEgEgFIAAAygAgTgvQgJAKAAAUQAAATAIAKQAIAJAMAAQAKAAAJgKQAJgKgBgTQABgUgJgKQgIgKgLAAQgKAAgJALg");
	this.shape_4.setTransform(-41.05,15.625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgiAoQgNgOAAgZQAAgZAOgPQANgOAVAAQAUAAANAOQAOAOAAAZIAAAEIhNAAQABARAJAKQAJAJAMAAQAJAAAHgFQAHgGAEgLIASADQgEAQgMAIQgLAJgTAAQgVAAgOgOgAgTgfQgIAIgBAOIA5AAQgBgNgGgHQgIgKgNAAQgLAAgJAIg");
	this.shape_5.setTransform(-52.425,13.775);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AAnBIIgTgfIgNgTQgGgHgDgCQgEgDgFgBIgKgBIgWAAIAABAIgTAAIAAiOIA+AAQAUgBAKAEQAKAEAFAKQAGAKAAAMQAAAPgJAKQgKAKgVACQAIAEAEADQAIAIAHALIAZAogAgrgHIApAAQAMAAAHgDQAHgDAEgGQAEgFAAgHQAAgLgHgHQgIgGgQAAIgsAAg");
	this.shape_6.setTransform(-64.525,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(2));

	// Layer_1
	this.instance = new lib.nsloop0();
	this.instance.setTransform(14.25,12.1,1,1,0,0,0,10.7,7.9);

	this.instance_1 = new lib.nsloop1();
	this.instance_1.setTransform(35.65,12.05,1,1,0,0,0,10.7,8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// Layer_2
	this.instance_2 = new lib.nscircle();
	this.instance_2.setTransform(38.2,12.2,1,1,0,0,0,10.5,10.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:13},1).wait(1));

	// Layer_3
	this.instance_3 = new lib.nsbgr();
	this.instance_3.setTransform(25.1,12.2,1,1,0,0,0,25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-74.4,-1.1,124.60000000000001,26.3);


(lib.nextRace = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// txt
	this.raceAgain = new cjs.Text("Race Again?", "20px 'Arial'", "#FFFFFF");
	this.raceAgain.name = "raceAgain";
	this.raceAgain.textAlign = "center";
	this.raceAgain.lineHeight = 24;
	this.raceAgain.lineWidth = 125;
	this.raceAgain.parent = this;
	this.raceAgain.setTransform(76.95,60.5);

	this.timeline.addTween(cjs.Tween.get(this.raceAgain).wait(1));

	// Layer_7
	this.removeWinner = new lib.btn();
	this.removeWinner.name = "removeWinner";
	this.removeWinner.setTransform(-0.45,-0.05,0.703,0.5416,0,0,0,-0.1,-0.1);
	new cjs.ButtonHelper(this.removeWinner, 0, 1, 2, false, new lib.btn(), 3);

	this.race = new lib.btn();
	this.race.name = "race";
	this.race.setTransform(-0.5,47.6,0.703,0.6534,0,0,0,-0.1,0.1);
	new cjs.ButtonHelper(this.race, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.race},{t:this.removeWinner}]}).wait(1));

	// Layer_6
	this.cross = new lib.cross();
	this.cross.name = "cross";
	this.cross.setTransform(132.2,23.7,1,1,0,0,0,8.1,8.1);

	this.timeline.addTween(cjs.Tween.get(this.cross).wait(1));

	// Layer_3
	this.removeOrNot = new cjs.Text("Remove Winner from next race?", "13px 'Arial'");
	this.removeOrNot.name = "removeOrNot";
	this.removeOrNot.lineHeight = 17;
	this.removeOrNot.lineWidth = 102;
	this.removeOrNot.parent = this;
	this.removeOrNot.setTransform(7.6,7.7);

	this.timeline.addTween(cjs.Tween.get(this.removeOrNot).wait(1));

	// Layer_4
	this.tick = new lib.tick();
	this.tick.name = "tick";
	this.tick.setTransform(133.65,25.3,1,1,0,0,0,9.8,8.2);
	this.tick.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.tick).wait(1));

	// Layer_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,0,0,3).p("ACbAAQAABAgtAtQguAuhAAAQg/AAgtguQgugtAAhAQAAg/AuguQAtgtA/AAQBAAAAuAtQAtAuAAA/g");
	this.shape.setTransform(131.85,23.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.raceAgain_1 = new lib.nextRaceButton();
	this.raceAgain_1.name = "raceAgain_1";
	this.raceAgain_1.setTransform(107.25,76.1,1,1,0,0,0,99.7,19.6);

	this.timeline.addTween(cjs.Tween.get(this.raceAgain_1).wait(1));

	// Layer_8
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#E8E8E8").ss(3,1,0,3).p("Aq5AAIVzAA");
	this.shape_1.setTransform(76.975,45.95);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(3,0,0,3).p("AMCEuIAAsNI4DAAIAAMNQAABKA0A0QA0A0BJAAIShAAQBJAAA0g0QA0g0AAhKg");
	this.shape_2.setTransform(77.025,48.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("ApQHgQhJAAg0g0Qg0g0AAhKIAAsNIYDAAIAAMNQAABKg0A0Qg0A0hJAAg");
	this.shape_3.setTransform(77.025,48.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nextRace, new cjs.Rectangle(-1.5,-0.5,157.1,98.9), null);


(lib.moreRace3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_4
	this.btn = new lib.btn();
	this.btn.name = "btn";
	this.btn.setTransform(15.45,-28.3,1,3.1773,0,0,0,0,0.4);
	new cjs.ButtonHelper(this.btn, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn).to({_off:true},1).wait(1));

	// Layer_2
	this.empty1000 = new lib.empty1000();
	this.empty1000.name = "empty1000";
	this.empty1000.setTransform(12.1,-14.35);

	this.timeline.addTween(cjs.Tween.get(this.empty1000).to({_off:true},1).wait(1));

	// box
	this.instance = new lib.Symbol17();
	this.instance.setTransform(124.1,98.95,1,1,0,0,0,111.2,113.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

	// text
	this.countInput = new lib.an_TextInput({'id': 'countInput', 'value':'500', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.countInput.name = "countInput";
	this.countInput.setTransform(36.85,36.75,0.6983,1.4749,0,0,0,0.1,0.1);
	this.countInput._off = true;

	this.timeline.addTween(cjs.Tween.get(this.countInput).wait(1).to({_off:false},0).wait(1));

	// graphics
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCCCCC").s().p("AgeB3QgFAAgDgEQgEgDAAgFQAAgFAEgDQADgDAFAAIAUAAIAAi/IgUAAQgFAAgDgDQgEgDAAgFQAAgFAEgDQADgEAFAAIA9AAQAFAAADAEQAEADAAAFQAAAFgEADQgDADgFAAIgUAAIAAC/IAUAAQAFAAADADQAEADAAAFQAAAFgEADQgDAEgFAAg");
	this.shape.setTransform(29.425,52.975);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({_off:false},0).wait(1));

	// bars
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(4,1,1).p("AFqjTQABAAAAAAQBRAEA6A5IAAAAQA+A/AABXQAABYg+A+Qg4A4hMAGQgDAAgEAAQgCABgDAAIgsgBIA4AAAFajTIALgBQADAAACABgAlZjTIgLgBQgCAAgDABIAQAAIKzAAAlpjTQgBAAAAAAQhQAEg7A5IAAAAQg+A/AABXQAABYA+A+QA4A4BNAGQACAAAEAAQACABADAAIAtgBIg4AAAE6DUIpyAA");
	this.shape_1.setTransform(68.8,52.325);
	this.shape_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1).to({_off:false},0).wait(1));

	// lock
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#999999").s().p("AncC+Qg0g/AAhUQAAhfBEhFIADgDQA/g8BWgEIABAAIAGgBIACAAILFAAIACAAIAHABIAAAAQA9ADAxAfIgBAAIAAAmIgOAAQgrgeg2gCIgOAAIgEAAIqvAAIgDAAIgPAAQhJADg1A0IgCADQg2A4AABNQAABPA5A5IAMALg");
	this.shape_2.setTransform(65.05,49.549);
	this.shape_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1).to({_off:false},0).wait(1));

	// box
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(4,1,1).p("ACbk+IALAAIGFAAQAFAAAEAAQB5AGBYBXIAAAAQBdBeAACDQAACEhdBeQhYBXh5AGQgDABgFAAIwVgCIl4ACACbk+IALAAAsGk+IOhAA");
	this.shape_3.setTransform(49.45,52.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AoXE+IA2gBIk1AAQEUhuAKiWQAGhUgqhcQhOiVjKgyIOhAAIAMAAIgMAAIAMgBIAAABIGEgBIAJABQB5AGBYBXIAAAAQBeBeAACDQAACEheBeQhYBXh5AGIgHAAg");
	this.shape_4.setTransform(54,52.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).wait(1));

	// Layer_21
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(0,0,0,0.498)").s().p("AozE+IA1gBIkZAAQB9gKBUhXQBVhYAAiEQAAhLgfg/IB+AAIAAi0INzAAIAJAAQB5AGBYBXIAAAAQBdBeAACDQAACEhdBeQhYBXh5AGIgHABg");
	this.shape_5.setTransform(63.15,59.1);
	this.shape_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-39.1,-29.5,280,240);


(lib.justgrassBlades = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tarmac();
	this.instance.setTransform(45.45,-7.6,0.5671,0.5671,0,0,0,71.2,27.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.justgrassBlades, new cjs.Rectangle(4,-21,89.4,40), null);


(lib.island = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tree1();
	this.instance.setTransform(-550.05,13.45,0.6596,0.6596,0,0,180,17.9,37);

	this.instance_1 = new lib.tree1();
	this.instance_1.setTransform(218.6,12.45,0.6596,0.6596,0,0,180,17.9,37);

	this.instance_2 = new lib.tree1();
	this.instance_2.setTransform(73.9,12.45,0.6596,0.6596,0,0,0,17.9,37);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EAEFB0").s().p("EAkNAA1Qj7AFj6goQAhgTAzgSQCXg1DWAAQCuAACFAjQBFgHBOAAQBxAABgAPQCOgrDAAAQCYAAB5AbQB4gbCYAAQDWAACXA1QAzASAhATQloA5lpgiQjHATjHgJQjRAfjQAAQjKAAjJgdgEhCfAAkQAPgzCFgpQCFgoDOAZIFMAoQB/AQAPAzQjqAXjxAAQjwAAj2gXg");
	this.shape.setTransform(-181.6375,39.6334);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AADDFF").s().p("AngAvQAPgzCFgoQCFgpDNAZIFNAoQB+AQAQAzQjrAXjwAAQjwAAj2gXg");
	this.shape_1.setTransform(-559.175,39.8133);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B5CDDA").s().p("ArPAxQj6AEj6gnQAhgTAzgSQCXg1DWAAQCuAACEAjQBGgHBOAAQBxAABgAPQCMgrDBAAQCYAAB4AbQB5gbCYAAQDWAACXA1QAzASAhATQlpA5lpgjQjGATjIgIQjPAejQAAQjKAAjKgcg");
	this.shape_2.setTransform(122,40.8254);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.island, new cjs.Rectangle(-607.2,0,851.2,48.6), null);


(lib.hull2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("A9cAiIBdGoMAmUAAAIKUnjIDNkggA2Kh7IgYhhIlQAkIATBfIiVAPIAYBsAxEicIgxjGIlFAmIAYBgA2Kh7IlVAiAxEicIlGAhAUpgZIJMmwMgu5AEt");
	this.shape.setTransform(190.875,45.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.color1 = new lib.hull2_color2();
	this.color1.name = "color1";
	this.color1.setTransform(190.8,24.6,1,1,0,0,0,190.8,24.6);

	this.timeline.addTween(cjs.Tween.get(this.color1).wait(1));

	// Layer_1
	this.color0 = new lib.hull3_color0();
	this.color0.name = "color0";
	this.color0.setTransform(190.8,45.8,1,1,0,0,0,190.8,45.8);

	this.timeline.addTween(cjs.Tween.get(this.color0).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hull2, new cjs.Rectangle(-1,-1,383.8,93.6), null);


(lib.hull1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("Aa4kIIBnh3Mgr2ADSAy/lGIBhCjICHgKIg9j4IjIAwIAdAvIm/DJAxeijIrAA1IAYBuIBdGmMAsQAAAIJRquA8GAAMA2+gEI");
	this.shape.setTransform(182.275,38.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.color1 = new lib.hull1_color2();
	this.color1.name = "color1";
	this.color1.setTransform(182.2,17.3,1,1,0,0,0,182.2,21);

	this.timeline.addTween(cjs.Tween.get(this.color1).wait(1));

	// Layer_1
	this.color0 = new lib.hull1_color1();
	this.color0.name = "color0";
	this.color0.setTransform(182.2,38.4,1,1,0,0,0,182.2,42.1);

	this.timeline.addTween(cjs.Tween.get(this.color0).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hull1, new cjs.Rectangle(-1,-4.7,366.6,86.3), null);


(lib.hull0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// outline
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AdWm4Qg2AIhlALIgRAEIguAFIAIgCQgQABgRACQnfA0lcAnQgyAFgwAHIqnBMQu6B3s9CBQg8AJg7AKA5zh3QgzAHgyAIQhFALhFALQgLABgJAFQgLAGgIAMQgFAHgDAIQgFAOADAQQADAUARAOQAQAPAWAAIAKgBIBrGsMAmTAAAIDzhEQEShVCdhYQDriECYj0QBZiOAoiMIABgEAwpjMQFggwFggoQAjgEAjgEQIhg9IigsQGzgjFDgOQAmgCAkgBQE0gMABAOQAAAFg/AKAa7mlQgaADgdAEAzGkTIgLgzQgGgcAQgZQAPgYAcgGQAcgFAYAPQAZAQAFAcIAhCXAzGkTQg/AKhFARQjIAyhhBPQDggjDggfgAyzi5QBFgKBFgJAZ8mcIu2Bo");
	this.shape.setTransform(194.1054,69.0533);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// color1
	this.color1 = new lib.hull0_color1();
	this.color1.name = "color1";
	this.color1.setTransform(194.1,47.6,1,1,0,0,0,194.1,24.9);

	this.timeline.addTween(cjs.Tween.get(this.color1).wait(1));

	// color0
	this.color0 = new lib.hull0_color0();
	this.color0.name = "color0";
	this.color0.setTransform(194.1,69.1,1,1,0,0,0,194.1,46.4);

	this.timeline.addTween(cjs.Tween.get(this.color0).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hull0, new cjs.Rectangle(-1,21.7,390.2,94.7), null);


(lib.hull = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// hull0
	this.hull2 = new lib.hull1();
	this.hull2.name = "hull2";
	this.hull2.setTransform(188.05,75.1,1,1,0,0,0,182.2,40.3);
	this.hull2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.hull2).wait(2).to({_off:false},0).wait(1));

	// hull2
	this.hull1 = new lib.hull2();
	this.hull1.name = "hull1";
	this.hull1.setTransform(196.65,69.65,1,1,0,0,0,190.8,45.8);
	this.hull1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.hull1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// hull2
	this.hull0 = new lib.hull0();
	this.hull0.name = "hull0";
	this.hull0.setTransform(194.1,69,1,1,0,0,0,194.1,69);

	this.timeline.addTween(cjs.Tween.get(this.hull0).to({_off:true},1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,21.7,390.2,94.7);


(lib.H = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.Tween8("synched",0);
	this.instance.setTransform(17,1.9,1,1,0,0,0,7.5,-4.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:7.6,regY:-4.6,rotation:15.2437,x:17.05,y:1.95},9).to({regX:7.5,regY:-4.7,rotation:0,x:17,y:1.9},10).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.7,-5.5,31.4,19.8);


(lib.dotForClock = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_2
	this.instance = new lib.dot2();
	this.instance.setTransform(25,25,1,1,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Layer_1
	this.instance_1 = new lib.dot1();
	this.instance_1.setTransform(25,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,50,50);


(lib.clockfortimer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.info = new cjs.Text("11:30:00 AM", "12px 'Arial'");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 14;
	this.info.lineWidth = 72;
	this.info.parent = this;
	this.info.setTransform(54.3,4);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// Layer_1
	this.instance = new lib.timerclock();
	this.instance.setTransform(1.15,1.35,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_5
	this.instance_1 = new lib.timerclockbg();
	this.instance_1.setTransform(46.25,10.15,1,1,0,0,0,50.9,13);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-6.1,-4.3,104.69999999999999,29), null);


(lib.boat_top = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(5));

	// outlines
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AN2BJIDjitQC5iMplAtQ39CmkzDsg");
	this.shape.setTransform(116.4205,13.9768);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AP/gfIo6hgI3CCIIAAB3g");
	this.shape_1.setTransform(106.2,22.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AQGgOQouilpwAdQnUAKmZBGIBCDhg");
	this.shape_2.setTransform(103.375,21.2114);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("AQdAxIj2j4I3rBBIlYFOg");
	this.shape_3.setTransform(93.225,17.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(1,1,1).p("AQlgEQpMiLnHgpQnGgoi7AGQi7AHgeAWQgdAWhuCzQhKCDgHBNg");
	this.shape_4.setTransform(97.975,21.0398);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).wait(1));

	// Layer_1
	this.top0 = new lib.top0();
	this.top0.name = "top0";
	this.top0.setTransform(116.35,13.95,1,1,0,0,0,115.5,20.7);

	this.top1 = new lib.top1();
	this.top1.name = "top1";
	this.top1.setTransform(106.15,22.7,1,1,0,0,0,102.2,12.8);

	this.top2 = new lib.top2();
	this.top2.name = "top2";
	this.top2.setTransform(103.35,21.25,1,1,0,0,0,103,15.6);

	this.top3 = new lib.top4();
	this.top3.name = "top3";
	this.top3.setTransform(93.2,17.4,1,1,0,0,0,105.3,20);

	this.top4 = new lib.top5();
	this.top4.name = "top4";
	this.top4.setTransform(97.95,21,1,1,0,0,0,106.1,21.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.top0}]}).to({state:[{t:this.top1}]},1).to({state:[{t:this.top2}]},1).to({state:[{t:this.top3}]},1).to({state:[{t:this.top4}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.1,-7.7,246.1,51.7);


(lib.boat = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// no
	this.no = new lib.notag();
	this.no.name = "no";
	this.no.setTransform(142.35,92.65,1,1,0,0,0,34.8,20.2);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// decal
	this.decal = new lib.decal();
	this.decal.name = "decal";
	this.decal.setTransform(257.5,59.7);

	this.timeline.addTween(cjs.Tween.get(this.decal).wait(1));

	// hull
	this.hull = new lib.hull();
	this.hull.name = "hull";
	this.hull.setTransform(224.25,57.7,1,1,0,0,0,194.1,57.7);

	this.timeline.addTween(cjs.Tween.get(this.hull).wait(1));

	// rails
	this.rails = new lib.rails();
	this.rails.name = "rails";
	this.rails.setTransform(352.05,26.45,1,1,0,0,0,45.6,20.8);

	this.timeline.addTween(cjs.Tween.get(this.rails).wait(1));

	// top
	this.top = new lib.boat_top();
	this.top.name = "top";
	this.top.setTransform(279.25,29,1,1,0,0,0,92.5,11.1);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// window
	this.window = new lib.window();
	this.window.name = "window";
	this.window.setTransform(216.6,29.9,1,1,0,0,0,39.7,29.9);

	this.timeline.addTween(cjs.Tween.get(this.window).wait(1));

	// engine
	this.engine = new lib.engine();
	this.engine.name = "engine";
	this.engine.setTransform(36.05,75.2,1,1,0,0,0,18.3,26.6);

	this.timeline.addTween(cjs.Tween.get(this.engine).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.boat, new cjs.Rectangle(12.9,10.7,406.5,106), null);


(lib.alarmclockmode = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.clockicon();
	this.instance.setTransform(10.7,11.9,1,1,0,0,0,10.7,11.9);

	this.text = new cjs.Text("Alarm Clock Mode!", "12px 'Arial'", "#5E5F68");
	this.text.lineHeight = 14;
	this.text.lineWidth = 104;
	this.text.parent = this;
	this.text.setTransform(25.05,5.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alarmclockmode, new cjs.Rectangle(0,0,130.8,23.8), null);


(lib.tarmacall = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.justgrassBlades();
	this.instance.setTransform(84.45,-23.3,1,1,0,0,0,10.8,5.5);

	this.instance_1 = new lib.justgrassBlades();
	this.instance_1.setTransform(776.5,-19.6,1,1,0,0,0,10.8,5.5);

	this.instance_2 = new lib.justgrassBlades();
	this.instance_2.setTransform(548.35,-19.6,1,1,0,0,0,10.8,5.5);

	this.instance_3 = new lib.justgrassBlades();
	this.instance_3.setTransform(372.25,-23.3,1,1,0,0,0,10.8,5.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_1
	this.instance_4 = new lib.tarmac();
	this.instance_4.setTransform(669.2,218.05,1,1,0,0,0,71.2,27.9);

	this.instance_5 = new lib.tarmac();
	this.instance_5.setTransform(641.05,119.05,1,1,0,0,0,71.2,27.9);

	this.instance_6 = new lib.tarmac();
	this.instance_6.setTransform(682.5,312.8,1,1,0,0,0,71.2,27.9);

	this.instance_7 = new lib.tarmac();
	this.instance_7.setTransform(648.2,35.25,1,1,0,0,0,71.2,27.9);

	this.instance_8 = new lib.tarmac();
	this.instance_8.setTransform(83.35,211.6,1,1,0,0,0,71.2,27.9);

	this.instance_9 = new lib.tarmac();
	this.instance_9.setTransform(300.5,173.95,1,1,0,0,0,71.2,27.9);

	this.instance_10 = new lib.tarmac();
	this.instance_10.setTransform(486.4,211.6,1,1,0,0,0,71.2,27.9);

	this.instance_11 = new lib.tarmac();
	this.instance_11.setTransform(449.25,117.75,1,1,0,0,0,71.2,27.9);

	this.instance_12 = new lib.tarmac();
	this.instance_12.setTransform(442,311.25,1,1,0,0,0,71.2,27.9);

	this.instance_13 = new lib.tarmac();
	this.instance_13.setTransform(283.65,305.45,1,1,0,0,0,71.2,27.9);

	this.instance_14 = new lib.tarmac();
	this.instance_14.setTransform(83.35,318.35,1,1,0,0,0,71.2,27.9);

	this.instance_15 = new lib.tarmac();
	this.instance_15.setTransform(848.65,312.8,1,1,0,0,0,71.2,27.9);

	this.instance_16 = new lib.tarmac();
	this.instance_16.setTransform(849.9,211.6,1,1,0,0,0,71.2,27.9);

	this.instance_17 = new lib.tarmac();
	this.instance_17.setTransform(847.65,119.05,1,1,0,0,0,71.2,27.9);

	this.instance_18 = new lib.tarmac();
	this.instance_18.setTransform(454.7,33.7,1,1,0,0,0,71.2,27.9);

	this.instance_19 = new lib.tarmac();
	this.instance_19.setTransform(845.65,33.7,1,1,0,0,0,71.2,27.9);

	this.instance_20 = new lib.tarmac();
	this.instance_20.setTransform(115.2,117.75,1,1,0,0,0,71.2,27.9);

	this.instance_21 = new lib.tarmac();
	this.instance_21.setTransform(274.7,30.85,1,1,0,0,0,71.2,27.9);

	this.instance_22 = new lib.tarmac();
	this.instance_22.setTransform(97.15,27.9,1,1,0,0,0,71.2,27.9);

	this.instance_23 = new lib.tarmac();
	this.instance_23.setTransform(97.15,27.9,1,1,0,0,0,71.2,27.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Layer_2
	this.instance_24 = new lib.Symbol7();
	this.instance_24.setTransform(492.9,118.4,1,1,0,0,0,492.9,188.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmacall, new cjs.Rectangle(0,-70.4,942,442.4), null);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.boye();
	this.instance.setTransform(899.9,138.35,1,1,0,0,0,17,14);

	this.instance_1 = new lib.boye();
	this.instance_1.setTransform(223.55,138.35,1,1,0,0,0,17,14);

	this.instance_2 = new lib.boye();
	this.instance_2.setTransform(503.5,138.35,1,1,0,0,0,17,14);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_8
	this.instance_3 = new lib.island();
	this.instance_3.setTransform(810.3,76.2,1,1,0,0,0,122,23.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Layer_1
	this.instance_4 = new lib.tarmacall();
	this.instance_4.setTransform(469.4,344.25,1,1,0,0,0,469.4,182.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,52.3,942,481.2), null);


(lib.sky = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// MergedLayer_1
	this.instance = new lib.Symbol2();
	this.instance.setTransform(1411,86.7,1,1,0,0,0,471,86.7);

	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,52.3,1882,481.2), null);


(lib.ownLogoPromo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.tickcross = new lib.os_tickcross();
	this.tickcross.name = "tickcross";
	this.tickcross.setTransform(4.35,16.3);

	this.timeline.addTween(cjs.Tween.get(this.tickcross).wait(1));

	// Layer_2
	this.showRaceNumbers = new cjs.Text("Show Custom Logo:", "20px 'Arial'");
	this.showRaceNumbers.name = "showRaceNumbers";
	this.showRaceNumbers.textAlign = "center";
	this.showRaceNumbers.lineHeight = 24;
	this.showRaceNumbers.lineWidth = 216;
	this.showRaceNumbers.parent = this;
	this.showRaceNumbers.setTransform(119.95,16.45);

	this.timeline.addTween(cjs.Tween.get(this.showRaceNumbers).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AyMDfQh/gBgDh8IAAk/IApAAIAABTIA3A3MAlhAAAIBLhLIAAg/IARAAIAAE6QAACBiCABg");
	this.shape.setTransform(134.025,20.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AyMDzQisAAgDioIAAk9IAtAAIAAFAQADB8B/AAMAkZAAAQCCAAAAiCIAAk6IAtAAIAAE2QAACvivAAg");
	this.shape_1.setTransform(134.025,22.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AyMDzQisAAgDioIAAk9IAtAAIAAB7IAxAxMAnAAAAIAsgsIAAiAIAtAAIAAE2QAACvivAAg");
	this.shape_2.setTransform(134.025,22.575);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ownLogoPromo, new cjs.Rectangle(0,-1.7,268.1,48.6), null);


(lib.os_saveList = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.previewSound = new lib.previewSound();
	this.previewSound.name = "previewSound";
	this.previewSound.setTransform(595.45,165.2,1,1,0,0,0,20,20);
	this.previewSound.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.previewSound).wait(1));

	// looponoff
	this.nsLenLoop = new lib.nslenLoop();
	this.nsLenLoop.name = "nsLenLoop";
	this.nsLenLoop.setTransform(599.75,208.85,1,1,0,0,0,25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.nsLenLoop).wait(1));

	// txt
	this.info = new cjs.Text("", "25px 'Arial'");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 30;
	this.info.lineWidth = 320;
	this.info.parent = this;
	this.info.setTransform(465.55,226.05);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// txtinput
	this.titleInput = new lib.an_TextInput({'id': 'titleInput', 'value':'', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.titleInput.name = "titleInput";
	this.titleInput.setTransform(311.75,140.05,3.0354,2.2432,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.titleInput).wait(1));

	// combo
	this.selectDrop = new lib.an_ComboBox({'id': 'selectDrop', 'label':'', 'items':'dummy, dummy, items, 2, label, 0, , , data, 0, , , 0', 'value':'0', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.selectDrop.name = "selectDrop";
	this.selectDrop.setTransform(463.5,164.5,3.0355,2.2432,0,0,0,50,11);

	this.timeline.addTween(cjs.Tween.get(this.selectDrop).wait(1));

	// buttons
	this.grc_set = new lib.btn();
	this.grc_set.name = "grc_set";
	this.grc_set.setTransform(469.7,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_set, 0, 1, 2, false, new lib.btn(), 3);

	this.grc_cancel = new lib.btn();
	this.grc_cancel.name = "grc_cancel";
	this.grc_cancel.setTransform(303.2,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_cancel, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.grc_cancel},{t:this.grc_set}]}).wait(1));

	// bg1
	this.instance = new lib.os_Symbol59();
	this.instance.setTransform(463.3,261.45,1,1,0,0,0,174.4,135.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg0
	this.saveCover = new lib.os_saveListCover();
	this.saveCover.name = "saveCover";
	this.saveCover.setTransform(470.6,268.8,1,1,0,0,0,475.6,270.8);
	new cjs.ButtonHelper(this.saveCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.saveCover).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_saveList, new cjs.Rectangle(-5,-2,951.2,541.5), null);


(lib.os_mn8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_5
	this.instance = new lib.flatboat();
	this.instance.setTransform(151,446.6,0.7055,0.7055,0,0,0,203,63.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_6
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape.setTransform(475.85,71.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_1.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_2.setTransform(474.725,146.075);

	this.instance_2 = new lib.os_mn9();
	this.instance_2.setTransform(471,262.1,1,1,0,0,0,471,263.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.shape_2},{t:this.instance_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-130.2,-2.2,1072.2,535.7), null);


(lib.os_ingametimer1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// clock
	this.clock = new lib.clockfortimer();
	this.clock.name = "clock";
	this.clock.setTransform(-47.5,126.65,1,1,0,0,0,17.7,19.8);

	this.timeline.addTween(cjs.Tween.get(this.clock).wait(1));

	// mls
	this.mls = new cjs.Text("000 ", "20px 'Arial'");
	this.mls.name = "mls";
	this.mls.textAlign = "right";
	this.mls.lineHeight = 23;
	this.mls.lineWidth = 42;
	this.mls.parent = this;
	this.mls.setTransform(226.95,92.05);

	this.timeline.addTween(cjs.Tween.get(this.mls).wait(1));

	// race again
	this.nextRace = new lib.nextRace();
	this.nextRace.name = "nextRace";
	this.nextRace.setTransform(-243.65,17.65);
	this.nextRace.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.nextRace).wait(1));

	// display
	this.info = new cjs.Text("00:00:00", "74px 'Arial'");
	this.info.name = "info";
	this.info.lineHeight = 83;
	this.info.lineWidth = 317;
	this.info.parent = this;
	this.info.setTransform(-55.85,24);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// text
	this.tClear = new cjs.Text("Clear", "22px 'Arial'");
	this.tClear.name = "tClear";
	this.tClear.textAlign = "center";
	this.tClear.lineHeight = 25;
	this.tClear.lineWidth = 85;
	this.tClear.parent = this;
	this.tClear.setTransform(-137.5,78);

	this.tStart = new cjs.Text("Start", "22px 'Arial'", "#333333");
	this.tStart.name = "tStart";
	this.tStart.textAlign = "center";
	this.tStart.lineHeight = 25;
	this.tStart.lineWidth = 88;
	this.tStart.parent = this;
	this.tStart.setTransform(-137,37.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tStart},{t:this.tClear}]}).wait(1));

	// nostoppingnow
	this.alarmWarning_mc = new lib.timerclockbgNoStop();
	this.alarmWarning_mc.name = "alarmWarning_mc";
	this.alarmWarning_mc.setTransform(-140.45,39.5,1,1,0,0,0,50.9,13);
	this.alarmWarning_mc.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.alarmWarning_mc).wait(1));

	// Layer_2
	this.bClear = new lib.Symbol1();
	this.bClear.name = "bClear";
	this.bClear.setTransform(-137.5,90.5,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bClear, 0, 1, 2, false, new lib.Symbol1(), 3);

	this.bStart = new lib.Symbol1();
	this.bStart.name = "bStart";
	this.bStart.setTransform(-136.5,51.55,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bStart, 0, 1, 2, false, new lib.Symbol1(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bStart},{t:this.bClear}]}).wait(1));

	// Layer_4
	this.instance = new lib.timerbgsc();
	this.instance.setTransform(89.5,71.65,1,1,0,0,0,173.5,45.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_ingametimer1, new cjs.Rectangle(-245.1,17.2,510.1,114.3), null);


(lib.os_dragBarButton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.txt = new cjs.Text("", "25px 'Arial'", "#FFFFFF");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 30;
	this.txt.lineWidth = 46;
	this.txt.parent = this;
	this.txt.setTransform(24.8,11.45);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// Layer_1
	this.circle = new lib.os_Symbol49();
	this.circle.name = "circle";
	this.circle.setTransform(25.1,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.circle).wait(1));

	// Layer_3
	this.bigShow = new lib.os_bigDragShow();
	this.bigShow.name = "bigShow";
	this.bigShow.setTransform(25,-36.85,1,1,0,0,0,50,33.5);
	this.bigShow.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.bigShow).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarButton, new cjs.Rectangle(-27,-72.3,104,122.3), null);


(lib.heads = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E08865").s().p("AgMALQgFgDgBgGQgBgEAFgFQAFgEAIgBQAHgBAGADQAGADABAGQABAEgGAFQgFAFgIAAIgCAAQgGAAgFgCg");
	this.shape.setTransform(31.2809,32.7218,1.2611,1.2611);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E08865").s().p("AgBANQgJgBgFgEQgGgFABgEQAAgGAHgDQAGgDAIABQAJABAGAEQAGAFgBAEQgBAGgHADQgEACgGAAIgEAAg");
	this.shape_1.setTransform(17.4716,32.7235,1.2611,1.2611);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.5,1,1).p("AgFAIQAEACADgCQADgCABgDQACgFgHgG");
	this.shape_2.setTransform(27.7568,32.7556,1.2607,1.2607);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E19F64").s().p("AgFAIIAGgQQAHAGgCAFQgBADgDACIgEABIgDgBg");
	this.shape_3.setTransform(27.7568,32.7556,1.2607,1.2607);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgGAJQgEgEAAgFQAAgEAEgEQADgDADAAQAFAAADADQADAEAAAEQAAAFgDAEQgDADgFAAQgDAAgDgDg");
	this.shape_4.setTransform(29.7511,27.3963,1.2608,1.2608);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#996600").ss(0.1,1,1).p("AAWAAQAAAKgGAIQgHAHgJAAQgIAAgGgHQgHgIAAgKQAAgJAHgIQAGgGAIAAQAJAAAHAGQAGAIAAAJg");
	this.shape_5.setTransform(28.9714,27.0831,1.2608,1.2608);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgOARQgHgHAAgKQAAgJAHgIQAGgGAIgBQAJABAHAGQAGAIAAAJQAAAKgGAHQgHAIgJAAQgIAAgGgIg");
	this.shape_6.setTransform(28.9714,27.0831,1.2608,1.2608);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgHAJQgDgEAAgFQAAgEADgEQAEgDADAAQAEAAAEADQADAEAAAEQAAAFgDAEQgEADgEAAQgDAAgEgDg");
	this.shape_7.setTransform(20.2763,27.2463,1.2608,1.2608);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#996600").ss(0.1,1,1).p("AAWAAQAAAKgHAIQgGAHgJAAQgIAAgGgHQgHgIAAgKQAAgJAHgIQAGgGAIAAQAJAAAGAGQAHAIAAAJg");
	this.shape_8.setTransform(19.5781,27.0831,1.2608,1.2608);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgOARQgHgHAAgKQAAgJAHgIQAGgGAIgBQAJABAGAGQAHAIAAAJQAAAKgHAHQgGAIgJAAQgIAAgGgIg");
	this.shape_9.setTransform(19.5781,27.0831,1.2608,1.2608);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(0.5,1,1).p("AgHAPQAEgRALgM");
	this.shape_10.setTransform(4.0347,18.8814,1.2611,1.2611);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#000000").ss(0.5,1,1).p("AgRgPQALAWAYAJ");
	this.shape_11.setTransform(15.6051,13.3327,1.2611,1.2611);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(0.5,1,1).p("AgigYQAWAAATAOQASANAJAW");
	this.shape_12.setTransform(23.1401,13.3001,1.2611,1.2611);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().s("#000000").ss(0.5,1,1).p("AgYghQAVAIANASQAPATAAAW");
	this.shape_13.setTransform(31.7154,12.7022,1.2611,1.2611);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#000000").ss(0.5,1,1).p("AAegJQgKAGgRABQgQABgQgFQACAHAKAFQAIAEALAAQAWgBAGgSg");
	this.shape_14.setTransform(25.2839,36.2875,1.2611,1.2611);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#000000").ss(0.5,1,1).p("AALAPQgHAEgGgFQgHgFgBgNQgCgKAKgC");
	this.shape_15.setTransform(7.2697,30.3748,1.2611,1.2611);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#000000").ss(0.5,1,1).p("AARgPQgEgPgIgCQgFgCgFABIgFABQgOAFACAUQABAPAJAMQAGAHAIAEQAJAFAGgCQAIgDgBgL");
	this.shape_16.setTransform(8.0964,30.918,1.2607,1.2607);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#E19F64").s().p("AACAfQgIgEgGgHQgJgMgBgPQgCgUAOgFIAFgBQAFgBAFACQAIACAEAPIAHAjQABALgIADIgEAAQgFAAgGgDg");
	this.shape_17.setTransform(8.0964,30.918,1.2607,1.2607);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#000000").ss(0.5,1,1).p("AAYgSQgQgDgPAMQgQAMABAR");
	this.shape_18.setTransform(6.619,12.1926,1.2611,1.2611);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#000000").ss(0.5,1,1).p("AghAJQAMgOAVgCQAUgCAOAM");
	this.shape_19.setTransform(18.7578,5.1886,1.2611,1.2611);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#000000").ss(0.5,1,1).p("AgEAVQALgUgCgV");
	this.shape_20.setTransform(7.0403,23.2006,1.2611,1.2611);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#000000").ss(0.5,1,1).p("ACPACQgEgggWgcQgXgbghgLQgWgJgbgFQALgEARgHQgggFgfAMQgGADgSAKQgVAMABADQgFgTAJgSQgYAUABARQgRgDgRAEQAPACAKAMQgcACgTARQAHgFAOgBQAHgBAPgCQgLACgNATQgLAPgDANQgFAWAEAbQAEAbANATQANAVATAUQgCgDADgGQAEgHABgCQACgIgFgLQAPAKAKAPQgHgKAUgkQAOgegKgdQAHARAbgBQAggCATAKQgDgRgRgFQAVABAWAQQAPAKAVAVQAGgPgDgRQgEgRgMgKQARAHAKAWQAFAKAHAeQAHgKABgCQAEgHACgJQAEgRgBgUg");
	this.shape_21.setTransform(18.813,16.2016,1.2611,1.2611);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#6B370D").s().p("Ah5BTQgNgTgEgbQgEgbAFgWQADgNALgPQANgTALgCIgWADQgOABgHAFQATgRAcgCQgKgMgPgCQARgEARADQgBgRAYgUQgJASAFATQgBgDAVgMIAYgNQAfgMAgAFQgRAHgLAEQAbAFAWAJQAhALAXAbQAWAcAEAgQABAUgEARQgCAJgEAHIgIAMQgHgegFgKQgKgWgRgHQAMAKAEARQADARgGAPQgVgVgPgKQgWgQgVgBQARAFADARQgTgKggACQgbABgHgRQAKAdgOAeQgUAkAHAKQgKgPgPgKQAFALgCAIIgFAJQgDAGACADQgTgUgNgVg");
	this.shape_22.setTransform(18.813,16.2016,1.2611,1.2611);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#6B370D").s().p("AAQAFIgPgFQgIgBgIACQgGACgCgCQgDgFAKgCQAJgDAIACQAIACAIAFQAGAFACADIgBAAIgIgDg");
	this.shape_23.setTransform(30.178,23.1704,1.2611,1.2611);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#6B370D").s().p("AgYAHQABgCAHgFQAJgFAHgBQAJgBAJADQAKADgEAEQgCACgFgCQgJgDgIAAIgPAFIgJACIAAAAg");
	this.shape_24.setTransform(19.2066,23.0728,1.2611,1.2611);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgRAGQgKgFgCgHQAQAFAQgBQARgBAKgGQgGASgWABIgCAAQgKAAgHgEg");
	this.shape_25.setTransform(25.2839,36.2875,1.2611,1.2611);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#000000").ss(0.5,1,1).p("ABtgcQACgEgHgeQgHgfgGgHQgIgKgKgCQgBAAgVgCQgbgDgZAAQgMAAgLgHQgHgEgPAGQgNAGgWAOQgYARgCAJQgGApAYBPQAMAsAmAXQAmAXAtgMQA1gOAKhEQABhBABgDg");
	this.shape_26.setTransform(20.8527,27.6747,1.2611,1.2611);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#E19F64").s().p("AgnBvQgmgXgMgsQgYhPAGgpQACgJAYgRQAWgOANgGQAPgGAHAEQALAHAMAAQAZAAAbADIAWACQAKACAIAKQAGAHAHAfQAHAegCAEQgBADgBBBQgKBEg1AOQgPAEgPAAQgcAAgZgPg");
	this.shape_27.setTransform(20.8527,27.6747,1.2611,1.2611);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#000000").ss(1.5,1,1).p("ACPgrQgDgWgJgSIgEgIIgWgaQgTgSgZgIQgWgIgbgGQALgDARgIQgggFgfANQgGACgSALQgVAMABACIgCgJQgBgOAHgNQgYAUABAQQgRgCgRAEIAHABQAMAEAGAJQgcABgTASQAHgFAOgCQAHgBAPgBQgIABgIAJQgHAIgHAMQgGALgCAHQgDAMAAAMQgBAlARAeIAKAPQgBAHAAAEIAAAAQAAAEACAHIAAAAIACAFIAAABIACAEIAAABIACADIABABIACADQAFAHAJAFQAKAEAGgCIACgBIACgCIAJATIAMAQIALAMIARALIASAJIAJADIAKACIAGAAIAXAAIAPgDQAKgDAFgDIAGgDIAGgEIAAAAIAFgEIAGgGIADgEIABgBIADgFIABAAIADgFIAAgBIADgFIAAgBIADgFQAEgLACgIIAAgBQAFgXAAgfQgCgaABgCIABAFQAHgJABgCQAEgIACgIQADgMAAgPg");
	this.shape_28.setTransform(18.5941,22.12,1.2613,1.2613);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#E08865").s().p("AAQCqIgKgCIgJgDIgSgJIgRgLIgLgMIgMgQIgJgTIgCACIgCABQgGACgKgEQgJgFgFgHIgCgDIgBgBIgCgDIAAgBIgCgEIAAgBIgCgFIAAAAIgCgLIAAAAIABgLIgKgPQgRgeABglQAAgMADgMQACgHAGgLQAHgMAHgIQAIgJAIgBIgWACQgOACgHAFQATgSAcgBQgGgJgMgEIgHgBQARgEARACQgBgQAYgUQgHANABAOIACAJQgBgCAVgMIAYgNQAfgNAgAFQgRAIgLADQAbAGAWAIQAZAIATASIAWAaIAEAIQAJASADAWIAAAJQAAAPgDAMQgCAIgEAIIgIALIgBgFIABAcQAAAfgFAXIAAABIgGATIgDAFIAAABIgDAFIAAABIgDAFIgBAAIgDAFIgBABIgDAEIgGAGIgFAEIAAAAIgGAEIgGADIgPAGIgPADIgXAAg");
	this.shape_29.setTransform(18.5941,22.12,1.2613,1.2613);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#000000").ss(1,1,1).p("AAKA7QALgEACgVQAAgYABgIQAKgtAAAAQg1gPgBgBQADAFgFAcQgDAOgEAUQgBAIgCAJQgBAIAGAJQAFAHAKAGQAMAIAKgEg");
	this.shape_30.setTransform(19.0615,42.9163,1.2595,1.2595);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#DA9A61").s().p("AgMA3QgKgGgFgHQgGgJABgIIADgRIAHgiQAFgcgDgFIA2AQIgKAtQgBAIAAAYQgCAVgLAEIgHABQgHAAgIgFg");
	this.shape_31.setTransform(19.0615,42.9163,1.2595,1.2595);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#000000").ss(0.5,1,1).p("AgLAVQADABADgCQADgCAAgDQAAgCAAgEQAAgEABgCQABgBACgBQADgBAAgBQACgCgBgEQgBgEABgCQAEgFACgC");
	this.shape_32.setTransform(1.3861,34.6526,1.3568,1.3568);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f().s("#000000").ss(0.5,1,1).p("AAAATQgDgGADgHQABgEABgBQgCgEAAgDQAAgCABgEQACgEAAgC");
	this.shape_33.setTransform(5.3759,23.5204,1.3568,1.3568);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#000000").ss(0.5,1,1).p("AgcAcQAAgPAKgEQAAAAAIgBQAFgCACgDQAAgFAAgDQADgGAJABQALACACgFQACgDAAgGQABgFAFAA");
	this.shape_34.setTransform(13.7326,11.072,1.3568,1.3568);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f().s("#000000").ss(0.5,1,1).p("AghgJQADAFAGACQAGABAFgCQAGgCACAAQADAAADADQAFAFACABQADACALAAQAJgBADAG");
	this.shape_35.setTransform(27.436,7.8836,1.3568,1.3568);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#000000").ss(0.5,1,1).p("AgFAIQAEACADgCQADgCABgDQACgGgHgF");
	this.shape_36.setTransform(28.0897,33.8761,1.356,1.356);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#E9B182").s().p("AgFAIIAGgQQAHAFgCAGQgBADgDACIgEABIgDgBg");
	this.shape_37.setTransform(28.0897,33.8761,1.356,1.356);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#000000").ss(0.5,1,1).p("AgZgDQAIgEALAIQABABACABQADACADgDQAGgCAGAAQACABAJAE");
	this.shape_38.setTransform(25.89,6.1395,1.356,1.356);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#E51E03").s().p("AAFABQAFgBAFAAIALAFgAgDADIgCgCIgEgBIAOABIgBABIgEACIgDgBgAgZgDQAHgDAJAGg");
	this.shape_39.setTransform(25.89,6.1398,1.356,1.356);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f().s("#000000").ss(0.5,1,1).p("AgpgWQAAAFAJAAQAJgBADADIADAEQAFAJAFACQACAAAFAAQAEAAACAAQAEACAFAHQADACAFAAQAGgBACAAQAGACAFAL");
	this.shape_40.setTransform(30.8055,14.3058,1.356,1.356);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#E51E03").s().p("AATALIAEAAIAIgBQAGACAFALgAgBAAIABAAIAGAAQADACAFAGgAgHAAQgEgBgFgHIAPAIIgEAAIgCAAgAgfgRQAIgBADADIADAEIABADgAgggRQgJAAAAgFIAKAFg");
	this.shape_41.setTransform(30.8055,14.3058,1.356,1.356);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f().s("#000000").ss(0.5,1,1).p("AgiAkQAFgMAIgFIAIgGQAEgDACgEQABgEABgBQACgBAEgBIAHAAQAHgCABgHIAAgDQABgBAIgCQAFAAADgHQABgEAAgI");
	this.shape_42.setTransform(17.5505,16.0009,1.356,1.356);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#E51E03").s().p("AgVATIAIgGQAEgDACgEIACgFQADgBADgBIABAAIAhgiIgBAMQgDAHgFAAQgJACAAABIgBADQgBAHgHACIgGAAIgkAlQAFgMAIgFg");
	this.shape_43.setTransform(17.5505,16.0009,1.356,1.356);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f().s("#000000").ss(0.5,1,1).p("AglgaQAEAGAGgBIAIAAQAEABACAHQACAIADABIAIACQAFAAAEAGQABADABAAQACACACgBQAUAAADAT");
	this.shape_44.setTransform(31.7208,18.4756,1.356,1.356);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#E51E03").s().p("AgJgGIAFABQAFABAEAFQAAABABAAQAAABAAAAQAAABABAAQAAAAABABQAAAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQAUAAAEATgAgigXIAEAAIAHAAQAEAAACAIIACAFg");
	this.shape_45.setTransform(32.1955,18.8146,1.356,1.356);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#E88585").s().p("AgLALQgGgEgBgFQgBgEAFgFQAGgFAIgBQAGAAAGADQAHADAAAGQABAEgFAFQgFAEgJABIgCABQgGAAgEgDg");
	this.shape_46.setTransform(32.3992,33.5518,1.3566,1.3566);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#E88585").s().p("AgBANQgIgBgGgEQgGgFABgEQAAgGAHgDQAGgDAIABQAJABAGAEQAGAFgBAEQgBAGgHADQgEACgHAAIgDAAg");
	this.shape_47.setTransform(17.823,33.5076,1.3566,1.3566);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#000000").s().p("AgHAJQgDgEAAgFQAAgEADgEQADgDAEAAQAEAAAEADQADAEAAAEQAAAFgDAEQgEADgEAAQgEAAgDgDg");
	this.shape_48.setTransform(31.9031,28.3814,1.3561,1.3561);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f().s("#996600").ss(0.1,1,1).p("AAWAAQAAAKgHAIQgGAGgJAAQgIAAgGgGQgHgIAAgKQAAgJAHgIQAGgGAIAAQAJAAAGAGQAHAIAAAJg");
	this.shape_49.setTransform(30.9606,28.0223,1.3561,1.3561);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#000000").s().p("AgHAJQgDgEAAgFQAAgEADgEQADgDAEAAQAEAAAEADQADAEAAAEQAAAFgDAEQgEADgEAAQgEAAgDgDg");
	this.shape_50.setTransform(21.4664,28.4814,1.3561,1.3561);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f().s("#996600").ss(0.1,1,1).p("AAWAAQAAAKgGAIQgHAGgJAAQgIAAgGgGQgHgIAAgKQAAgJAHgIQAGgGAIAAQAJAAAHAGQAGAIAAAJg");
	this.shape_51.setTransform(20.79,28.0223,1.3561,1.3561);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f().s("#000000").ss(0.5,1,1).p("AAyg/QAAAEAAAEQgBADgDAEQgCACgCAJQgCAFgGADQgGABgBABQgDACgBAGQgCAFgBACQgDADgGAAQgHABgCACQgCACgCAGQgDAGgDABQgKACgEACQgIACgCAJIAAAJQAAAGgDACQgHACgBADIAAACQgBAMgEAE");
	this.shape_52.setTransform(17.1437,22.1368,1.356,1.356);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#E51E03").s().p("AgsAxIAAgCQACgEAGgBQAEgCAAgGIAAgKQABgIAIgDIAOgDQADgCADgFIAEgIIAGgCIAqg3IAAAHQgBAEgDAEQgCACgCAIQgCAHgGABIgHADQgDACgBAFIgDAIQgDADgGAAIgDABIg3BGQADgEABgKg");
	this.shape_53.setTransform(17.2454,22.0012,1.356,1.356);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f().s("#000000").ss(0.5,1,1).p("AgUAmQgCgZAJgJQAIgHAAgBQABgCAAgHQAAgGACgDQACgCAEgCQAHgBACgBQABgBADgEQADgDACgB");
	this.shape_54.setTransform(9.4807,15.255,1.356,1.356);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#E51E03").s().p("AgNAEIAIgIQABgCAAgHQAAgGACgDQACgCAEgCIAJgCIAEgFIAFgEIgqBLQgCgZAJgJg");
	this.shape_55.setTransform(9.4807,15.255,1.356,1.356);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f().s("#000000").ss(0.5,1,1).p("AAPgZQAAAAgGABQgEAAgBADQgBAFgCACQgBABgEACQgEACgBAFIAAAIQAAAEgFAGQAAACAAAK");
	this.shape_56.setTransform(5.2107,13.6956,1.356,1.356);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#E51E03").s().p("AgOAOQAEgGABgEIAAgIQABgFAEgCIAFgDQACgCAAgFQACgDAEAAIAHgBIgfAzIABgMg");
	this.shape_57.setTransform(5.2107,13.6956,1.356,1.356);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f().s("#000000").ss(0.5,1,1).p("AALAOQgHAFgGgFQgGgEgCgNQgCgKAKgC");
	this.shape_58.setTransform(6.848,31.346,1.3566,1.3566);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f().s("#000000").ss(0.5,1,1).p("AAWgCQgBgKgKgKQgFgGgGgCQgFgCgDAAQgDAAgCABQgSAIAJAaQAGASAPAIQAIAFAIgBQAKgBABgK");
	this.shape_59.setTransform(7.9189,32.1488,1.356,1.356);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#E9B182").s().p("AgBAdQgPgIgGgSQgJgaASgIIAFgBIAIACQAGACAFAGQAKAKABAKIAEAYQgBAKgKABIgDAAQgHAAgGgEg");
	this.shape_60.setTransform(7.9189,32.1488,1.356,1.356);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f().s("#000000").ss(0.5,1,1).p("AAJAXQgHgMgCgCQgGgIgBgEQgBgDABgHQABgGgCgD");
	this.shape_61.setTransform(4.77,25.5269,1.356,1.356);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#E51E03").s().p("AAAAIQgGgIgBgEQgBgDABgHQABgEgBgDIAQArIgJgOg");
	this.shape_62.setTransform(4.77,25.6116,1.356,1.356);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f().s("#000000").ss(0.5,1,1).p("AgPAoQAMgKAFgOQABgCAAgGQAAgEABgCIAFgEQADgDAAgCQABgDgEgGQgDgEAGgGIADgEQABgGgBgE");
	this.shape_63.setTransform(8.7024,25.1201,1.356,1.356);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#E51E03").s().p("AAPgnQABAEgBAFIgDAEQgGAGADAEQAEAGgBADQAAACgDAEIgFADIgBAGIgBAIQgFAOgMALg");
	this.shape_64.setTransform(8.7024,25.1201,1.356,1.356);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f().s("#000000").ss(0.5,1,1).p("AgVBeQADgCAFgCQAGgBACgCQAEgCACgIQABgBAEgCQAEgCABgCQABgDABgIQABgHADgDQADgDAHgCQAHgDADgDQABgCABgFQABgFADgBIAFgCQAJgCADgBQAHgDACgFIACgEQACgEAHgBQAIgCACgCQABgDAAgFQAAgGAAgCIACgGQAFgMgJgIQgHgJgCgCQgDgFgBgIQgBgMgOgIQgNgHgMABIgKACQgGACgEgBIgLgCQgLgDgSAHQgFACgXALQgWAMgKAZQgTAnAQA3QABAFAFAIQAEAIACAH");
	this.shape_65.setTransform(13.0849,19.0726,1.356,1.356);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#E51E03").s().p("AhLBUQgCgHgEgIQgFgIgBgFQgQg3ATgnQAKgZAWgMIAcgNQASgHALADIALACQAEABAGgCIAKgCQAMgBANAHQAOAIABAMQABAIADAFIAJALQAJAIgFAMIgCAGIAAAIQAAAFgBADQgCACgIACQgHABgCAEIgCAEQgCAFgHADIgMADIgFACQgDABgBAFIgCAHQgDADgHADQgHACgDADQgDADgBAHQgBAIgBADQgBACgEACIgFADQgCAIgEACIgIADIgIAEg");
	this.shape_66.setTransform(13.0849,19.0726,1.356,1.356);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#E51E03").s().p("AABABQgHgBgHACQgEACgCgCQgDgDAJgDQAHgCAHABQAGABAHAEQAGAFABACQgOgGgGAAg");
	this.shape_67.setTransform(31.2948,23.77,1.3566,1.3566);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#E51E03").s().p("AgUAGQABgCAGgEQAHgEAGgBQAHgCAHADQAJACgDAEQgBABgFgCQgHgBgHAAQgRAHgCAAIgBgBg");
	this.shape_68.setTransform(19.4623,23.787,1.3566,1.3566);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f().s("#000000").ss(0.5,1,1).p("AAbgHQgKAEgPAAQgPABgNgFQAFAPAXAAQAVAAAEgPg");
	this.shape_69.setTransform(25.9216,37.9165,1.3566,1.3566);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FFFFFF").s().p("AgagHQANAFAPgBQAPAAAKgEQgEAPgVAAQgXAAgFgPg");
	this.shape_70.setTransform(25.9216,37.9165,1.3566,1.3566);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f().s("#000000").ss(0.5,1,1).p("ABIA1IADgBQAHAHAHARQgCgFAEgKQAGgNAAgCQACgPgCgNQgFgcgSgTQgQgSgWgLQgXgMgWgEQgZgEgXAIQgYAIgQASQADADAMAEQAHABAHAFQAJAHAEABQAXAJAagEQgEARAKALQAEAGAHADQAIACAIgCQAHAPABABQAGAIALgBQAEAGAFADQAFADAGgBg");
	this.shape_71.setTransform(23.5306,14.0352,1.3566,1.3566);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#E51E03").s().p("ABLA0IgDABQgGABgFgDQgFgDgEgGQgLABgGgIIgIgQQgIACgIgCQgHgDgEgGQgKgLAEgRQgaAEgXgJIgNgIQgHgFgHgBQgMgEgDgDQAQgSAYgIQAXgIAZAEQAWAEAXAMQAWALAQASQASATAFAcQACANgCAPQAAACgGANQgEAKACAFQgHgRgHgHg");
	this.shape_72.setTransform(23.5306,14.0352,1.3566,1.3566);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f().s("#000000").ss(0.5,1,1).p("AAqBwQAvgKAOg5QAEg2AAgDQgFgugBgIQgDgagEgJQgKgQgLADQgMADgLgBQgagCgXABQgvACgcAOQgSAIgIAQQgIANACAXQAAAIAKAgQAIAcACAIQALAfAZAWQAmAgA2gMg");
	this.shape_73.setTransform(21.4178,28.9022,1.3566,1.3566);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#E9B182").s().p("AgyBcQgZgWgLgfIgKgkQgKggAAgIQgCgXAIgNQAIgQASgIQAcgOAvgCQAXgBAaACQALABAMgDQALgDAKAQQAEAJADAaIAGA2IgEA5QgOA5gvAKQgPADgNAAQgkAAgcgXg");
	this.shape_74.setTransform(21.4178,28.9022,1.3566,1.3566);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f().s("#000000").ss(0.5,1,1).p("AgDAfQACgEABgBQADgFgDgEIgBgDQgCgEADgCQAEgDAAgBQABgCgDgCQgCgEAAgCQAAgCACgDQACgEAAgBQABgDgDgL");
	this.shape_75.setTransform(9.2476,40.3975,1.3557,1.3557);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#E51E03").s().p("AgCAOIABAAIABADQADAEgDAFIgDAFgAAAgGQAAACACAEQADACgBACIgEAEIgBACgAACgeQADALgBADIgCAFIgCAEg");
	this.shape_76.setTransform(9.2476,40.3975,1.3557,1.3557);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f().s("#000000").ss(0.5,1,1).p("AgIAcQAHAAABgIIgBgFQAAgDACgCIACAAQAEgCAAgDQAAgCgBgEQgBgIAAAAQAAgDACgBQACgCAAgBQABgCgBgJ");
	this.shape_77.setTransform(5.6765,38.8046,1.3557,1.3557);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#E51E03").s().p("AAJgbQABAJgBACIgCADQgBAAAAABQgBAAAAABQAAAAAAABQAAAAAAABIABAIIABAGQAAADgEACIgCABQgCABAAADIABAGQgBAHgHAAg");
	this.shape_78.setTransform(5.6765,38.8046,1.3557,1.3557);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f().s("#000000").ss(0.5,1,1).p("AAWhHQASANAJAiQABAEAHASQAFALAAAKQAAANgEAIQgFAPgQALQgRAMgVACQgVACgUgIQgIgEgGgIQgFgIAAgJQAAgJAHgIQADgEAJgJQAIgKACgKQAEgNgEgKQgCgGgCgEQgDgGAAgEQAAgGAHgJQAFgHAGgEQAKgGAMABQAMABAJAHg");
	this.shape_79.setTransform(7.1769,34.256,1.356,1.356);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#E51E03").s().p("AgqBKQgIgEgFgIQgGgIAAgJQAAgJAHgIIALgNQAJgKACgKQAEgNgEgKIgEgKQgDgGABgEQAAgGAFgJQAGgHAHgEQAJgGAMABQAMABAJAHQARANAKAiIAIAWQAFALAAAKQAAANgDAIQgGAPgQALQgRAMgVACIgIAAQgRAAgQgGg");
	this.shape_80.setTransform(7.1769,34.256,1.356,1.356);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f().s("#000000").ss(1.5).p("ACOg4QgFgdgRgTQgPgPgVgMQABgDgCgBIgCAAQgIgFgGAAQgQgGgQgCQgjgGgfATIgBAAQgMgDgSAHQgFACgXALQgWAMgKAZQgTAoAQA2QABADAEAJQACAFAFAKQADAKgDANQgDALgIAKQgJAJgDAEQgHAIAAAJQAAAJAGAIQAFAIAJAEQATAIAVgCQAWgCARgMQAKgHAGgJQAmApA+gNQAvgKAOg5QAEg3AAgDIgDgZQABgFAEgJQABgBAAgCIAAAAQACgFAAgDQADgOgDgOg");
	this.shape_81.setTransform(17.5746,24.4037,1.3571,1.3571);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#000000").s().p("AgcB3QgGAJgKAHQgRAMgWACQgVACgTgIQgJgEgFgIQgGgIAAgJQAAgJAHgIIAMgNQAIgKADgLQADgNgDgKIgHgPIgFgMQgQg2ATgoQAKgZAWgMIAcgNQASgHAMADIABAAQAfgTAjAGQAQACAQAGQAGAAAIAFIACAAQABABAAAAQAAAAABABQAAAAAAABQAAAAgBABQAVAMAPAPQARATAFAdQADAOgDAOIgCAIIAAAAQAAABAAAAQAAABAAAAQAAAAAAAAQgBABAAAAQgEAJgBAFIADAZIgEA6QgOA5gvAKQgPADgNAAQgrAAgdgfg");
	this.shape_82.setTransform(17.5746,24.4037,1.3571,1.3571);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f().s("#000000").ss(1,1,1).p("AAJA7QAMgEABgVQAAgYACgIQAKgtgBAAQg1gPAAgBQAFAIgPA7QAAAIgCAJQgBAIAGAJQAEAHAKAGQANAIAJgEg");
	this.shape_83.setTransform(18.7115,42.3987,1.374,1.374);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#DA9A61").s().p("AgNA3QgKgGgEgHQgGgJABgIIACgRQAPg7gFgIQAAABA1APIgJAtQgCAIAAAYQgBAVgMAEIgHABQgGAAgJgFg");
	this.shape_84.setTransform(18.7115,42.3987,1.374,1.374);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f().s("#000000").ss(0.5,1,1).p("AgFAIQAEACADgCQADgBABgEQABgFgGgG");
	this.shape_85.setTransform(26.8488,31.8347,1.4626,1.4626);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#E9B182").s().p("AgFAIIAGgQQAGAFgBAGQgBAEgDABIgDABIgEgBg");
	this.shape_86.setTransform(26.8488,31.8347,1.4626,1.4626);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#E89A85").s().p("AgLALQgGgEgBgFQgBgFAGgEQAFgFAHgBQAHAAAHADQAFADABAGQAAAEgEAFQgFAEgJABIgCABQgGAAgEgDg");
	this.shape_87.setTransform(31.4937,31.8111,1.4631,1.4631);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#E89A85").s().p("AgBANQgIgBgGgEQgGgFABgEQABgGAGgDQAHgDAHABQAJABAGAEQAGAFgBAEQgBAGgGADQgFACgHAAIgDAAg");
	this.shape_88.setTransform(15.7724,31.7614,1.4631,1.4631);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#000000").s().p("AgHAJQgDgEAAgFQAAgEADgEQADgDAEAAQAFAAADADQADAEAAAEQAAAFgDAEQgDADgFAAQgEAAgDgDg");
	this.shape_89.setTransform(30.0548,25.4776,1.4628,1.4628);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f().s("#996600").ss(0.1,1,1).p("AAVAAQAAAKgFAIQgHAGgJAAQgIAAgGgGQgGgIAAgKQAAgJAGgIQAGgGAIAAQAJAAAHAGQAFAIAAAJg");
	this.shape_90.setTransform(29.1568,26.039,1.4628,1.4628);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFFFF").s().p("AgOASQgGgIgBgKQABgJAGgHQAGgIAIAAQAJAAAGAIQAHAHAAAJQAAAKgHAIQgGAGgJAAQgIAAgGgGg");
	this.shape_91.setTransform(29.1568,26.039,1.4628,1.4628);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#FFFFFF").s().p("AgOASQgHgIAAgKQAAgJAHgHQAGgIAIAAQAJAAAGAIQAHAHAAAJQAAAKgHAIQgGAGgJAAQgIAAgGgGgAAAgIQgCADAAAFQAAAFACADQADADAEAAQAFAAADgDQADgEAAgEQAAgFgDgDQgDgEgFAAQgEAAgDAEg");
	this.shape_92.setTransform(18.207,26.03,1.4631,1.4631);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f().s("#000000").ss(0.5,1,1).p("AAdgJQgKAGgQABQgPABgQgFQADAHAIAFQAJAEAKAAQAVgBAGgSg");
	this.shape_93.setTransform(25.2388,35.3884,1.4631,1.4631);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#FFFFFF").s().p("AgRAGQgIgFgDgHQAQAFAPgBQAQgBAKgGQgGASgVABIgCAAQgJAAgIgEg");
	this.shape_94.setTransform(25.2388,35.3884,1.4631,1.4631);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f().s("#000000").ss(0.5,1,1).p("AAPACQgQgFgNAD");
	this.shape_95.setTransform(14.0458,5.2734,1.4631,1.4631);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f().s("#000000").ss(0.5,1,1).p("AAZgFQgagDgXAO");
	this.shape_96.setTransform(12.034,8.7566,1.4631,1.4631);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f().s("#000000").ss(0.5,1,1).p("AgRAGQAGgHALgCQAFgCANAA");
	this.shape_97.setTransform(23.3733,5.2076,1.4631,1.4631);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f().s("#000000").ss(0.5,1,1).p("AgigOQATgOAXAPQAYANADAW");
	this.shape_98.setTransform(29.1527,10.0536,1.4631,1.4631);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f().s("#000000").ss(0.5,1,1).p("AgQAXQAIgdAZgQ");
	this.shape_99.setTransform(7.3154,14.4253,1.4631,1.4631);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f().s("#000000").ss(0.5,1,1).p("AgXA2QgEgjALgaQANghAdgO");
	this.shape_100.setTransform(6.1059,13.9498,1.4631,1.4631);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f().s("#000000").ss(0.5,1,1).p("AANAPQgBADgEAAQgFAAgEgDQgDgDgEgIQgDgHgBgEQgBgFACgDQACgEAFAC");
	this.shape_101.setTransform(6.6195,29.1324,1.4626,1.4626);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f().s("#000000").ss(0.5,1,1).p("AAUgHQgDgHgGgHQgDgFgHgDQgJgFgHAFQgIAEAAALQAAALAKAOQAMASANADQAHABADgFQADgEgDgF");
	this.shape_102.setTransform(7.2962,30.3236,1.4624,1.4624);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#E9B182").s().p("AAMAgQgNgDgMgSQgKgOAAgLQAAgLAIgEQAHgFAJAFQAHADADAFQAGAHADAHIACAaQADAFgDAEQgCAEgFAAIgDAAg");
	this.shape_103.setTransform(7.2962,30.3236,1.4624,1.4624);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f().s("#000000").ss(0.5,1,1).p("AgTAmQAXgMAGggQAGgYAEgH");
	this.shape_104.setTransform(7.9006,19.2536,1.4631,1.4631);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f().s("#000000").ss(0.5,1,1).p("ABEgYQALAVgHAWIgSACQgFgegNgOQAKAUgDAVQgNADgFgBQgEgBgBgBQAAgBgBgGQgEgSgKgQQAJAXgFAXIgUACQgBgYgIgOQgEAKgGAUIgFANQgGAVgHAJQgEAIgGACQgHADAAAFQAAADACAIQABAEgBAGQAAAEADAEQgCgDgFABQgGAAgCgBQgWgIgOgVQgOgTgDgZQgIguAVgjQAVglAugNQAmgKAsAGQAoAFAbAZQAUATAHAaQADANAAASQgBAUgEAPQgBgagRgZQgCgEgDAAQABABAAAiQgOABgGAAQgBgQgPgaQgBgCgBgB");
	this.shape_105.setTransform(17.0126,16.8993,1.4631,1.4631);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#DDA903").s().p("AhDBpQgGAAgCgBQgWgIgOgVQgOgTgDgZQgIguAVgjQAVglAugNQAmgKAsAGQAoAFAbAZQAUATAHAaQADANAAASQgBAUgEAPQgBgagRgZQgCgEgDAAQABABAAAiIgUABQAAgQgQgaIgCgDIACADQALAVgHAWIgSACQgFgegNgOQAKAUgDAVQgNADgFgBQgEgBgBgBIgBgHQgEgSgKgQQAJAXgFAXIgUACQgBgYgIgOQgEAKgGAUIgFANQgGAVgHAJQgEAIgGACQgHADAAAFIACALIAAAKQAAAEADAEQgCgDgFABg");
	this.shape_106.setTransform(17.0126,16.8993,1.4631,1.4631);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#DDA903").s().p("AAOAEQgKgDgDAAQgIgBgHADQgFACgCgBQgEgEAJgDQAIgDAIABQAHAAAIAFQAHAEABACIAAABIgJgDg");
	this.shape_107.setTransform(29.7595,21.8873,1.4631,1.4631);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#DDA903").s().p("AgWAGQACgCAGgEQAIgFAGAAQAIgBAIADQAJADgEAEQgBABgFgCQgHgDgIABIgOADIgHADIgBgBg");
	this.shape_108.setTransform(17.6819,21.8873,1.4631,1.4631);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f().s("#000000").ss(0.5,1,1).p("AAqBwQAvgKAOg5QAHgcgDgdQgEgogCgOQgDgagFgIQgIgRgMADQgPADgLgBQgOgBgOAAQg+ABgfAPQgRAJgJAPQgIANACAXQAAAIAKAgQAHAaADAKQALAfAZAWQAmAgA2gMg");
	this.shape_109.setTransform(19.9715,25.6266,1.4631,1.4631);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#E9B182").s().p("AgyBcQgZgWgLgfIgKgkQgKggAAgIQgCgXAIgNQAJgPARgJQAfgPA+gBQAOAAAOABQALABAPgDQAMgDAIARQAFAIADAaIAGA2QADAdgHAcQgOA5gvAKQgPADgNAAQgkAAgcgXg");
	this.shape_110.setTransform(19.9715,25.6266,1.4631,1.4631);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f().s("#000000").ss(1.5,1,1).p("AB+AEQAFgOAAgVQAAgSgDgNQgGgagVgTQgbgZgngGQgsgGgnALQguANgVAkQgUAkAHAvQAEAZAPATQALAPAYATQAGAEASAOQATAcAfAMQAdALAhgIQAwgKANg5QAHgcgDgeg");
	this.shape_111.setTransform(17.008,21.8404,1.4631,1.4631);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#000000").s().p("AAACHQgfgMgTgcIgYgSQgYgTgLgPQgPgTgEgZQgHgvAUgkQAVgkAugNQAngLAsAGQAnAGAbAZQAVATAGAaQADANAAASQAAAVgFAOIABAJQADAegHAcQgNA5gwAKQgOADgNAAQgTAAgQgGg");
	this.shape_112.setTransform(17.008,21.8404,1.4631,1.4631);

	this.instance = new lib.H();
	this.instance.setTransform(0.25,39.5,1.4632,1.4632,-14.9989,0,0,9,6.8);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#915529").s().p("AgFAIIAGgQQAHAFgCAGQgBAEgDABIgDABIgEgBg");
	this.shape_113.setTransform(26.0624,32.3323,1.2533,1.2533);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#B77649").s().p("AgLALQgGgDgBgGQAAgEAEgFQAFgEAIgBQAHgBAGADQAGADABAGQABAEgGAFQgFAFgHAAIgDABQgGAAgEgDg");
	this.shape_114.setTransform(30.1266,32.689,1.2537,1.2537);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#B77649").s().p("AAAANQgJgBgGgFQgGgEABgFQABgFAGgDQAHgDAIABQAIABAGAEQAGAFgBAFQAAAFgHADQgFACgGAAIgDAAg");
	this.shape_115.setTransform(16.6427,32.6576,1.2537,1.2537);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#000000").s().p("AgJALQgDgEAAgHQAAgFADgFQAEgEAFAAQAFAAAEAEQAFAEAAAGQAAAHgFAEQgEAEgFAAQgFAAgEgEg");
	this.shape_116.setTransform(28.2,27.775);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#FFFFFF").s().p("AgOASQgHgIAAgKQAAgJAHgIQAGgHAIAAQAJAAAHAHQAGAIAAAJQAAAKgGAIQgHAGgJABQgIgBgGgGg");
	this.shape_117.setTransform(27.4709,27.6365,1.2534,1.2534);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#FFFFFF").s().p("AgOASQgHgIAAgKQAAgJAHgIQAGgHAIAAQAJAAAGAHQAHAIAAAJQAAAKgHAIQgGAGgJABQgIgBgGgGg");
	this.shape_118.setTransform(18.1332,27.6365,1.2534,1.2534);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f().s("#000000").ss(0.5,1,1).p("AALAPQgHAEgGgFQgHgFgBgMQgCgKALgD");
	this.shape_119.setTransform(6.9769,30.6756,1.2537,1.2537);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f().s("#000000").ss(0.5,1,1).p("AARgPQgFgQgHgCIgKgBQgCAAgDACQgOAFACAUQABAPAJALQAGAHAIAFQAJAFAGgCQAIgDgBgL");
	this.shape_120.setTransform(7.6459,30.8955,1.2533,1.2533);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#995425").s().p("AACAfQgIgFgGgHQgJgLgBgPQgCgUAOgFIAFgCIAKABQAHACAFAQIAHAjQABALgIADIgEABQgFAAgGgEg");
	this.shape_121.setTransform(7.6459,30.8955,1.2533,1.2533);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f().s("#000000").ss(0.5,1,1).p("ACVAGQADgEAAgDQABgFgDgEQgEgFgFAAQAIgJgDgJQgDgKgKgEQgIgBAAgDQgBgBACgEQACgKgKgFQgGgDgLAAQgDgBgBgBQgCgBABgFQAAgFgCgCQgDgDgGAAQgHABgDgCQgGgJgIgDQgDgBgHACQgGACgBgBQgDgFgFgDQgIgHgPAIQAGgDgRgDQgOgDgGAMQgFgFgGgCQgGgBgGADQgGADgDAFQgOgHgIAKQgGAKgFACQgCABgIgBQgGgBgDADQgBABgBAGQgBAFgDABIgFACQgFABgCAHQAAACABAKIgLACQgGADgDAIQgBACABAHQACAIAAADQgBAEgHAHQgDAFABAIQAAAJADAFQgIAHABAKQABAKAJAGQgDABgBAEQAAADABACQABADAFAHQAFAGAAAFQgBADAAACQABACAEACQAGAEABACQABACACAJIABACQABABACABQAaALAFgQQACgIgFgMQAEADAKAMQAJAKACAAQgDgEABgIQABgHAEgEQACgCAHgEQAGgDABgEQABgEgCgFQgCgGAAgCQAAgCAEgDIAEgEQABgBgBgHQAAgHgCAAQAJgBAFgCQAIgFAAgHQAGANAMgBQAFAAAFgEQABgBAHgHIAGAIQAFAHAFABQAHABAFgCQAFgCAEgGQACAFAFADQAFADALgBQANgEgDgCQACABADADQACABADAAQAMgEAAgCQABACACABQACABABAAQABABACAIQABACAFAbQgBgFALgRQACgCAEgFQAEgFABgDQAAgDgBgJQgCgIACgEQAAgCAEgEg");
	this.shape_122.setTransform(18.5931,16.4405,1.2537,1.2537);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#000000").s().p("AhzBxIgDgCIgBgCIgDgLQgBgCgGgEQgEgCgBgCIABgFQAAgFgFgGQgFgHgBgDQgBgCAAgDQABgEADgBQgJgGgBgKQgBgKAIgHQgDgFAAgJQgBgIADgFQAHgHABgEQAAgDgCgIQgBgHABgCQADgIAGgDIALgCIgBgMQACgHAFgBIAFgCQADgBABgFQABgGABgBQADgDAGABQAIABACgBQAFgCAGgKQAIgKAOAHQADgFAGgDQAGgDAGABQAGACAFAFQAGgMAOADQARADgGADQAPgIAIAHQAFADADAFIAHgBQAHgCADABQAIADAGAJQADACAHgBQAGAAADADQACACAAAFQgBAFACABIAEACQALAAAGADQAKAFgCAKIgBAFQAAADAIABQAKAEADAKQADAJgIAJQAFAAAEAFQADAEgBAFQAAADgDAEIgEAGQgCAEACAIQABAJAAADQgBADgEAFIgGAHQgLARABAFIgGgdIgDgJIgDgBQgBAAAAgBQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAACgMAEQgDAAgCgBIgFgEQADACgNAEQgLABgFgDQgFgDgCgFQgEAGgFACQgFACgHgBQgFgBgFgHIgGgIIgIAIQgFAEgFAAQgMABgGgNQAAAHgIAFQgFACgJABQACAAAAAHQABAHgBABIgEAEQgEADAAACIACAIQACAFgBAEQgBAEgGADIgJAGQgEAEgBAHQgBAIADAEQgCAAgJgKQgKgMgEgDQAFAMgCAIQgDAKgKAAQgHAAgLgFg");
	this.shape_123.setTransform(18.5931,16.4405,1.2537,1.2537);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#000000").s().p("AAQAFIgPgFQgIAAgJABQgFACgCgCQgDgEAKgDQAIgCAJABQAIACAIAFQAHAGAAACIAAAAIgIgDg");
	this.shape_124.setTransform(28.9679,23.5453,1.2537,1.2537);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#000000").s().p("AgYAHQABgCAHgFQAJgFAHgBQAIgBAKADQAKADgEAEQgCACgGgCQgIgDgIABIgPAEIgIACIgBAAg");
	this.shape_125.setTransform(17.8111,23.4395,1.2537,1.2537);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f().s("#000000").ss(0.5,1,1).p("AAegJQgKAHgRAAQgQABgQgFQACAHAJAFQAJAEALAAQAWgBAGgSg");
	this.shape_126.setTransform(23.8514,36.5787,1.2537,1.2537);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#FFFFFF").s().p("AgSAGQgJgFgCgHQAQAFAQgBQARAAAKgHQgGASgWABIgCAAQgKAAgIgEg");
	this.shape_127.setTransform(23.8514,36.5787,1.2537,1.2537);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f().s("#000000").ss(0.5,1,1).p("ABsgcQACgEgHgeQgHgfgGgHQgIgKgKgCQgCgBgTgCQgcgDgZABQgMAAgLgHQgHgEgOAGQgOAGgVAOQgZARgBAJQgEAZAKAwQAFAXAGAXQANAsAlAXQAnAYAtgMQA0gOALhEQAAhBABgDg");
	this.shape_128.setTransform(19.7812,28.0783,1.2537,1.2537);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#995425").s().p("AgoBuQglgXgNgsQgGgXgFgXQgKgwAEgZQACgJAYgRQAVgOAOgGQAPgGAGAEQAMAHAMAAQAYgBAcADIAVADQAKACAIAKQAGAHAHAfQAHAegCAEQgBADAABBQgKBEg1AOQgQAEgOAAQgcAAgagQg");
	this.shape_129.setTransform(19.7812,28.0783,1.2537,1.2537);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f().s("#000000").ss(1.5).p("ACxhTQAJgKgDgMQgDgNgOgEQgJgBgBgFQAAgBACgFQADgMgNgGQgHgFgOAAQgFgBAAAAQgDgCABgHQAAgGgDgCQgDgDgIAAQgJAAgDgCQgIgMgJgDQgFgCgIADQgIACgBAAQgEgHgGgEQgKgIgSAKQAGgEgUgEQgSgEgIAPQgHgGgGgCQgJgBgHADQgIAEgDAGQgRgIgLAMQgHAMgGADQgDABgKgBQgIgBgDADQgCACgBAIQgBAGgEABIgGACQgGACgDAJQAAACACANIgPACQgHADgEAKQgBADACAJQACAKAAADQgBAGgJAJQgEAGABALQABALADAHQgKAIABANQABANAMAGQgEACgBAEQgBAEACADQABAEAHAIQAGAHAAAHQgCAEABACQABADAFADQAHAEACADQABADADAKIABADQABABADACQAEARAIAKQAHAJALAFQAMAGAHgCQADgBACgEQATAyAtAZQAuAaA2gPQA+gQAPhMQAGgagChDIABAHQAAgGAOgUQACgCAFgGQAFgGABgEQAAgEgCgLQgBgKABgFQABgCAEgGQAEgFABgEQABgHgEgFQgFgGgGgBg");
	this.shape_130.setTransform(18.0144,22.7547);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#915529").s().p("AgaDCQgtgZgTgyQgCAEgDABQgHACgMgGQgLgFgHgJQgIgKgEgRIgEgDIgBgDIgEgNQgCgDgHgEQgFgDgBgDQgBgCACgEQAAgHgGgHQgHgIgBgEQgCgDABgEQABgEAEgCQgMgGgBgNQgBgNAKgIQgDgHgBgLQgBgLAEgGQAJgJABgGQAAgDgCgKQgCgJABgDQAEgKAHgDIAPgCIgCgPQADgJAGgCIAGgCQAEgBABgGQABgIACgCQADgDAIABQAKABADgBQAGgDAHgMQALgMARAIQADgGAIgEQAHgDAJABQAGACAHAGQAIgPASAEQAUAEgGAEQASgKAKAIQAGAEAEAHQABAAAIgCQAIgDAFACQAJADAIAMQADACAJAAQAIAAADADQADACAAAGQgBAHADACIAFABQAOAAAHAFQANAGgDAMIgCAGQABAFAJABQAOAEADANQADAMgJAKQAGABAFAGQAEAFgBAHQgBAEgEAFIgFAIQgBAFABAKQACALAAAEQgBAEgFAGIgHAIQgOAUAAAGIgBgHQACBDgGAaQgPBMg+AQQgTAGgTAAQghAAgdgRg");
	this.shape_131.setTransform(18.0144,22.7547);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f().s("#000000").ss(1,1,1).p("AAMBKQAOgFACgbQAAgdACgLQANg5gBAAQhDgTgBgBQAEAGgHAjQgDATgGAYQgBALgCAMQgBAJAHALQAGAKANAHQAQAKAMgFg");
	this.shape_132.setTransform(19.0742,42.9083);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#995425").s().p("AgQBFQgNgHgGgKQgHgLABgJIADgXQAGgYADgTQAHgjgEgGQABABBDATIgMA5QgCALAAAdQgCAbgOAFQgEACgFAAQgIAAgLgHg");
	this.shape_133.setTransform(19.0742,42.9083);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9,p:{scaleX:1.2608,scaleY:1.2608,x:19.5781,y:27.0831}},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6,p:{scaleX:1.2608,scaleY:1.2608,x:28.9714,y:27.0831}},{t:this.shape_5},{t:this.shape_4,p:{scaleX:1.2608,scaleY:1.2608,x:29.7511,y:27.3963}},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_6,p:{scaleX:1.3561,scaleY:1.3561,x:20.79,y:28.0223}},{t:this.shape_51,p:{scaleX:1.3561,scaleY:1.3561,x:20.79,y:28.0223}},{t:this.shape_50},{t:this.shape_9,p:{scaleX:1.3561,scaleY:1.3561,x:30.9606,y:28.0223}},{t:this.shape_49,p:{scaleX:1.3561,scaleY:1.3561,x:30.9606,y:28.0223}},{t:this.shape_48,p:{scaleX:1.3561,scaleY:1.3561,x:31.9031,y:28.3814}},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36,p:{scaleX:1.356,scaleY:1.356,x:28.0897,y:33.8761}},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32}]},1).to({state:[{t:this.instance},{t:this.shape_31},{t:this.shape_30},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_48,p:{scaleX:1.4631,scaleY:1.4631,x:19.3044,y:25.9203}},{t:this.shape_49,p:{scaleX:1.4631,scaleY:1.4631,x:18.207,y:26.03}},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85}]},1).to({state:[{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_49,p:{scaleX:1.2534,scaleY:1.2534,x:18.1332,y:27.6365}},{t:this.shape_4,p:{scaleX:1.2534,scaleY:1.2534,x:18.8104,y:27.7782}},{t:this.shape_117},{t:this.shape_51,p:{scaleX:1.2534,scaleY:1.2534,x:27.4709,y:27.6365}},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_36,p:{scaleX:1.2533,scaleY:1.2533,x:26.0624,y:32.3323}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-17.7,-0.4,57.599999999999994,54.199999999999996);


(lib.dragBar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// textarea
	this.namesList = new lib.an_TextArea({'id': 'namesList', 'textarea':'', 'disabled':false, 'visible':true, 'class':'ui-textarea'});

	this.namesList.name = "namesList";
	this.namesList.setTransform(288,49.65,3.7498,12.4284,0,0,0,0,-0.7);

	this.timeline.addTween(cjs.Tween.get(this.namesList).wait(3));

	// premium1
	this.premium1 = new lib.os_premiumBlockoo();
	this.premium1.name = "premium1";
	this.premium1.setTransform(475.45,500.95,1,1,0,0,0,191.2,22.2);

	this.timeline.addTween(cjs.Tween.get(this.premium1).wait(3));

	// slider_point
	this.thumb = new lib.os_dragBarButton();
	this.thumb.name = "thumb";
	this.thumb.setTransform(251.45,343.6);

	this.timeline.addTween(cjs.Tween.get(this.thumb).to({_off:true},1).wait(2));

	// tabButtons
	this.tab1 = new lib.btn();
	this.tab1.name = "tab1";
	this.tab1.setTransform(480.75,303.35,0.8738,0.3825,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.tab1, 0, 1, 2, false, new lib.btn(), 3);

	this.tab0 = new lib.btn();
	this.tab0.name = "tab0";
	this.tab0.setTransform(280.4,303.35,0.8929,0.3825,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.tab0, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tab0},{t:this.tab1}]}).to({state:[]},2).wait(1));

	// tabText
	this.rNames = new cjs.Text("Names", "22px 'Arial'");
	this.rNames.name = "rNames";
	this.rNames.textAlign = "center";
	this.rNames.lineHeight = 27;
	this.rNames.lineWidth = 189;
	this.rNames.parent = this;
	this.rNames.setTransform(576.3,308.5);

	this.rNumbers = new cjs.Text("Numbers", "22px 'Arial'");
	this.rNumbers.name = "rNumbers";
	this.rNumbers.textAlign = "center";
	this.rNumbers.lineHeight = 27;
	this.rNumbers.lineWidth = 192;
	this.rNumbers.parent = this;
	this.rNumbers.setTransform(378.25,308.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.rNumbers},{t:this.rNames}]}).to({state:[]},2).wait(1));

	// sdu_buttons
	this.btn_new = new lib.btn();
	this.btn_new.name = "btn_new";
	this.btn_new.setTransform(513.75,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_new, 0, 1, 2, false, new lib.btn(), 3);

	this.btn_update = new lib.btn();
	this.btn_update.name = "btn_update";
	this.btn_update.setTransform(361.05,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_update, 0, 1, 2, false, new lib.btn(), 3);

	this.btn_delete = new lib.btn();
	this.btn_delete.name = "btn_delete";
	this.btn_delete.setTransform(284.75,479.85,0.3473,0.5103,0,0,0,0,-0.2);
	new cjs.ButtonHelper(this.btn_delete, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_delete},{t:this.btn_update},{t:this.btn_new}]}).wait(3));

	// buttons
	this.btn_editList = new lib.btn();
	this.btn_editList.name = "btn_editList";
	this.btn_editList.setTransform(254.05,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_editList, 0, 1, 2, false, new lib.btn(), 3);

	this.btn_done = new lib.btn();
	this.btn_done.name = "btn_done";
	this.btn_done.setTransform(252,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_done, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_editList}]},1).to({state:[{t:this.btn_done}]},1).wait(1));

	// clear_list_button
	this.btn_clearList = new lib.btn();
	this.btn_clearList.name = "btn_clearList";
	this.btn_clearList.setTransform(541.6,17.3,0.5714,0.394,0,0,0,0,-0.1);
	this.btn_clearList._off = true;
	new cjs.ButtonHelper(this.btn_clearList, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn_clearList).wait(2).to({_off:false},0).wait(1));

	// top_text
	this.clearList = new cjs.Text("Clear List", "19px 'Arial'");
	this.clearList.name = "clearList";
	this.clearList.textAlign = "right";
	this.clearList.lineHeight = 23;
	this.clearList.lineWidth = 121;
	this.clearList.parent = this;
	this.clearList.setTransform(665.15,21.1);

	this.whatsPossible = new cjs.Text("Enter up to 1000 Names:", "19px 'Arial'");
	this.whatsPossible.name = "whatsPossible";
	this.whatsPossible.lineHeight = 23;
	this.whatsPossible.lineWidth = 249;
	this.whatsPossible.parent = this;
	this.whatsPossible.setTransform(287.55,21.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.whatsPossible},{t:this.clearList}]},2).wait(1));

	// sud_texts
	this.tNew = new cjs.Text("Save as...", "20px 'Arial'");
	this.tNew.name = "tNew";
	this.tNew.textAlign = "center";
	this.tNew.lineHeight = 24;
	this.tNew.lineWidth = 145;
	this.tNew.parent = this;
	this.tNew.setTransform(599.3,486.95);

	this.tUpdate = new cjs.Text("Update / Save", "20px 'Arial'");
	this.tUpdate.name = "tUpdate";
	this.tUpdate.textAlign = "center";
	this.tUpdate.lineHeight = 24;
	this.tUpdate.lineWidth = 144;
	this.tUpdate.parent = this;
	this.tUpdate.setTransform(446.95,486.95);

	this.tDelete = new cjs.Text("Delete", "20px 'Arial'");
	this.tDelete.name = "tDelete";
	this.tDelete.textAlign = "center";
	this.tDelete.lineHeight = 24;
	this.tDelete.lineWidth = 86;
	this.tDelete.parent = this;
	this.tDelete.setTransform(323.9,486.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tDelete},{t:this.tUpdate},{t:this.tNew}]}).wait(3));

	// textarea_bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,2,0,3).p("Ad3WUMg7tAAAMAAAgqqQADh5B3gEMA35AAAQB3AEADB5IAAAAQAAAxAAA9g");
	this.shape.setTransform(475.825,192.825);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2).to({_off:false},0).wait(1));

	// save_outlines
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#303030").ss(3,2,0,3).p("AHai6IVEAAQBBACAwA1QAvA3AABMQAABOgvA2QgwA2hBABI1EAAI3wAAIsGAAQhCgBgug2Qgxg2AAhOQAAhMAxg3QAug1BCgCIMGAAIAAF1AHai6IAAF1AwWi6IXwAA");
	this.shape_1.setTransform(475.65,498.325);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(3));

	// save_buttons
	this.mc_delete = new lib.os_mc_delete();
	this.mc_delete.name = "mc_delete";
	this.mc_delete.setTransform(317,497.05,1,1,0,0,0,38.2,18.7);

	this.mc_save = new lib.os_mc_save();
	this.mc_save.name = "mc_save";
	this.mc_save.setTransform(600.25,498.35,1,1,0,0,0,76.4,18.7);

	this.mc_update = new lib.os_mc_update();
	this.mc_update.name = "mc_update";
	this.mc_update.setTransform(447.05,498.1,1,1,0,0,0,76.4,18.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.mc_update},{t:this.mc_save},{t:this.mc_delete}]}).wait(3));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AvSAUIAAgnIelAAIAAAng");
	this.shape_2.setTransform(574.575,336.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Av+AUIAAgnIf9AAIAAAng");
	this.shape_3.setTransform(378.375,335.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("A+pY9MAAAgv8QADh9B/ABMA5PAAAQB/gBADB+IAAAAIAABuMAAAAuNg");
	this.shape_4.setTransform(476.2,177);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AeqZRMAAAguNIAAhuIAAAAQgDh+h/ABMg5PAAAQh/gBgDB9MAAAAv8IgoAAMAAAgv9QADikCnAAMA5PAAAQCnAAADCmIAAAAIAABuMAAAAuNg");
	this.shape_5.setTransform(476.2,175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2}]}).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).wait(1));

	// Layer_5
	this.doneList = new cjs.Text("Done", "25px 'Arial'", "#FFFFFF");
	this.doneList.name = "doneList";
	this.doneList.textAlign = "center";
	this.doneList.lineHeight = 30;
	this.doneList.lineWidth = 440;
	this.doneList.parent = this;
	this.doneList.setTransform(475.85,351.6);
	this.doneList._off = true;

	this.timeline.addTween(cjs.Tween.get(this.doneList).wait(2).to({_off:false},0).wait(1));

	// Layer_6
	this.editList = new cjs.Text("Edit List", "25px 'Arial'", "#FFFFFF");
	this.editList.name = "editList";
	this.editList.textAlign = "center";
	this.editList.lineHeight = 30;
	this.editList.lineWidth = 440;
	this.editList.parent = this;
	this.editList.setTransform(475.85,353.2);
	this.editList._off = true;

	this.timeline.addTween(cjs.Tween.get(this.editList).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_7
	this.instance = new lib.os_editListButton();
	this.instance.setTransform(475.5,366.9,1,1,0,0,0,223.7,25);
	this.instance._off = true;
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(2));

	// names_in_he_list
	this.namesInList = new cjs.Text("Names in List: 0", "22px 'Arial'");
	this.namesInList.name = "namesInList";
	this.namesInList.textAlign = "center";
	this.namesInList.lineHeight = 27;
	this.namesInList.lineWidth = 254;
	this.namesInList.parent = this;
	this.namesInList.setTransform(474.65,399.65);
	this.namesInList._off = true;

	this.timeline.addTween(cjs.Tween.get(this.namesInList).wait(1).to({_off:false},0).wait(2));

	// over_premium_white
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgKBTQAMgoAAgsQAAgqgLgnIAUAAIAAClg");
	this.shape_6.setTransform(700.1,368.1);
	this.shape_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1).to({_off:false},0).wait(2));

	// Layer_9
	this.premiumOver = new lib.moreRace3();
	this.premiumOver.name = "premiumOver";
	this.premiumOver.setTransform(829.7,365.85,1,1,0,0,0,131.8,50.1);

	this.timeline.addTween(cjs.Tween.get(this.premiumOver).wait(3));

	// edit_list
	this.dragBarCover = new lib.os_dragBarCover();
	this.dragBarCover.name = "dragBarCover";
	this.dragBarCover.setTransform(475.4,382.45,1,1,0,0,0,230.4,45.4);
	this.dragBarCover._off = true;
	new cjs.ButtonHelper(this.dragBarCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.dragBarCover).wait(1).to({_off:false},0).wait(2));

	// tab_outline
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAtCjIAAhIIAAiAQADh8B+AAIGogBIAAABITSAAQCCAAAACCIAAB6IAABIgA+pCjIAAhIIAAiAQADh8B/AAITqAAIAAgBICbAAIAAABIEmAAQB9AAADB7IAACBIAABIg");
	this.shape_7.setTransform(476.2,325.625);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AeqCTIAAh8QAAiAiCAAIzSAAIAAgBImoABQh+gBgDB8IAACBIgpAAIAAiCQgDh6h9AAIkmAAIAAgBIibAAIAAABIzqAAQh/gBgDB8IAACBIgoAAIAAiCQADijCnAAIarAAQBvABAlBJQAnhJBvgBIZ6AAQCqABAACoIAAB8g");
	this.shape_8.setTransform(476.2,320.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7}]}).wait(3));

	// premium_for_numbers
	this.premium0 = new lib.os_premiumBlock();
	this.premium0.name = "premium0";
	this.premium0.setTransform(524.05,368.6,1,1,0,0,0,175.8,25);
	this.premium0.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.premium0).to({_off:true},1).wait(2));

	// max_number
	this.showMax = new cjs.Text("100", "20px 'Arial'", "#FFFFFF");
	this.showMax.name = "showMax";
	this.showMax.textAlign = "center";
	this.showMax.lineHeight = 24;
	this.showMax.lineWidth = 59;
	this.showMax.parent = this;
	this.showMax.setTransform(672.15,357.1);

	this.timeline.addTween(cjs.Tween.get(this.showMax).to({_off:true},1).wait(2));

	// ownLogo
	this.ownLogoPromo = new lib.ownLogoPromo();
	this.ownLogoPromo.name = "ownLogoPromo";
	this.ownLogoPromo.setTransform(474.9,433.6,1,1,0,0,0,134,18.6);
	this.ownLogoPromo.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.ownLogoPromo).to({_off:true},2).wait(1));

	// tickcross
	this.tickcross = new lib.os_tickcross();
	this.tickcross.name = "tickcross";
	this.tickcross.setTransform(345.35,403.1);

	this.timeline.addTween(cjs.Tween.get(this.tickcross).to({_off:true},1).wait(2));

	// Show_Race_Numbers
	this.showRaceNumbers = new cjs.Text("Show Race Numbers:", "20px 'Arial'");
	this.showRaceNumbers.name = "showRaceNumbers";
	this.showRaceNumbers.textAlign = "center";
	this.showRaceNumbers.lineHeight = 24;
	this.showRaceNumbers.lineWidth = 216;
	this.showRaceNumbers.parent = this;
	this.showRaceNumbers.setTransform(460.95,401.9);

	this.timeline.addTween(cjs.Tween.get(this.showRaceNumbers).wait(3));

	// slider
	this.bg = new lib.os_dragBarAll();
	this.bg.name = "bg";
	this.bg.setTransform(477.05,356.7,1,1,0,0,0,236.2,50);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(3));

	// bg
	this.listCover = new lib.os_saveListCover();
	this.listCover.name = "listCover";
	this.listCover.setTransform(470.6,264.8,1,1,0,0,0,475.6,270.8);
	this.listCover._off = true;
	new cjs.ButtonHelper(this.listCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.listCover).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-6,951.2,541.5);


(lib.clockitems = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// desc
	this.instance = new lib.alarmclockmode();
	this.instance.setTransform(6.2,3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// minute_dot
	this.thumb_mn = new lib.os_dragBarButton();
	this.thumb_mn.name = "thumb_mn";
	this.thumb_mn.setTransform(227.55,204.85);

	this.timeline.addTween(cjs.Tween.get(this.thumb_mn).wait(1));

	// hiur_dot
	this.thumb_hr = new lib.os_dragBarButton();
	this.thumb_hr.name = "thumb_hr";
	this.thumb_hr.setTransform(127.1,131.2);

	this.timeline.addTween(cjs.Tween.get(this.thumb_hr).wait(1));

	// texts
	this.hr_txt = new cjs.Text("12", "25px 'Arial'", "#FFFFFF");
	this.hr_txt.name = "hr_txt";
	this.hr_txt.textAlign = "center";
	this.hr_txt.lineHeight = 28;
	this.hr_txt.lineWidth = 45;
	this.hr_txt.parent = this;
	this.hr_txt.setTransform(410.05,142.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgoBJQgRgXAAgyQAAgfAGgTQAHgTANgLQAMgKATAAQAOAAALAFQALAGAHALQAHALAEAQQAEAPAAAaQAAAfgGAUQgHATgMALQgNAKgUAAQgZAAgPgSgAgXg7QgMAQAAArQAAAsALAPQAKAOAOAAQAPAAAKgOQALgPAAgsQAAgrgLgPQgKgOgPAAQgOAAgJANg");
	this.shape.setTransform(157.925,230.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgoBJQgRgXAAgyQAAgfAGgTQAHgTANgLQAMgKATAAQAOAAALAFQALAGAHALQAHALAEAQQAEAPAAAaQAAAfgGAUQgHATgMALQgNAKgUAAQgZAAgPgSgAgXg7QgMAQAAArQAAAsALAPQAKAOAOAAQAPAAAKgOQALgPAAgsQAAgrgLgPQgKgOgPAAQgOAAgJANg");
	this.shape_1.setTransform(144.025,230.425);

	this.mn_txt = new cjs.Text("01", "25px 'Arial'", "#FFFFFF");
	this.mn_txt.name = "mn_txt";
	this.mn_txt.textAlign = "center";
	this.mn_txt.lineHeight = 28;
	this.mn_txt.lineWidth = 45;
	this.mn_txt.parent = this;
	this.mn_txt.setTransform(151.05,142.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgbA1IAAhmIAQAAIAAAPQAGgLAFgDQAEgEAGAAQAJAAAJAGIgGAQQgGgEgHAAQgGAAgDAEQgFADgCAGQgDAJAAALIAAA2g");
	this.shape_2.setTransform(617.075,157.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAZBIIAAhCQAAgMgGgHQgGgFgKAAQgHAAgHADQgHAFgDAGQgCAHAAAMIAAA5IgSAAIAAiOIASAAIAAAyQAMgOASABQALAAAJAEQAIAEAEAJQADAHAAAPIAABCg");
	this.shape_3.setTransform(607.375,155.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AANBIIAAgjIg9AAIAAgQIBAhbIAOAAIAABbIAUAAIAAAQIgUAAIAAAjgAgfAVIAsAAIAAg/g");
	this.shape_4.setTransform(595.95,155.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AguBIQAAgHACgFQADgKAIgJQAIgKAPgMQAXgTAIgKQAIgMAAgKQAAgKgHgHQgIgHgMAAQgLAAgIAHQgIAIAAANIgSgCQACgUAMgKQAMgLAUAAQAUAAAMALQAMAMAAARQAAAIgDAJQgEAIgIAIQgIAJgTAQIgTASIgIAKIBFAAIAAARg");
	this.shape_5.setTransform(584.975,155.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("ABCBCIAAhQQAAgOgCgFQgCgGgGgEQgFgDgIAAQgOAAgJAJQgJAJAAAUIAABKIgVAAIAAhTQAAgPgFgHQgFgHgNAAQgJAAgIAFQgIAEgDAKQgEAJAAASIAABCIgWAAIAAiAIAUAAIAAASQAGgKAKgFQAKgGANAAQAPAAAJAGQAIAGAEAKQAPgWAZAAQATAAALAKQAKALAAAWIAABYg");
	this.shape_6.setTransform(551.575,156.525);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Ag3BbIAAiyIAUAAIAAAQQAHgJAJgFQAJgFALAAQARAAANAIQAMAJAHAQQAGAPAAASQAAAVgHAOQgHARgOAIQgNAIgPAAQgKAAgJgEQgJgFgFgHIAAA/gAgZg8QgKANAAAaQAAAYAKAMQAKAMAOgBQAOAAAKgMQALgNAAgZQAAgYgKgNQgLgMgNAAQgOAAgLANg");
	this.shape_7.setTransform(534.525,159);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("ABCBCIAAhQQAAgOgCgFQgCgGgGgEQgFgDgIAAQgOAAgJAJQgJAJAAAUIAABKIgVAAIAAhTQAAgPgFgHQgFgHgNAAQgJAAgIAFQgIAEgDAKQgEAJAAASIAABCIgWAAIAAiAIAUAAIAAASQAGgKAKgFQAKgGANAAQAPAAAJAGQAIAGAEAKQAPgWAZAAQATAAALAKQAKALAAAWIAABYg");
	this.shape_8.setTransform(497.575,156.525);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgvA5QgMgKAAgQQAAgKAFgIQAEgIAHgEQAHgEAJgDIATgDQAagDAMgFIABgFQAAgOgHgFQgIgIgQAAQgPAAgHAGQgIAFgDAOIgWgDQADgOAHgIQAGgJANgEQANgFAQAAQAQAAALAEQAKAEAFAGQAFAGACAJIABAUIAAAcQAAAfABAIQACAIAEAIIgXAAQgEgHgBgJQgMAKgLAEQgKAFgNAAQgWAAgLgLgAgEAIQgOACgGACQgFADgDAFQgDAEAAAGQAAAJAGAGQAHAFANAAQAMAAAJgFQAKgGAFgJQADgIAAgOIAAgIQgLAFgXADg");
	this.shape_9.setTransform(480.125,156.675);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgnBQQgNgMgDgVIAWgCQACAPAIAHQAHAGAMAAQAJAAAIgEQAIgFAEgIQAFgIAEgNQADgNAAgOIAAgEQgHALgLAGQgMAHgMAAQgWAAgPgRQgQgPAAgaQAAgbAQgRQAQgQAYAAQARAAAOAJQAPAJAHASQAIARAAAhQAAAhgIAVQgHAUgPALQgPAKgSAAQgVAAgOgLgAgYg8QgLAMAAATQAAARAKALQAKAJAPAAQAPAAAKgJQAJgLAAgTQAAgTgKgLQgKgLgOAAQgOAAgKAMg");
	this.shape_10.setTransform(416.975,230.425);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgpBMQgPgOgCgWIAXgCQACARAKAIQAJAJANAAQAPAAALgMQALgMAAgUQAAgTgLgKQgKgKgQAAQgLAAgIAEQgJAFgFAHIgUgDIARhbIBYAAIAAAVIhHAAIgJAwQAQgLARAAQAXAAAQAQQAQAQAAAZQAAAYgOASQgRAWgdAAQgYAAgQgOg");
	this.shape_11.setTransform(403.125,230.575);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AgMBBIAAgZIAYAAIAAAZgAgMgnIAAgZIAYAAIAAAZg");
	this.shape_12.setTransform(113.05,231.075);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AgkA5QgNgKgEgVIAWgDQACANAIAHQAJAHANAAQAPAAAIgGQAIgHAAgIQAAgHgHgFQgEgDgTgEQgXgGgJgEQgJgEgGgIQgEgIAAgJQAAgJAEgHQAEgIAGgFQAGgEAJgCQAIgDALAAQAOAAAMAFQALAEAGAIQAFAHACANIgWACQgBgKgHgFQgHgGgMAAQgPAAgGAFQgHAFAAAHQAAAEADAEQACADAGADIASAFQAYAGAJAEQAJADAGAIQAFAHAAAMQAAALgHAJQgGAKgMAFQgMAGgQAAQgYAAgNgLg");
	this.shape_13.setTransform(103.2,231.075);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AgqAyQgRgRAAggQAAggARgSQARgSAaAAQAaAAAQASQARASAAAfIAAAGIhgAAQABAVALALQALAMAPAAQAMAAAJgHQAIgGAFgOIAXADQgFAUgPALQgOALgXAAQgbAAgRgSgAgXgnQgLALgBAQIBIAAQgCgQgHgIQgKgNgRAAQgOAAgKAKg");
	this.shape_14.setTransform(90.025,231.075);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AgCBVQgHgEgDgGQgDgGAAgUIAAhKIgPAAIAAgRIAPAAIAAggIAWgNIAAAtIAVAAIAAARIgVAAIAABLIAAAMQABADADABQADACAFAAIAJgBIAEAUIgRABQgMAAgFgDg");
	this.shape_15.setTransform(79.8,228.875);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("AgcA+QgLgFgEgGQgFgHgCgKQgBgGAAgOIAAhPIAVAAIAABHQAAARACAGQACAIAHAFQAGAFAKAAQAJAAAJgFQAJgFADgJQAEgIgBgRIAAhEIAXAAIAACAIgUAAIAAgTQgPAWgZAAQgLAAgKgEg");
	this.shape_16.setTransform(69.15,231.225);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AAfBCIAAhOQAAgNgDgHQgDgGgGgEQgHgEgIAAQgNAAgLAJQgKAJAAAYIAABGIgWAAIAAiAIAUAAIAAASQAOgVAaAAQAMAAAKAEQAKAEAFAHQAEAHACAJQACAGAAAQIAABOg");
	this.shape_17.setTransform(55.325,230.925);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#000000").s().p("AgKBZIAAiAIAVAAIAACAgAgKg/IAAgZIAVAAIAAAZg");
	this.shape_18.setTransform(45.6,228.6);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AA+BZIAAiUIgzCUIgVAAIgziXIAACXIgXAAIAAixIAjAAIArB+IAHAaIAKgdIAqh7IAhAAIAACxg");
	this.shape_19.setTransform(32.4,228.6);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AgLBBIAAgZIAXAAIAAAZgAgLgnIAAgZIAXAAIAAAZg");
	this.shape_20.setTransform(92.2,156.675);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AgkA5QgNgKgEgVIAWgDQACANAIAHQAIAHAPAAQAOAAAIgGQAHgHABgIQgBgHgGgFQgFgDgRgEQgYgGgJgEQgJgEgGgIQgEgIAAgJQAAgJAEgHQAEgIAHgFQAFgEAIgCQAJgDAKAAQAPAAALAFQAMAEAFAIQAGAHACANIgVACQgCgKgHgFQgHgGgMAAQgPAAgHAFQgGAFAAAHQAAAEADAEQADADAFADIATAFQAXAGAJAEQAJADAGAIQAFAHAAAMQAAALgGAJQgHAKgMAFQgMAGgPAAQgYAAgOgLg");
	this.shape_21.setTransform(82.35,156.675);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgiBCIAAiAIAUAAIAAATQAHgOAHgEQAFgEAIAAQALAAALAHIgHAUQgIgFgIAAQgHAAgFAFQgGAEgCAIQgEALAAAOIAABDg");
	this.shape_22.setTransform(72.975,156.525);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#000000").s().p("AgcA+QgLgFgFgGQgEgHgCgKQgBgGgBgOIAAhPIAXAAIAABHQAAARABAGQACAIAHAFQAGAFAKAAQAJAAAJgFQAIgFAEgJQADgIAAgRIAAhEIAXAAIAACAIgUAAIAAgTQgPAWgZAAQgLAAgKgEg");
	this.shape_23.setTransform(60.8,156.825);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AgrAyQgRgRAAghQAAgjAUgRQARgPAXAAQAbAAARASQARARAAAfQAAAYgIAPQgIAOgOAIQgOAIgRAAQgaAAgRgSgAgbgkQgKAMAAAYQAAAZAKAMQALANAQAAQAQAAALgNQALgMAAgZQAAgYgLgMQgLgNgQAAQgQAAgLANg");
	this.shape_24.setTransform(46.975,156.675);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#000000").s().p("AAuBaIAAhVIhcAAIAABVIgXAAIAAiyIAXAAIAABJIBcAAIAAhJIAYAAIAACyg");
	this.shape_25.setTransform(31.025,154.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.mn_txt},{t:this.shape_1},{t:this.shape},{t:this.hr_txt}]}).wait(1));

	// hour_bar
	this.bg_hr = new lib.os_dragBarBG3();
	this.bg_hr.name = "bg_hr";
	this.bg_hr.setTransform(351.05,155.9,1,1,0,0,0,200,0);

	this.timeline.addTween(cjs.Tween.get(this.bg_hr).wait(1));

	// clock
	this.clock = new cjs.Text("00:00", "80px 'Arial'");
	this.clock.name = "clock";
	this.clock.textAlign = "center";
	this.clock.lineHeight = 90;
	this.clock.lineWidth = 522;
	this.clock.parent = this;
	this.clock.setTransform(319.55,-5.15);

	this.timeline.addTween(cjs.Tween.get(this.clock).wait(1));

	// ampm
	this.ampm = new cjs.Text("pm", "30px 'Arial'");
	this.ampm.name = "ampm";
	this.ampm.textAlign = "center";
	this.ampm.lineHeight = 34;
	this.ampm.lineWidth = 59;
	this.ampm.parent = this;
	this.ampm.setTransform(464.35,35.65);

	this.timeline.addTween(cjs.Tween.get(this.ampm).wait(1));

	// Layer_2
	this.text = new cjs.Text("Countdown Time:", "12px 'Arial'", "#9FA0B0");
	this.text.textAlign = "center";
	this.text.lineHeight = 14;
	this.text.lineWidth = 521;
	this.text.parent = this;
	this.text.setTransform(319,76.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// display
	this.display = new cjs.Text("00:00:00", "25px 'Arial'");
	this.display.name = "display";
	this.display.textAlign = "center";
	this.display.lineHeight = 28;
	this.display.lineWidth = 521;
	this.display.parent = this;
	this.display.setTransform(319,90.45);

	this.timeline.addTween(cjs.Tween.get(this.display).wait(1));

	// back
	this.instance_1 = new lib.dsd();
	this.instance_1.setTransform(30,88.35,1,1,0,0,0,25.4,27.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// desc_dots
	this.bg_mn = new lib.os_dragBarBG2();
	this.bg_mn.name = "bg_mn";
	this.bg_mn.setTransform(351.05,230.3,1,1,0,0,0,200,0);

	this.am_btn = new lib.dotForClock();
	this.am_btn.name = "am_btn";
	this.am_btn.setTransform(491.15,156,1,1,0,0,0,25,25);

	this.instance_2 = new lib.dotForClock();
	this.instance_2.setTransform(410.55,229.85,1,1,0,0,0,25,25);

	this.instance_3 = new lib.dotForClock();
	this.instance_3.setTransform(151.55,229.85,1,1,0,0,0,25,25);

	this.full_btn = new lib.dotForClock();
	this.full_btn.name = "full_btn";
	this.full_btn.setTransform(599.2,156,1,1,0,0,0,25,25);

	this.pm_btn = new lib.dotForClock();
	this.pm_btn.name = "pm_btn";
	this.pm_btn.setTransform(545.15,156,1,1,0,0,0,25,25);

	this.instance_4 = new lib.dotForClock();
	this.instance_4.setTransform(410.55,156,1,1,0,0,0,25,25);

	this.instance_5 = new lib.dotForClock();
	this.instance_5.setTransform(151.55,156.2,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.pm_btn},{t:this.full_btn},{t:this.instance_3},{t:this.instance_2},{t:this.am_btn},{t:this.bg_mn}]}).wait(1));

	// set_button
	this.set_btn = new lib.clockset();
	this.set_btn.name = "set_btn";
	this.set_btn.setTransform(453.45,199.3);

	this.timeline.addTween(cjs.Tween.get(this.set_btn).wait(1));

	// bg
	this.instance_6 = new lib.otherbg();
	this.instance_6.setTransform(321.75,229.3,1,1,0,0,0,308.5,30);

	this.instance_7 = new lib.something2();
	this.instance_7.setTransform(321.75,155.7,1,1,0,0,0,308.5,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// screen_bg
	this.instance_8 = new lib.no_hit_button();
	this.instance_8.setTransform(294.1,59.15,1,1,0,0,0,291.4,59.1);
	new cjs.ButtonHelper(this.instance_8, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// bg
	this.instance_9 = new lib.bgforclockm();
	this.instance_9.setTransform(320.9,193.65,1,1,0,0,0,320.9,80.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockitems, new cjs.Rectangle(-2,-7.1,646,283.3), null);


(lib.Character = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {waiting:0,run:42,lose:74,win:82,winLoop:89};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_41 = function() {
		this.gotoAndPlay("waiting");
	}
	this.frame_73 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_81 = function() {
		this.stop();
	}
	this.frame_104 = function() {
		this.gotoAndPlay("winLoop");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(41).call(this.frame_41).wait(32).call(this.frame_73).wait(8).call(this.frame_81).wait(23).call(this.frame_104).wait(1));

	// bubble
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-312.65,-151.65);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(105));

	// Layer_3
	this.sea = new lib.waterline();
	this.sea.name = "sea";
	this.sea.setTransform(-181.05,0.85,1,1,0,0,0,137.1,5.9);

	this.instance = new lib.waterline();
	this.instance.setTransform(-185.55,-1.15,1,1,0,0,0,137.1,5.9);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.sea).to({y:4.85},17).to({y:0.85},24).wait(1).to({_off:true,x:-185.55,y:-1.15},14).to({_off:false,x:-181.05,y:0.85},17).wait(16).to({y:4.85},8).to({y:0.85},7).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(42).to({_off:false},14).to({_off:true,x:-181.05,y:0.85},17).wait(32));

	// boat
	this.boat = new lib.boat();
	this.boat.name = "boat";
	this.boat.setTransform(-271.65,-12.75,1,1,0,0,0,73,103.5);

	this.timeline.addTween(cjs.Tween.get(this.boat).to({y:-8.9},17).to({y:-12.75},24).wait(1).to({rotation:-3.9539,x:-271.6,y:-15.15},14).to({y:-12.7},6).to({rotation:0,x:-271.65,y:-12.75},11).wait(8).to({rotation:-3.9539,x:-271.6,y:-15.15},1).to({rotation:0,x:-271.65,y:-12.75},7).to({y:-7.85},8).to({y:-12.75},7).wait(1));

	// head
	this.head = new lib.heads();
	this.head.name = "head";
	this.head.setTransform(-203.2,-76.25,1,1,0,0,0,18,50.5);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:17.9,rotation:14.9992,x:-203.25,y:-72.4},17).to({regX:18,rotation:0,x:-203.2,y:-76.25},24).wait(1).to({regX:17.9,regY:50.4,rotation:0.459,x:-207.45,y:-86},14).to({x:-209.2,y:-88.1},4).to({rotation:3.693,x:-203,y:-81.15},9).to({regX:18,regY:50.5,rotation:0,x:-203.2,y:-76.25},4).to({regX:17.9,regY:50.4,rotation:-5.0081,x:-195.4,y:-52.4},8).to({rotation:0.459,x:-207.45,y:-86},1).to({regY:50.5,rotation:-11.2211,x:-203.3,y:-76.25},7).to({regY:50.4,rotation:14.0108,y:-71.4},8).to({regY:50.5,rotation:-11.2211,y:-76.25},7).wait(1));

	// body
	this.body = new lib.bodyb();
	this.body.name = "body";
	this.body.setTransform(-200.5,-58.75,1,1,0,0,0,15.1,23.2);

	this.timeline.addTween(cjs.Tween.get(this.body).to({y:-54.9},17).to({y:-58.75},24).wait(1).to({rotation:-6.9958,x:-202.5,y:-68.9},14).to({x:-204.25,y:-71},4).to({regX:15,scaleX:0.9999,scaleY:0.9999,rotation:11.3171,x:-204.35,y:-62.8},9).to({regX:15.1,scaleX:1,scaleY:1,rotation:0,x:-200.5,y:-58.75},4).to({x:-192.35,y:-37.1},8).to({rotation:-6.9958,x:-202.5,y:-68.9},1).to({rotation:0,x:-200.5,y:-58.75},7).to({y:-53.85},8).to({y:-58.75},7).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-335.7,-151.8,410.79999999999995,167.5);


(lib.os_Symbol48 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// over_buttons
	this.btn_clock = new lib.btn();
	this.btn_clock.name = "btn_clock";
	this.btn_clock.setTransform(2.55,73.9,0.2316,0.7551,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.btn_clock, 0, 1, 2, false, new lib.btn(), 3);

	this.btn_changesound = new lib.btn();
	this.btn_changesound.name = "btn_changesound";
	this.btn_changesound.setTransform(586.55,74.3,0.2316,0.7551,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.btn_changesound, 0, 1, 2, false, new lib.btn(), 3);

	this.btn_hhmmss = new lib.btn();
	this.btn_hhmmss.name = "btn_hhmmss";
	this.btn_hhmmss.setTransform(586.45,16.2,0.2316,0.7551,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.btn_hhmmss, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_hhmmss},{t:this.btn_changesound},{t:this.btn_clock}]}).wait(1));

	// new_way
	this.newWay = new lib.clockitems();
	this.newWay.name = "newWay";
	this.newWay.setTransform(319.35,151.2,1,1,0,0,0,320.9,138.1);
	this.newWay.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.newWay).wait(1));

	// extra_buttons
	this.instance = new lib.os_additional_controls();
	this.instance.setTransform(610.6,71.1,1,1,0,0,0,25.4,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// old_way
	this.oldWay = new lib.old();
	this.oldWay.name = "oldWay";
	this.oldWay.setTransform(320.9,138.8,1,1,0,0,0,320.9,138.8);

	this.timeline.addTween(cjs.Tween.get(this.oldWay).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol48, new cjs.Rectangle(-3.5,0,647.3,289.3), null);


(lib.duck_race_flascr_set_18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// lightbpx
	this.lightbox = new lib.os_saveList();
	this.lightbox.name = "lightbox";
	this.lightbox.setTransform(475.6,265.8,1,1,0,0,0,475.6,270.8);
	this.lightbox.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.lightbox).wait(1));

	// loader bar
	this.loader = new lib.os_characterLoader();
	this.loader.name = "loader";
	this.loader.setTransform(471,265,1,1,0,0,0,471,265);
	this.loader.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.loader).wait(1));

	// back to timer
	this.back = new lib.os_backArrow();
	this.back.name = "back";
	this.back.setTransform(45,22.5,1,1,0,0,0,45,22.5);
	this.back.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.back).wait(1));

	// save_update_etc
	this.list = new lib.dragBar();
	this.list.name = "list";

	this.timeline.addTween(cjs.Tween.get(this.list).wait(1));

	// timer
	this.timer = new lib.os_Symbol48();
	this.timer.name = "timer";
	this.timer.setTransform(156.5,0);

	this.timeline.addTween(cjs.Tween.get(this.timer).wait(1));

	// bg
	this.bg = new lib.os_mn8();
	this.bg.name = "bg";
	this.bg.setTransform(471,268.1,1,1,0,0,0,471,268.1);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-130.2,-7,1077.2,543), null);


// stage content:
(lib.index = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// winner div
	this.listwinners = new lib.an_Div({'id': 'listwinners', 'div':'sdfsdfsdf', 'disabled':false, 'visible':true, 'class':'ui-div'});

	this.listwinners.name = "listwinners";
	this.listwinners.setTransform(705.3,52.05,2.2266,17.1567,0,0,0,0.2,0.3);

	this.timeline.addTween(cjs.Tween.get(this.listwinners).wait(1));

	// menu
	this.settings = new lib.duck_race_flascr_set_18();
	this.settings.name = "settings";

	this.timeline.addTween(cjs.Tween.get(this.settings).wait(1));

	// running slow
	this.slowWarning = new lib.os_slowWarning();
	this.slowWarning.name = "slowWarning";
	this.slowWarning.setTransform(827.15,16.65,1,1,0,0,0,114,15.7);
	this.slowWarning.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.slowWarning).wait(1));

	// shuffle_button
	this.shuffle = new lib.shuffle_button();
	this.shuffle.name = "shuffle";
	this.shuffle.setTransform(67.85,57.4,1,1,0,0,0,67.5,10.3);
	new cjs.ButtonHelper(this.shuffle, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.shuffle).wait(1));

	// blac_bar_buttons
	this.sfx = new lib.btn();
	this.sfx.name = "sfx";
	this.sfx.setTransform(92.9,0.05,0.1854,0.5957,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.sfx, 0, 1, 2, false, new lib.btn(), 3);

	this.music = new lib.btn();
	this.music.name = "music";
	this.music.setTransform(47.55,0.05,0.1854,0.5957,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.music, 0, 1, 2, false, new lib.btn(), 3);

	this.back = new lib.btn();
	this.back.name = "back";
	this.back.setTransform(2.55,0.05,0.1854,0.5957,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.back, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.back},{t:this.music},{t:this.sfx}]}).wait(1));

	// winOrder
	this.winOrder = new lib.os_showWinOrder();
	this.winOrder.name = "winOrder";
	this.winOrder.setTransform(787.2,343.15,1,1,0,0,0,-34.4,-78);
	this.winOrder.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.winOrder).wait(1));

	// logo
	this.siteLogo = new lib.os_stopwatchLogo();
	this.siteLogo.name = "siteLogo";
	this.siteLogo.setTransform(775,4,1,1,0,0,0,1,2);

	this.timeline.addTween(cjs.Tween.get(this.siteLogo).wait(1));

	// black_bar_items
	this.cog = new lib.os_cogandeye__vol_bar();
	this.cog.name = "cog";
	this.cog.setTransform(22.85,22.55,1,1,0,0,0,22.5,22.5);

	this.timeline.addTween(cjs.Tween.get(this.cog).wait(1));

	// cats
	this.character = new lib.Character();
	this.character.name = "character";
	this.character.setTransform(-215.7,96.8,1,1,0,0,0,-68.2,-90.2);

	this.timeline.addTween(cjs.Tween.get(this.character).wait(1));

	// lines
	this.winLine = new lib.os_startLine();
	this.winLine.name = "winLine";
	this.winLine.setTransform(983,343.4,1,1,0,0,0,0,183.7);

	this.trackStart = new lib.os_startLine();
	this.trackStart.name = "trackStart";
	this.trackStart.setTransform(221,159.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.trackStart},{t:this.winLine}]}).wait(1));

	// timer
	this.timer = new lib.os_ingametimer1();
	this.timer.name = "timer";
	this.timer.setTransform(101.2,-0.35,1,1,0,0,0,-280.9,17.1);

	this.timeline.addTween(cjs.Tween.get(this.timer).wait(1));

	// hills
	this.hills = new lib.sky();
	this.hills.name = "hills";
	this.hills.setTransform(0,33.9,1,1,0,0,0,0,33.9);

	this.timeline.addTween(cjs.Tween.get(this.hills).wait(1));

	// sky
	this.sky = new lib.Symbol5();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-8.3,258,1890.3,278);
// library properties:
lib.properties = {
	id: '3F0F5A6E7BB8CD49B475CD896D2CF440',
	width: 942,
	height: 530,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"https://code.jquery.com/jquery-3.4.1.min.js", id:"lib/jquery-3.4.1.min.js"},
		{src:"components/sdk/anwidget.js", id:"sdk/anwidget.js"},
		{src:"components/ui/src/textinput.js", id:"an.TextInput"},
		{src:"components/ui/src/textarea.js", id:"an.TextArea"},
		{src:"components/ui/src/div.js", id:"an.Div"},
		{src:"components/ui/src/combobox.js", id:"an.ComboBox"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['3F0F5A6E7BB8CD49B475CD896D2CF440'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
function _updateVisibility(evt) {
	var parent = this.parent;
	var detach = this.stage == null || this._off || !parent;
	while(parent) {
		if(parent.visible) {
			parent = parent.parent;
		}
		else{
			detach = true;
			break;
		}
	}
	detach = detach && this._element && this._element._attached;
	if(detach) {
		this._element.detach();
		this.dispatchEvent('detached');
		stage.removeEventListener('drawstart', this._updateVisibilityCbk);
		this._updateVisibilityCbk = false;
	}
}
function _handleDrawEnd(evt) {
	if(this._element && this._element._attached) {
		var props = this.getConcatenatedDisplayProps(this._props), mat = props.matrix;
		var tx1 = mat.decompose(); var sx = tx1.scaleX; var sy = tx1.scaleY;
		var dp = window.devicePixelRatio || 1; var w = this.nominalBounds.width * sx; var h = this.nominalBounds.height * sy;
		mat.tx/=dp;mat.ty/=dp; mat.a/=(dp*sx);mat.b/=(dp*sx);mat.c/=(dp*sy);mat.d/=(dp*sy);
		this._element.setProperty('transform-origin', this.regX + 'px ' + this.regY + 'px');
		var x = (mat.tx + this.regX*mat.a + this.regY*mat.c - this.regX);
		var y = (mat.ty + this.regX*mat.b + this.regY*mat.d - this.regY);
		var tx = 'matrix(' + mat.a + ',' + mat.b + ',' + mat.c + ',' + mat.d + ',' + x + ',' + y + ')';
		this._element.setProperty('transform', tx);
		this._element.setProperty('width', w);
		this._element.setProperty('height', h);
		this._element.update();
	}
}

function _tick(evt) {
	var stage = this.stage;
	stage&&stage.on('drawend', this._handleDrawEnd, this, true);
	if(!this._updateVisibilityCbk) {
		this._updateVisibilityCbk = stage.on('drawstart', this._updateVisibility, this, false);
	}
}
function _componentDraw(ctx) {
	if(this._element && !this._element._attached) {
		this._element.attach($('#dom_overlay_container'));
		this.dispatchEvent('attached');
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;