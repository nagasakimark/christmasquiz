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


(lib.zombie9 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABRj+QAKhABbgcQhqgsgiBKQgqgrALg1QADgNAGgOQgSANgLAOQgkAsAPA8QhOhuhfBJQBIARAsBGQgFABgFACIgKACQgUAFgTAHQg2ATgmAqQgkAogRA4QgPA0ACBIQABARABAQQgJgDgKgBQgCgBgCAAQgmgDgWAaQgYAeAPAiQANAeAkAXQAiAVAeABQAIAAAGgBQAFAPAGAMQAWAyAjAdQBPBCBZAaQBoAeBRgqQBTgqAwhbQAcg1ALg5QABAAABgBQAXgHAWgdQAPgTAIgVQAJgWgCgOQgGgrg+AIQgFABgDABQgIgogQgoQgchIg0hAQgagfgwgRQgXgIgrgIQgKgCgLgCACdi2IgJADQgPABgHABQgMACgEALQgEAKAHAJQAHAIAKgCQgQAEAIARQAIASAQgCQAbgDAOgNQARgPgegOQAGADADgPQADgPgEgFQgHgKgSAHgAD+BpQAWgTgKgnQgJgigXgWQgegdgiAKQgkAKAHAqQAGAiAaAfQAeAjAggJQALgDAIgHgAjMhwQgIAJAEANQAHAVAWAAQAggBAMgnQgBAEAVAFQAVAEAFgDQAMgIgCgRQgBgPgKgJQAYgQgTgUQgGgHgJgCQgIgDgCAGQgGgSgQAAQgRAAABAVQgCgWgaAKQgbALADAUIAHACQgTgDgIALQgIAKACAPQACAOAJAGQAFADAGgCQAFgBAGgHAgxgZQA3gHAAA0QABAvgdAlQgdAkgsgHQgugIADgwQABghAcghQAcghAggDgAivCVQgBAJAJASQAJAQAKAJQAPAOATAFQAKACAdADAAIDTQgjANgRAcQgEAGgCAHQgHAYAQArQAKAaALAMQANAQAMAFQAFACAGgCQAEgCAHgEQAHgCAEAEQACACAEAIQAEAHAFABQAFACAFgFQARgRAPAMQADADAEAKQAFAHAHgHQAEgDAGgMQAEgLAHgDQAEgCADACQABABAEADQAGADAIgEQACgBAHgIQAFgHAHADQACAAACACQACABACgBQACgBAFgGQADgIACgEQADgFAKgIQAKgJADgFQAOgagSgnQgKgXgQgNQgLgIgigKQglgKgPAAQg9ABggAMgAgQEjQAAABAAABQADAWAkATQAEACAEACQAXALAUAEQAEAAADABQAfADAcgJQANgEALgHQAOgJAJgNQAJgNAAgMAldB1QAQgFAPAEQAQAEAJANAE+BlQAOgaAcgFAD7DSQAYgNAcgfABPB2QAHgZAYgHQAZgGALAcQAKAXgSAPQgRAPgXgFABKDoQgWADgWAIIABAvIArAAIAsAAIAsAAIACAvAAeDzQgEABgDACQgpARACAcIAvgBIAAAwABKDoIAAA6IAAA/AB3DqQgPgDgPAAQgHAAgIABAB3DqIgBA4IAAA4ACkD6QgWgMgXgEACkD6IgCAoIAiAAQAAgVgdgRQgBgBgCgBg");
	this.shape.setTransform(40.0842,43.9544);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgHA9IgIgBIABg+IgsAAIgBgvIABAvIgvABIAvgBIAAAvIgHgEQgmgTgCgWIAAgBQgCgcApgRIAHgDQAWgIAXgDIAAA6IAAg6IAOgBQAPAAAPADIgBA4IABg4QAWAEAXAMIADACQAcARABAVIgiAAIACgoIgCAoIAiAAQAAALgJANQgJANgOAJIgCguIACAuQgLAHgOAEQgUAHgWAAIgPgBgAAdA1IAAg3IgrAAIArAAgABJgCIgsAAgAg6AtIAAgvIAsAAIgBA+QgUgEgXgLgAg6gCg");
	this.shape_1.setTransform(49.0454,73.2704);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AB9AKQgEgEAAgGQAAgFAEgEQAEgEAGAAQAGAAAEAEQAEAEAAAFQAAAGgEAEQgEAEgGAAQgGAAgEgEgAiPAKQgFgEAAgGQAAgFAFgEQAEgEAGAAQAFAAAFAEQAEAEAAAFQAAAGgEAEQgFAEgFAAQgGAAgEgEg");
	this.shape_2.setTransform(48.475,49.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EAE42A").s().p("AigBRQgugHADgxQABgfAcghQAcgiAggEQA4gHAAA2QABAugeAkQgYAfgjAAIgOgCgAh8gHQgFAEAAAFQAAAFAFAFQAEAEAGAAQAFAAAFgEQAEgFAAgFQAAgFgEgEQgFgEgFAAQgGAAgEAEgABsAlQgagegGgiQgHgqAkgKQAigKAeAdQAXAWAJAjQAKAmgWATQgIAGgLAEQgGACgHAAQgZAAgYgdgACQgHQgEAEAAAFQAAAFAEAFQAEAEAGAAQAGAAAEgEQAEgFAAgFQAAgFgEgEQgEgEgGAAQgGAAgEAEg");
	this.shape_3.setTransform(46.5522,49.1038);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF0049").s().p("ABjEzQgEgJgEgDQgPgNgQASQgFAFgGgCQgFgCgDgHIgGgKQgFgEgGADIgLAFQgHADgFgCQgLgGgOgPQgLgMgKgbQgPgrAHgYQABgGAEgHQARgbAjgNQAggMA9gBQAPgBAmAKQAhAKAMAJQAPAMALAXQASAngPAaQgDAGgKAIQgJAIgDAGIgGALQgFAHgCAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBIgDgCQgIgCgEAGQgHAJgDABQgHAEgGgEIgGgEQgDgCgEACQgGADgFALQgFANgEADQgEADgDAAQgDAAgCgEgABWCBIgPABQgXACgWAJIgHACQgoARACAcIAAADQACAVAlAUIAHAEQAXAKAUAEIAIABQAeAEAcgJQAOgFALgGQAOgJAJgNQAJgNAAgMQgBgVgcgRIgDgCQgXgMgWgFQgNgCgNAAIgEAAgAjTjAQgEgOAHgIQAGgCAGgGQgGAGgGACQgFABgFgDQgJgFgCgPQgDgPAIgJQAJgMATAEIgIgDQgCgUAagKQAagKACAVQAAgUAQAAQAQAAAGASQACgGAJACQAIACAHAIQASATgYAQQAKAJACAQQABAQgMAIQgFADgVgEQgVgEABgEQgLAnghAAIgBAAQgVAAgGgUgAB3jcQgIgSAQgDQgLACgGgJQgHgJAEgKQAEgKAMgCIAVgCIAKgDQARgHAIAKQAEAFgDAOQgDAPgGgCIAAgBIAAABQAdANgQAQQgOANgbADIgDAAQgOAAgHgQg");
	this.shape_4.setTransform(40.4187,54.2065);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#95B777").s().p("AgfFRQhZgZhPhCQgjgdgWgzQgGgMgFgPIgOABQgeAAgigWQgkgWgNgeQgPgiAYgeQAWgaAmAEIAEAAQAKABAJAEIgCgiQgChIAPg1QARg4AkgoQAmgpA2gUQATgHAUgFIAKgCIATgEICKABIAVAEQArAJAXAIQAwARAaAfQA0BAAcBHQAQApAIApIAIgCQA+gJAGArQACAPgJAVQgIAVgPATQgWAcgXAIIgCABQgLA5gcA0QgwBchTAqQgvAYg3AAQgoAAgrgNgABfE0QADADAEAJQAFAHAHgGQAEgDAGgNQAEgLAHgDQAEgCADACIAFAEQAGAEAIgEQACgBAHgJQAFgGAHACIAEACQAAAAABABQAAAAABAAQAAAAABAAQAAgBABAAQACAAAFgHIAFgLQADgGAKgIQAKgIADgGQAOgagSgnQgKgXgQgMQgLgJgigKQglgKgPABQg9ABggAMQgjANgRAbQgEAHgCAGQgHAYAQArQAKAbALAMQANAPAMAGQAFACAGgDIALgFQAHgDAEAEIAGAKQAEAHAFACQAFACAFgFQAKgLAJAAQAGAAAHAGgAinBWQAJAQAKAKQAPANATAFQAKADAdACQgdgCgKgDQgTgFgPgNQgKgKgJgQQgIgQAAgJIAAgBIAAABQAAAJAIAQgAD7B5QAYgOAcgeQgcAegYAOgABuBEQAOAAAMgKIABAAIABgBQALgKAAgOQAAgHgDgIIgBgCQgJgTgRgBIAAAAIAAAAIgJACQgYAFgHAaQAHgaAYgFIAJgCIAAAAIAAAAQARABAJATIABACQADAIAAAHQAAAOgLAKIgBABIgBAAQgMAKgOAAIAAAAIAAAAIgLgCIAAAAIgBAAIABAAIAAAAIALACIAAAAIAAAAgAgxhzQggAEgcAiQgcAhgBAgQgDAwAuAHQAsAHAdgkQAdgjgBgvQAAgwgrAAIgMABgAk+AaQAQAEAJANQgJgNgQgEQgHgBgGAAIgKAAIgIACIAIgCIAKAAQAGAAAHABgACqh1QgkAKAHAqQAGAjAaAeQAeAjAggJQALgEAIgGQAWgSgKgnQgJgjgXgWQgWgWgZAAQgIAAgJADgAE+AMQAOgaAcgFQgcAFgOAagAjQizQAHAVAWgBQAgAAAMgnQgBAEAVAEQAVAEAFgDQAMgIgCgQQgBgQgKgJQAYgQgTgTQgGgIgJgCQgIgCgCAGQgGgSgQAAQgRAAABAUQgCgVgaAKQgbAKADAUIAHADQgTgEgIAMQgIAJACAPQACAPAJAFQAFADAGgBQgIAIAEAOgAB6jPQAIARAQgBQAbgDAOgNQARgQgegOQAGADADgPQADgOgEgFQgHgKgSAHIgJADIgWACQgMACgEAKQgEAKAHAJQAHAJAKgCQgQADAIASgACujtIAAAAIAAAAg");
	this.shape_5.setTransform(40.0842,52.9294);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#009900").s().p("ABHBYIiJgBIgEABIgFABQgthHhIgRQBfhHBOBtQgOg8AigrQAMgPASgMQgGAOgCANQgMA0AqAqQAihIBqAqQhaAcgKBAIgWgEg");
	this.shape_6.setTransform(38.95,9.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.zombie9, new cjs.Rectangle(-1.2,-1.2,82.7,90.4), null);


(lib.zombie8 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AhOCfQgGgCgKgJIgPgPQgkgegKgkQgGgagCgZQBAgJAYg+IA2AiQBBh0ApgQQAXgNAUATIAfAbQAHAGgCALQgCAFgEALQgNAegaAfQgKAMiCCFIgLALQgiAdgKAAIgCAAg");
	this.shape.setTransform(16.4,15.9444);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.zombie8, new cjs.Rectangle(0,0,32.8,31.9), null);


(lib.zombie6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// clothes
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("Ah1g1QAAgaAigfQA7grANgPIAXAZQBGB+AkCAQgdArgxAPQhbhlhCh5g");
	this.shape.setTransform(-2.65,-4.0375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// outline
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AhwiAQAAASAIATQAlBeA4BRQAcAuARBIIBPgwQgggmgQg0QgliMgwhUQgSgfgQgK");
	this.shape_1.setTransform(1.3125,1.2875);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// skin
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#95B777").s().p("AgLBKQg4hQglhfQgIgTAAgUQgBgVApgHQApgGgEgOQgDgNASAfQAwBUAlCMQAQA0AgAmIhPAwQgShIgbgug");
	this.shape_2.setTransform(1.3245,2.2572);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14.5,-20.9,28.2,43.4);


(lib.zombie5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABblSQAAgDAAgEQAAgSAAgWQgBg3AAgGQgVgBgMgCQgNgCgugFAgKlaQgBAGgBAGQAAAGgEAWQgDAUADAGQAFAOAmADQAvAEAHgGQAGgFACgXQABgZAAgGQABgHAAgHACfADQgCgXABgYQABglAGhKQAGg4AAgMQABgrgNgVQgRgagngTQgGgDgGgDAClBFIgGhCAClBFQAAgCgBgBQgEgggBgfAgKlaQhRALgzAiQgnAagNBAQgHAkgFBIQgHA/AJB+QgFECgIA/QgCASAKAgQAFgBAHgGQAIgGADgDQACgBAJgLQAHgJAFgBQAJgCANAPQANAPAHgDQAEgCAHgKQAIgLACgCQAJgIADgCQAGgEAIABQANAAATAJQALAFATAKQAKgRAEgHQAKgOAOgBQAIgBAIAFQAEACAKAJQADACALALQAKAKAFAAQALAAAJgNQALgTAEgCQAMgJAPAKQAJAFAQAOIAEACQASALAYAGQgigdgOhJQgEgZABjVIgCgZAgCnDQAAAZgDAiQgBAOgDAXQgBAEAAAF");
	this.shape.setTransform(-1.1424,1.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// neck
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#95B777").s().p("AgIBgQgngEgFgOQgDgGADgUIAEgbIAHg6QADgiAAgZIAAgEIA7AHIAhACIABA9QAAAkgBAYIgBAfQgCAXgGAFQgFAEgTAAIgdgBg");
	this.shape_1.setTransform(2.4958,-34.5738);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// color
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#006838").s().p("AjZFgQAIg/AFkCIAAgBQgJh9AHg/QAFhIAHgkQANhAAngaQAzgiBRgLIgCAMIgEAcQgDAUADAGQAFAOAmADQAvAEAHgGQAGgFACgXIABgfIABgOIAMAGQAnATARAaQANAVgBArQAAAMgGA4QgGBKgBAlQgBAYACAYQABAfAEAfIABADIACAZQgCDVAFAZQAOBJAiAdQgYgGgSgLIgEgCQgQgOgJgFQgPgKgMAJQgEACgLATQgJANgLAAQgFAAgKgKIgOgNIgOgLQgIgFgIABQgOABgKAOQgEAHgKARIgegPQgTgJgNAAQgIgBgGAEIgMAKIgKANQgHAKgEACQgHADgNgPQgNgPgJACQgFABgHAJIgLAMIgLAJQgHAGgFABQgKggACgSg");
	this.shape_2.setTransform(-1.1424,6.875);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.zombie5, new cjs.Rectangle(-24.2,-45.5,46.099999999999994,93.8), null);


(lib.zombie4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// clothes
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgtDIQgjgEgJgbQgDgKgCgwQgDhNAIhWQADgkAHgxQAEgbAKgJQAIgHAdgIQAjgLARgBQAggCARASQASATADAzQACAbAAAwQAEBughBmQgHAUgLAFQgIAEgYgBIgWAAQgaAAgOgBg");
	this.shape.setTransform(2.1,-15.8,1,1,0,0,0,2.1,-15.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.6,-20.1,19.2,40.3);


(lib.zombie3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#82D8CB").s().p("ACLB0IgdgJIgogSQgTgHgJgFQgQgHgIgLIgLgRQgGgKgGgFQgIgGhjgjIhNgbIAEgBQABgKgJgLIgOgRIAUAEIAUADIgFgJQgCgGgDgDIgIgHIBAAQQBuAdAPgEIAdgIQAQgEAMgJQAJgHAQgGIAbgLIALgHQAIgFAGgCQAKgDAEALQADAKgJAKQgCADgKAFQgIAEgDAEQgMANgFAIQgFAIABACQACADAKACIAgAFQAHACAZABQAXACAFAHQAEAHgDAIQgDAGgGAEQgGADgJABIgPgBIgigGQgXgDgGAFIAAABQAAAKAxALIAcAFQAPAEADAOQAHAcgzgKQg6gRgKABQADAMArANQAlALgJAVQgDAIgLAAIgJgBg");
	this.shape.setTransform(20.8143,11.7611);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.zombie3, new cjs.Rectangle(0,0,41.7,23.5), null);


(lib.zombie2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#BE1E2D").s().p("ABlB2IgXgNIgpgXQg0gbgrgaQgqgWgVgMQgmgXgSgXQgUgZATgcQASgbAaAOQBNAqBYAkQAiANAtAQIAnANQAWAIASACIgGACIgHADIgNADIgcABIAEAFIAIAHQADADACAGIAFAJIgUgDIgUgEIAOARQAJALgBAKIgEABIgMgBQgMgCgEAAQABAFAEAHIAGAJIAIAVIgEAAQgLAAgKgFg");
	this.shape.setTransform(18.843,12.296);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.zombie2, new cjs.Rectangle(0,0,37.7,24.6), null);


(lib.wolf5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ADVhvQgtATAJAjQAFAOACAlQABAlAxgZQAwgXAgglQAfglgHgiQgGgiglAPQgkANguAUgAGaBnQgOgJgIgNQAtgtAqAZQgXgsg2gMQgBAAgCAAQAAAAgBAAQgCgBgCAAQgHgBgBgBIgBAAQAEgTAJgXQAtgRA3BEQgUhnhAgNQAFhGg5guQgSgKBOgrQAShBAmgCQAggrAWgMQAbh6iQgTQjBgagwFFQgugUgvgBIANgpAB2AbQBVBACOAAQAVAAATAEQANACAMAGAG2EyQAtBCgOAfQBRgrgchtAErGPQgFAWgEATQB1grgfhPQAkgFAagHQArgLAQgNQASgQAHgPQACgGABgFQAkikiXAbAD7E1QBCAZAugMQAHgCAGgCADzC9QBaCEBhhpQAlhNiBAZQgrAJg0AQgAAgkAIgqgZAAgkAQAJgCAJAAQAOgCANABAAgkAQg+ALg/AuQhIjgjSgKQjTgKBJCjQAzgKACBtQA0gDAZBOQApgVAcAqQgBABgCACAgfhQQArAMAAAYQgBAYANAkQANAlgvgFQgwgGgxghQgyghAAgnQAAgpApAHQApAGAsALgAAykCIAAgoAk6hVQAEAFgHgCAD1GyQAVAjgEAlQgwgBgJAhQgsgdgXAfQg+ghgTAeQghgngeALQgQg9gkgFQg4ANABBJQgxhfA0hCIAXgfQhFALgpA/QAFhuAtg+QhMATgPA/QhAg1BRhkQg7gUgdA0QgbhVAxg9QgPhbhECDQg+hXBzhZAgEEfQhNhuBaghQAPANAPANQAGAFAHAFQAtAmAqAdIhOAmIgThkIgDgPAAqC5QAEgDAGgCAgEEfQAVA9A1AvQAkAkApADAD7E1IhTAfIgdhdQA+AqAyAUgAD1GyQgwAZgygZQAxghAWgkQAiAZgHAsIA2gjQAJgqg5gwAgEEfQgDhLAxgb");
	this.shape.setTransform(53.2589,54.0072);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AiJB5QAwgiAXgjQAiAZgHAsQgZAMgYAAQgZAAgYgMgAAOBVQAJgpg4gwQBAAZAvgNIANgDQAeBPh0ArIAJgqgACZgHQAqgLAQgNQATgQAHgPQAbBshQArQANgegshCgAiShCQA+ArAzATIhTAegAjziAIAKgEQAuAmApAcIhNAng");
	this.shape_1.setTransform(81.8251,85.3625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("ABGA4QgWAjgwAiQgpgDgkgkQg1gwgWg8QgDhLAygbIATBlIBOgnIAcBcIBTgeQA5AwgJApIg2AkQAHgsgigZg");
	this.shape_2.setTransform(68.0528,84.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#610000").s().p("AAIhGIAeAaIADAOQgwAbADBKQhOhsBaghg");
	this.shape_3.setTransform(53.3427,75.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AAzBfQA0gQArgJQCBgZglBMQgrAvgpAAQg1AAgyhJgAjuhlQgFgDgCgGIgBgDQAAgFADgEQACgGAHgBIABAAQAFgCAGADQAFADABAHQACAGgDAGQgDAFgGACIgDAAQgFAAgEgCgAAeiMQgFgFAAgGQAAgHAFgEQAEgEAFgBIACAAQAHAAAEAFQAEADAAAFIAAADQAAAGgEAFQgEAEgHAAQgGAAgFgEg");
	this.shape_4.setTransform(72.4123,63.4932);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EAE42A").s().p("AhkBiQgwgFgygiQgygiAAglQAAgpAqAHQAoAGAtALQAsALAAAXQgBAYANAlQALAhgkAAIgKgBgAiOAWQgDAEAAAFIABADQACAGAFADQAFADAHgBQAGgCADgFQADgGgCgGQgBgHgFgDQgGgDgFACIgBAAQgHABgCAGgABdAsQgCgmgEgNQgKgiAugUQAtgTAlgOQAkgOAHAiQAHAiggAlQggAjgwAZQgTAKgMAAQgSAAgBgXgACDgRQgFAEAAAHQAAAGAFAEQAFAEAGAAQAHAAAEgEQAEgEAAgGIAAgDQAAgFgEgDQgEgFgHAAIgCAAQgFABgEAEg");
	this.shape_5.setTransform(62.3386,48.963);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#663300").s().p("AA5IZQghgngeALQgQg9gkgFQg4ANABBJQgxhfA0hCIAXgfQhFALgpA/QAFhuAtg+QhMATgPA/QhAg1BRhkQg7gUgdA0QgbhVAxg9QgPhbhECDQg+hXBzhZQAHACgEgFQgcgqgpAVQgZhOg0ADQgChtgzAKQhJijDTAKQDSAKBIDgQA/guA+gLIASgCQAOgCANABQAvABAuAUQAwlFDBAaQCQATgbB6QgWAMggArQgmACgSBBQhOArASAKQA5AugFBGQBAANAUBnQg3hEgtARQgJAXgEATIABAAIAIACIAEABIABAAIADAAQA2AMAXAsQgqgZgtAtQAIANAOAJQgMgGgNgCIgDgBIAAAAIgBAAQgPgDgQAAIAAAAIAAAAIgEAAIgBAAQiOAAhVhAQBVBACOAAIABAAIAEAAIAAAAIAAAAQAQAAAPADIABAAIAAAAIADABQANACAMAGQCXgbgkCkIgDALQgHAPgSAQQgQANgrALQgaAHgkAFIgNAEQguAMhCgZQgygUg+gqQgqgdgtgmIgNgKIgegaQhaAhBNBuQAVA9A1AvQAkAkApADQAyAZAwgZQAVAjgEAlQgwgBgJAhQgsgdgXAfQg+ghgTAegAFSCkQgrAJg0AQQBaCEBhhpQAcg6hDAAQgVAAggAGgAidg/QAAAnAyAhQAxAhAwAGQAvAFgNglQgNgkABgYQAAgYgrgMQgsgLgpgGIgLgBQgeAAAAAjgAEniQQgkANguAUQgtATAJAjQAFAOACAlQABAlAxgZQAwgXAgglQAfglgHgiQgEgXgTAAQgJAAgLAEg");
	this.shape_6.setTransform(53.2589,54.0072);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wolf5, new cjs.Rectangle(-1.2,-1.2,109.10000000000001,110.5), null);


(lib.wolf4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ACNAYQhVAXhGgKQhAgKgegXQAlgNAlALQhLgeguhaQg+BuAXBTQAKgZAkgYQAqA/BYgHQBwgKBrAv");
	this.shape.setTransform(22.502,82.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AgSBSQhYAHgqg/QgkAYgKAZQgXhTA+huQAuBaBLAfQglgMglANQAeAXBAAKQBGAKBVgXIA8BfQhrgvhwAKg");
	this.shape_1.setTransform(22.502,82.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2,1,1).p("AjfhJQgjAeAQA1IArgOQgWAbANAnQAhgNAXAVQgkAaAcAjQAfgMAhAUQgaAeAJAcQAegPgFAvQgEAigkA1QAhgIAAAOQACA7APA0QBKBKC4AEQBtgTA0ibQBLjdg2kJQg9kigUgGQgUgGiAgNQiAgOh9ggQAQA+gpAaQgLhIhOAMQAiA0gYA1Qg1g/hFAvQAzAXgZA2Qh/gQB/BvQgcA7AeBBQA2gVApAtQADADACAD");
	this.shape_2.setTransform(38.4632,51.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#663300").s().p("AhOGxQgPg0gCg7QAAgOghAIQAkg1AEghQAFgwgeAOQgJgbAagdQghgVgfAMQgcgiAkgbQgXgVghANQgNgoAWgaIgrAOQgQg0AjgfIAFAGIgFgGQgpgtg2AVQgehBAcg6Qh/hwB/AQQAZg1gzgYQBFgvA1A/QAYg1gig0QBOgMALBIQApgagQg+QB9AgCAAOQCAANAUAGQAUAGA9EjQA2EIhLDdQg0CbhtATQi4gEhKhKg");
	this.shape_3.setTransform(38.4632,51.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wolf4, new cjs.Rectangle(-1,-1,78.9,104.2), null);


(lib.wolf3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AEXAXQgDAAgDgBQgBAAgBAAQhSgLhKAPQgEAAgEABQgHACgHACQgrAJgggKQgGgCgGgDQAAAAAAAAQgBAAAAAAQgFgDgEgDIhAgyQiDhMgxhpAC4CEQgFACgFACQgGADgFADQgqAaAaAcADsCQIAAAAQADABADABQABABABAAIBAA1QgsgLgrAAQgmgBgkAIAC4CEQAZADAXAIQACAAACABAlyixQBMB0BlBrQhBgUAIAqQAYAtAggQQAfgQAaAXQAbAbAcAaQACACACACQACACADACQAPAqBAAFQAuAEBHgPIAXgFIABAAAB3BVQAxgVA8AGQAOABAOADQANACAQAIQAAAAABAAQABABACABQANAGAPALIA2A3IiHgOABPCKQA2gNAzAHAEdBUQgDAAgBABQgCAAgBAAQg7AQARArAEABKIBKAGIAoAEQgbgkgigQQgOgGgQgDAE4DJQgCgBgCAAADkBGQgRglBEgK");
	this.shape.setTransform(37.05,22.1331);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("ABpgeQAQABAGACQAIADAGAEACiAbQAAABAAAAQgSACgaABAhJgWQAKgDALgCAihgcQAAAAAAABQAFABAFACQABABABAA");
	this.shape_1.setTransform(53.8125,27.4625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#666600").s().p("AggBNQglAAglAHQgagcArgZIALgGIAJgFQAZADAXAIIAEACIAGACIACABIA/A0QgsgKgqgBgAgRAhQgQgrA6gPIACgBIAEgBIABABIADABQAOAHAOALIA2A1gABMgeIhKgHQgNgDgOgBQgRglBDgJQAQADAOAGQAjAQAaAkg");
	this.shape_2.setTransform(62.4165,33.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#663300").s().p("AAlDUQhAgFgPgqIgFgEIgEgEIg3g1QgagXgfAQQgfAQgYgtQgJgqBBAUQhkhrhMh0IB5gjQAyBpCCBMIA/AyIALAGIAAAAIAAAAIANAFQAgAKArgJIAOgEIAHgBQBKgPBSALIACAAIAHABQhEAKAQAlQAOABAOADQAOACAPAIIgEABIgCAAQg7AQARArIgBAAIgEgBQgXgIgZgDIgBgBIgCAAQgQgCgPAAIgBAAIgBAAQgdAAgfAHIgCABIgBAAIgCAAIgEABIAEgBIACAAIABAAIACgBQAfgHAdAAIABAAIABAAQAPAAAQACIACAAIABABIgJAEIgLAGQgrAaAaAcIAAAAIgYAFQg5AMgqAAIgSgBgACWBVIAGgCIAAAAIACgBQAkgNApAAIAAAAIAAAAIAWAAIACABIgCgBIgWAAIAAAAIAAAAQgpAAgkANIgCABIAAAAIgGACgAAlAZIAAAAIAAAAgACyDEQAlgIAlABQArAAAsALgADXCEIAAAAg");
	this.shape_3.setTransform(33.9,22.1331);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wolf3, new cjs.Rectangle(-1,-0.1,76.1,44.5), null);


(lib.wolf2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AACjEQgnAvgEAWQgQBJgpAkQgxgEglAXQgmAYgjAwQgjAkAjA1QA6gRgCA0QAjhOAqAIQBKANA3gqIAlgcQAagNAZgPQBJgyBAg9QAxgngDgq");
	this.shape.setTransform(27.5847,25.2375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AkBDGQgjg0AjglQAjgwAmgXQAlgYAxAEQApgjAQhKQAEgWAngvIAhglQBHhMB8BVQArAmADAlQADApgxAoQhAA8hJAzQgZAPgaAMIglAdQg3AqhKgNQgqgJgjBPQACg1g6ARg");
	this.shape_1.setTransform(27.5847,21.5887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wolf2, new cjs.Rectangle(-1,-1.7,57.2,47.7), null);


(lib.wolf1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AkpAYQCuhMCJhsQAPgIAOgFQBBgZA2AiQA+gFA3AyQAlAqADArADHAEQAagZAeAVQgEASgKATQgQAfgtAUIAShGQABgHAAgHQgCg1g7geQAgAmgHAqQAAAAAAABQgEASgKATQgQAfgsAUIARhGQACgLgBgJQAbgeAdAgAD/gbQACANgCAOQAYAVgOAvQA4gmgCgpQABgMgBgLADdhaQAeAeAEAhQAsgjAUAcACChYQAEAEAEAFAk+C4ICsiPQBLhGBygLQAYgCAZAAQgPgVgdgQABrAAQgCgXgNgT");
	this.shape.setTransform(71.645,35.1703);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#666600").s().p("AhhAAQACgLgBgKQAbgeAdAhQgEASgKASQgQAfgsAUgAgFgCIABgOQAZgaAeAVQgEATgKASQgQAfgsAUgAAzgVQACgOgCgNQAsgjAUAcQABALgBAMQACApg4AmQAOgvgYgVgAAzgVIAAAAg");
	this.shape_1.setTransform(92.045,37.2778);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#663300").s().p("AkaAYQCthMCJhsQAPgIAOgFQBCgZA2AiQA9gFA4AyQAkAqAEArQgVgcgrAjQABANgCAOQgegVgaAZQgBg1g7geQAfAmgGAqIAAABQgegggbAeQgCgXgMgTQgPgVgdgQQAdAQAPAVQgaAAgYACQhxALhMBGIisCPQhDhQBZhQgAEOgbQgFghgdgeQAdAeAFAhgACZhPIgJgJIAJAJg");
	this.shape_2.setTransform(70.1693,35.1703);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2,1,1).p("AglkOQADACAEACQDFCHAjDSQAsBrhlBCQhHAsgNg7QgLg0AqgvQAVgojPhbQhVgvgjg+");
	this.shape_3.setTransform(23.9782,29.1566);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#663300").s().p("ABJD4QgLg0ArgwQAUgnjPhcQhVgvgjg+QgWgngCgtQgKhTBmgVIBtAUIAHAFQDFCGAjDSQAtBrhmBCQgeATgUAAQgaAAgIghg");
	this.shape_4.setTransform(22.7501,28.1316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wolf1, new cjs.Rectangle(0,0,104.6,57.3), null);


(lib.witch6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AD1kZQAdgKAbgGQCMgiASAkQAQAkhyBUQgBABgCABQgCACgDACQgeAVgiAWQgnAYgsAZQg0Adg9AdQgRAIgRAIQhEAfg+AZQg2AVgxAQQgvAPgqALQgeAHgZAEQhaAPgNgdQgRgkB1hUQAxgkA7gjAD1kZQANATAKAVQAIAQAGARQgIAHgJAGQgZAUgbATQgMAIgMAHQiKBZiyA3QgmAMgoALQAAg1gHgwQgBgCAAgBQgdjAiPh2QiNhaB8gEQHxgaCWDjgAhSC6IgSgNAAbHmQhfhJgGhRIgBgJ");
	this.shape.setTransform(46.1157,48.5914);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AFImOQALAGAKAGQgGgJgHgJAEIljQACAAABABQApAJAjAYQAUAOANAPQANARAEASAF/ikQAIgCAGgbQAFgcgEgMQgEgMgBgMQgCgWgGgWQgOgxgWgkACgkYQARAFALADQAHACAjALQAaAJAQAEQAqALAQAMQAOAJAOATQAIAJAPAUQABABABABQALAfACAkQABAZgNApQgQAygCANQgFAdgIBNQgJBMgDA9QACAtgVAuQgWAug4gJQg4gJgPgcQgQgdgygbQgsgZg9gbQgGgEgXA+QgXA9g7h6QgiAHABBBQg3g2AJhRQhJBPAFB8Qg1g5gShpAFGgoQAkgSABgwQACgxgjgUQgXgNgcAHQgbAHgPAWQgRAYAIAfQAHAdAYARQANAJAUAEQAWAFAMgHgAC1kyQgCAEgDAEQgGAKgKAIAh9g3QAHhSASgfQACgDACgDAhQBFQgDATgRAGQAAABgBAAQgFACgHAAQgFAAgGAAQgFAAgFgBQgPgCgPgFQgKgDgLgFQgWgKgMgPQgFgGgEgHQgGgTgBgIQgBgGABgGQAAgIACgJQAJguAvgFQACAAACgBQAGAAAGAAQAHAAAGACQAMACALAGQAKAGAIAIQADADAEAEAh9g2IAAgBAi5gQQAQgEAPADQABAAABABQAPAEAIAMAjVhcQAFgXAJgWAjnBBQgEACgEAEQghAZg3CJIgpBmQgZgvgGhJQADjKA1hxACphpQAEAVAFAMQAFAMBIBxQBJBxiJg7Qg9ASASg0ABAgcQgTALgUgBQgbAAgYgRQgYgSgIgaQgQg0AsgiQArggAxAVQAtAUgBA0QAAA0gqAYgAD+DgQgdgjgiARQgeAPglgQQgggJgJAhABEj3QAjAJA1AqQBOA+hKiS");
	this.shape_1.setTransform(48.6139,71.4169);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#82D8CB").s().p("AAAACIAAgIIAAAIIABAFIgBgFg");
	this.shape_2.setTransform(18.35,70.4375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#66CC00").s().p("AClFVQg4gJgQgcQgQgdgxgbQgrgZg9gbQhghJgHhRIAAgKQARgGADgTQgDATgRAGIgCABQgFACgGAAIgLAAIgLgBQgOgCgPgFIgWgIQgVgKgMgOQgGgGgDgHQgHgTgBgIIAAgMQAAgJACgJQAJguAvgFIAEgBIAGAHIAGgHQAHAAAHACQAMACALAGQAGhSASgfIAEgGQA/gZBFggIAigQQAiAJA1AqQBOA+hLiSIAcAIIArANQAZAJARAEQAqALAQAMQANAJAPATIAXAdIABACQAMAfABAkQABAZgMApQgQAzgCANQgFAdgJBMQgJBMgDA9QADAtgWAuQgSAngrAAIgQgCgAAECnIAAgBIAAgBQAHgYAVAAIAAAAIAAAAIAMACIABAAIABABIADABQAQAGAPAAIABAAIAAAAQAPAAAOgHIABAAQALgGALAAIAAAAIAAAAQAVAAATAWIABABIAAAAIABABIgBgBIAAAAIgBgBQgTgWgVAAIAAAAIAAAAQgLAAgLAGIgBAAQgOAHgPAAIAAAAIgBAAQgPAAgQgGIgDgBIgBgBIgBAAIgMgCIAAAAIAAAAQgVAAgHAYIAAABIAAABgAC1BBQApAAgshFIgCgEQhJhygFgMQgFgMgDgVQADAVAFAMQAFAMBJByIACAEQAsBFgpAAIgEAAQgWgCgqgSIgBAAQgQAEgKAAIgBAAIAAAAQgeAAAOgmQgOAmAeAAIAAAAIABAAQAKAAAQgEIABAAQAqASAWACIAEAAgAjqhPIADABQAOAEAIAMQgIgMgOgEIgDgBIAAAAIgNgBIAAAAIAAAAQgIAAgJACIgBAAIABAAQAJgCAIAAIAAAAIAAAAIANABIAAAAgAhtjjQgtAiARA0QAIAaAYASQAYARAbAAQAVABASgLQApgYABg0QAAg0gsgUQgTgIgTAAQgcAAgaATgAi6hnIAGAHIgGgHQgJgIgJgGQAJAGAJAIgADIjzQgbAHgQAWQgQAYAHAfQAHAdAYARQANAJAUAEQAWAFANgHQAjgSACgwQABgxgigUQgQgJgRAAQgJAAgJADgAi6hnIgSgNgAjMh0IAAgBg");
	this.shape_3.setTransform(56.5912,77.6169);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AGHEyQgEgEAAgGQAAgGAEgEQAEgEAGAAQAGAAAEAEQAEAEAAAGQAAAGgEAEQgEAEgGAAQgGAAgEgEgAByEyQgEgEAAgGQAAgGAEgEQAEgEAGAAQAGAAAEAEQAEAEAAAGQAAAGgEAEQgEAEgGAAQgGAAgEgEgAinBkIAAgDQgei/iOh2QiOhaB9gEQHxgaCVDjQANATALAVQAIAQAGARIgRANIg0AmIgYAPQiLBZixA4QgnAMgoALQABg2gIgwg");
	this.shape_4.setTransform(41.5614,30.9914);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EAE42A").s().p("Ah8BTQgcAAgYgRQgYgSgIgaQgQgzAsgiQAsggAxAVQAtAUgBA0QAAAzgqAYQgRAKgTAAIgDAAgAhqgPQgEAEAAAGQAAAFAEAEQAFAEAFAAQAGAAAFgEQAEgEAAgFQAAgGgEgEQgFgEgGAAQgFAAgFAEgACOA/QgUgEgNgJQgYgRgHgdQgIgeARgYQAPgWAbgHQAcgHAXANQAjAUgCAxQgBAvgkASQgHAEgLAAQgHAAgJgCgACqgPQgEAEAAAGQAAAFAEAEQAFAEAFAAQAGAAAFgEQAEgEAAgFQAAgGgEgEQgFgEgGAAQgFAAgFAEg");
	this.shape_5.setTransform(63.63,61.2381);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("Am4DNQgQglB1hVQAwgkA8gjIAAADQAIAwgBA2QAogLAngMQCxg4CLhYIAYgPIA0gnIARgNQgGgRgIgQQgLgVgNgTQAdgKAcgGQCMgiARAkQARAkhyBUIgDACIgGAEQgdAVgiAWQgnAYgsAYQg1Adg8AdIgiARQhEAfg/AZQg2AVgxAQQguAPgrALIg2ALQgeAFgWAAQgrAAgJgSg");
	this.shape_6.setTransform(47.9523,39.4503);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#4F0000").s().p("AlHDtQA3iIAhgaQAEgEAEgBQgEABgEAEQghAag3CIIgpBnQgZgvgGhJQADjKA1hyIA3gLQAqgKAvgQQAxgQA2gUIgEAGQgSAfgHBSQgLgGgMgDQgGgBgHAAIgMAAIgEAAQgvAGgJAuQgCAIAAAJIAAAMQABAHAGATQAEAIAFAGQAMAPAWAJIAVAJQAPAFAPACIAKABIALAAQAHAAAFgCIACAJQAGBRBfBIQgGgDgXA9QgXA+g7h6QgiAGABBCQg3g2AJhRQhJBPAFB8Qg1g5gShqgAkugCIABAEIgBgEIAAgJIAAAJgAjVhYQAFgWAJgXQgJAXgFAWgAitg8IAMAAIgGAHIgGgHgAF9ihIgXgdQgOgTgOgKQgQgLgqgLQgQgEgagJIgqgOIgcgHQAKgJAGgJIAFgIIgFAIQgGAJgKAJQBKCShOg/Qg1gqgjgIQA9geA0gdQAsgZAngYQAigVAegWIAFgEIADgCIANASIgVgMIAVAMQAWAkAOAxQAGAWACAWQABAMAEAMQAEAMgFAcQgGAbgIABIgCgBgAELldQApAJAjAYQAUAOANAPQANARAEASQgEgSgNgRQgNgPgUgOQgjgYgpgJIgDgBIADABg");
	this.shape_7.setTransform(48.6139,70.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.witch6, new cjs.Rectangle(-1,-1,94.2,114.2), null);


(lib.witch5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AB5heQBLATAWAXQAOAPAEAKQADAGAGAJQAEAIAAAIQAAADgBACQgCABgBACIgDAEQgBABgCAAQgCAAgCgCIgCgDIgGgDQgJgFgEgBAC8gbQAEAEAFAHQAGAGAEALQAAABABABQACAIAAANQAAASgEARQgCAHgFAFQgGAFgHABQgHgBAAgKQAAgCAAgBQAAgEACgKQACgLAAgIQAAgcgYgKACoBiQAAABgBABQgCAEgGAIACzBCQgGATgFANQgrAeAMgwQAGgMAAgTQAAgfgcgTIACgFQACgBABgGIABgIQAAgIgBgEQgDgIABgCQABgDAIAAQAHAAgSgnIACgCIACgFQAAgCABAAQACgGAAgBQAAgHgEgGQgEgEgGgBQgDgBgEgHQgEgIgFAAQgCAAgFAEQgFADgBACQgEADgBABQgDACAAAHIACASQAAAEgBAEQgCAFAAADIAAAFQgHgDgEgBIgUgIIgMgFQgGgDgHgFIgJgGQgBgCgCgBQgRgLgoARQgOAFgMALQgVAUgSAnQADgBACABQAQgCATAEIANADQAJABAIADQACABABABIAJADQAhALAVARQAEADADADQAAAGAPAQQACACADADQAEgjgBgkAhjhmIgGgJQgRgOAAgWQAAgSAKgMQAHgJAQgJQASgLAggWQAYgSAWgSQAXgTAVgJQAWgJARANQAQAMAAAWQAAAhgxAYQgYAKgJAJQAAAAgCAAQgBgBAAADQgBACgDAAIgHAFQgIAFgNAHAAohWIgBgIQgCgLgDgLQgHgggkADQgUACgcALQgWAJgUAVQgbAcgWA2ABHhKIAAANQAAAMACANQABAFgBANQgBABAAACQAAABAAABQAAAJADAKQAEAMAEAAQAEAAAEgDQAEgDACAAQAMgCABgBIAFgKAAYgeQgXgIgSgIIgigOQgQgIgNgSAAsAwQgMAPgaACQgdABgngMQgngNgYgTQgXgSAAgYQAIgBAJgEQAFgBAHgBAAsAwQAGAHAFAIQAmA9gOBAQgOA/g6AcQghASgkAAQgbAAgcgJQhDgWgmg9Qglg8AOg/QAOhAA5gcQANgHANgDABIgPQgUgDAAgDQgDgBgCgBQgMgDgLgEAAYAVQACgZgCga");
	this.shape.setTransform(24.9578,29.6866);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#666666").s().p("AghCWQhDgWgmg8Qglg9AOg+QAOhAA5gcQAMgIANgDQABAaAWARQAZATAmANQAmAMAegBQAagCAMgPQAGAHAFAIQAmA9gOA/QgOA/g6AcQghASglAAQgZAAgcgJg");
	this.shape_1.setTransform(16.6213,43.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("Ag0BZQgngNgYgTQgXgSAAgZQAIgBAJgEIAMgCIAFAAQAQgCATAEIANADQAJABAIADIADACIAJADQAgALAWASIAHAGQAAAGAPAQIAFAFQgMAPgaACIgFABQgbAAgkgMgABVApQgDgLAAgJIAAgCIABgDIAAgRQgCgNAAgMIAAgNIAAgFIACgIIABgIIgCgSQAAgHADgCIAFgEQABgCAFgDIAHgEQAFAAAEAIQAEAHADABQAGABAEAEQAEAGAAAHIgCAHIgBACIgCAFIgCACQASAngHAAQgIAAgBADQgBACADAHQABAEAAAIIgBAIQgBAGgCABIgCAFIgFALIgNADQgCAAgEADQgEADgEAAQgEAAgEgMg");
	this.shape_2.setTransform(23.9603,26.1538);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#616161").s().p("ABaBcQgPgQAAgGQACgagCgaIAXAHQABAlgEAjIgFgFgAgwg1QAUgVAWgJQAbgLAUgCQAlgDAHAgIAFAWIABAIIgMgFQgGgDgHgFIgJgGIgDgDQgSgLgnARQgOAFgMALQgVAUgSAmIgMACQgJAEgIABQAWg1Abgcg");
	this.shape_3.setTransform(19.8688,24.7623);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#663366").s().p("AA8CHIgFgCIgXgHIgogQIgjgOQgPgIgNgSQAMgMAOgFQAngQARAKIAEADIAIAHQAHAFAHACIAMAFIATAJIAMADIAAAOQAAAMACAMIgBASIAAADQgVgDAAgCgAhhAsQgRgOAAgVQAAgSALgMQAHgIAQgJQASgLAfgWIAuglQAXgSAWgJQAVgJARAMQARANAAAVQAAAhgyAYQgYALgIAIIgCAAQgBAAAAAAQAAAAAAAAQAAAAAAABQgBAAAAABQAAABAAAAQAAABgBAAQgBAAAAAAQgBABgBAAIgHAFIgUAMIABAKQgUACgbAMQgXAIgTAVg");
	this.shape_4.setTransform(24.125,14.0366);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#66CC00").s().p("AgsBJQAGgNAAgTQAAgfgcgSIACgFQACgBABgGIABgIQAAgIgBgFQgDgHABgDQABgDAIAAQAHAAgSgnIACgCIACgFIABgCQBKATAWAYQAOAPAEAKIAJAPQAEAIAAAJIgBADIgDAEIgDADIgDACIgEgDIgCgCIgGgEQgJgDgEgBIgGAAIgBgDQgEgLgGgHIgJgKIAJAKQAGAHAEALIABADQACAGAAANQAAASgEARQgCAIgFAFQgGAFgHAAQgGAAAAgLIAAgCIACgPQABgLAAgHQAAgcgXgKQAXAKAAAcQAAAHgBALIgCAPIAAACIgLAhQgRAMgIAAQgNAAAHgeg");
	this.shape_5.setTransform(43.175,30.4019);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.witch5, new cjs.Rectangle(-1,-1,51.9,61.4), null);


(lib.witch4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAWmVIAGgMACkl8QAPBZhRBYQhRgxgIh+IANgbIBGAvIBIgWQBbAwgMBxQgcBmghB1IAhBQQgwAXgwANIgDhYQA1gRANgLACkl8IA3i9IhggwIhfDIABVlgIgVAlABelhIAOAnAi1BXIAnhRQgUjgAsiLQAhhXBxAbAB0AcIgBgXIhQgCIgJAmIgUBXIgGAaIB4AHIgBgtAiOAGQBnAfBBAEAAGCAQhbgChggnADXBQIDOIAQhtAfhtgnQjHBEivhFQiLArhugpIDvny");
	this.shape.setTransform(42.05,61.8126);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("Ag7BIIAGgaIAUhWIAJgmIBPACIABAXIADBXIABAtg");
	this.shape_1.setTransform(48.025,70.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AjFAXIAmhPQBnAeBCAFIgTBVQhcgChggngABkgjQA0gRANgMIAhBQQgvAYgxAMg");
	this.shape_2.setTransform(43.675,68.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#66CC00").s().p("AhoAgIANgbIAGgKIBejJIBgAwIg3C9IhHAVIhGgvIBGAvIBHgVQAPBYhQBYQhRgxgIh+gAgFBgIgOgngAgxBfIAVglg");
	this.shape_3.setTransform(53.425,20.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#663366").s().p("AiqHmQiMArhugpIDvnxQBgAmBbACIgGAaIB4AHIgBgtQAwgNAwgWIDNH/QhtAfhtgnQhiAihdAAQhdAAhYgjgAiOhaQgVjhAsiLQAihXBxAbIgGAMIgNAbQAIB+BRAxQBRhYgPhZQBbAwgMBxIg9DbQgNAMg1ARIgBgXIhQgCIgJAmQhCgEhmgfg");
	this.shape_4.setTransform(42.05,71.5179);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(2.5,1,1).p("ADnl9QgFgTgDgTIAdACABrizIB8jKIAVgkIBZhZIlngmIAcAkIA8BMICZANQgFgXgEgYAAUmLIBXDYIEKKUQBYhnCyCnQAOgNACgVQAGhJiKixQjTkPhRlzAAKn8QiJG4lNEoQj6DgBIBAQD3ihBnB0IGLqK");
	this.shape_5.setTransform(35.9081,67.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AF1HhIkKqUIhXjYIBXDYImLKJQhnhzj3CgQhIg/D6jgQFNkoCJm3IA8BLICZANIgJgvIAJAvIiZgNIg8hLIgcglIFnAnIhZBYIgdgCIAIAmIh8DKIB8jKQBRFzDTEPQCKCxgGBJQgCAVgOANQiyiohYBogABrizgADfmjIAdACIgVAkIgIgmgADfmjg");
	this.shape_6.setTransform(35.9081,67.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.witch4, new cjs.Rectangle(-30.8,-1.2,133.5,126.10000000000001), null);


(lib.witch3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AECjfIAji3IAAkPIA/gpIgXE4IgiC0AECjfQACgBACAAIAcgCQAFAAAEAAQAFAAACAAQAHABAIAFQAIAFADADQACAEAAAJQAAAOgQAGQgFACgKABQgGABgIABAA8hgIlQBQIhjg8IBpgmIFUgtQgPgqAygBQAEAAAEAAQAggHAMAOQAMANgKAjQAfArgmAAIAWAhQgCALgFAIQgMAWgdgFQgLABgKAAQhBgDAUg7gAFWiDQACgCABgBQALgIAAgBQAEgEAAgJQAAgHgBgBQgBgCgHgCQgFgCgCgBQgEgBgGABIgiAAQgFAAACgBQgFACgEABIABgFQgBAAgBAAQgWABgRABAEQhSQABABACABIABAAQACAAADABQAQAEATAAQANAAAFgBQACAAARgEIAPgFQACgCADgGQADgFAAgDQAAgJgHgEQgBgBgagQAEkh7QAIABANAAIALAAQACgBAFgDQAFgCAEgCQABgBABAAACgjLQA3gMATgDQAGgBASgEAEgipQgEACgCAAQgBABgCABQgCABgCACQgIAFAAAKQAAAFACACQABACACAEQAAABABAAQACAEAEADIAAAAQABABABAAQACAAACABQADAAAEABIgOAHIACgJAEWh0IgDAAQgRAHAAAKQAAALAOAGABGifIgZAmIAPAZADig4QgIABgGABIgVADQgCAAgWgBADig4IAWh0QgUABgLAAACiEaIAdAIIAvANIAAArIgeF1IgoiHIguBnIAAhrIgnBxIgMh3IgzCKIAAifIhjBcICzlQIAcgkIAiAJIBAlSACiGBIgsBvAC9GiIgYBnAB3GBIgzCGADuFaIiKglADIElIBIl3");
	this.shape.setTransform(37.55,71.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC9900").s().p("ABZBGIguBmIAAhqIgnBwIgLh3IgzCKIAAifIhkBdICzlPICKAlIgeF0gABWAHIAYhmgAgKAEIAyiEgAAngSIAshug");
	this.shape_1.setTransform(45.425,123.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#383800").s().p("AhEAAIAcgkIAiAJIAcAIIAvAOIAAAqg");
	this.shape_2.setTransform(54.45,102.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AARBUIgUABQhBgDATg7IgOgYIAZgmQgQgqAzgBIAGAAQAhgHALAOQANANgKAjQAeAqglAAIAVAhQgCALgEAIQgKASgVAAIgKgBg");
	this.shape_3.setTransform(48.45,59.9268);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#663366").s().p("AjeAMIBpgmIFUgsIgaAlIAPAaIlPBOg");
	this.shape_4.setTransform(22.275,63.075);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#66CC00").s().p("AhgBXQAFgIACgLIgWgiQAmABgfgqQAKgjgMgOIADgHQA3gNATgCIAYgGIAEAAIAbgCIAJAAIAHAAQAHABAIAEQAIAGADADQACAEAAAJQAAAOgQAGQgFACgKABIgOABIgCAAIgmADIgRABIgEAAIgBAAIgBAAIgFAAIgDAAIADAAIAFAAIABAAIABAAIAEAAIARgBIgWBzIgOACIgVACIgYAAgAARA8IgFgBIgBAAIgDgCQgNgGAAgLQAAgKAQgHIADAAIACgJIgBgBIAAAAIACABIAEAAIAHABIAVABIALAAIAHgDIAJgFIACgBIAbARQAHAEAAAKIgDAIQgDAGgCABIgPAGIgTAEIgSABQgTAAgQgEgAAOAXIAOgIgAAxAQIgVgBIgHgBIgEAAIgCgBIAAAAQgEgDgCgEIgBgBIgDgFQgCgCAAgFQAAgKAIgFIAEgDIADgCIAGgCIAJgDQgBAAAAAAQAAAAABAAQAAAAABAAQABABABAAIAiAAQAGgBAEABIAHACQAHACABADIABAHQAAAKgEAEIgLAIIgDACIgCABIgJAFIgHADg");
	this.shape_5.setTransform(63.925,57.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#666600").s().p("AhDH3IgdgIIBAlSIAWh0IAmgDIACAAIgBAGIgGACIgDACIgEACQgIAGAAAKQAAAEACADIADAGIAAABQACAEAFACIAAABIAAAAIABABIgCAIIgDAAQgRAHAAALQAAAKAOAHIhHF3gAAhjBIAAkOIBAgqIgXE4IgiC0IgJAAIgcACIgDABg");
	this.shape_6.setTransform(63.45,50.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.witch3, new cjs.Rectangle(-1,-1,77.1,145.8), null);


(lib.witch2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AimgeIAsh6IBeAAIgcB6AimgeQA3AqA3gqQA4ASAWAuQC5AcgFAoQgMAkhNAJQhSANhMgNIg3hPIgnBPIg/AAg");
	this.shape.setTransform(20.2566,3.0875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("AhEAzIAth6IBcAAIgcB6QgbAVgbAAQgbAAgcgVg");
	this.shape_1.setTransform(10.45,-5.0535);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("AgtBVIg3hPIgnBPIg/AAIAkiwQA3ArA3grQA4ARAWAvQC5AcgFAnQgMAlhNAIQgpAHgoAAQgnAAgmgHg");
	this.shape_2.setTransform(20.2566,9.2125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.witch2, new cjs.Rectangle(-1.2,-13.5,43,33.2), null);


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


(lib.vamp6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ACTBJQAHAFAGAKQAEAGAHALQAIALAQAHQAJAFATAHQAgAOAIAEQAZAJAEAAQATAEAEgLQAJgVglgLQgrgNgDgMQAKgBA6ARQAzAKgHgcQgDgOgPgEQgUgDgIgCQgxgLAAgKIAAgBQAGgGAXAEQAhAGABAAQAFAAAKABQAJgBAGgDQAGgEADgHQADgIgEgHQgFgHgXgCQgZgBgHgCQgVgDgLgCQgKgCgCgDQgBgCAFgHQAFgIAMgNQADgEAIgEQAKgFACgDQAJgKgDgKQgEgLgKADQgGACgIAFQgKAHgBAAQgHAEgUAHQgQAGgJAHQgMAJgQAEQgDACgaAGIAAAAQgFABgogMABGA1QBIARAFADQgEBUhQAuACAgqQAkAPgHAQACAgqQhjByAiCDQkQjEgpghQgogjgWgXQgVgXgSgYQgSgZATgcQASgbAaAOQBNAqBZAkQAiANAtAQQANAFAaAJQAWAICAAag");
	this.shape.setTransform(0.8309,2.3139);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AiFgaQgogjgWgXQgVgXgSgYQgTgZATgcQATgbAZAOQBNAqBZAkQAhANAtAQIAnAOQAWAICBAaQhjByAiCDQkPjEgpghg");
	this.shape_1.setTransform(-10.8334,2.3139);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AAWh6QAkAPgHAQIAAAAQgFABgogMIgpBMQBHARAFADQgEBThPAuQgjiDBjhyg");
	this.shape_2.setTransform(11.4434,10.325);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E5CCB5").s().p("ABMB0IgcgJIgogSQgTgHgJgFQgQgHgIgLIgKgRQgHgKgGgFQgFgDhJgRIAqhLQApAMAEgBIABAAIAdgIQAQgEALgJQAJgHAQgGIAagLIAMgHQAHgFAGgCQALgDADALQAEAKgJAKQgDADgJAFQgJAEgCAEQgMANgFAIQgFAIABACQABADALACIAgAFQAHACAZABQAWACAFAHQAEAHgDAIQgCAGgHAEQgFADgJABIgQgBIghgGQgYgDgFAFIAAABQAAAKAwALIAcAFQAQAEADAOQAGAcgzgKQg5gRgKABQADAMArANQAlALgJAVQgDAIgMAAIgJgBg");
	this.shape_3.setTransform(22.3643,6.9111);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-36.5,-19.2,74.7,43.099999999999994);


(lib.vamp5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AlnAYQhAjaB6h9QB5h+C/A8QC5hKBMBTQBLBTAaBlQAeCPhHB0QAFghABgiQAAg/gcg/QgXhShLgzQhMg0hSCHQiNhzhdB4Qg9BHBZCYQgcAPgwhCQgBgBgCgDQgegdgqAFQguAGgKAsIAAABQgGAgAMAYQABACACACQAMAWAbANQAHADAHACQAaAKAWABQACAAACAAQAjAAAFgcACVhyQARggAbgIQAbgIAWAIABOgfQAhAkAJALQAJALAJANQAIANgKAJQgLAJggALACwhLQggAbAIAcQAEAMAFAGQAQASAkgJQAegHAUgUQAZgbgIgeQgJgggmAGQgeAGgbAWgAk2AUQAQgEAOADQARAEAIANAgHhaQg2gngeAEQgeAEgNANAgSgxQAlASgBAdQAAALgEAHQgLAXgjAAQggAAgYgOQgfgTAAgeQAAghAngEQAegDAgAPgACtExQhPAlg2gGQgOgBgMgDQgwgKgZgmQgUgvAcgkAAoC1Qg+AIgUAIQgFACgEACIABABIAyBOgAjuC2QAAAEABAGQACAdgSAUQgQASgDgEQg0gogaiDAj5CHQABACACADIAAABQAAABABABIABACQACAIACAIQAAADACASQASAfAoA3QAoA4BhA3QBfA3BngRQBmgRAniCQAmiCgChJADfB8QALADAEANQADANgHAHQgFAGgQABQgDAAgEAAQgGAAgIAAQggACgbADQg3AEgmAFAAQFBIAegwQATgdAWARQAPgTAaAIIAtA3ABqEuQAAgXgTgSAC8EqQgHAEgIADAC8EqIgDgmIAchdAC5EEIg0hYADjE0QgTgTgUAJ");
	this.shape.setTransform(38.2176,42.1123);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("Ag1ArQgOgBgLgCIACgLIAdgvQATgeAWASQASARABAWQgBgWgSgRQAOgTAaAIIAtA2QhDAfgwAAIgRgBg");
	this.shape_1.setTransform(47.6,71.355);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AiDgUIAIgFQAVgIA+gIIgpBigAA0gyIA7gGIAPABIAGAAIgcBcg");
	this.shape_2.setTransform(46.3,64.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFF99").s().p("AgDACQADgCAEgCIgHAFg");
	this.shape_3.setTransform(33.475,62.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("Ah3AgQgUguAcgkIABABIAyBNIAphiQAlgFA3gEIA0BXIADAmIgPAHIgtg2QgagIgPASQgWgQgSAcIgeAwIgCALQgxgKgZgmg");
	this.shape_4.setTransform(44.2333,67.325);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EAE42A").s().p("AipA6QgfgTAAggQAAggAngEQAegCAgAOQAmASgBAdQAAAMgEAHQgLAWgkABQggAAgYgOgAh6ASQgFABgCAFQgDAEABAGQACAEAEADQAEADAGgBQAFgCACgEQADgFgCgFQgBgFgEgDQgDgBgDAAIgEAAgABQAdQgFgGgEgLQgIgbAggbQAbgXAegFQAmgGAJAfQAIAfgZAZQgUAUgeAIQgMADgJAAQgUAAgLgNgAB1gKQgDADAAAGQAAAEADAEQAEADAFAAQAGAAADgDQAEgEAAgEQAAgGgEgDQgDgEgGAAQgFAAgEAEg");
	this.shape_5.setTransform(46.3313,38.852);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E5CCB5").s().p("AgfEyQhhg3gog4Qgog3gSgfIgCgVIgEgQIgBgKQAjAAAFgcQgFAcgjAAIgEAAQgWgBgagKIgOgFQgbgNgMgWIgDgEQgMgXAGggIAAgBQAKgtAugGQAqgFAeAdIADAFQAwBCAcgPQhZiZA9hHQBdh4CNBzQBSiHBMA0QBLAzAXBSQAcA/AAA/QgBAjgFAhQACBIgmCCQgnCChmARQgYAEgYAAQhOAAhIgqgACRBjQg3AEgmAFQg+AIgUAIQgFACgEACQgcAkAUAvQAZAmAwAKQAMADAOABQA2AGBPglIAPgHIgDgmIAchdQAQgBAFgGQAFgFAAgHIgBgIQgEgNgLgDQALADAEANIABAIQAAAHgFAFQgFAGgQABIgHAAIgOAAIg7AFgADvDrIgBgBIgBgBIAAAAIAAgBQgMgKgMAAIAAAAIAAAAQgGAAgFACIgBAAIgBABIABgBIABAAQAFgCAGAAIAAAAIAAAAQAMAAAMAKIAAABIAAAAIABABIABABgACUgKQgLAJggAKQAggKALgJQAGgFAAgHQAAgFgEgFQgJgNgJgLIgqgwIAqAwQAJALAJANQAEAFAAAFQAAAHgGAFgAhEiGQgnAEAAAhQAAAfAfATQAYAOAgAAQAjAAALgXQAEgHAAgMQABgdglgSQgbgNgaAAIgJABgAkMg1QARAEAIANQgIgNgRgEIAAAAIgMgBIAAAAIgBAAIgOABIgDABIADgBIAOgBIABAAIAAAAIAMABIAAAAgAD1iwQgeAGgbAWQggAbAIAcQAEAMAFAGQAQATAkgJQAegIAUgUQAZgbgIgeQgIgbgbAAIgMABgAAEijIgFgFQgpgbgagDIgCAAIAAAAIgDAAIAAAAIgFAAIgBAAQgeAEgNANQANgNAegEIABAAIAFAAIAAAAIADAAIAAAAIACAAQAaADApAbIAFAFIAAAAgADNjjQgbAIgRAgQARggAbgIQAbgIAWAIQgLgEgMAAQgMAAgOAEg");
	this.shape_6.setTransform(37.0143,49.4396);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AkQFRQg0gogaiCQAMAVAbANIAOAGQAaAJAWABIADAGIAAAAIABACIABADIAEAQIACAUIABALQACAcgSAUQgNAPgEAAIgCgBgAFSBRQAAg/gcg+QgXhShLgzQhMgzhSCHQiNh0hdB5Qg9BGBZCYQgcAQgwhCIgDgFQgegdgqAFQguAFgKAuIAAAAQhAjZB6h+QB5h9C/A7QC5hKBMBUQBLBTAaBkQAeCOhHB2QAFgiABgjgAgsBbQgEgDgCgEQgBgGADgEQACgFAFgBQAFgBAFACQAEADABAFQACAFgDAFQgCAEgFACIgDAAQgEAAgDgCgADGA5QgDgEAAgFQAAgGADgDQAEgEAFAAQAGAAADAEQAEADAAAGQAAAFgEAEQgDADgGAAQgFAAgEgDg");
	this.shape_7.setTransform(38.2176,33.8556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.vamp5, new cjs.Rectangle(-1.2,-1.2,78.9,86.7), null);


(lib.vamp4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AhkgMQBmAtBjgi");
	this.shape.setTransform(10.9503,42.2858,0.8208,0.8208);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("ABfDfQAakXgbifQgygPiEASQADBxgVE2");
	this.shape_1.setTransform(11.462,23.8548,0.8208,0.8208);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhqDMQAVk3gDhxQCEgRAyAOQAbCfgaEXQgrAPgrAAQg4AAg7gag");
	this.shape_2.setTransform(11.462,24.4645,0.8208,0.8208);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.vamp4, new cjs.Rectangle(1.4,4.3,20.200000000000003,40.1), null);


(lib.vamp3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AifhWQgRAUgNAWQgSAhADAtQAAAGABAPQAAAOADAFQAEAIAxADQAJAAAHACQC4gDAQgCQAJAAAJgBQC4AMhmg+Qhng8hiARIgPg+Qg8Abg0gng");
	this.shape.setTransform(20.1741,14.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AiTBWQgxgEgEgJQgDgEAAgOIgBgVQgDgtASghQANgWARgUQA0AnA8gbIAPA+QBigRBnA8QBmA+i4gMIgSABIjIAFIgQgBg");
	this.shape_1.setTransform(20.1741,14.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.vamp3, new cjs.Rectangle(-1.6,5,43.6,19.8), null);


(lib.vamp2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AApDHIA7lgQgchNhIAEQhLgTgYBCIAAFbQAeBsBuhNg");
	this.shape.setTransform(6.7516,11.1639,0.7188,0.7188);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhjCoIAAlbQAYhCBLATQBIgEAbBNIg6FgQgtAgggAAQgtAAgSg/g");
	this.shape_1.setTransform(6.7516,11.1639,0.7188,0.7188);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.vamp2, new cjs.Rectangle(-1.6,-6.7,16.8,35.7), null);


(lib.vamp1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AF5o2QAMAKALAMQAGAGAFAHQgDgzgCgzAhrppQg/gphegDQFuiMGUA2Qg/AyglBAQgSAggLAjADTp0IgigCQB9ACBLA+AE1BHIAtmTIg6iQAEXoBIgqAxIgxAAIgugdIgVAnIgmgUIiYhPQAIgJAIgJQgXgbgfgTAFHnwIgfAUQgIgSgJgTQgbg1gpg+IhFCHAGboTQAaAfgGAvIAACmAGQogIhJAwAFiA2IAumNIhJiZAE1BHQAXgHAWgKQARgHAQgIADtnQIA7DiIhBDoIhjjjIA4jnAg+AnIABBeIDjA1IDggoIgDhrIAslGQAPCgAZCZQA8F9BvFVQiiiKioBtQjAhDhpBsQhHiWkGBpQi6hdiJCNQF1r9CEntQAQg/ANg7Ag1o7QBGhHB0ANQAXgCAVABAg+AnIgvoPQARglAXgcABEBUQAgAGAfADIg+lhIA0jCABEBUIg2lYIBFjWABEBUQhBgOhBgfACDBdQBaAGBYgc");
	this.shape.setTransform(64.225,76.2634);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhQEvIg9lhIAzjCIAVgnIAuAdIg4DnIBiDiIBBjnIg7jiIAqgxIASAlIA5CQIgtGTQhHAXhIAAIgigBg");
	this.shape_1.setTransform(85.4,55.2612);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AjhAUIAAhcQBCAfBAANQAgAHAfACQBZAHBYgcQAXgHAWgKIAhgPIADBqIjgAng");
	this.shape_2.setTransform(80.6,87.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A80000").s().p("AiKFgIg2lZIBFjVIAmAUIg0DBIA+FiQgfgDgggGgACThAIg6iQIAfgUIBJCZIguGNQgWAKgXAHgAhKAiIA4jmIgugdIBEiHQApA+AbA1IgqAxIgwAAIAwAAIA7DhIhBDog");
	this.shape_3.setTransform(84.925,49.475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AiInvQAQg/ANg7Qg/gphegDQFuiMGUA2Qg/AyglBAQgSAggLAjQhLg+h9gCIAiACIhFCHIgVAnIgmgUIiYhPIAQgSQgXgbgfgTQAfATAXAbIgQASICYBPIhFDWIA2FYQhBgOhBgfIgvoPQARglAXgcQgXAcgRAlIAvIPIABBeIDjA1IDggoIgDhrIAslGQAPCgAZCZQA8F9BvFVQiiiKioBtQjAhDhpBsQhHiWkGBpQi6hdiJCNQF1r9CEntgAg1o7IACgBQA7g7BaAAIABAAIAAAAQAQAAASACIACAAIAGgBIAHAAIALAAIABAAIAAAAIAJAAIAIAAIgIAAIgJAAIAAAAIgBAAIgLAAIgHAAIgGABIgCAAQgSgCgQAAIAAAAIgBAAQhaAAg7A7IgCABgAGQlXIhJiZIBJgwIALANIgLgNIhJAwIgfAUIgRglQgbg1gpg+IgigCQB9ACBLA+QAMAKALAMQgLgMgMgKQALgjASggIAFBmQAaAfgGAvIAACmIgsFGIghAPgABTnagAhFopgACxp2IAAAAg");
	this.shape_4.setTransform(64.225,76.2634);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.vamp1, new cjs.Rectangle(-1,-1,130.5,154.6), null);


(lib.Tween19copy3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// clothes
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgtDIQgjgEgJgbQgDgKgCgwQgDhNAIhWQADgkAHgxQAEgbAKgJQAIgHAdgIQAjgLARgBQAggCARASQASATADAzQACAbAAAwQAEBughBmQgHAUgLAFQgIAEgYgBIgWAAQgaAAgOgBg");
	this.shape.setTransform(2.1,-15.8,1,1,0,0,0,2.1,-15.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.6,-20.1,19.2,40.3);


(lib.troll7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#715B76").ss(2.5,1,1).p("AAQg6QAKA9grA3");
	this.shape.setTransform(68.4851,74.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AEyhfIBqABQgRgzAggwQg1gwAPg6QgrgZgGgoIhoB3QASATAPAbQABABABACQAHANAFAOQAJATAHAXQAAAEABADQADAKACALQABABAAADQAHAgAFAlQACAugJApQAVACATAGQAUAFATAJQAIAEAGAFIgRhuIhMBPAGUBcQA4ArglBxQglB1hVA1QhUA1h+gLQh+gLg1glQg1gnhCh/QghhmgChrQAAgEAAgDIiCAkQADg2grglQAng8geg0QAjgkgFgnIDICFQgfAqAdAvIhDAUAjMiZQAqg+BWgnQCyhUBjBAIBpiOQArhSAoBEQgBAogwAaACiivQABAOgIAKQgIAKgMAAQgMAAgJgKQgJgKAAgOQAAgOAIgJQAIgKAMAAQAMAAAJAKQAIAJAAAOgAAKhlQAFhAA6AqQA7ApAWAxQAMAtgqALQgjAfgsgSQgzADAGgqQAEgkAGg+gAjMiZIiWh2Qg+hEgVBMQAMAmA0ANAguiAQAAAOgIAKQgIAJgMAAQgMAAgJgJQgJgKAAgOQAAgOAIgKQAIgKAMAAQAMAAAJAKQAJAKAAAOgAijh5IgpggAg/DJQATARALAZAhtCvQAbAJATARQANgOARgMIAAhwIBcA5AD+A8QAdgCAcADACqBMQAsgNAogDIgmgvgAghCvQAYgSAdgRQAUgLATgJQA7gdA0gP");
	this.shape_1.setTransform(43.7701,46.1887);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFCC").s().p("AjagOIBdA3IgnAVQgeARgYASgADNAFQgSgIgUgGQgUgFgVgCIBMhQIARBtQgGgEgIgEgAAfhBIAmAwQgoADgqAMg");
	this.shape_2.setTransform(62.25,54);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#715B76").s().p("AgfBVQg1ADAHgrQAFgkAFg9QAGhAA6AqQA5ApAWAwQANAugrALQgWAUgZAAQgOAAgQgHg");
	this.shape_3.setTransform(51.5312,41.2822);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#0F1210").s().p("Ah8AvQgJgKAAgOQAAgOAIgJQAIgJAMAAQAMAAAJAJQAJAJAAAOQAAAOgIAKQgIAKgMAAQgMAAgJgKgABVABQgJgJAAgOQAAgOAIgKQAIgKAMAAQAMAAAJAKQAIAKAAAOQABAOgIAJQgIAJgMAAQgMAAgJgJg");
	this.shape_4.setTransform(46.6553,30.925);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#9C7DA3").s().p("ABbHMQh+gLg1glQg1gnhCh/QghhmgChrIAAgHIBDgUQgdgvAfgqIjIiFQg0gNgMgmQAVhMA+BEICWB2QAqg+BWgnQCyhUBjBAIBpiOQArhSAoBEQgBAogwAaIhoB3QASATAPAbIACADQAHANAFAOQAJATAHAXIABAHIAFAVIABAEQAHAgAFAlQACAugJApQAVACATAGQAUAFATAJQAIAEAGAFQA4ArglBxQglB1hVA1QhGAshjAAQgUAAgVgCgADlFZQAkguAAgxQAAgLgCgLQACALAAALQAAAxgkAugAghDzQgLgZgTgRQANgOARgMQgRAMgNAOQgTgRgbgJQAbAJATARQATARALAZgAghCvQAYgSAdgRIAngUIhcg5gACqBMQg0APg7AdQA7gdA0gPQAsgNAogDIACAAIAXgBIABAAIAAAAIAeACIABAAIgBAAIgegCIAAAAIgBAAIgXABIgCAAIgmgvIguA/IAAAAgAB8AXQAqgLgMgtQgWgxg7gpQg6gqgFBAQgGA+gEAkQgGAqAzgDQAsASAjgfgAhgiYQgIAKAAAOQAAAOAJAKQAJAJAMAAQAMAAAIgJQAIgKAAgOQAAgOgJgKQgJgKgMAAQgMAAgIAKgAijh5IgpgggABxjGQgIAJAAAOQAAAOAJAKQAJAKAMAAQAMAAAIgKQAIgKgBgOQAAgOgIgJQgJgKgMAAQgMAAgIAKgAg/DJIAAAAg");
	this.shape_5.setTransform(43.7701,46.1887);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#938DA3").s().p("AmjB7QAng8geg0QAjgigFgoIDICFQgfApAdAxIhDATIiCAlQADg3grgmgAErA1IgBgEIgFgUIgBgHQgHgWgJgUQgFgOgHgMIgCgEQgPgagSgUIBoh3QAGAoArAZQgPA7A1AvQggAvARAzg");
	this.shape_6.setTransform(44.475,31.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.troll7, new cjs.Rectangle(-1.2,-1.2,90,94.8), null);


(lib.troll6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ADeBnQg5AEhOAiQhuAuhzhpQgYAUgdgUQAQhWghhcQgghdAyA4QAyA4BDBaQAIAdgbAQQBNAuBDgVQBHgWAig4");
	this.shape.setTransform(-6.302,-0.5241);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9C7DA3").s().p("AiKBSQgYAUgdgUQAQhWghhcQgghdAyA4QAyA4BDBaQAIAdgbAQQBNAuBDgVQBHgWAig4IBBBiQg5AEhOAiQgiAOgjAAQhMAAhQhJg");
	this.shape_1.setTransform(-6.302,-0.5241);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.troll6, new cjs.Rectangle(-29.7,-17.2,46.8,33.4), null);


(lib.troll5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AgtgBQAjAHAMAVAgSgaQAmADAaAd");
	this.shape.setTransform(29.9375,-0.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AiwAWQBwALAxAKQBQATA7gSQAXgHATgNQABgBABgBQAYgSgogjQgpgjhWAZIhxAV");
	this.shape_1.setTransform(17.7297,-2.1563);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#9C7DA3").s().p("AgPArQgwgKhxgLQgIgkAmgRQAngRAUAcIBwgVQBWgZApAjQApAjgYASQgagcgogDQAoADAaAcIgCACQgUANgXAHQgNgVgjgIQAjAIANAVQgcAJgiAAQgkAAgpgKgACpAWIAAAAg");
	this.shape_2.setTransform(17.654,-2.1563);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.troll5, new cjs.Rectangle(-1.2,-8.6,37.900000000000006,13), null);


(lib.troll4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABHhuQiEBBhGBZQgtBaBkggQC0hHAqhO");
	this.shape.setTransform(-0.459,1.4657);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9C7DA3").s().p("AiEAsQBGhZCFhBQBVgDgKBCQgqBPi0BGQgbAJgQAAQguAAAhhDg");
	this.shape_1.setTransform(-0.4055,1.4553);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.troll4, new cjs.Rectangle(-16.3,-10.8,31.700000000000003,24.6), null);


(lib.troll3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AjABCQAGABAHABQA/AJA2AMQB2A9AJACQA8APAogYQAngagPhJQgPhJhBgcQgzgVihhMQgEgBgEgC");
	this.shape.setTransform(26.4965,21.0378);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9C7DA3").s().p("ABnCdQgJgCh2g8Qg2gNg/gIIgNgCQg+gNgLg7QgNhAAsg5QAsg4A/AVIAQAFIAIADQChBLAzAWQBBAbAPBJQAPBKgnAZQgZAPggAAQgUAAgXgGg");
	this.shape_1.setTransform(22.682,20.4908);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.troll3, new cjs.Rectangle(-0.4,4.1,47.5,34), null);


(lib.troll2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AjqDHQDCgnDiA8QE7BTgpkCQgIhrhghFQiNhji/gIQjSgMitBqQhyBGAKCCQAkC3DBgog");
	this.shape.setTransform(63.8673,23.9833);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9C7DA3").s().p("AC6DcQjig8jCAnQjBAogki3QgKiCByhGQCthqDSAMQC/AICNBjQBgBFAIBrQAfDDisAAQg4AAhNgUg");
	this.shape_1.setTransform(63.8673,23.9833);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.troll2, new cjs.Rectangle(16.2,-1.2,95.39999999999999,50.5), null);


(lib.troll1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AiTjuQBSgSBfAqQBKAoAlBhQACAJADAJQAMAzgBAoAicijQBuApgBBxQAAAqgKAlQgTA+gxAtQg8A6BpghQAQgGANgHQgJAKgKAJQg8A5BpghQA0gTAZgoQADgBAEgBQBfgiADhpAguBIQAjgYAbAjQAGgvgQhAAAGB7QAHgSADgWAgzC9QApgYAQgqQAlgVAhAaQAJgVACgXQACgQgBgQQAZg0AsAgAA0CtQABgCACgDQANgTAIgVABYA0QgDgggPgh");
	this.shape.setTransform(15.7287,24.4567);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D7E5A2").s().p("AhKBMQAKgJAIgKQgNAHgPAGQhqAhA9g6QAxgtASg9IALACQAkgYAbAjQgDAWgHASQgQApgqAYQAqgYAQgpQAkgVAiAaQgJAUgNATIgDAFQgZAogzATQgnAMgQAAQgdAAAngkgAAyAkQANgTAJgUQAIgVADgXQACgQgCgQQAZg0AtAgQgEBohfAig");
	this.shape_1.setTransform(16.1975,37.6671);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#9C7DA3").s().p("AAGC1QAHgSADgWQgbgjgjAYIgLgCQAKglAAgrQABhwhugpIAJhLQBSgSBfAqQBKAoAlBhIAFASQAMAygBApQgsgggZA0QABAQgCAQQgCAXgJAVQghgaglAVgAAQCNQACgNAAgOQAAgmgMgvQAMAvAAAmQAAAOgCANgABYBuQgDgggPgiQAPAiADAgg");
	this.shape_2.setTransform(15.7287,18.655);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.troll1, new cjs.Rectangle(-1.2,-1.2,33.900000000000006,51.400000000000006), null);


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
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AH9gdIAAA+QAAADAAADQgFBbhfAAIsxAAQhfAAgEhbQAAgDgBgDIAAhBQAChhBiAAIMxAAQBiAAACBhAn8AnIAAgG");
	this.shape.setTransform(66.4325,13,1.2956,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AmYCCQhfAAgEhcIgBgFIAAhBQAChhBiAAIMxAAQBiAAABBhIAAADIAAA+IAAAFQgEBchfAAgAn8AmIAAgFIABAFgAn8AhIAAAAg");
	this.shape_1.setTransform(66.4325,13,1.2956,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(-0.9,-1.5,134.70000000000002,29), null);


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



(lib.Symbol44 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#ACACA0").s().p("AAaCQQgFgDgCgFQgBgEABgFQACgFAGgDQADgBADAAQAGAAADAEQAEAEABAFQAAAFgDAFQgEAEgFABIgDAAQgDAAgDgCgAhMB9QgHgBgBgHQgBgHAHgEIADAAIABgBQAFABABACQAGAFgDAHQgCAFgHAAIgCAAgAAjA8QgEgEABgGIACgDQACgDAEgBIACAAQADAAADACQACACABADIAAAEQgBAGgFACIgEABQgDAAgDgDgAB4A5QgDgDgBgDQAAgEABgDQACgDADgBIADgBIABAAQAGABADAEQACAGgDAEQgCADgEABIgDAAQgDAAgCgBgAg5AeQgGgCgBgGIAAgFQABgHAIAAIABAAQAGABACAFQADAFgEAFQgDAEgEAAIgDAAgAh9AaQgGgCgDgEQgEgHADgHQADgGAHgBQAFgBAFACQAFACACAFQACAFgCAFQgCAGgFACIgFACIgFgBgAAXgXQgHgCACgIQABgHAHgBIABgBQAEAAADADQADADAAAEIgBADIgCAFQgCACgDAAIgBAAIgFgBgAB8gkQgDAAgCgEQgDgEACgFQADgEAFgBIABgBQAGABACAEQADADgCAFQAAAEgEACIgFABIgDgBgAhSg2QgDgBgCgCQgDgDAAgEQAAgDACgDQACgDAEgBIACAAQAHAAACAHIAAAFIAAACQgCAGgGAAIgDAAgAgrhsQgGgEgCgIQgDgHAEgHQADgGAIgDQAHgDAHACQALAEABAMQACAMgKAHQgEAEgIAAQgEAAgGgDgAA1h8QgCgIAHgDIAEgBIABgBQAFAAADAFQADAEgCAFQgBADgDACIgFABQgHAAgDgHg");
	this.shape.setTransform(918.5721,22.4825);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CECEBF").s().p("AiACBIgDgDQgyg1AAhJQAAhKA1g2QA1g1BLAAQAuAAAmAUQAYAMAUAVQA2A2AABKQAABLg2A2Qg1A1hLAAQhLAAg1g1g");
	this.shape_1.setTransform(918.95,22.575);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E9E9D8").s().p("Eg7JAIiIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEAwCAHSIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA7bAG0IAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIAEAEIABACIAAADQABAFgDAHIgRACQgFgHgDgFgEgpQAG2IgIgCIgDgBIgBgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgEhGZAGgIAAgDIABgCIADgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEA+hAFcIgCgCIgDgGIgDgGQAAgFAEgGQABgEACAAIADgBIAKABIADACIAEAFQAFAHgFAHIgFAGIgDACIgCAAgEg6hAE8IAAgDIAAgCIAFgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEgz9AEyIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgkpAEKIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEgsxAEAIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA2mAD2IAAgDIAAgCIAEgFIADgBQAFgCAEAAIADABIACABIAEAEIABACIABADQgBAFgCAHIgRACQgGgHgBgFgEgyjADiIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEBFlADYIAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIADAEIACACIAAADQAAAFgCAHIgSACQgEgHgDgFgEhCpADEIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgAgZCwIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIABACIAAADQAAAFgCAHIgRACQgFgHgCgFgEhGjACmIAAgDIABgCIADgFIAEgBQAFgCADAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA8mCyIgIgCIgCgBIgCgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgANWCIIAAgDIABgCIAEgFIACgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEAmCAB+IAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAt1B+IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAdcBqIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA1BBqIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEAu4ABsIgJgCIgCgBIgCgBIgDgGIAAgCIAEgJIADgDIAFgBQAEAAADgCIAGAEIAFAFQAEAHgGAGIgEADQgBABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgEgnJABWIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAoNA4IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA7lAAuIAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIADAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAX+AuIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEg2JAAuIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEgvHAAaIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEg61AAGIAAgDIAAgCIAFgEIACgBQAFgCAEAAIADABIADABIADAEIABABIABADQAAAFgCAHIgSACQgFgHgCgFgEhCpgANIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEBAAgASIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEAuegAhIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEgtZgA1IAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEA1pgBJIAAgDIABgCIAEgFIADgBQAFgCAEAAIADABIACABIAEAEIABACIAAADQAAAFgCAHIgRACQgFgHgDgFgAFYhJIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAcWhTIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAXChdIAAgDIAAgCIAFgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgAByhdIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgiJgBdIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEgx7gBdIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEBGJgBmIAAgCIAAgCIAFgFIACgBQAFgCAEAAIAEAAIACACIADADIABACIABADQAAAGgDAGIgRADQgFgHgCgGgAQyhnIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEg3FgBxIAAgDIABgCIADgFIAEgBQAFgCADAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA0th7IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEg6NgCFIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgAkJiPIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAuxiZIAAgDIABgCIAEgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEhGFgCtIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgrrgDBIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEg/ugC1IgCgCIgDgGIgCgGQAAgFAEgGQABgEACAAIADgBIAKABIACACIAFAGQAEAGgEAHIgGAGIgCACgEAnYgC1IgJgCIgDgBIgBgBIgDgGIAAgCIAEgJIADgDIAFgBQAEAAAEgCIAFAEIAFAFQAEAHgGAGIgFADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgA8DjVIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgvlgDfIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA/0gD4IAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIADAEIACACIAAADQAAAFgCAHIgSACQgEgHgDgFgAfAj9IAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEgkVgD9IAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEAzAgEHIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAaokRIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAGyklIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA0tk5IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEAq/gFVIgCgCIgDgGIgCgGQAAgFAEgGQABgEACAAIADgBIAKABQAAAAAAAAQABAAAAABQABAAAAABQABAAAAABIAEAEQAEAHgEAHIgFAGIgDACIgDAAgEgyZgFhIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA7ZgFpIgCgCIgEgGIgCgGQABgFADgGQABgEADAAIACgBIAKABIADACIAEAGQAEAGgEAHIgFAGIgDACgAgZl1IAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIABACIAAADQAAAFgCAHIgRACQgFgHgCgFgEg8jgF1IAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAUYmJIAAgDIABgCIAEgFIACgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEg4fgGJIAAgDIABgCIADgFIAEgBQAFgCADAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAoDl9IgIgCIgDgBIgBgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgANMmTIAAgDIAAgCIAFgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEA2wgGdIAAgDIAAgCIAEgFIADgBQAFgCAEAAIADABIACABIAEAEIABACIABADQgBAFgCAHIgRACQgGgHgBgFgEAiIgGdIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgufgGdIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEhCpgGxIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEgg+gGlIgIgCIgCgBIgCgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgAyXnFIAAgDIABgCIADgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEAx6gHjIAAgDIABgCIAEgFIACgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEBAbgIhIAAgCIABgCIADgFIAEgBQAFgCADAAIAEAAIABACIAEADIACACIAAADQAAAGgDAGIgRADQgFgHgCgGg");
	this.shape_2.setTransform(472.15,63.475);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// blue
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#2E4D98","#3D66CB"],[0,1],0,-86.6,0,86.7).s().p("EhJlANjIAA7FMCTLAAAIAAbFg");
	this.shape_3.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol44, new cjs.Rectangle(0,0,942,173.4), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#542222","#453324","#543F2C"],[0,0.757,1],-0.1,-34.2,-0.1,-208.9).s().p("EhMzAhcMAAAhC3MCZnAAAMAAABC3g");
	this.shape.setTransform(491.7,214.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0.1,0,983.1999999999999,428.1), null);


(lib.Symbol3 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(-2,-2,351,95.2), null);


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

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgWAOIgCgCIAAgCIAAgCQACgDADAAQADgBACADQABABAAAAQABAAAAgBQABAAAAAAQABAAABgBIACgCQAAAAABAAQABgBAAAAQABAAAAAAQABAAAAAAQABABABAAQAAAAABABQAAAAAAABQAAAAAAABQAAADgCAEIgDACIgCABIgFABQgGAAgEgEgAArASIgGgBQgCgCABgEIABgBIABgCIACAAIAKAAIADAAIACACIAAAEQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAIgBAAIgFABgAgyAMQgEgBABgEIgBAAIABgBIABgDIABgBIABAAIAFABQABAAAAAAQABABAAAAQABABAAAAQAAAAAAABIAAABQABADgDACIgDABIgDgBgAAagEIgBAAIgBAAIgBgBIgBABIgFAAIgCgBIgCgBIgBgBIgBAAIgBgBIgCgCIAAgCIAAAAIAAgBIABgBIABgCIACgBIAFABIACABIAHAAIACABIACAAIABAAIABAAIACgCQACgCADACIACABIABABIAAACIgCAEIAAABIgCACIgCABIgBAAIgDAAIgCABIgEgBgAghgFQgBAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBIABgCIABgBQAAAAAAgBQABAAAAAAQABAAAAAAQABAAABAAIACAAIACACIABACIgBAEIgFACQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBg");
	this.shape.setTransform(854.3,102.0591);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B2016").s().p("AgkAqIgYgIQgIgCgGgEQgIgHAAgHIgBgFIgCgFQgDgEAAgIQAAgHADgDQACgBAGAAIAPABIAFAAQACgBADgDIAOgQQADgEAFAAQAFABACAEQAGAGADAAIAFgDIAIgCQACgBAHgFIAJAAIAFABQADABgBADQAIgBAIAEQAIAFADAIQADAFABABQABAAAAAAQABAAAAAAQABAAAAAAQABAAABAAQAKgCAFABQAKAEgCAJQAFAAABAIQACARgTAOIgIAFIgJABQgjABgXgCQgIgBgEABIgHACIgGAAIgIgBgAgSALQgCAAgCADIgBACIABACIABACQAGAFAJgCIADgBIACgCQADgEgBgDQAAgBAAgBQgBAAAAgBQAAAAAAAAQgBgBAAAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQAAABgBAAIgCACQgBABgBAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAAAQgBAAAAAAIgCAAgAAnAOIgBACIgBABQgBAEADACIAFABIAFAAIAEgBIABAAQABgBAAAAQAAAAABgBQAAAAAAAAQAAgBAAAAIAAgEIgCgCIgDAAIgKAAgAgzAJIgBADIgBABIABAAQAAAEADABQAEABACgBQADgCAAgDIAAgBQAAgBgBAAQAAgBAAAAQgBAAAAgBQgBAAgBAAIgEgBIgCAAgAAZABIABAAIABAAQAFABACgBIACAAIABAAIACgBIACgBIABgBIABgEIAAgCIgBgBIgCgBQgDgCgCACIgCACIgBAAIgBAAIgBAAIgDgBIgHAAIgCgBIgFgBIgCABIgBACIgBABIAAABIAAAAIAAACIACACIACABIABAAIABABIABAAIACABIAFAAIABgBgAgggGIgBABIgBACQAAAAAAABQAAAAAAABQABABAAAAQAAAAABAAQAAABABAAQAAAAAAAAQABAAABABQAAAAABAAIAEgCIABgDIAAgCIgDgCIgCAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAAAAAABg");
	this.shape_1.setTransform(854.1806,101.4821);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgWAOIgCgCIAAgCIAAgCQACgDADAAQADgBACADQABABAAAAQABAAAAgBQABAAAAAAQABAAABgBIACgCQAAAAABAAQABgBAAAAQABAAAAAAQABAAAAAAQABABABAAQAAAAABABQAAAAAAABQAAAAAAABQAAADgCAEIgDACIgCABIgFABQgGAAgEgEgAArASIgGgBQgCgCABgEIABgBIABgCIACAAIAKAAIADAAIACACIAAAEQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAIgBAAIgFABgAgyAMQgEgBABgEIgBAAIABgBIABgDIABgBIABAAIAFABQABAAAAAAQABABAAAAQABABAAAAQAAAAAAABIAAABQABADgDACIgDABIgDgBgAAagEIgBAAIgBAAIgBgBIgBABIgFAAIgCgBIgCgBIgBgBIgBAAIgBgBIgCgCIAAgCIAAAAIAAgBIABgBIABgCIACgBIAFABIACABIAHAAIACABIACAAIABAAIABAAIACgCQACgCADACIACABIABABIAAACIgCAEIAAABIgCACIgCABIgBAAIgDAAIgCABIgEgBgAghgFQgBAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBIABgCIABgBQAAAAAAgBQABAAAAAAQABAAAAAAQABAAABAAIACAAIACACIABACIgBAEIgFACQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBg");
	this.shape_2.setTransform(884.05,96.4591);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#2B2016").s().p("AgkAqIgYgIQgIgCgGgEQgIgHAAgHIgBgFIgCgFQgDgEAAgIQAAgHADgDQACgBAGAAIAPABIAFAAQACgBADgDIAOgQQADgEAFAAQAFABACAEQAGAGADAAIAFgDIAIgCQACgBAHgFIAJAAIAFABQADABgBADQAIgBAIAEQAIAFADAIQADAFABABQABAAAAAAQABAAAAAAQABAAAAAAQABAAABAAQAKgCAFABQAKAEgCAJQAFAAABAIQACARgTAOIgIAFIgJABQgjABgXgCQgIgBgEABIgHACIgGAAIgIgBgAgSALQgCAAgCADIgBACIABACIABACQAGAFAJgCIADgBIACgCQADgEgBgDQAAgBAAgBQgBAAAAgBQAAAAAAAAQgBgBAAAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQAAABgBAAIgCACQgBABgBAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAAAQgBAAAAAAIgCAAgAAnAOIgBACIgBABQgBAEADACIAFABIAFAAIAEgBIABAAQABgBAAAAQAAAAABgBQAAAAAAAAQAAgBAAAAIAAgEIgCgCIgDAAIgKAAgAgzAJIgBADIgBABIABAAQAAAEADABQAEABACgBQADgCAAgDIAAgBQAAgBgBAAQAAgBAAAAQgBAAAAgBQgBAAgBAAIgEgBIgCAAgAAZABIABAAIABAAQAFABACgBIACAAIABAAIACgBIACgBIABgBIABgEIAAgCIgBgBIgCgBQgDgCgCACIgCACIgBAAIgBAAIgBAAIgDgBIgHAAIgCgBIgFgBIgCABIgBACIgBABIAAABIAAAAIAAACIACACIACABIABAAIABABIABAAIACABIAFAAIABgBgAgggGIgBABIgBACQAAAAAAABQAAAAAAABQABABAAAAQAAAAABAAQAAABABAAQAAAAAAAAQABAAABABQAAAAABAAIAEgCIABgDIAAgCIgDgCIgCAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAAAAAABg");
	this.shape_3.setTransform(883.9306,95.8821);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgWAOIgCgCIAAgCIAAgCQACgDADAAQADgBACADQABABAAAAQABAAAAgBQABAAAAAAQABAAABgBIACgCQAAAAABAAQABgBAAAAQABAAAAAAQABAAAAAAQABABABAAQAAAAABABQAAAAAAABQAAAAAAABQAAADgCAEIgDACIgCABIgFABQgGAAgEgEgAArASIgGgBQgCgCABgEIABgBIABgCIACAAIAKAAIADAAIACACIAAAEQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAIgBAAIgFABgAgyAMQgEgBABgEIgBAAIABgBIABgDIABgBIABAAIAFABQABAAAAAAQABABAAAAQABABAAAAQAAAAAAABIAAABQABADgDACIgDABIgDgBgAAagEIgBAAIgBAAIgBgBIgBABIgFAAIgCgBIgCgBIgBgBIgBAAIgBgBIgCgCIAAgCIAAAAIAAgBIABgBIABgCIACgBIAFABIACABIAHAAIACABIACAAIABAAIABAAIACgCQACgCADACIACABIABABIAAACIgCAEIAAABIgCACIgCABIgBAAIgDAAIgCABIgEgBgAghgFQgBAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBIABgCIABgBQAAAAAAgBQABAAAAAAQABAAAAAAQABAAABAAIACAAIACACIABACIgBAEIgFACQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBg");
	this.shape_4.setTransform(613.3,98.4091);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#2B2016").s().p("AgkAqIgYgIQgIgCgGgEQgIgHAAgHIgBgFIgCgFQgDgEAAgIQAAgHADgDQACgBAGAAIAPABIAFAAQACgBADgDIAOgQQADgEAFAAQAFABACAEQAGAGADAAIAFgDIAIgCQACgBAHgFIAJAAIAFABQADABgBADQAIgBAIAEQAIAFADAIQADAFABABQABAAAAAAQABAAAAAAQABAAAAAAQABAAABAAQAKgCAFABQAKAEgCAJQAFAAABAIQACARgTAOIgIAFIgJABQgjABgXgCQgIgBgEABIgHACIgGAAIgIgBgAgSALQgCAAgCADIgBACIABACIABACQAGAFAJgCIADgBIACgCQADgEgBgDQAAgBAAgBQgBAAAAgBQAAAAAAAAQgBgBAAAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQAAABgBAAIgCACQgBABgBAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAAAQgBAAAAAAIgCAAgAAnAOIgBACIgBABQgBAEADACIAFABIAFAAIAEgBIABAAQABgBAAAAQAAAAABgBQAAAAAAAAQAAgBAAAAIAAgEIgCgCIgDAAIgKAAgAgzAJIgBADIgBABIABAAQAAAEADABQAEABACgBQADgCAAgDIAAgBQAAgBgBAAQAAgBAAAAQgBAAAAgBQgBAAgBAAIgEgBIgCAAgAAZABIABAAIABAAQAFABACgBIACAAIABAAIACgBIACgBIABgBIABgEIAAgCIgBgBIgCgBQgDgCgCACIgCACIgBAAIgBAAIgBAAIgDgBIgHAAIgCgBIgFgBIgCABIgBACIgBABIAAABIAAAAIAAACIACACIACABIABAAIABABIABAAIACABIAFAAIABgBgAgggGIgBABIgBACQAAAAAAABQAAAAAAABQABABAAAAQAAAAABAAQAAABABAAQAAAAAAAAQABAAABABQAAAAABAAIAEgCIABgDIAAgCIgDgCIgCAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAAAAAABg");
	this.shape_5.setTransform(613.1806,97.8321);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgWAOIgCgCIAAgCIAAgCQACgDADAAQADgBACADQABABAAAAQABAAAAgBQABAAAAAAQABAAABgBIACgCQAAAAABAAQABgBAAAAQABAAAAAAQABAAAAAAQABABABAAQAAAAABABQAAAAAAABQAAAAAAABQAAADgCAEIgDACIgCABIgFABQgGAAgEgEgAArASIgGgBQgCgCABgEIABgBIABgCIACAAIAKAAIADAAIACACIAAAEQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAIgBAAIgFABgAgyAMQgEgBABgEIgBAAIABgBIABgDIABgBIABAAIAFABQABAAAAAAQABABAAAAQABABAAAAQAAAAAAABIAAABQABADgDACIgDABIgDgBgAAagEIgBAAIgBAAIgBgBIgBABIgFAAIgCgBIgCgBIgBgBIgBAAIgBgBIgCgCIAAgCIAAAAIAAgBIABgBIABgCIACgBIAFABIACABIAHAAIACABIACAAIABAAIABAAIACgCQACgCADACIACABIABABIAAACIgCAEIAAABIgCACIgCABIgBAAIgDAAIgCABIgEgBgAghgFQgBAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBIABgCIABgBQAAAAAAgBQABAAAAAAQABAAAAAAQABAAABAAIACAAIACACIABACIgBAEIgFACQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBg");
	this.shape_6.setTransform(317.7012,85.2473,0.4118,0.4118);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#2B2016").s().p("AgkAqIgYgIQgIgCgGgEQgIgHAAgHIgBgFIgCgFQgDgEAAgIQAAgHADgDQACgBAGAAIAPABIAFAAQACgBADgDIAOgQQADgEAFAAQAFABACAEQAGAGADAAIAFgDIAIgCQACgBAHgFIAJAAIAFABQADABgBADQAIgBAIAEQAIAFADAIQADAFABABQABAAAAAAQABAAAAAAQABAAAAAAQABAAABAAQAKgCAFABQAKAEgCAJQAFAAABAIQACARgTAOIgIAFIgJABQgjABgXgCQgIgBgEABIgHACIgGAAIgIgBgAgSALQgCAAgCADIgBACIABACIABACQAGAFAJgCIADgBIACgCQADgEgBgDQAAgBAAgBQgBAAAAgBQAAAAAAAAQgBgBAAAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQAAABgBAAIgCACQgBABgBAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAAAQgBAAAAAAIgCAAgAAnAOIgBACIgBABQgBAEADACIAFABIAFAAIAEgBIABAAQABgBAAAAQAAAAABgBQAAAAAAAAQAAgBAAAAIAAgEIgCgCIgDAAIgKAAgAgzAJIgBADIgBABIABAAQAAAEADABQAEABACgBQADgCAAgDIAAgBQAAgBgBAAQAAgBAAAAQgBAAAAgBQgBAAgBAAIgEgBIgCAAgAAZABIABAAIABAAQAFABACgBIACAAIABAAIACgBIACgBIABgBIABgEIAAgCIgBgBIgCgBQgDgCgCACIgCACIgBAAIgBAAIgBAAIgDgBIgHAAIgCgBIgFgBIgCABIgBACIgBABIAAABIAAAAIAAACIACACIACABIABAAIABABIABAAIACABIAFAAIABgBgAgggGIgBABIgBACQAAAAAAABQAAAAAAABQABABAAAAQAAAAABAAQAAABABAAQAAAAAAAAQABAAABABQAAAAABAAIAEgCIABgDIAAgCIgDgCIgCAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAAAAAABg");
	this.shape_7.setTransform(317.652,85.0097,0.4118,0.4118);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgWAOIgCgCIAAgCIAAgCQACgDADAAQADgBACADQABABAAAAQABAAAAgBQABAAAAAAQABAAABgBIACgCQAAAAABAAQABgBAAAAQABAAAAAAQABAAAAAAQABABABAAQAAAAABABQAAAAAAABQAAAAAAABQAAADgCAEIgDACIgCABIgFABQgGAAgEgEgAArASIgGgBQgCgCABgEIABgBIABgCIACAAIAKAAIADAAIACACIAAAEQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAIgBAAIgFABgAgyAMQgEgBABgEIgBAAIABgBIABgDIABgBIABAAIAFABQABAAAAAAQABABAAAAQABABAAAAQAAAAAAABIAAABQABADgDACIgDABIgDgBgAAagEIgBAAIgBAAIgBgBIgBABIgFAAIgCgBIgCgBIgBgBIgBAAIgBgBIgCgCIAAgCIAAAAIAAgBIABgBIABgCIACgBIAFABIACABIAHAAIACABIACAAIABAAIABAAIACgCQACgCADACIACABIABABIAAACIgCAEIAAABIgCACIgCABIgBAAIgDAAIgCABIgEgBgAghgFQgBAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBIABgCIABgBQAAAAAAgBQABAAAAAAQABAAAAAAQABAAABAAIACAAIACACIABACIgBAEIgFACQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBg");
	this.shape_8.setTransform(282.45,97.2591);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#2B2016").s().p("AgkAqIgYgIQgIgCgGgEQgIgHAAgHIgBgFIgCgFQgDgEAAgIQAAgHADgDQACgBAGAAIAPABIAFAAQACgBADgDIAOgQQADgEAFAAQAFABACAEQAGAGADAAIAFgDIAIgCQACgBAHgFIAJAAIAFABQADABgBADQAIgBAIAEQAIAFADAIQADAFABABQABAAAAAAQABAAAAAAQABAAAAAAQABAAABAAQAKgCAFABQAKAEgCAJQAFAAABAIQACARgTAOIgIAFIgJABQgjABgXgCQgIgBgEABIgHACIgGAAIgIgBgAgSALQgCAAgCADIgBACIABACIABACQAGAFAJgCIADgBIACgCQADgEgBgDQAAgBAAgBQgBAAAAgBQAAAAAAAAQgBgBAAAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQAAABgBAAIgCACQgBABgBAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAAAQgBAAAAAAIgCAAgAAnAOIgBACIgBABQgBAEADACIAFABIAFAAIAEgBIABAAQABgBAAAAQAAAAABgBQAAAAAAAAQAAgBAAAAIAAgEIgCgCIgDAAIgKAAgAgzAJIgBADIgBABIABAAQAAAEADABQAEABACgBQADgCAAgDIAAgBQAAgBgBAAQAAgBAAAAQgBAAAAgBQgBAAgBAAIgEgBIgCAAgAAZABIABAAIABAAQAFABACgBIACAAIABAAIACgBIACgBIABgBIABgEIAAgCIgBgBIgCgBQgDgCgCACIgCACIgBAAIgBAAIgBAAIgDgBIgHAAIgCgBIgFgBIgCABIgBACIgBABIAAABIAAAAIAAACIACACIACABIABAAIABABIABAAIACABIAFAAIABgBgAgggGIgBABIgBACQAAAAAAABQAAAAAAABQABABAAAAQAAAAABAAQAAABABAAQAAAAAAAAQABAAABABQAAAAABAAIAEgCIABgDIAAgCIgDgCIgCAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAAAAAABg");
	this.shape_9.setTransform(282.3306,96.6821);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#2B2016").s().p("EAkkAFXIgQgCIgLACIgZgDIgtloQB5hKCHAqIAvF/IgEABIAAgBQgDgBgMAAIgtADQgQACgEACIgIACIgOgBIgIABQgCgGgEgCQgDgCgEAAQgEAAgEAEIgBADIgDABIgBgBQgIgCgDAGIgMAAIgFgBQgDgCgEACQgEAAgCADIgIABIgJABIgIgBgAMJEeIgKgBQgCgDgEgBQgFgDgDADQgDAAgEACIgNAAQgDgIgKACIgBABIgDgBIgCgDQgEgFgEAAQgGAAgDADQgEACgDAHQgEgCgFAAIgQADIgJgEQgFgCgSgCIg1gDQgNAAgDABIgBABIgEgBIA2m6QCcgxCLBVIgzGhIgdADIgNgCIgTACIgJAAIgKAAgAWIg2Ig4ALIgIg4IA4gIIgIg9IAygCIAIA6IA9gIIAIA4Ig6AIIAQB+IgzAGgA5BAXQgDgCgHABIgCAAIAAgOQgLhnAWhGQAWhNAlAAQApgEAfBGQAeBDAJBoIAAASIgBgBIgEAAIgCABIgDAAIgDABIgFAAIAAAAIhHAGQgIgBgCABIgEABIgdACIgFgBQgJACgEgBIgFgCQgEgBgDACIgEACgEgkHAAHIgMgCIgCgCIgFAAIgCACIAAABQgBAAAAAAQAAAAgBAAQAAAAgBAAQAAAAgBAAIgCgDIgEAAIgBgsIgVjWIigghIgVgrICyAqIgEglIAggRIAEArIDjgfIAAAxIjdAbIADAjIBvAAIgUAfIhXAAIAVDFIgJAAg");
	this.shape_10.setTransform(374.375,119.2625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#060403").s().p("Ai0BHIgBgUIASABIgEAVgAClg0IgBgUIARABIgEAVg");
	this.shape_11.setTransform(713.05,78.075);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#2B2016").s().p("ACUDEQgDgCgTgBIgLgCIgLgEIgPADIgUgCIgGABIAKgFIAQgJIACgCIAEgKIAAgGQgBgIACgEIADgJQgKgOgFAAIgCgBIgDgBIgGgBQgHAAgCACIgHAGQgJAFgJAAIgKgDQgDgBgGABQgOABgEgGQAAgBAJgDIAMgBIASABIAIAAIAFgEQADgDAKAAQAHAAAMADIAFACIAAgFIABgIIAEgFQAEgHAAgIQAAgKgIgLQgPADgHABIgDARQgDAFgJgBIgKgBIADAAIAAgBQgDgBgEgBIgFABQgCAFgCAAQgGgEgDABQgDABgCgCIgEgCIgQgHIAbgBQAAACALgBIAPAAQAMgBAAgGQgDgPAFABIAIAAIAJgBQAGgBADgHIgGAAQgGgCAAgEQgCgHABgDQABgKgLgFIgPgEQgFgEgBgBIgGgBIAEAFIgLAAQgCgCgOgBIgIgCIgIgCIgKACIgOgBIgEAAIAHgDIALgGIACgBIADgIIAAgEQgBgFACgDIACgHQgIgKgDAAIgBAAIgCgBIgFgBQgEAAgDABQAAABAAAAQAAAAAAAAQAAAAgBAAQAAABAAAAIgEACQgGAFgHAAIgGgDQgDgBgEABIgFABIAAABIgEACQgGADgDAAIgRgEIgCABIgBABQgBAAgDAFIgDAEQAAAAAAAAQgBAAAAABQAAAAAAAAQAAABAAAAIgBACIACAJIgCAIIgBAGIABAHIABABIAIAIIAAABIABAAIAIABQAFACADAFIgLAAQgCgCgOgCIgIgBIgIgCIgLABIgOgBIgEABIAGgDQAAgBAAAAQgBAAAAAAQAAgBgBAAQAAgBgBgBIgDAAIgFABIAAABIACAAIgHABQgHAAgCgEIgCgMQgFAAgLgCQgFAHAAAHQAAAHACAEIADAEIABAGIAAADIAEgBQAIgCAFAAQAHAAACACIAEADIAGAAIANgBQAGAAACABQAHACAAABQgDAEgKAAQgEgBgDABIgGABQgHAAgGgDIgFgFQgCgBgFAAIgFAAIgCABIgBABQgDAAgIAKIACAGQACAEgBAFIAAAFIADAGIACACIALAGIAHAFIgEgBIgOABIgLgBIgIACIgIABQgOABgCACIgLAAQADgFAFgBIAIgCIABAAIAAgBIAIgHIABgCIABgGIgBgHIgCgIIACgJIgBgCQAAgBAAAAQAAgBAAAAQAAAAgBAAQAAgBAAAAIgDgEQgDgFgBAAIgBgBIgCgBIgRAFQgDAAgGgEIgEgCIgDgCQgNgIgFAAIAAAAIgBAEIgDAAIABgDQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBABAAAAIgHACQAAAAgBAAQAAAAAAgBQAAAAgBAAQAAgBAAgBQAAAAAAgBQABAAAAgBQABAAAAgBQABAAABAAIAGgBIAOgCIABAAIgFgGQgCgCgGgBIgJgBIAAgCIAIAAIAHgBQADAAADACIACACQABAAAAABQAAAAAAAAQABAAAAABQAAAAAAABIADAEIADABQABAAADAJIABAAIAEACIAEABQABAAAAAAQABAAAAABQABAAAAAAQABABAAAAIAEABQAFgCAJAAIAHABIACgEQADgFAAgHIgBgGIgBgEIgEgDIAAgBIgEgBIgIgBIgIgCIgLABIgOgBIgFABIAIgEIAAAAIgDgBQgGgDAAgCIABgCQgFAAgBgEIAFAAIAGAEIAGADIAJgCIAAgBIADgHIAAgDIgEgEIgJgCIgHgDIAAgCIAKgBIAKAEIABgCIACgGQgHgKgDAAIgCgBIgCgBIgFgBQgEAAgCACIgFAEQgGAEgHAAIgHgCQgCgBgFABQgKABgDgEQABgCAGgBQACgCAHAAIAMACIAGAAIAEgEQACgCAHAAQAFAAAJACIAEABIgBgDIABgGIADgDQADgFAAgGQAAgHgGgIQgLACgFAAIgCANQgCADgGAAIgIgBIADAAIAAAAIgFgBIgEAAQAAABgBAAQAAABgBAAQAAABAAAAQgBAAAAAAQgEgDgDABQAAABgBAAQAAAAgBAAQAAAAAAgBQgBAAAAAAIgDgBIgMgGIAUgBQAAABAIAAIALAAQAIgBAAgDQgCgMAEAAIAGAAIAGAAQAEgBADgEIgFAAQgEgCAAgDIgBgGQABgIgIgEIgLgDIgEgDIgHgBQgJgCAAgDIAAAAIADABIAEAAIAJgBIAIgCQAEAAACACQACADAFAEIAGABIAEAEIADAMIADADQABABAGAAIADABIAJgGIADgEIADgGQACgBAFAAIAIAAQAKAAAMgFIAJABIAAABIgGAEIgJACQgKAIgDABIgFgCIgFACIgCAAIgBABQgCgBgDAHIADgBIANAAQAFAAAHgCIAKADIABAAQAAgBAAAAQgBAAAAgBQAAAAgBgBQAAAAAAgBIABAAIADACIABAAIACgBIAGgDIAFAAQgBAEgFgBIABABIAEgBIAIgCQAEAAABABQADAFAFADIAGABIAEAEIADAMIADADQABABAGAAIADABIAJgGIACgEIAEgFQABgDAFABIAJAAQAJAAAMgFIAKABIAAABIgHAEIgJACQgJAIgEABIgFgBIgFABIgCAAIgBABQgCAAgDAGIADgBIANAAQAFAAAHgCIALADIAGgDIAGgDIAFAAQgBAEgFgBIABACQAAACgGADIgMACQgEgBgIgBIgFABIgFABQgFAAgEAFQAAAAgBAAQAAAAAAABQgBAAAAABQAAAAAAABIgEADIgBAFIgBAGQAAAHADAFIACADIAHgBQAJAAAFACIAEgBQAAAAABAAQAAgBABAAQAAAAABAAQAAAAABgBIACAAQAAgCAHgBIAAAAQADgIABAAIADgBIADgFQAAAAAAgBQAAAAABAAQAAgBAAAAQAAAAABAAIACgCQADgDADAAIAHACIAIAAIAAACIgJABQgGAAgCACIgFAHIABAAIAOABIAFABIAHgBQAFABAIACIAEABIAAgEIABgFIADgEQACgFAAgFQAAgIgFgIQgLADgFAAIgCANQgCADgHAAIgHgBIACAAIAAgBIgFgBIgDAAQgBABAAABQgBAAAAABQgBAAAAAAQAAAAgBAAQgEgCgCABQgBAAAAAAQgBAAAAAAQgBAAAAAAQAAAAgBgBIgDgBIgMgFIAVgBQAAABAHAAIALAAQAJgBAAgEQgCgLADAAIAGAAIAHAAQAEgBACgFIgEAAQgEgCAAgCIgBgHQAAgHgHgEIgLgEIgFgCIgHgBQgJgCAAgEIABAAIADABIAEABIAJgBIAIgDQAEAAABACQADAEAFADIAGABIAEAEIADAMIADAEQAAABAGAAIADAAIAJgFIACgEIAEgGQABgCAFAAIAJABQAJAAAMgGIAKABIAAABIgHAFIgJABQgJAJgEAAIgFgBIgFABIgCABIgBAAQgCAAgDAHIADgBIANAAQAFAAAHgCIALADIAGgEIAGgDIAFAAQgBAFgFgBIABACQAAABgGAEIgMABQgEgBgIAAIgFAAIgFACQgFAAgEAEQAAAAgBABQAAAAAAAAQgBABAAAAQAAABAAAAIgEADIgBAFIgBAHQAAAGADAGIACADIAHgBQAJAAAFACIAEgBQAAAAABgBQAAAAABAAQAAAAABgBQABAAAAAAIAEgBIAEgCIABAAQADgIABgBIADgBIADgFQAAAAAAAAQAAgBABAAQAAAAAAAAQAAgBABAAIACgBQADgDADAAIAHABIAIAAIAAADIgJAAQgGABgCACIgFAGIABAAIAOACIAGABQABAAABAAQAAABABAAQAAABABAAQAAABAAABQAAAAAAABQAAAAgBAAQAAABAAAAQgBAAAAAAIgHgCQAAAAgBgBQAAAAgBAAQAAAAgBAAQgBAAAAAAIABAEIgDAAIgBgFIAAAAQgFAAgNAHIgDADIgEACQgGAEgDgBIgRgDIgCABIgBAAQgBAAgDAGIgDADQAAAAAAABQgBAAAAAAQAAAAAAABQAAAAAAAAIgBACIACAKIgCAHIgBAIIABAGIABACIAGAFIgBgCIAAAAIAEACIAGAAIANgBIALgEQAFAAACADQAEAFAHAEQAEACAEAAIAGAFIAEAQQAAADAEADQABABAJABIAEAAIAMgIIAEgFIAFgIQACgDAHAAIALABQAOABAQgJIAOACIAAACIgJAFIgNACQgNAMgFAAIgHAAIgHAAQgBAAAAABQgBAAAAAAQAAAAgBAAQAAAAAAAAIgBABQgDAAgEAJIAEgBIASAAQAHAAAKgCIAOADQADAAAGgEIAIgFIAHAAQgBAGgHAAIABACQABADgJAEIgRACQgFgBgLgBIgIABQgDACgDAAQgHgBgFAHQgDABgBADIgFAFIgCAHIAAAIQAAAJAEAHIADAFIAJgBQAMAAAHADQAEAAACgCQACgBAEgBIAFgBIAFgEIACAAQAEgLACgBIADgBIAFgGQAAgBAAAAQAAgBABAAQAAgBAAAAQABgBAAAAQABAAAAgBQAAAAABAAQAAAAABgBQAAAAABAAQAEgDADAAIALABIALAAIAAAEIgNABQgIAAgDADIgHAJIgEABIgDAEQADgCAEgDIABgBIAUADIAJABQAEACAAADQAAABAAABQAAABAAAAQgBABAAAAQgBAAAAAAIgJgDQgCgCgFAAIACAFIgEAAIgBgFIgBAAQgHAAgSAKQgCAAgCADIgGADQgHAFgFAAIgXgFQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBABAAAAIgBABQgCAAgEAHIgEAFQAAAAgBABQAAAAAAABQAAAAgBABQAAAAAAABIgBACIACANQAAAFgCAGQgCAGAAAEIACAJIABADQAFAFAGAFIAAAAIACABIALACQAHADAFAFgAkFAVIgCgCIgDgCIAFAEgAi0gEIAHABIAGAAQADAAgCAKQAAAEAJABIALAAQAHAAAAgBIAJABIADgHIAAgEQgBgFACgDIACgGQgIgKgDAAIgBgBIgCgBIgFAAQgFAAgCABIgFAEQgGAEgHAAIgGgCIgDgBIgBAGQAAADgEABIgEAAQACAFAEAAgAAcAEIABAAIABABIgCgBgAjcgPIABACIABAAIACABQgDgGgBgBgAjRg8IgBABQgCgBgDAGIgCAEQgBAAAAAAQAAAAAAABQgBAAAAAAQAAABAAAAIAAACIABAJIAAAGIABABIAEAGIACADIAJAHIADgBQAGAAABgBIACgDQgDAAgBgDQAAgBAGgBIACgHIAEgFIAGgBQAFgDADgEQABgCAEAAIAIADIAJABIAEAAIADgCIABAAQAAADgJACIgHABIgFAEIgLADQgEACgCAEIAKABIAGAAIAEgEQACgCAHAAQAFAAAIACIAEABIAAgDIABgGIADgEQACgEAAgGQAAgHgFgIQgLACgFAAIgCANQgCAEgHgBIgHgBIACAAIAAgBIgFAAIgDAAQgBABAAAAQgBABAAAAQgBABAAAAQAAAAgBAAQgEgCgCAAQgBABAAAAQgBAAAAAAQgBAAAAgBQAAAAgBAAIgDgBIgMgGIAVgBQAAABAHAAIALAAQAJgBAAgDQgCgLADAAQgBgBAAAAQgBAAAAgBQgBAAAAAAQgBAAgBAAIABAEIgDAAIAAgFIgBAAQgFAAgNAIIgDACIgEADQgFADgEAAIgQgEIgCABgAgmgqIACAAIABgBIgDgBIAAACgAgwgqIAGAAIABAAIAAgDIAAAAIgHADgAg1gwIgCACIAFgDIgDABgABGhCIgCACIAFgDIgDABgAjEhAIAEgBQABAAAAAAQABgBAAAAQABAAAAAAQABAAABgBIAEAAIADgCIACAAQACgJACAAIACgBIAEgFQAAAAAAgBQAAAAAAAAQAAgBABAAQAAAAAAAAIADgCQADgDACAAIAIABIAIAAIAAADIgKABQgFAAgCACIgGAHIgDABIgCACIAFgDIABAAIAOABIAHABQABABAAAAQABAAAAABQABAAAAABQAAAAAAABIAAABIAFgBQAEgBACgEIgEAAQgEgCAAgDIgBgGQAAgIgHgEIgLgDIgFgDIgFgBIgDADIgNABQgDgCgIABIgGAAIgFABQgFAAgDAFQgBAAAAAAQgBAAAAABQAAAAAAABQgBAAAAABIgDADIgCAFIAAAGQAAAGADAGIACADIAHgBQAIAAAFACgAAcC/IAIAAIAHgBIAOAAIgDABQgHAFgGAAQgMAAgBgFgAg3CGIAEgVIgRgBIAAAUIgNgCIgGguIAgg3IAZA3IgMA0gAifBdIgDgBIAKAAIAFABIAGAAQgBAEgIgBQgEABgFgEgAivAZIAGAAIAFgBIAKAAIgDABQgFAEgEAAQgIAAgBgEgAEhAKIAFgVIgSgBIABAUIgOgDIgGgtIASg2IAnA2IgMA0gAgzAIIAGAAIAFgBIAKAAIgDABQgFADgEABQgIgBgBgDgAkjgCIAGAAIAFgBIAKAAIgCABQgFADgFAAQgIAAgBgDgADNhDQgCgBgMgBIgHgBIgIgCIgJABIgNgBIgEABIAHgEIAKgGIABgBIADgGIAAgFQgBgEABgDIACgFQgGgKgDAAIgDgBIgFgBIgGACIgEADQgGAEgGAAIgGgCQgCgBgEABQgJABgDgEQABgBAGgBQABgCAGAAIAMACIAFAAIADgEQACgCAHAAIAMACIADABIAAgDQAAgDABgCIACgDQADgEAAgGQAAgGgFgHIgPACIgBALQgCADgGAAIgHgBIACAAIAAgBIgEAAIgDAAQgBABAAABQAAAAgBAAQAAABgBAAQAAAAAAAAQgEgCgCAAIgDAAIgDgBIgLgEIATgCQAAACAGAAIAKAAQAIgCAAgDQgCgKADAAIAGAAIAFAAQAEgBACgFIgEAAQgBAAAAAAQgBgBAAAAQgBgBAAAAQAAgBAAAAIgBgHQAAgGgHgEIgJgCIgEgDIgHgBQgIgCAAgDIABAAIACABIAEABIAIgBIAHgCQAEAAABABQACAEAFADIAFABIAEADIADAKIACAEQABABAGAAIACABIAIgGIADgDIADgGQABgBAFAAIAHAAQAJAAALgEIAIABIAAABIgGADIgIABQgIAJgEgBIgEgBIgFABIgBABIgBAAQgCABgDAFIADAAIAMAAQAEAAAGgCIAKACIAFgCIAGgEIAEAAQgBAFgEgBIABACQAAACgFACIgLACQgEgCgHAAIgFABIgEABQgFAAgDAEQAAAAgBAAQAAABAAAAQgBAAAAABQAAAAAAABIgDADIgCAEIAAAGQAAAGADAFIABACIAHgBQAHAAAFACQAAAAABAAQABAAAAAAQABAAAAAAQAAAAAAgBIAEgCIAEAAIADgCIACAAQACgHABgBIACgBIAEgEIABgDIACgBQADgCACAAIAHABIAHAAIAAACIgJABQgEABgCABIgFAGIgDABIgCACIAFgDIABAAIAMABIAGABQABABABAAQAAAAAAAAQABABAAAAQAAABAAABQAAAAAAABQAAAAAAAAQgBABAAAAQAAAAgBAAIgFgCIgEgBIAAAEIgCAAIgBgEIAAAAQgFgBgLAHIgDADIgEABQgFADgDAAIgPgDIgBABIgBAAQgCAAgCAFIgCADQgBAAAAABQAAAAAAAAQgBAAAAABQAAAAAAAAIAAACIABAIIgBAIIgCAGIABAFIABACIAHAHIAAAAIABABIAIABQAEACADADgAB/hGIAGAAIAEgBIAJAAIgCABQgEADgEAAQgIAAgBgDg");
	this.shape_12.setTransform(701.825,72);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#2B2016").s().p("AAWBIQgCgCgNgBIgHgBIgIgCIgLABIgOgBIgFAAIAIgEIALgGIABgCIADgGIAAgFQAAgFABgEIACgGQgHgKgDAAIgCgBIgCgBIgFAAQgEAAgCABIgFAFQgGADgHAAIgHgBQgCgBgFABQgKAAgDgEQABgBAGgCQACgBAHAAIAMABIAGAAIAEgDQACgCAHAAQAFAAAJACIADABIAAgDIABgGIADgEQADgDAAgHQAAgGgGgIQgLACgFAAIgCAMQgCAEgGAAIgIgBIADAAIAAgBIgFgBIgEAAQAAABgBABQAAAAgBABQAAAAAAAAQgBABAAAAQgEgDgDABQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAIgDgCIgMgFIAUgBQAAABAIAAIALAAQAIgBAAgEQgCgLAEAAIAGAAIAGgBQAEAAADgFIgFAAQgEgBAAgDIgBgHQABgHgIgEIgLgDIgEgEIgHgBQgJgCAAgDIAAAAIADACIAEAAIAJgBIAIgDQAEAAACACQACAEAFADIAGABIAEAFIADALIADAEQABABAGAAIADAAIAIgGIADgDIADgGQACgCAFABIAIAAQAKAAAMgGIAJABIAAACIgGADIgJACQgKAJgDAAIgFgBIgFABIgCAAIgBABQgCAAgDAGIADAAIANAAQAFAAAHgCIAKACIAGgCIAGgEIAFAAQgBAEgFAAIABACQABACgGADIgNACQgDgCgIAAIgGABIgFABQgFgBgDAFQgBAAAAABQgBAAAAAAQAAABAAAAQgBABAAABIgDADIgCAEIAAAGQAAAHADAEIACAEIAHgBQAIAAAFACIAEgBQABAAAAgBQABAAAAAAQABgBAAAAQABAAABAAIAEgBIADgCIACAAQACgIACAAIACgBIAEgEQAAgBAAAAQAAgBAAAAQAAAAABAAQAAgBAAAAIADgCQADgCACAAIAIABIAIAAIAAACIgKABQgFABgCACIgGAGIgDACIgCABQACAAADgDIABAAIAOACIAHABQABAAAAAAQABABAAAAQABABAAAAQAAABAAAAQAAABAAAAQAAAAAAAAQgBABAAAAQAAAAgBAAIgGgBQgBAAAAgBQAAAAgBAAQgBAAAAgBQgBAAgBAAIAEAQQAAADgDAGQgCAEAAAEQAAADACAEQADADAAADQAAAFgHAAQgIAAAAgHQAAgCADgFQACgHABgBQAFgKAAgIIgCgLIgBAAQgFAAgNAHIgDACIgEACQgFAEgEAAIgQgFIgCABIgBABQgCAAgDAFIgCAEIgCADIAAACIABAJIgBAIIgCAHIABAGIABACQAEAEAEADIAAABIABAAIAJACQAFABADAFgABDAnIABACIgBABQAAAAAAABQABAAAAABQAAAAABABQAAAAABAAIABAAQAEgBgFgHQAAAAgBABQgBAAAAAAQAAAAgBAAQAAABAAAAgAg/BEIAGAAIAFgBIAKAAIgCABQgFAEgFgBQgIABgBgEg");
	this.shape_13.setTransform(432.675,61.45);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#2B2016").s().p("AguD3QgBgLADgIQACgIAEAAQAFgBADAIQAEAHABAMIAAACIgVABIAAgCgACgDoIAAgCQABgLADgIQAEgIAEAAQAEAAADAJQACAIgBALIAAACgAgEDTIgGABIgBgHIAGgBIgBgHIAGgBIAAAHIAHgBIABAHIgHABIACAPIgFABgABmDaQgBgMADgIQACgJAEABQAFgBADAIQAEAHABAMIAAACIgVACIAAgCgAi9AYIAUAAIANh+IgYiSIBFCGIAcCKIAWAAIAAAcIAeAAIAAAcIAfAAIAAgcIAeAAIAAAcIAnAAIAAgcIApAAIAAAbIAsAAIAAgbIAkAAIAAB6Qi+gCi9AbgAiNgTQgFAKgBAMIAqAAQgBgMgGgKQgFgKgJAAQgJAAgGAKg");
	this.shape_14.setTransform(59.625,66.6);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#2B2016").s().p("AjjDyQgCgTAFgMQAEgOAGAAQAHgBAGANQAFAMACASIAAAEIghADIAAgEgAifC3IgLABIgCgKIALgBIgCgMIAKgBIACAMIALgCIABALIgKABIACAYIgJABgADICnIABgcIAPABIgCAcgAghB/IAWgBIADAoIgXACgAmKBzIgKACIgCgLIALgBIgCgMIAJAAIACALIAMgCIABALIgLABIADAYIgKABgAF+BVIAXgCIACApIgXACgAiPBPIAOgBIACAcIgPABgAADBJIAQgBIABAbIgPABgABABNIABgbIAPABIgCAbgAj0hqIAOAAIAAiLIATAAIAAAaIASAAIAAgaIARAAIAAAaIAZAAIAAgaIATAAIAACLIAQAAIAAAUICAg4IB8A4IAAB4Qi/gBi9Abg");
	this.shape_15.setTransform(377.2,68.95);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#060403").s().p("ADLAkIgBguIApACIgKAxgAAYAWIgJg0IApgCIAAA4gAjxAGIgBguIApACIgLAxg");
	this.shape_16.setTransform(569.825,90.875);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#2B2016").s().p("ADnCFIALgyIgpgCIABAvIgfgFIgOhrIBLh9IA4B9IgbB5gAA3B0IAAg5IgpACIAJA1IgbABIgbh4IAkh8IBeB8IgNB6gAjVBnIALgyIgqgCIABAvIgegFIgPhqIBfh7IAlB7IgbB5g");
	this.shape_17.setTransform(569.95,81.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11}]}).wait(1));

	// Layer_8
	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#543F2C").s().p("EhJlAC7IAAiLQE+B4NHjsQNHjtNBDuQKMDHJ2iEQL8ifJgAQQKRAWJDCAQJDCALVicQL8iRJ4DWIAACLg");
	this.shape_18.setTransform(471,94.1125);

	this.timeline.addTween(cjs.Tween.get(this.shape_18).wait(1));

	// Layer_2
	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#453324").s().p("EhJlAEOIAAjIQJ5k2L7DRQLVDiJDi5QJDi5KSgfQJfgYL7DmQJ3C/KNkfQNAlZNHFXQNGFVE/itIAADIg");
	this.shape_19.setTransform(471,85.7476);

	this.timeline.addTween(cjs.Tween.get(this.shape_19).wait(1));

	// Layer_10
	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.lf(["#542222","#453324","#543F2C"],[0,0.757,1],0,-34.2,0,-208.9).s().p("EhJlAhcMAAAhC3MCTLAAAMAAABC3g");
	this.shape_20.setTransform(471,321.825);

	this.timeline.addTween(cjs.Tween.get(this.shape_20).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,41.7,942,494.2), null);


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


(lib.skelton6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#B4B09B").ss(2.5,1,1).p("AAmgqIAPAZIg1AAIgOAjIgmAAIAAAZ");
	this.shape.setTransform(15.575,12.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AA3mDIgdAAIiOADIgLACQgWAFgVAIQg7AVgoAtQgoAsgSA9QgQA5ACBOQABATABASIAmCoQALAuBpBAQBqA/gBAfQgBAgAlAFQAlAGAugBQAvgCAsgMQAsgMgBg0QgBg1A0gHQAggFAiglQAjglAQhbIABidQgIgtgSgsQgehNg5hGQgcgig0gSQgZgJgvgJQgKgCgMgCgADzg4QAVgOAJgVQAJgWgNgmQgMgngZAEQgYAEgMAnQgNAmgjAJQgjAJAKAOQAKAOAUAQQAVAPAXgHQAYgHAWgOgAiiiBQA0AkAggDQAggDAAAYQAAAZgeAWQgfAWgwgIQgDAAgDgBQgrgLgXgqQgWgqASgcQARgcA0Alg");
	this.shape_1.setTransform(34.2086,38.9077);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B2AFAD").s().p("AhzAXQADgXApgUIAIgFIAOgFQAPgGAJgBQgJABgPAHIgOAHIgIAFQgpAagDAdIAAgPgABqAIQgKgRgPgLQgMgJgWASQgXATgTgWIgFgGQgMgPgLgCQALACAMAMIAFAEQATATAXgQQAWgPAMAIQAPAJAKAOQAKANAAANIgBAJQgBgNgIgOg");
	this.shape_2.setTransform(37.775,54.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#95B777").s().p("AgPAAIAEAAIAbAAg");
	this.shape_3.setTransform(25.825,0.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#009900").s().p("Ag1gBIAfAAIBeABIiPACIASgDg");
	this.shape_4.setTransform(29.675,0.225);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgkDbQgLg0gQACQgjAFABgTIAAgSIAAgBIAAgCQADgdAogaIAIgGIAOgGQAPgHAJgCIACAAIABAAQAJACANAPIAGAGQASAXAXgTQAXgTALAJQAQAMAJARQAIAOACANIAAAHQAAAcgHABQgIACgWAkQgXAkgJgNIgPgUQgGgIgOgIQgOgKgPAFQgQAEgEAoQgCASgEAAQgEAAgGgegAgHhrQAMgtAyAqIAqBuIiHABgAithLIgGgBQgrgLgXgqQgWgqASgcQARgdA0AlQA0AlAggDQAggEAAAZQAAAYgeAWQgXARghAAQgLAAgMgCgACHhpQgUgPgKgOQgKgOAjgJQAjgKANgmQAMgmAYgEQAZgEAMAmQANAngJAVQgJAWgVAOQgWANgYAIQgHACgHAAQgQAAgOgLg");
	this.shape_5.setTransform(36.047,45.0757);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E7E3E1").s().p("AgsF/QglgFABggQABgfhqg/QhphAgLguIgmioIgCglQgChOAQg5QASg9AogsQAogtA7gVQAVgIAWgFIALgCICOgDIAdAAIAWAEQAvAJAZAJQA0ASAcAiQA5BGAeBNQASAsAIAtIgBCdQgQBbgjAlQgiAlggAFQg0AHABA1QABA0gsAMQgsAMgvACIgOAAQglAAgggFgAgSEZQALA0AFgoQADgoAQgFQAQgEAOAJQAOAJAGAIIAPAUQAJAMAXgkQAWgkAIgCQAHAAAAgcIAAgHIAAgJQAAgNgKgOQgJgOgQgKQgLgHgXAPQgXAQgSgTIgGgFQgNgLgKgCIgBAAIgCAAQgJABgOAGIgOAFIgIAEQgoAVgDAYIAAAPIAAACIAAABIAAASQgBASAjgEIABAAQAQAAAKAygAAKguIgeBtICHgDIgqhsQgYgUgPAAQgRAAgHAWgAjniKQgSAcAWAqQAXAqArALIAGABQAwAIAfgWQAegWAAgZQAAgYggADQggADg0gkQgdgVgSAAQgOAAgIAMgADoi6QgYAEgMAnQgNAmgjAJQgjAJAKAOQAKAOAUAQQAVAPAXgHQAYgHAWgOQAVgOAJgVQAJgWgNgmQgLgjgVAAIgFAAgAjvjeIAAgZIAmAAIAOgkIA3AAIgPgZIAPAZIg3AAIgOAkIgmAAg");
	this.shape_6.setTransform(34.2086,38.9077);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.skelton6, new cjs.Rectangle(-1.2,-1.1,70.9,80.1), null);


(lib.skelton5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABKgFIA2AAQA+AfgjAQIhSAAABKgFQgFAFgNAIIARAiAAAAqQgtAOhGgOQhEgJAUghQATgvArgBQA4gDA2AfIgJA+IBJAAAAJgUQADACADACIgGgEQBTgGgSAV");
	this.shape.setTransform(16.8009,4.92);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AhzAqQhEgJAUghQATgvArgBQA4gDA2AfIgJA+QgWAHgdAAQgdAAgjgHgABJAqIgRgiQANgIAFgFIA2AAQA+AfgjAQgAAAAqIAJg+IAGAEIgGgEQBTgGgSAVQgFAFgNAIIARAigAAJgUIAAAAg");
	this.shape_1.setTransform(16.8009,4.92);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.skelton5, new cjs.Rectangle(-1.2,-1.2,36.1,12.299999999999999), null);


(lib.skelton4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhYhiQAXgGAUAVIAFAjICkAyQAVgbAfAWQAZAOgGATQgDAJgJAJIgHAIIgQARIgQAQQgDACgEACQgaAKgWgXIgEgjIikgzQgVAbgfgVQgKgFgFgHQgaAGgTgZIAAgjIidhJQgZAagcgaQghgaAhgaIArgkQAggNAWAdIAAAjICcBIQAagZAcAZQADADADADgADbCHIgMAOIgXgaIgvgeAFuBKIADABIAyA5IgmAZIgkguIhQgeIAYgjIg1AEIgpgUAFdBmIARgcADbCHIAfgeIg1gFIglgbAEJBRIgLAPIgagUIg0gUAEqCrIAXgXIACABIAnBBIgqASIgbg0IhKgtAEmAxIBIAZAD+BtIBDAnAiSgMQgNgRAVgXIAmgoQAGgEAGgC");
	this.shape.setTransform(41.3875,22.7762);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AElC0IhKgtIAjgaIBDAnIgXAXIAXgXIACABIAnBBIgqASgAFZBvIhQgeIgLAPIgagUIg0gUIgQARIAlAbIA1AFIgfAeIgMAOIgXgaIgvgeIAHgEIAQgQIgQAQIgHAEQgaAKgWgXIgEgjIikgzQgVAbgfgVQgKgFgFgHQgFgGAAgIQAAgMANgOIAmgoQAGgEAGgCQAXgGAUAVIAFAjICkAyQAVgbAfAWQAZAOgGATQgDAJgJAJIgHAIIAHgIQAJgJADgJIApAUIA1gEIgYAjIAYgjIAFADIBIAZIgRAcIARgcIADABIAyA5IgmAZgAi/gfIAAgjIidhJQgZAagcgaQghgaAhgaIArgkQAggNAWAdIAAAjICcBIQAagZAcAZIAGAGQgGACgGAEIgmAoQgNAOAAAMQAAAIAFAGIgKABQgUAAgPgUgAhYhiIAAAAg");
	this.shape_1.setTransform(41.3875,22.7762);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.skelton4, new cjs.Rectangle(-1.7,-1.7,86.2,49), null);


(lib.skelton3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAMDIIg6gXQgHgFgEgGQgRgWAPgfIAkgWIgOjMQgngKAKgsQAHgiAXgDQAKAAAOAFIA7AYQADADAEADQAWAYgPAiIglAWIAODKQAnAMgKArQgDAOgFAJQgNAWgigNg");
	this.shape.setTransform(5.5883,17.0529,0.8431,0.8431);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AAMDIIg6gXQgHgFgEgGQgRgWAPgfIAkgWIgOjMQgngKAKgsQAHgiAXgDQAKAAAOAFIA7AYIAHAGQAWAYgPAiIglAWIAODKQAnAMgKArQgDAOgFAJQgIAOgRAAQgJAAgNgFg");
	this.shape_1.setTransform(5.5883,17.0529,0.8431,0.8431);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.skelton3, new cjs.Rectangle(-1.5,-1.4,14.2,37), null);


(lib.skelton2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABok8QBhgjBsAKQAnAggGAwIg8AeIgegwQhegGhGAWQgJAggIAgQgJAmgIAmQBBADAhAXQAfAVABAnQgdAdgUgeQgFgshSgKQgbCOgBCIQAAAVAAAWQg8AsgtgsQABgLABgLQAMiRAiiRQAEgPAEgPQAJgmAMgnQADgMAFgSQAGgTAIgZQAKgeAMgeQANgjAOgkIA9ATQgLAegJAeQgIAbgIAaABWjlQCDAHACBQQgVAVgRgLQgGgEgFgHQgUgxhPgHAiyhWQgDgLABgOQACgeALgVQAOgcAdgMQBhgjAbARAAklEQjNgBijA5QgdAhA6AXQAnAkA+gBIAMgkIAAgYQAbgJAegFQBEgOBPABAiVgsQgYgOgFgcQgiAYgDA4QgDA6AzAPQA4AQgYgoQgsgNAOguQAFgQALgMQAIAEAJADQA4AQgYgoQgIgDgHgEQAcgMAsgEAA2h7QgDAPgDAQAgjhyQgWgOhEAVQgBAAgBAAQgDABgDABQABgIACgIQASg7BogKAhzhEQgUgMACgZAhbDOIhmAqQggAwA5A2QAcASA6ATQBBAbBAg6QA9g3AehYQAcgqhJgJIhJAY");
	this.shape.setTransform(34.2654,39.5647);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AhSGDQg6gTgcgSQg5g2AggwIBmgqIAIABQAMiRAiiRIAIgeQAJgmAMgnIAIgeIgIAeQhoAKgSA7QgCAIgBAIQgCAZAUAMIgKgnQBEgVAWAOIAGABIgIAeIgGgBQgsAEgcAMQAHAEAIADQAYAog4gQQgJgDgIgEQgYgOgFgcQAFAcAYAOQgLAMgFAQQgOAuAsANQAYAog4gQQgzgPADg6QADg4AigYQgDgLABgOQACgeALgVQAOgcAdgMQBhgjAbARIAOgsIAWg8IAbhHIA9ATIgUA8IgQA1IAQg1QBhgjBsAKQAnAggGAwIg8AeIgegwQhegGhGAWIgRBAQgJAmgIAmQBBADAhAXQAfAVABAnQgdAdgUgeQgFgshSgKIAGgfIgGAfQgbCOgBCIIBJgYQBJAJgcAqQgeBYg9A3QgsAogsAAQgUAAgVgJgAhVDlQAXAWAaAAQAbAAAdgWIAAgWIAAgVIAAAVIAAAWQgdAWgbAAQgaAAgXgWIACgWIgCAWIAAAAgAgdhxgAC1iEQgGgEgFgHQgUgxhPgHIAPgeQCDAHACBQQgOAOgMAAQgGAAgGgEgAkvjUQg6gXAdghQCjg5DNABIgWA8QhPgBhEAOQgeAFgbAJIAAAYIgMAkIgCAAQg8AAgngjgAAklEIAAAAg");
	this.shape_1.setTransform(34.2654,39.5647);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.skelton2, new cjs.Rectangle(-1.2,-1.2,71,81.60000000000001), null);


(lib.skelton1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAMDIIg6gXQgHgFgEgGQgRgWAPgfIAkgWIgOjMQgngKAKgsQAHgiAXgDQAKAAAOAFIA7AYQADADAEADQAWAYgPAiIglAWIAODKQAnAMgKArQgDAOgFAJQgNAWgigNg");
	this.shape.setTransform(6.8657,20.4642);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AAMDIIg6gXQgHgFgEgGQgRgWAPgfIAkgWIgOjMQgngKAKgsQAHgiAXgDQAKAAAOAFIA7AYIAHAGQAWAYgPAiIglAWIAODKQAnAMgKArQgDAOgFAJQgIAOgRAAQgJAAgNgFg");
	this.shape_1.setTransform(6.8657,20.4642);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.skelton1, new cjs.Rectangle(-1.2,-1.2,16.2,43.400000000000006), null);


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


(lib.shoecopy2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("Agkg3QgdAjgxAkQAJAmAoApQARAQAjgeQAigdA0g1QAzg2gLgeQhIgsg2Beg");
	this.shape.setTransform(-1.1721,3.9884);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0066FF").s().p("AhBBfQgogpgJgmQAxgkAdgjIAXAUQA2heBIAsQALAegzA2Qg0A1giAdQgXATgPAAQgIAAgGgFg");
	this.shape_1.setTransform(-1.1721,3.9884);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.6,-7,24.9,22.1);


(lib.shadow = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.rf(["rgba(0,0,0,0.698)","rgba(0,0,0,0)"],[0,1],1.1,-0.5,0,1.1,-0.5,57.3).s().p("AmGGHQiiiiAAjlQAAjkCiiiQCiiiDkAAQDlAACiCiQCiCiAADkQAADliiCiQiiCijlAAQjkAAiiiig");
	this.shape.setTransform(55.3,55.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadow, new cjs.Rectangle(0,0,110.6,110.6), null);


(lib.scarecrow6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#918C3D").ss(2,1,1).p("AgyAAIgNgnIAegLIAHAVAgrhRIAKAfIAigNIAggMIANAxIAZAAAAhgaIANAAIARBGIgrAVIASAbAABg/IAFAWAgFhbIAGAcAAUBBIgPgeAAUBBIg0AAIgShBIAOgEAhHAFIAVgF");
	this.shape.setTransform(31.45,76.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AE6BrQAshJBmgcIhngJQACg5BtgDQg3ghhbAOQAygtBZgeQgXgDgPgDQg3gHggANQACgPAHgMQAXgqBUgSQhlgkhvBXQgBgBgBgBQASgOARgPQBjhtikBGQgSAKgRAIQg0hxAJhcQAEgZhGgOQiNgcijAkQhVATAbAyQA3CBAFCFQAnAEApgCQBGgDBNgVQAfgJAigMQAvgSAygXQALgFALgGABAgyIBGhQQA2gaAygnAE6BrQADgYAAgaQAAgNgNgOQADgTgQgTQAKgcgUgdQANgMgEgMQgIgkgdgVQAEgfgRgQAjuiWQgngEglgKQhUgIAiAuAkGDzQgpg7hsgZQAdgqBZAPQgsg3h9APQBqhEAuAzQgNhDiQgXQBUgnBOA2Qgfhmh7gbQAtgCAyAFQACADADADQBcAdBUAJQCvATCOhDAkGDzQgQguAkgdQgZgvA+gRIgcgPQgZgWAGgiQAYgQAkAIQgZgyAuADIgTghIAHgbAkGDzQgLAHgEAJQgFAIACAJQACAKAKALQAKAAAJAVQAXAYASAIQASAIAPAMQAmAwAxgFQAGgBAHgCQABADAAAEIAFgBAhKGhIgNAFAlTHCQAsgWAmAaQAmAbBDgSIBBgpAhKGhQAFAKAGAHQgnAPgWAiQCggSAtAmQAugrBqAMQgkgYgMggIABAAQAEgCADgFQACgFgBgNQgBgIgBgEQAAgCgBgCQAogOAJg2QAXgQAJgUQAIgSgHgTQAogZgWgoQAUgdADghAlFGNQA4gXA5AqQA8AhBBgbADLC0IAJApADLC0IAbgKADBCIIAKAsAA4DlIBFgYIBOgZAByCsIALAhIANAlAAhDIIAXAdIAbAgAgTD+IAAAjAgxEIIAegKIBLgZAgTDZIAAAlAgmgJIhggeAhLGaQACABAQAB");
	this.shape_1.setTransform(46.75,50.2422);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhaD0QgFAAgDgEIgCgDQgCgDABgEIABgDIgDgDIgDgFIAAgEIANAAQgMgGAEgCQAEgEAFABQCCAQBjgyQAEgDAFACQAFABACAFIABADIABAEQACAEAAAIQABANgCAFQgCAFgFACIgBAAQhTAdhZAAQghAAghgEgAiThHQgFgGADgLQgJgHgDgMIgBgJQAAgQAMgKIABgBIAAgDQgDgJAFgGQAPgTAVAAQAEAAAFAGQAPgCALAPQAKANgCARIAAAAIAAABQAHAGAAAIIgBAMQgEARgQAKQgIAZgVAAQgVAAgPgTgABMiLIgCgEIAAgDQgBgFACgFQgNgJAAgRIAAgCQAAgEABgEIAAgBQADgKAJgHIgBgDQgBgEABgEQAAgFACgDQAPgSAVAAQAFAAAEAGQAPgCAMAOQAIAKAAANIAAAFIgBACQAIAIAAAHIAAADQgBAYgVAMQgIAZgVAAQgVAAgPgTg");
	this.shape_2.setTransform(50.425,69.9179);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCC456").s().p("AiNFKQAWgjAmgOQgGgIgEgKIAEgBIgEABIgCgGIATABIgNAAIAAAEIADAGIADADIgBADQgBAEACADIACACQADAEAFABQB8AOBygoQAMAhAkAYQhqgNgtArQgtgmigATgAjBDZQgPgNgRgHQgSgIgXgZQgJgUgLAAQgKgLgBgKQgCgKAEgIIABAAQAPgFgBgKQgPguAjgeQgYguA+gQIgcgPQgagXAHgiQAYgQAjAJQgYgzAuACIgTggIAGgbQCvATCOhEIhGBRIBGhRQA2gaAygmIACABQARARgEAeQAdAVAIAlQAEAMgNALQAUAdgKAdQAQATgDAUQANANAAAOQAAAZgDAZQgDAhgUAbQAXApgoAZQAGASgIATQgJAUgWAQQgKA2goANIgBgCQgCgFgFgCQgFgBgEACQhjAziCgRQgFAAgEADQgEADAMAFIgTgBIgNACIgKABQgqAAgjgrgAiVCsIARAbIgRgbIAqgVIgRhHIAaAAIgaAAIgMgxIghAMIAhgMIAMAxIgNAAIANAAIARBHIgqAVgAjdBqIATBCIA1AAIgPgeIAPAeIg1AAIgThCIAOgEIgOAEgAgkBkIAAAkIAAgkIBLgZIAaAgIgaggIBEgXIANAkIgNgkIgLgiIALAiIhEAXIgYgdIAYAdIhLAZIAAglIAAAlIgeAKIAegKgAjxBwIAUgGIgMgnIAegLIAHAVIgHgVIAigNIAFAWIgFgWIgHgcIAHAcIgiANIgLgfIALAfIgeALIAMAngADCBDIgJgpIAbgJIgbAJIgKgqIAKAqIhOAaIBOgagAiAh2QgFAGADAKIAAADIgBABQgMAKAAAPIABAKQADALAJAIQgDAKAFAGQAPATAVAAQAVAAAIgZQAQgJAEgRIABgNQAAgHgHgHIAAgBQACgRgKgNQgLgOgPACQgFgGgEAAQgVAAgPASgABfi5QgCADAAAEQgBAEABAFIABACQgJAHgDALIAAABQgBADAAAFIAAABQAAARANAKQgCAFABAEIAAAEIACAEQAPASAVAAQAVAAAIgZQAVgMABgYIAAgCQAAgIgIgHIABgDIAAgEQAAgNgIgKQgMgPgPACQgEgGgFAAQgVAAgPATgAg3ijIhhgdgAhdEBIAAAAgAAnBLgAjLA4gAjLA4gAipArgAC5AagAB0kcg");
	this.shape_3.setTransform(48.5192,65.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#010101").s().p("AiXBmQhUgJhbgdIgFgGQgiguBTAIQAlAKAnAEQAnAEApgCQBGgDBMgVQAggJAigLQAvgSAygXIAWgLIAjgSQCkhGhjBtQgRAPgSAOQgyAmg2AaQhwA0iBAAQglAAgngEg");
	this.shape_4.setTransform(43.5311,31.7361);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AisCuQgEiFg4iAQgagyBUgTQCkgkCMAcQBGAOgEAZQgIBcAzBwIgWALQgyAXgvASQgiAMggAJQhMAVhGADIgbABQgbAAgagDg");
	this.shape_5.setTransform(40.1337,17.7006);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#777332").s().p("AmbClQAdgqBZAPQgsg3h8APQBphEAuAzQgNhDiQgXQBUgnBOA1Qgfhlh6gbQAtgCAxAFIAGAGQBbAdBUAJIgGAbIATAhQgvgDAZAyQgkgIgXAQQgHAiAZAWIAcAPQg9ARAYAvQgjAdAPAuQgpg7hsgZgAE8A/QAAgNgMgOQACgTgQgTQAKgcgTgdQANgMgFgMQgHgkgdgVQADgfgQgQQBvhXBkAkQhTASgYAqQgGAMgDAPQAhgNA3AHIAmAGQhZAegyAtQBcgOA2AhQhtADgCA4IBnAKQhlAcgtBJQADgYgBgag");
	this.shape_6.setTransform(46.75,49.6085);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#BCB54F").s().p("AAAgMIAIAAIgQAZQADgNAFgMg");
	this.shape_7.setTransform(81.15,33.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.scarecrow6, new cjs.Rectangle(-1.2,-1.2,96,103), null);


(lib.scarecrow5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABdgIIBsA4IBOAAIAAAeIhSAAIAqBOIgqAJIgihOIhOgkIhJgVIAABNIkijbABdgIIgoADIAgA4AjvikIFKBxIAqAnIgoAE");
	this.shape.setTransform(29.2,17.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AgCAJIhPgiIgfg5IAogEIBrA5IBOAAIAAAeIhSAAIAqBNIgqAJg");
	this.shape_1.setTransform(45.8,25.175);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCC456").s().p("AjNhTIAng0IFKBxIAqAmIgoADIgoAEIAfA5IhIgVIAABNg");
	this.shape_2.setTransform(21.925,14.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.scarecrow5, new cjs.Rectangle(0.1,-0.3,58.3,35.4), null);


(lib.scarecrow4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#918C3D").ss(2,1,1).p("AARgPIAWgIIATgGAgQg4IAlgLIASAsIAPAlIAQAAAgWhEIAGAMIAJARAg2gLIAPgGAhFgFIAPgGIgNgeIAzgPAg+AcIAVgHIgNggAAlAOIARAAIANAfIguAMIgrALIgTgvIAQgGAAdBFIgIgMIgLgQ");
	this.shape.setTransform(33.825,12.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AiXivIgDgdQgPg/A5gRIAWAAIAdhbIDjAhQgQAwBkAlQA3ASgeAnIhSBlQgIAIgEAKQAhAbgjAbQACAJAFAJIAfAwQgJAtgdAeQgKALgNAIIgJAjIgJAjQAWAZghATIAsB/Iheg1Ig4AbIgtg4Ig5BUIgfhhIg2BWIAAhoIh3A4ICJiKQg0gXAhggIgahKQgRgcAdgfIAqhHQgohAAcgfgAhsghIhJAYAgHgGQgSgRgRgRQg0g2g5hRAhHAMQgUgVgRgYQgRgWgOgZAhHAMIh6AmAC1hRIjfApACTCoQiDg4hXhkACzgbIi6AVACzByQhpgwhRhIAinB8QCzCBB+gyAB/D3QidA0h2h4");
	this.shape_1.setTransform(28.5575,28.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#47441E").s().p("AiSCIQg0gYAhgfQCzCBB+gyQAWAZgiATQgvAPgsAAQhkAAhThTgAhGgeQgTgWgSgYQASAYATAWIh5AlQgSgbAeggIBIgYQgQgWgOgZQgohAAcgfQA4BRA1A2IAjAiQBRBIBpAwQgKAKgNAJIgJAjQiDg4hYhjgAgFgxIgjgiIDegpQAiAbgkAbIi5AVIAAAAg");
	this.shape_2.setTransform(28.3999,33.2483);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCC456").s().p("AhwEXIg2BWIAAhnIh3A3ICJiKQB2B4Cdg0IAsB/Iheg2Ig4AcIgtg4Ig5BTgAinB8IgahKIB6gmQBXBkCDA4IgJAjQgjAOgnAAQhkAAiDhdgAgHgGIC6gVQACAJAFAKIAfAvQgJAtgdAeQhpgwhRhIgAiLhPQAOAYARAXIhJAXgAiXivIgDgcQgPhAA5gRIAWAAIAdhaIDjAgQgQAwBkAlQA3ASgeAnIhSBlQgIAJgEAJIjfApQg0g2g5hRg");
	this.shape_3.setTransform(28.5575,28.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.scarecrow4, new cjs.Rectangle(-1.2,-9.9,59.6,77.60000000000001), null);


(lib.scarecrow3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AA/jBIAgGOIg1hFIgYA/IgQg+IgpAhIgFg4IgyAfIBkldg");
	this.shape.setTransform(9.475,20.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCC456").s().p("AAqCIIgYA/IgQg+IgpAhIgFg4IgyAfIBkldIA5ALIAgGOg");
	this.shape_1.setTransform(9.475,20.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.scarecrow3, new cjs.Rectangle(-1.2,-1.2,21.4,43.400000000000006), null);


(lib.scarecrow2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AA2jOIAAGUQgYASgggSIADi+IgUASQgfgKgDgYIA7guIAAiYg");
	this.shape.setTransform(5.4,20.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AgCDHIAEjAIgVATQgfgKgDgYIA7gvIAAiXIAwAAIAAGVQgMAIgOAAQgOAAgQgIg");
	this.shape_1.setTransform(5.4,20.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.scarecrow2, new cjs.Rectangle(-1.2,-1.2,13.299999999999999,43.900000000000006), null);


(lib.scarecrow1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AA8gDIB0AZIBOAAIAVBaIh9goIAmBEIgmAHIhhhiIg/gTIAABEIkIjPIAYglIE1BqIAkAiIgjADIgjADIAcAx");
	this.shape.setTransform(27.5,14.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AhggWIgcgyIAjgDIBzAbIBNAAIAWBZIh8goIAlBDIglAIg");
	this.shape_1.setTransform(42.5,21.875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCC456").s().p("Ai4hVIAYglIE0BrIAlAhIgjADIgjACIAbAzIg/gTIAABDg");
	this.shape_2.setTransform(18.525,12.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.scarecrow1, new cjs.Rectangle(-1.2,-1.2,57.5,31.9), null);


(lib.pumpkin6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AiUBOQgegcgNgaQgVgrAcgjIBcBSIABAAIABgCIAZhfIA6AjIAagoIAbAfIAugqIArBJIAdhXQBFAgg7BdIgSAAIg4AcIgrgYIgeAuIg2gXIgVAdIgoASg");
	this.shape.setTransform(56.2877,74.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AjQhfQA9AXAmAkQAzAuALBGIjDAxQBXhog1h4gAA+iAQANACAMAEQBzAcApBtIjAAyQAjhYgYhpg");
	this.shape_1.setTransform(55.825,44.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#B46C00").ss(2.5,1,1).p("AEkkSQAwBgAOBWQACANABAMQACAQAAAQQADBOgdBHACiksQAPAkALAjAAFjyQgIAygFAxAk0CIQgzhYAAhbQAAgXAEgXQAJhGAmhIAirj6QhdC2ApC5QAQBJAkBJQABABAAABQAFAJAFAJADfg7QAFA8gGA8QAAABAAABQAAAAAAABQgBANgCANQgCANgCAMQgCAJgCAKAgNgJQABAzAFA0QAAABAAAAQABACAAACQAGA/AOA+AAfEjQACAFABAF");
	this.shape_2.setTransform(45.7335,55.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2.5,1,1).p("AC2kxQBAgbA/A5QAugWAoBJQAjBCASCnQAAABAAABQAAABAAAAQACARACATQASDHhEA8QhDA9ABgEQgjAzgrAGQgrAFgWAQQhNASgygBQgVAAgQgCQgCAAgBAAQgTgCgIgEQgRgIgaAPQhGAMhAgTQgCgBgDgBQAAAAgBAAQgCgBgDgBQgWgHgVgLQhsgOghhNQhZiCAIijQAAgCAAgCQABgIAAgHQACgTACgRQAAgBAAAAQAAgBAAgBQABgBAAgCQARiMA2hAQA9hJA3AYQA5AqA2AVQABAAABAAQAEACAEACQBKAaBEgNQBDgNA+g0QAagWAZgdQhLgRhaABQgFg5AtgnQgZg2hBAMQAHBShAA/QhfAMhMAh");
	this.shape_3.setTransform(45.5708,46.2349);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgOgmIBJAwIh0Adg");
	this.shape_4.setTransform(58.55,60.05);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#669900").s().p("AhkB5IgJgDIgBgBQg2gVg5gqQBMghBfgMQA+g+gGhSQBCgMAZA2QgtAnAFA4QBZgBBMARQgZAdgbAWQg9A0hEANQgWAEgXAAQgvAAgxgRg");
	this.shape_5.setTransform(41.6,13.8076);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF9900").s().p("AiyF5IgFgBIgBgBIgFgBQgWgIgVgLQhsgOghhNQhZiCAIiiIAAgEIABgPIAEglIAAgBIAAgBIABgEQARiMA2hAQA9hJA3AYQA5AqA2AVIACABIAIADQBKAaBEgNQBDgNA+g0QAagWAZgdQBAgbA/A5QAugWAoBJQAjBCASCoIAAACIAAABIAEAkQASDGhEA8QhDA9ABgEQgjAzgrAGQgrAFgWAQQhNASgygBIglgCIgDAAQgTgCgIgEQgRgIgaAPQgbAFgZAAQgqAAgogMgAAkE8IgDgKIADAKgAjdCEQAQBIAkBJIABACIAJASIgJgSIgBgCQgkhJgQhIQgNg6AAg5QAAh/BBh9QhBB9AAB/QAAA5ANA6gAgFBsIAAACIAAAEQAHA+AOA+QgOg+gHg+IAAgEIAAgCQgGgzgBg0QABA0AGAzgAllgcQAABbAzBXQgzhXAAhbQAAgXADgXQAKhGAmhIQgmBIgKBGQgDAXAAAXIAAAAgADgBPIgEAaIgEAYIgEAUIAEgUIAEgYIAEgaIAAgCIAAgBIAAAAQADghAAghQAAgbgCgbQACAbAAAbQAAAhgDAhIAAAAIAAABIAAACgAFOCAQAbhBAAhJIAAgLIgCgfIgDgZQgOhWgwhhQAwBhAOBWIADAZIACAfIAAALQAABJgbBBgABHBnIB1gdIhJgwgAgGiAQAEgyAIgxQgIAxgEAygAC+jWQgMgkgPgkQAPAkAMAkg");
	this.shape_6.setTransform(45.5708,53.6235);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pumpkin6, new cjs.Rectangle(-1.2,-1.2,93.60000000000001,95), null);


(lib.pumpkin5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AkgiJQACAQg4AhQhPApC+BjID4A9QAxAQA+ABQCEADCCAoQBNARgFBBQhYhCgzASQhRgoiGAOQhWAKhTg0Ii6gSQhwAHADBPQgzhXBPgvIhbhJQhbhEBnhEQA9gpAmhN");
	this.shape.setTransform(46.2091,25.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#009900").s().p("AFDDPQhRgoiGAOQhWAKhTg1Ii6gRQhwAHADBPQgzhXBPgvIhbhJQhbhEBnhEQA9goAmhOIAUB1QACAQg4AhQhPApC+BjID4A9QAxAPA+ABQCEADCCApQBNARgFBBQhYhCgzASg");
	this.shape_1.setTransform(46.2091,25.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pumpkin5, new cjs.Rectangle(-1.2,-1.2,94.9,53.5), null);


(lib.pumpkin4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AgVjkQhNCIAXB7QAIAwAfAQQD5BDA2BbQhYAth4gDQi8gchpiGQhLhkBpgIQA/iVA1iq");
	this.shape.setTransform(27.0497,19.2844);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AjGAfQgeAUANA8AjGAfQAngDAkApAjGAfQAGBEA1AOQAOACAPACQA7AIAyAMIgEgCQAbgUA/AUAhuB1QAJAlAhAVAhuB1QAigdApAMAgBCJQAWAqAyAUAiRjRQhADLALAlAgFCHQB+AeBjAt");
	this.shape_1.setTransform(31.6807,23.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#009900").s().p("AA7EnQi8gbhpiGQhLhkBpgIQA/iWA1ipQBKgLgHBMQhNCJAXB7QAIAvAfARQD5BDA2BaQhkgth+gdQAcgVA+AVQg+gVgcAVIAEABQgxgLg8gIIACgCIAAAAIACgCQAWgRAZAAIAAAAIABAAQAKAAAJADIAEABIgEgBQgJgDgKAAIgBAAIAAAAQgZAAgWARIgCACIAAAAIgCACIgdgEQg1gPgFhDIAFAAIAAAAIACAAQAgAAAeAgIAAAAIABABIACACIABABIABABIgBgBIgBgBIgCgCIgBgBIAAAAQgeggggAAIgCAAIAAAAIgFAAQgCgGAAgJQAAg2A3irQg3CrAAA2QAAAJACAGQgWAOAAAiQAAAOAEASQgEgSAAgOQAAgiAWgOQAFBDA1APIAdAEQAJAkAiAVQgigVgJgkQA8AIAxALIgEgBQB+AdBkAtQhTArhuAAIgPgBgAB2DyQgygTgXgrQAXArAyATgAELD9IAAAAgAApCzIAAAAgAhAChIAAAAgAiXBLIAAAAg");
	this.shape_2.setTransform(27.0497,19.2131);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pumpkin4, new cjs.Rectangle(-0.8,-11.4,55.8,61.4), null);


(lib.pumpkin3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABClbQgVh5gQDRQgEC+AXC0gAg+BnQAGjvAKkcQAWg+ALBSQgMEYglDfgAhACkQABgaABgbQAAgEAAgEAEkDMQgGANhIAKQgEABgEAAQhFAKheABIgrABQgBAAgCAAIgqgBQhcgBhFgKQgFAAgEgBQhHgKgEgNIAAAAQgBgBAAgBQAAgQBVgLQAWgDAZgCIARAAIAXAAAh3CqQABgGABgGQAwlSgvmZIEOADQhaF4BAF9IAsAAQASACAQACQBWALAAAQQAAABAAABIhYFNQh+A/h9gMQhVgIhVgpIhJlPAiiGPIAcghIAbAXIA3gSIAAA0IA4AOIgUA6IAPAdIgsANIgpgPIgSgbIgxAMIgLgjIgOgfg");
	this.shape.setTransform(39.55,59.0148);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgwC/QhUgIhVgpIhJlOQAEANBHAKIAJABQBFAKBcABIAqABIADAAIArgBQBdgBBGgKIAIgBQBIgKAFgNIhXFMQhqA1hqAAQgUAAgUgCgAhWB9IApAPIAsgNIgPgdIAUg6Ig4gOIAAgzIg3ASIgbgXIgcAgIgQAqIAOAfIALAjIAxgMg");
	this.shape_1.setTransform(39.575,98.7148);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4E3D28").s().p("AhWCpIgSgbIgxAMIgKgkIgPgeIARgqIAbghIAbAXIA3gSIAAA0IA4ANIgUA7IAQAdIgsAMgAgDhxIgqAAQhcgChFgJIgJgBQhHgKgEgNIAAgBIAAgCQAAgPBUgLIAvgGQgBAIASgIIAXABIgDAVQAsAJAtAEIARACIAPABQAaACAbgBIAUAAQAfgBAfgEIgGggIAsAAIAiAEQBWALgBAPIAAACQgFAOhIAKIgIABQhFAJhdACIgsAAIgDAAg");
	this.shape_2.setTransform(39.55,94.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#94754C").s().p("AgMAGIAZgLIgCALIAAAAg");
	this.shape_3.setTransform(26.4875,75.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#009900").s().p("AgRGOIgOgBIgSgBQgsgFgsgJIADgVIAAAAIABgMQAxlTgvmYIEOADQhaF4BAF9IAFAhQgeADgfABIgVAAIgIAAIgtgBgAhOElIAAAJIgBA1IABg1IAAgJQAmjfAMkXQgLhSgXA+QgKEagGDwIAAAAgAAOhEQgEC9AXC1IASnKQgIgtgHAAQgMAAgKCFg");
	this.shape_4.setTransform(41.1,39.9398);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#006000").s().p("AAbhbQAQjRAWB5IgSHKQgYi1AEi9gAgwj8QAXg+AKBSQgLEXgmDgQAGjwAKkbg");
	this.shape_5.setTransform(39.725,42.2153);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pumpkin3, new cjs.Rectangle(9.2,-1.2,60.8,120.5), null);


(lib.pumpkin2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AmOiVQCVCVBWARQAnAHAlAEQByhlBpAnQhtAaAKAjQANgCAOgCQBsgQA8A1QBYBMBTgYQgvBChxgxQg8gwhoAPQhjASh8gYQAUAaAbASQhwgVg0hGQgggrhlg7g");
	this.shape.setTransform(39.85,9.7607);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#009900").s().p("ADvCBQg8gwhnAPQhkASh7gYQATAaAbASQhwgVg0hGQgggrhlg7IAAhaQCVCVBWARQAnAHAlAEQByhlBpAnQhtAaAKAjIAbgEQBsgQA8A1QBXBMBUgYQgbAmgxAAQgkAAgwgVg");
	this.shape_1.setTransform(39.85,9.7607);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pumpkin2, new cjs.Rectangle(-1.2,-6.5,82.2,32.5), null);


(lib.pumpkin1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhvkWQAFAyAEAtIACANQAMBnAPBSQAIAvAfARQD5BDA2BaQhYAth4gDQi8gbhpiGQhOhGBegbQBNihg8h1");
	this.shape.setTransform(26.8336,20.9094);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AAKAqQgCAFgCAGAAFAoQgHg6gHgi");
	this.shape_1.setTransform(16.1125,-1.5125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2,1,1).p("AjGBLQgeAUANA8AjGBLQAngDAkApAjGBLQAGBEA1AOQAOACAPACQAigdApAMAgFCzQAbgUA/AUAgBC1QAWAqAyAUAhuChQA7AIAyAMIgEgCQB+AeBjAtAhuChQAJAlAhAVAjAj9QgHBaABDu");
	this.shape_2.setTransform(31.6807,19.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#009900").s().p("AA9EWQi8gbhpiGQhOhGBegbQBNihg8h1IA4gMIAbgGIAFgCIAJBfIACANQAMBnAPBSQAIAvAfARQD5BDA2BaQhkgth+gdQAcgVA+AVQg+gVgcAVIAEABQgxgLg8gIIACgCIAAAAIADgCQAVgRAZAAIABAAIAAAAQAKAAAJADIAEABIgEgBQgJgDgKAAIAAAAIgBAAQgZAAgVARIgDACIAAAAIgCACIgdgEQg1gPgFhDIAFAAIAAAAIACAAQAgABAeAfIAAAAIABABIACACIABABIABABIgBgBIgBgBIgCgCIgBgBIAAAAQgegfgggBIgCAAIAAAAIgFAAIAAg4QAAjBAGhPQgGBPAADBIAAA4QgWAOAAAiQAAAOAEASQgEgSAAgOQAAgiAWgOQAFBDA1APIAdAEQAJAkAiAVQgigVgJgkQA8AIAxALIgEgBQB+AdBkAtQhSArhvAAIgPgBgAB4DhQgygTgXgrQAXArAyATgAhmi3QgIg7gGgiQAGAiAIA7gAENDsIAAAAgAiVA6IAAAAg");
	this.shape_3.setTransform(26.8336,20.9094);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pumpkin1, new cjs.Rectangle(-1.3,-8.2,56.3,58.2), null);


(lib.pirate8 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAhgiQgWABgUgJQgSAHgSgEAAhgiQAJgBAGgKQASAGAOgDIAUijQgchNhIAFQhLgTgYBBIAACuQASAIATgCQAIAKAJACIgNE2QAhAXAcgXg");
	this.shape.setTransform(9.95,23.1983);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AgtCXIANk2QASAEARgHQAVAKAWgCIgdExQgPAMgPAAQgPAAgRgMg");
	this.shape_1.setTransform(8.6,35.1817);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EBE6D9").s().p("AgJB0QgSAHgSgEQgJgCgIgLQgTADgSgJIAAisQAYhBBLASQBIgEAbBNIgTChQgOAEgSgHQgGAKgJABIgIABQgSAAgQgIg");
	this.shape_2.setTransform(9.95,7.3075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate8, new cjs.Rectangle(-1.2,-6.3,22.4,59), null);


(lib.pirate7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AFwC/QgBgFABgBQABAAABgBIABgEQAAgBADAAIAAgCIACgDQAEgJABgHIAAgGQACgDABgBQABgCABgBIADAAQgBgCABgBQABgBACgBQACgBABgCQACgGAAgDQAAgFgFgHQgFgHAAgFQAAgGAHgIQACgDABgDQADgEAAgDQAAgEgBgBQgDgDAAgCIgCgKIACgeQAAgLgBgCQgBgDgGgFAksBMQAYALAWABQAIAAAGgBQAFAPAGAMQAOAgAiAsQBfgiBwhQQBigMBJAMQBVAlAuAgQAPhKAIgpQABAAABgBQASgFARgSIAAAAQAFgGAFgGQAPgTAIgVQAJgWgCgOQgGgrg+AIQgFABgDABQgIgpgQgoQgQgpgYgnQAHgegkgMQCWgYhZh2QhPgXgNAmQgmAzhyimQhbg5hCAsQhDAsg/AiQhEAZgDBkQgEBkgcgBQg9gcgxAvQgYC0CshWQAAAAABAAQB9h5GZgnQjxCUklAMACnhDQAMAOAVABQALAAAOgDQAjgJAWgXQAGgFAEgGQARgZgIgcQgKgkgqAHQgOADgNAFQgUAIgSAQQgKAIgHAJQgQAWAGAXQAEALAGAIgAEgkUQiCBNiKApQgwAOgyAKQgmAHgtAFQg2AFg+ACQAAAHAAAHQABARABAQQgJgDgKgBQgCgBgCAAQgmgDgWAaQgYAeAPAhQANAeAkAXQAJAGAJAEQAAANABAGQABACAEAFQAEAFAAADQAAAFgDALQAAAJAEAFIAKAJQADADAEAKQABABABAQIADAFQACAFACABIALALQAHAHAEADQABABAFABQABABACACQAFASAGATQAAACABACQgXAeASAkQAGANAIALQAPAfAXAaQACBfAwAQQAvAQAagBQBFBWB8gzQAJAHBLATQBKASAYijQAQgIAagrQAKgTABgdQAAgcgSglQATgcgCgfQgBgQgLgOAkUieQgXASAWAZAiUAHQgBAJAJASQAJAQAKAJQAPAOATAFQAKACAdADAlCgYQAQgFAPAEQAQAEAJANAEWBEQAYgNAcgfAAUieQANALAMA9QAMA9grAYQgrAWgtgJQgugJgph9ABeheQATAuARAGQASAFAHAgQAIAegLAGQgLAGgmgCABNB/QAzgWAqAQQAHACAGAEIArAdIAKAcQAAADAAAEQgGA2gYApQAIAAAGADQAKAEAAAKQAAADgEAJQgDAJAAAJQAAAPAGAQQAHAQAAAJQAAAIgFATIgKAtQgBACgCAGQgCAGgEAAQgDAAgDgGQgEgFAAgDQgDgJAAgJQAAgFAAgDQAAgFgCgCQgGgEAAAAQgCgDAAgFIACgPQAAgNgSAAQgGAAgCADQgCACgEAEQgEACgCAHQgCACgIAAQgGAAgDgCQgDgEgDgDQgJgJgHAAQgFAAgGAPQgDAFgCABQgDACgFAAQgFAAgBgBQgBAAgFgGQgGgGAAgKQACgKAAgGQAAgFgCgBQgFgDgDgEQgFgDAAgNQAAgKADgFQAEgKAAgEQAAgEACgDQABgDABgCQACgBAEgEQABgBABgBQAKgKAEgDIABgBIABgCIADgEQADgEAFAAQADAAANAFQANAFADAAQADAAAHgDQAAgCAEAAQADgCAAAAQAKgDAKAAQAHAAACABIAGAFQAHAHAIAAQACAAACAAACjC0Ig9AAIhRASABCE1QgZgwgcg6QgIgQgHgSQAGgHAIgFQAagVAngJABmC0IgZg1ADsC/IhJgLIAHg7AFZgoQAOgaAcgF");
	this.shape.setTransform(42.7971,59.2609);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AA7BfQgDgFgBgDQgDgJAAgJIAAgIQAAgFgCgCIgGgEQgBgDAAgFIACgPQAAgNgSAAQgGAAgDADIgGAGQgEADgCAGQgCADgGgBQgHABgCgDIgGgHQgJgJgHAAQgGAAgGAQIgEAGQgEACgEAAQgFAAgCgBIgGgHQgFgGAAgKIACgQQAAgEgDgBQgFgDgCgEQgFgCAAgOQAAgKACgFIAOgFIgIgQIADgEIAGgGIACgBIANgOIACgBIABgCIADgEQACgEAFAAQADAAAOAGQAMAEADAAQAEAAAGgDQAAAAAAAAQABgBAAAAQAAAAABAAQAAAAABAAIAEgCQAKgEAJAAQAIAAACABIAGAFQAHAHAHAAIAEAAQAIAAAHADQAJAFAAAJQAAADgDAKQgEAJAAAJQAAAOAHAQQAGAPAAAJQAAAIgFATIgKAtIgDAIQgCAGgDAAQgDAAgEgGg");
	this.shape_1.setTransform(57.425,96.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#520000").s().p("AhugoIAIgGIBQgSIA9AAIBIAMQgGA1gYAoIgEAAQgHABgHgIIgGgEQgCgBgIAAQgJgBgKAEIgEACQgBAAAAAAQgBAAgBABQAAAAgBAAQAAABAAAAQgGADgEAAQgDAAgLgFQgOgGgDABQgFAAgCADIgDAFIgBACIgCABIgNANIgCACIgGAFIgDAFQgYgwgcg5g");
	this.shape_2.setTransform(55.225,83.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EAE42A").s().p("AiYCfQAUgCgBgBQgEgFgBgFQAagUAngKQAzgWAqARQAGACAGADIAsAdIAKAcIgBAHIhIgLIAHg6IgHA6Ig9AAIgZg1IAZA1IhQASIgIAGIgQgigAgwCpgAAxg/QgUAAgMgOQgHgJgDgKQgHgXARgWQAGgJAKgJQATgPATgIQANgGAOgCQArgHAKAjQAIAcgSAaIgJALQgXAWgiAJQgNADgKAAIgDAAgAA7h7QgEAEAAAGQAAAGAEAEQAEAEAGAAQAGAAAEgEQAEgEAAgGQAAgGgEgEQgEgEgGAAQgGAAgEAEg");
	this.shape_3.setTransform(57.8255,60.3424);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhYBzIgHgSIA/g9IhYgBIgHgSIAOgRIAUAEIATAMIA9ADIBChAIACgUIASgIIAUAKIhUBTIB3AFIgIAVIgTAHIgPgPIhcgBIgrAqIgGAXIgLARgAgiAAIgGgDQgFgEgDgGIgBgFIAugSIACAFQADAJgDAJIgBABQgEAJgJADQgFACgEAAQgFAAgFgCgAhdgsQgIgVAIgVQAKgUAVgIQAUgIAVAIQAVAJAHAVQAIAVgWAVIgwATQgfgDgHgSgAhLhSQgHACgCAGQgDAHACAGQADAHAGADQAHADAGgDQAHgCACgHQADgGgCgHQgDgGgGgDIgHgCIgGACgAgfhjQgHACgCAGQgDAHACAGQADAHAGADQAHADAGgDQAHgDACgGQADgHgCgGQgDgHgGgCIgHgCIgGACg");
	this.shape_4.setTransform(38.125,20.2811);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AglEtQgtgJgph+QAsgFAngHQAxgKAxgOQANALAMA9QAMA9gsAYQggARggAAQgMAAgMgDgAD3DEQgEgEAAgGQAAgGAEgEQAEgEAGAAQAGAAAEAEQAEAEAAAGQAAAGgEAEQgEAEgGAAQgGAAgEgEgAjuCCIAAAAIAAAAQisBWAYi0QAwguA9AbQAdABADhjQADhkBFgZQA/giBCgsQBCgsBcA5QBxCmAmgzQANgmBQAXQBYB2iWAYQAlAMgHAdQiDBNiJApQgxAOgxAKQgnAHgsAFQg2AFg+ACQgXgZAYgSgAjuCCQEmgMDwiTQmYAmh+B5IAAAAgAiIhTIAHASIBYABIg/A9IAHARIAWAEIALgRIAGgWIArgqIBcABIAPAPIATgHIAIgVIh3gFIBUhUIgUgKIgSAIIgCAUIhCBBIg9gDIgTgMIgUgFgAg6h3IABAFQADAGAFAEIAGADQAJAFAKgEQAJgEAEgJIABgBQAEgJgEgJIgCgFgAhHjXQgVAIgKAUQgIAVAIAVQAHASAfADIAwgTQAWgVgHgVQgIgVgVgJQgLgEgLAAQgKAAgJAEgAh7CmIAAAAgAhViYQgGgDgDgHQgCgGADgHQACgGAHgCQAGgDAHADQAGADADAGQACAHgDAGQgCAHgHACIgGACQgDAAgEgCgAgpipQgGgDgDgHQgCgGADgHQACgGAHgCQAGgDAHADQAGACADAHQACAGgDAHQgCAGgHADIgGACQgDAAgEgCg");
	this.shape_5.setTransform(39.045,30.3563);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("ACxEjQhKgTgJgGQh7AyhGhVQgaABgwgQQgvgRgChfQgXgZgPgfQgIgMgGgMQgSgkAXgdIgCgEIgLgmIgCgCIgGgCIgLgKIgLgLQgCgBgCgGIgDgEIgCgSQgEgKgDgCIgKgKQgEgEAAgKQADgLAAgFQAAgCgFgFIgEgHQgBgGAAgOQAYAMAWAAIAOgBQAFAPAFAMQAPAhAiArQBfgiBxhPQBhgMBJAMQBVAlAtAgIAXhzIADgBQASgGAQgRIAIAIIAAANIgBAdIABAKIADAFIABAFQAAADgCAFIgDAGQgHAIAAAFQAAAGAFAHQAFAHAAAEQAAAEgCAGQgBAAAAABQAAAAAAAAQgBAAAAABQgBAAAAAAIgEADIAAACIgCAAIgCAEIgDADIAAAHQgBAGgEAKIgCACIAAADQgBAAgBAAQAAAAAAAAQgBAAAAAAQAAABAAAAIgBADQAAABgBAAQAAAAAAAAQAAABgBAAQAAAAAAAAIAAAGIgDABQALAPABAPQABAggSAbQARAlAAAcQAAAdgKATQgaArgRAIQgVCSg+AAQgHAAgIgCgACOBlIgCAPQAAAFABADIAHAFQABABAAAFIAAAJQAAAIADAJQABADAEAFQADAGADAAQADAAACgFIAEgJIAKgtQAEgTAAgIQAAgJgGgPQgGgQAAgPQgBgJAEgJQAEgJAAgEQAAgIgKgFQgHgDgHAAQAYgoAFg3IABgHIgKgcIgsgdQgFgDgHgCQgrgRgyAWQgmAKgbAUQgHAGgHAHIAQAiQAcA6AXAuIgCAHQAAAEgDAKQgDAGAAAJQAAAOAFACQADAEAFADQACACAAAFIgCAQQAAAJAFAGIAGAHQACABAFAAQAFAAADgCIAEgGQAHgQAFAAQAHAAAJAJIAGAHQADADAGAAQAIAAABgDQACgGAFgCIAFgHQADgDAGAAQASAAAAANgAAOAQIACgHIAIAQIgNAFQADgKAAgEg");
	this.shape_6.setTransform(47.7,89.2193);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#EBE6D9").s().p("AkACzQgGgNgFgPIgOABQgWAAgYgLQgJgFgJgFQgkgXgNgeQgPgiAYgeQAWgaAmAEIAEAAQAKABAJAEIgCgiIAAgNQA+gCA2gFQApB9AuAJQAtAJAsgYQAqgXgMg8QgMg9gMgLQCJgpCChNQAYAmAQApQAQApAIApIAIgCQA+gJAGArQACAPgJAVQgIAVgPATIgKAMIAAABQgRASgSAFIgCABIgXBzQgugghVglQhJgMhhAMQhxBQhfAhQgigrgOgggAinBiQAJARAKAJQAPAOATAEQAKADAdADQgdgDgKgDQgTgEgPgOQgKgJgJgRQgIgPAAgJIAAgCIAAACQAAAJAIAPgAD7CFQAYgOAcgeQgcAegYAOgABeBlQAVgBAJgDIABgBQAGgEAAgMQAAgIgDgNQgHgggSgFQgRgGgTgtQATAtARAGQASAFAHAgQADANAAAIQAAAMgGAEIgBABQgJADgVABIgBAAIAAAAIgOgBIgDAAIADAAIAOABIAAAAIABAAgAk+AmQAQAFAJAMQgJgMgQgFIgBAAIgMgBIAAAAIgBAAQgHAAgIACIgCABIACgBQAIgCAHAAIABAAIAAAAIAMABIABAAgAE+AYQAOgZAcgGQgcAGgOAZgACqhpQgeAJAAAeQgQAWAGAXQAEALAGAIQAMANAVAAQALABAOgEQAjgIAWgWIAKgLQARgZgIgdQgKgjgqAHQgOACgNAGIgIAAQgIAAgJACgADoj9QjwCUkmAMQB9h5GZgng");
	this.shape_7.setTransform(45.4842,52.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate7, new cjs.Rectangle(-1.2,-1.2,88.10000000000001,121), null);


(lib.pirate6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AGDCWQABgFgBgMIgCgdQAAgCgBgDIAAAAQgFgpgEgNQgEgKgFgGQgUgWg8gjQg2ghgQgEQgOgFgMADQgCABgLAGIgJAEQgSAJgWgHQgFgBgEgCQgEgCgEgCIgDgBQgSgJgLgGIgBgBIgBAAIgBAAIAAgBQgCgBgBAAQAAgBgBAAAk5j3QAEABAEACQAbAJAfAWQAzAjBMAWQAMADANAEIBUASQARAGAjAIQAeAGAXgCQgDABgDAFQgGAGgBACQgGAFgHAEQgCABgHACQgIADgOAEQALALAHAKQALAOACACQACAEABABIADAFQgKACgPgBQgUgCgGABIAFAEQADAFAHAHQACADADADIAFAEIABACIAAAAIAGAFQAAABABACQABAAABABQAGAJAEAKIAAADIAAABQgCABgCABIgBAAIgCABQgGACgGAAQgPgBgFADIgBABQACADAEAFIAFAIIABAAIAAABQAGAGAGAKIATAiIgPADQgIAAgJgDQgKgFgIgFIgPgGQAAgBgBABIg7gcQhMggi2grQgpgTgbgVQgDgCgDgDABMhPQgCgBgBAAQAAgBgBAAQgEgCgDgCQgDgBgDgBACAg2QgEgBgEgCQgFgCgEgCABuAQQAUAGAJALQAJAMgEAZQgEAbAIANQAAABAAAAQADAEAIAFIAKAHQAFADAIAEQAFADADADIADACQAFAEAEADIABACQAEAFAAAFQAAAAgBAAIgfAFQgMADgGADQgUAMgDAnIABAAQASABAaAKQAeALANACQAXAEANgQQAAABAAABQAAADACABQABADAJgBQAZgEAFgCQAQgEAMgQQAGgLAEgTQACgDABgDIAAgBIAAgCIACgIQgBgJABgFQADAHgFAcIgBAKQgBAGgBAIIAAACQAAABABAAIAFgBQATgDANgbQAJgSACgTAA6AEQAQACAGACQAIADAWAFAA6AEQAQACAHADQAHACAWAFACHDfQASAAAaAKQAeALANADQAXAEANgOAEEDxQACACAHgBQAagEAFgBQAQgDAMgRQABgCACgDQAFgKADgPQABgDABgDAEOCtIgMA+AFSDZQAAABACAAIAFAAQASgEANgaQAJgTACgSIAAgB");
	this.shape.setTransform(40.45,24.6422);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBE6D9").s().p("AARCnQgNgDgdgLQgagKgSAAIgBAAQACgnAVgMQAGgDAMgDIAegFIABAAQgBgFgDgFIgBgCIgIgHIgDgCIgJgGIgMgHIgKgHQgIgFgDgEIAAgBQgIgNAEgaQAEgZgJgMQgJgLgUgGIgegIQgGgCgRgCIgBgBIgBgDIgGgGIAAAAIgBgCIgFgEIgFgGIgLgMIgEgEQAGgBAUACQAPABAKgCIgDgFIgEgFIgMgQQgIgKgKgLIAWgHIAGACIAHAEIABABIADACIAAAAIABAAIABAAIABABIAdAPIADABIAIAEIAIADQAXAHARgJIAJgEQALgGADgBQAMgDANAFQAPAEA3AhQA8AkAUAWQAFAGADAKQAFANAFAoIAAAAIAAAFIADAdIAAARQgDATgJASQgMAbgTADIgFABQAAAAgBAAQAAAAAAAAQAAgBgBAAQAAAAAAAAIAAgCIADgOIABgKQAEgcgCgHQgBAFAAAJIgBAIIAAACIAAABIgDAGQgEATgHALQgLAQgRAEIgeAFQgHABgDgCIgBgGIALg+IgLA+QgKANgRAAIgJgBg");
	this.shape_1.setTransform(60.9625,32.616);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("AC3CsIgSgKIgPgGIgBAAIg8gcQhMggi1gsQgqgSgbgVIBMi7QAaAJAgAWQAyAjBMAWIAZAHIBUASQASAGAjAIQAeAGAXgCQgDABgEAFIgGAIQgGAFgIAEIgIADIgWAHQAKAKAIAKIAMAQIAEAFIADAFQgKACgPgBQgUgCgGABIAEAEIALAMIAFAGIAFAEIABACIAAAAIAGAGIABADIABABQAHAJADAKIAAADIABABIgEACIgBAAIgCABIgMACQgPgBgFADIgBABIAGAIIAFAIIABAAIAAABQAGAGAGAKIATAiIgPADQgIAAgJgDg");
	this.shape_2.setTransform(26.0875,17.6125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#1F73CD").s().p("AAAAAIAAgCIABAFQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAAAg");
	this.shape_3.setTransform(66.3438,48.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate6, new cjs.Rectangle(0.5,-1.3,79.9,52), null);


(lib.pirate5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AEklrQARgGAOgIQBTgxAMCcQANCbh5CuQgLBQAEBGIAJCTQhWAghYACQhuAChtgtQhHAdg8gUIgah9QgShWgbhBQgbhBhTibQhSicC2giQC2giAwAGQA2AHA3ACQCiARBUgfQgPEeiLDoIAADrACKCbQiijmgnkb");
	this.shape.setTransform(26.2075,37.8519);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBE6D9").s().p("Aixj+QA2AIA4ABQCgARBVgfQgPEdiLDqQiijognkag");
	this.shape_1.setTransform(37.6125,27.4375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("AhRFbQhHAdg8gUIgah9QgShWgbhBQgbhBhTibQhSicC2giQC2giAwAGQAnEbCiDmIAADrIgMAAQhoAAhngrgACKGGgACKCbQCLjoAPkeQARgGAOgIQBTgxAMCcQANCbh5CuQgLBQAEBGIAJCTQhWAghYACg");
	this.shape_2.setTransform(26.2075,37.8519);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate5, new cjs.Rectangle(-16.9,-2.3,86.30000000000001,80.39999999999999), null);


(lib.pirate4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhNj3QhQB4AGFXQBEBDBpABQBpABgIhGQA7kVgsiVQhch8h3BYg");
	this.shape.setTransform(13.7483,28.4245);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000099").s().p("AAWEcQhpgBhEhDQgGlXBQh4QB3hYBcB8QAsCVg7EVQAIBFhmAAIgDAAg");
	this.shape_1.setTransform(13.7483,28.4245);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate4, new cjs.Rectangle(-2.7,-1.2,33,59.300000000000004), null);


(lib.pirate3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AjThzQgWAagSAfQgZArAFA9QAAAHABAVQAAATAEAGQAFALBCAFQAMAAAKABQD3gEAVgCQA3gDAbgCQAbgDATgFQAUgGAJgIQAJgIAKgrQALgqhChbQgYDCjphuQAGgjgagvQhRAkhFg0g");
	this.shape.setTransform(27.2762,11.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AjDBzQhCgFgFgLQgEgHAAgSIgBgcQgFg9AZgrQASgeAWgbQBFA1BRgmQAaAwgGAjQDpBuAYjCQBCBbgLAqQgKArgJAIQgJAIgUAFQgTAGgbACIhSAHQgVABj3AEIgWgBg");
	this.shape_1.setTransform(27.2762,11.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate3, new cjs.Rectangle(-1.2,-1.2,57.1,25.7), null);


(lib.pirate2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AApDHIA7lgQgchNhIAEQhLgTgYBCIAAFbQAeBsBuhNg");
	this.shape.setTransform(9.95,18.0367);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBE6D9").s().p("AhjCoIAAlbQAYhCBLATQBIgEAbBNIg6FgQgtAgggAAQgtAAgSg/g");
	this.shape_1.setTransform(9.95,18.0367);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate2, new cjs.Rectangle(-1.2,-6.3,22.4,48.699999999999996), null);


(lib.pirate1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AhdggQAFgUABgCQABgBAEACQAKAAACgBQAEgDAJgMIADgEIAEgCQAEgEAFgBIAJgEQAEABABgCQAAgCAEAAQACAAANAKQAIAGAFACQAOACAEAGQADAFAAANQAAALAAACQgBAAgJAKAAiAGQARgCAFABQAEABADADIAIADQABAAAEADQAEACADAAQAAAAABACQAAABAAAAQAAABABABQABAFACACQAGAGAAAFQAAAEgDACQgCAAgBAAQgBABAAACQgBACgEAAQgCAAgBAEQgBABgCAJQgCAIgDADQgFAEgGAAIgMAAQgFAFgEABIgMACQgDAAgCgBQgDgCgCgB");
	this.shape.setTransform(63.375,28.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("ABQAcQAHAJADAKIAAADIABABQgCABgCABIgBAAIgCABQgGACgGAAQgPgBgFADIgBABQACADAEAFIAFAIIABAAIAAABQAGAGAGAKIATAiIgPADQgIAAgJgDQgKgFgIgFIgPgGQAAgBgBABIg7gcQhMggi2gsQilhIBBhzQAyhYBzBQQAyAjBNAWQAMADANAEIBTASQASAGAjAIQAeAGAXgCQgDABgEAFQgFAGgBACQgGAFgIAEQgBABgHACQgIADgOAEQAKALAIAKQALAOABACQADAEABABIADAFQgKACgPgBQgUgCgGABIAEAEQAEAFAHAGQACADADADIAFAEIABACIAAAAIAGAGQAAABABACQABAAAAABQARACAGACQAHADAXAFIAbgJIBSgaIAVAkIAQAbIAMAUIgZA2IgnBWIC1hyIiAjAIiSApIgBAAIgCgBQgEgCgDgCQACABADACIAEACABig2QgBgBgBgBQgBgBAAAAABig2QgBgBgBgBQgBgBAAAAQgEgCgDgCQgDgBgDgBAB8gqQgOgGgIgFIgBgBIgBAAIgBAAIgBAA");
	this.shape_1.setTransform(38.1838,22.2206);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0000").s().p("AAWBXIgFgDIgCgBIAYg2IgMgTIAHgEQARgCAFABQAEABADADIAIADIAFADIAHACIABACIAAABIABACQABAFACACQAGAGAAAFQAAAEgDACIgDAAQAAAAAAABQgBAAAAAAQAAAAAAABQAAAAAAABQgBACgEAAQgCAAgBAEIgDAKQgCAIgDADQgFAEgGAAIgMAAQgFAFgEABIgMACQgDAAgCgBgAgJg1IhSAbIgCgGIAGgWQABgBAEACQAKAAACgBQAEgDAJgMIADgEIAEgCQAEgEAFgBIAJgEQAEABABgCQAAgBAAAAQAAAAABgBQAAAAABAAQABAAABAAQACAAANAKQAIAGAFACQAOACAEAGQADAFAAANIAAANIgKAKIgFADg");
	this.shape_2.setTransform(63.375,28.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCCCCC").s().p("AAoBDIACABIAFADQACABADAAIAMgCQAEgBAFgFIAMAAQAGAAAFgEQADgDACgIIADgKQABgEACAAQAEAAABgCQAAgBAAAAQAAgBAAAAQAAAAABAAQAAgBAAAAIADAAQADgCAAgEQAAgFgGgGQgCgCgBgFIgBgCIAAgBIgBgCIgHgBIgFgDIgIgDQgDgDgEgBQgFgBgRACIgHAEIgQgcIAFgDIAKgKIAAgNQAAgNgDgFQgEgGgOgCQgGgCgIgGQgNgKgCAAQgBAAAAAAQgBAAAAAAQgBABAAAAQAAAAAAABQgBACgEgBIgJAEQgFABgEAEIgEACIgDAEQgJAMgEADQgCABgKAAQgEgCgBABIgGAWIACAGIgbAIIgegHQgGgDgRgCIgBgBIgBgCIgGgHIAAAAIgBgBIgFgEIgFgHIgLgLIgEgFQAGAAAUACQAPABAKgCIgDgFIgEgFIgMgQQgIgLgKgLIAWgGIAGABIAHAFIABAAIACACIABAAIABAAIABABIABAAIAWAMIAHAEIACAAIgEgCIAFADIgBgBIABABICRgpICADAIi1Bxg");
	this.shape_3.setTransform(60.875,29.675);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC0000").s().p("ADPCvIgSgJIgOgHIgBAAIg9gcQhMgfi1gtQikhIBBhyQAyhYByBQQAzAjBMAWIAZAGIBTATQATAFAjAIQAdAHAXgCQgCAAgEAFIgHAJQgFAFgIADIgIAEIgXAGQALAKAIALIAMAQIADAFIAEAFQgKACgQgBQgTgCgHAAIAFAFIALALIAFAHIAEAEIABABIABAAIAFAHIACACIABABQAGAKAEAJIAAADIAAABIgDADIgBAAIgDABIgMABQgPAAgFADIAAAAIAFAJIAFAHIABABIAAABQAGAGAGAJIAUAjIgQACQgIAAgJgDg");
	this.shape_4.setTransform(23.6088,17.2706);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pirate1, new cjs.Rectangle(-3.9,-1.8,84.2,48.099999999999994), null);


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

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ALG4bQAUAAAOAUQAOASgEAPQgDAJgRAPQgRAQgDAJQgDAIAEARQACAQgCAHQgHAUgXALQgSAJgWAAQgOAAgkgJQgcgHgeAHQgMADgQAAQgaAAgCAAQgSABgGgEQgGgEAEgOQACgGAegRQAegRADgKQAFgPgMgMQgMgNAFgRQAFgOAWgGQAbgGAGgGQALgNANgPQALgJAWAAQALAAAVAHQAUAGAjAAgAELtWICTAAIAFAAQADAAADABIAHABIAFABIAEABIACABIAGAAIACABQACAAAAABQAAABAFgBIACACIAKAEIACAAIgBABIADABQgCACAEgBIABABQgCABAEAAQAAABABABIAAAFIAAAEIgCAEIgCACIgBACQgBAAgBABQAAAAgCACIgLAJIgOAIQgLADgEABIgIACQgGAAgCABQAAABgBAAQgCAAAAABIgDAAQgBAAgFACIgPAEQgBACgFABQgCABgCAFQgBAEABgBQACAAgCACIADAEQAAAAADABIAAACIACAAIADABQACABAFABIADABIACABIAEAAQABAAABACIAPACQAAABAEgBQACAAABACQADAAAEACQAEAAABACIABABIACABIACABQACABAHAFQACABgBABIABABQABAAgBACQAAAAABACIgFAMQgBAAgBABQgBABgBABIgBABIgCABIgEADQgDABAAABQgBABgBgBQgCAAgBACQgCABgCAAQgBAAgHACQgHACgBAAIgEABIgCAAQgBABgBAAIgrACQgFAAgEABIgPACQgDAAgBABQAAABgBADIgBADQACABgBABQACgBgBADIACAAIgBACIACABIABACQAAAAABABIAAABIABAAIACACIABACQACAEgBABQAEAAgDAIQgCAHgBAAQgBACgCAAQgBACgBABQgCAAAAACIgEABQgBABgEACIgUAEQgBAAgGABIgNACIhsgCQgLgBgGgCIgDgBIgHgEQgDgBgGgGQgCgCgBgDQgBgCABgDQABgEALgFIAKgGQABgBAAAAIACAAIABgBIACgBQAAgBABAAIACgBQABgBADAAIABgBQABgCABAAQABAAAAgBQAAgBACAAQABAAAAgBIABgBQADgDABgEIAAgEIgBgCIAAgBIgBAAIAAgCQAAgCgCgBIgCgDQgDABAAgCIgBgBIAAgBIgDgCQgEgDgCgBIgBgBIgCgBIgDgDQgCgDABgDQgBgCACgFQAAgBACgDQACgEABAAIAHgFIAHgEQACgBAEgCQAIgFAHgDIADgCQABgBABAAIABgCQADgDABgEQABgEAAAAIgBgCQAAAAgBAAQACgEgDgCIgIgIIAAgCIgCAAIgCgCIgDgGIABgBQAAgBgBAAIAAgBQgBgCAAgBIACgIQADgIAFgFQABgBAAgBQAAgBACABIACgCQACAAABgCQABgCAAABQACAAAAAAIADgCQABgCABAAQABgBAGgBQACgCAEAAQACAAAEgCIAOgDQACAAAMAAgAgjAkQA0gIAgAAQAQAAAIADQAFAAACADQABACAAADIAAAFQgBAHgFAIQgDAFgDADQgBACAAAFIgBAEQAAABACADIAEAEQAHAGgBAHIgCAHIgEAFIgEAEIgGACQgMAGgMAAQgHAAgNgGQgMgGgEgBQgHgEgfAAQgQAAgHAAQgNAAgHgDQgHgCgNgJQgQgJABgEQAAgEAJgGQAFgEABgCQABgBABgFQAAgDgBgEQgCgEABgCQAAgHALgDQAHgDAJAAIAHABQACAAAEACQAEAAAKADgAgeCaQAMgCAEgCQACgCACABIAUgCQAfAAARAKQAKAGAFAGQAGAIgBAOQgBAGgDAFIgHAKIgOAKQgCABgBABQgCAAABACIgDAAIgCACIgGADIgKAHQgHAEgCACQgEAEgBAGQgBAFACADQAAACACAGQACAGgBAJIgCAJIgEAFQgEAEgIAEQgLAFgTABQgNAAgHgDIgHgDIgOgKIgGgFQgKgHgDgBQgOgGgTgCQgNgDgDgFQgFgJABgKQABgFAEgFQACgDAFgEIAHgGQADgEABgHQAAgFAAgBQAAgDgCgBIgBgCIgBAAQgCgCAAAAQgCgDgDAAQgEgDgFgBQgGgEgDgBQgLgGgFgIQgGgIABgBQgBgJAAgDQABgHAFgGQADgFAEgBQAJgEAMAAQAKAAADACQACABADACIAZAOQADACAVAEIARAAQABgBACACIAGAAQAEAAAKgDgAjrEoQAAAAABAAQAFgCACgBQACgBAMAAIACAAQABAAALAEQAFAAACADQAAABACABQgBABABAAQACgBgBACIACABIABADIACAEQAEAGADABIABABIACAAQABAAACACIAQACQAKABADABQADACAAAGQgBADgDAHIgGAHIgJAHIgJACIgHgBQgDgCgDAAIgGgCIgLAAIgDACIgOAAQgCgCgLACQgDgCgBAAIgCAAQgCgCgDAAQgDAAgVAAIgWgFQgIgDgBgBQgEgCABgIQABgGAEgBQACgCAIgBIAKgEQACgBACgBQACgDAAgCQgBgNAMgCQACgBARAAgAnxTIQgBAAgBAAQAWABATAEQAWAFAGAAQAMABAUgBQAOADAAARQAAAFgHAEQgGAEgFAAQgEAAgJACQgIADgFgBQgGgBgEAEQgCADgFAEIgKAEQgDACgKAAQgNAAgWgHQgXgGgQAAQgYgCgMAAQgFgCgEABQgDAAgBgBIgEgCQgCgBgCgFQgCgDAAgEQAAgGAPgFQAIgCAOgCIAQgHQAEgDAKAAQADgBACgBQAOgEAMAAQAEAAACAAQADAAACAAQAAgBgDABQgBAAgBAAgAoLUdQAbAAAVAKQARAIACACQAHAGAAAMQAAAZg1AVQgOAEgFACQgJADgHAFQgFAEgJAFQgHAGAAAHQAAAIAOARQABABAFALQAEAIAAAGQAAAYgfANQglAMgLAFQgEACgJADQgBABgIAHQgHAFgMAHQgMAKgIADQgKAFgNAAQgPAAgKgFQgMgHAAgNQAAgEAEgGQADgFADgDQAKgKAAgJQAAgIgKgIQgKgIgDgDQgJgGgDgEQgFgGAAgKQAAgbA1gIQA1gIAAgUQAAgIgPgIQgRgIgCgBQgQgFgHgCQgMgFAAgKQAAgKAMgJQAJgGAIgDQAGgCAUgDQALgCADgCQAAAAAKAAIAXACQAGAAAUgFQAFgCAIAAIAGAAQAAAAADABQAEABAFgCQAegBAFAAg");
	this.shape.setTransform(100.1297,179.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9B1010").s().p("ArSYkQgMgHAAgMQAAgFAEgHIAGgHQAKgKAAgJQAAgIgKgIIgNgLIgMgKQgFgGAAgKQAAgbA1gIQA1gIAAgUQAAgIgPgIIgTgJIgXgHQgMgFAAgLQAAgJAMgJQAJgHAIgCIAagFIAOgEIAKAAIAXADQAGAAAUgGQAFgCAIABIAGAAIADAAIAJAAIAjgCQAbgBAVALIATALQAHAFAAANQAAAZg1AUIgTAGQgJADgHAFQgFAEgJAFQgHAFAAAIQAAAIAOARIAGAMQAEAIAAAGQAAAYgfANQglAMgLAGIgNAEIgJAIIgTAMQgMAKgIAEQgKADgNAAQgPAAgKgEgAn3UAQgXgHgQABIgkgDIgJAAIgEgBIgEgCQgCgBgCgFQgCgDAAgDQAAgHAPgFIAWgEIAQgHQAEgDAKAAIAFgCQAOgEAMAAIAGAAIgCAAQAWABATAEIAcAFIAgAAQAOADAAAQQAAAGgHAEQgGAEgFAAIgNACQgIACgFAAQgGgBgEAFIgHAGIgKAEQgDABgKAAQgNAAgWgGgAiuFmQgDgCgDABIgGgCIgLAAIgDACIgOAAQgCgCgLACIgEgCIgCgBQgBAAAAgBQgBAAAAAAQgBAAAAAAQgBgBgBAAIgYAAIgWgEIgJgFQgEgCABgIQABgGAEgBQACgCAIgBIAKgDIAEgDQACgCAAgDQgBgNAMgCIATgBIABAAIAHgDIAOAAIACAAIAMADQAFABACACIACADQgBAAABAAQABAAAAAAQAAAAAAAAQAAAAAAABQAAAAAAABIACAAIABADIACAFQAEAFADACIABABIACAAIADACIAQABQAKABADABQADACAAAGIgEAKIgGAHIgJAIIgJABgAgyE3IgHgEIgOgKIgGgFQgKgHgDAAQgOgGgTgDQgNgCgDgGQgFgJABgJQABgGAEgFQACgDAFgEIAHgGQADgEABgHIAAgGQAAgCgCgCIgBgCIgBAAIgCgCQgCgCgDgBQgEgDgFAAIgJgGQgLgGgFgHQgGgJABgBIgBgMQABgHAFgFQADgGAEgBQAJgEAMAAQAKAAADACIAFADIAZAPQADABAVAEIARAAIADABIAGABIAOgEIAQgEQABAAAAgBQAAAAABAAQAAAAABAAQABAAAAAAIAUgBQAfAAARAKQAKAFAFAGQAGAJgBANIgEAMIgHAJIgOAKIgDACQAAAAgBAAQAAAAAAABQgBAAAAAAQAAABABAAIgDAAIgCADIgGACIgKAHQgHAEgCACQgEAEgBAGQgBAFACADIACAIQACAGgBAKIgCAIIgEAFQgEAEgIAEQgLAGgTAAQgNAAgHgCgAATB1IgQgHQgHgEgfAAIgXAAQgNAAgHgCQgHgCgNgKQgQgJABgEQAAgEAJgFIAGgHIACgFIgBgHQgCgFABgCQAAgHALgDQAHgDAJAAIAHABIAGACQAEAAAKADIAJgBQA0gIAgAAQAQAAAIADQAFABACACQAAABAAAAQABABAAAAQAAABAAABQAAAAAAABIAAAFQgBAHgFAJIgGAIIgBAGIgBAEIACAEIAEAFQAHAFgBAHIgCAHIgEAGIgEADIgGACQgMAGgMAAQgHAAgNgGgACzp6QgLgCgGgCIgDgBIgHgEQgDgBgGgFQgCgCgBgEQgBgCABgDQABgEALgFIAKgGIABgBIACAAIABgBIACgBIABAAIACgBQAAgBABAAQAAAAAAAAQABAAAAAAQABgBABAAIABgBIACgCIABAAQAAgBAAAAQAAAAABAAQAAgBAAAAQABAAAAABIABgCIABgBQADgDABgDIAAgFIgBgCIAAgBIgBAAIAAgBQAAgBAAgBQAAAAgBgBQAAAAAAAAQAAgBgBAAIgCgDQgBABAAAAQgBAAAAgBQAAAAgBAAQAAAAAAgBIgBgBIAAgBIgDgBIgGgFIgBgBIgCgBIgDgDQgCgDABgCQgBgCACgGIACgEIADgEIAHgFIAHgEIAGgDQAIgFAHgDIADgBIACgCIABgBQADgEABgDIABgFIgBgCIgBAAQACgDgDgDIgIgIIAAgCIgCAAIgCgCIgDgGIABgBQAAAAAAAAQAAgBAAAAQAAAAgBAAQAAAAAAAAIAAgBIgBgCIACgJQADgHAFgGIABgCQAAAAAAAAQAAAAABAAQAAAAAAAAQABAAAAAAIACgCIADgBIABgCIACAAIADgCQAAAAAAgBQABAAAAAAQAAAAAAAAQABgBAAAAIAHgCQACgBAEAAIAGgCIAOgEIAOAAICTAAIAFAAIAGABIAHABIAFACIAEAAIACABIAGABIACAAQABAAAAAAQAAAAAAAAQABAAAAABQAAAAAAAAQAAABAFgBIACACIAKAEIACAAIgBACIADAAQgBAAAAABQAAAAABAAQAAAAABAAQAAAAABAAIABABQAAAAAAABQgBAAABAAQAAAAABAAQAAAAABAAIABACIAAAFIAAAEIgCAEIgCACIgBACIgCABIgCADIgLAJIgOAHIgPAEIgIACQgGAAgCABIgBABIgCABIgDABIgGABIgPAEQgBACgFACQgCABgCAEQAAABAAABQAAABAAAAQAAAAAAABQAAAAAAAAQABgBAAAAQAAABAAAAQAAAAgBAAQAAABAAABIADADIADABIAAACIACAAIADABIAHADIADAAIACABIAEAAQAAAAAAABQABAAAAAAQAAAAABAAQAAABAAAAIAPADIAEAAQAAAAABAAQAAAAABAAQAAAAAAAAQABABAAAAQADAAAEACQAEAAABACIABABIACABIACACIAJAFQAAABABAAQAAAAAAAAQABABgBAAQAAAAAAAAIABACIAAABIABADIgFALIgCABIgCACIgBACIgCABIgEACQgBAAAAABQgBAAAAAAQgBAAAAABQAAAAAAAAIgCAAQgBAAAAABQgBAAAAAAQAAAAAAAAQgBABAAAAIgEACIgIABIgIACIgEABIgCAAIgCABIgrADIgJAAIgPACIgEABIgBAEIgBAEIABABQABAAAAAAQAAAAAAAAQAAABAAAAQAAABAAAAIACAAIgBACIACACIABABIABABIAAABIABAAIACACIABADQAAAAABABQAAABAAAAQABABgBAAQAAABAAAAQAEAAgDAIIgDAIQgBAAAAAAQAAABgBAAQAAAAAAAAQgBAAAAAAQAAABgBAAQAAABAAAAQAAAAgBABQAAAAAAAAQgBAAAAAAQgBABAAAAQAAAAAAABQAAAAAAABIgEAAQgBABgEACIgUAEIgHABIgNACgAJT1mQgcgHgeAIQgMADgQAAIgcgBQgSABgGgDQgGgFAEgOQACgGAegRQAegQADgLQAFgPgMgMQgMgNAFgRQAFgOAWgGQAbgGAGgGIAYgcQALgJAWAAQALABAVAGQAUAHAjgBQAUABAOATQAOASgEAPQgDAJgRAPQgRAQgDAJQgDAJAEAQQACAQgCAHQgHAUgXAMQgSAIgWABQgOAAgkgKg");
	this.shape_1.setTransform(100.1297,179.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(3,1,1).p("AIg8jMgX3A5HIG4AAMAX3g5Hg");
	this.shape_2.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_3
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AsGckICAkzIDcAAIiAEzgAtcXxIgFgCIB1kYIACABIDZAAIh1EZgAoRTYIB1kYIDcAAIh1EYgAoRTYgAp4PAIBqj9IDcAAIhqD9gAkyLDIBqj+IjcAAIBqj9IDcAAIhqD9IDbAAIhpD+gAkyLDgAheDIIBpj8IDbAAIhpD8gAheDIgAjRg0IBqj+IAOAAIDNAAIhpD+gAB0kyIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstgAIc0oIBqj9IjcAAIBqj+IDcAAIhqD+IDcAAIhqD9gAIc0og");
	this.shape_3.setTransform(99.5375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AvXckMAX3g5HIG4AAMgX3A5Hg");
	this.shape_4.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_crossLine, new cjs.Rectangle(-1.5,-1.5,199.8,368.6), null);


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


(lib.nurse5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ABIk+QAEgHAFgGQATgWAbAAQAbAAATAWQANAQAEAUQAiAJAZAOQAGAEAFADQAAAOgFAMQgBADgCAEQgHANgOAKQgCgFgEgDQgOgNgdgFQgEAGgFAGQgTAXgbAAQgbAAgTgXQgRgUgCgbACXkVQAAALgGAIQgGAIgIAAQgJAAgGgIQgGgIAAgLQAAgLAGgIQAGgIAJAAQAIAAAGAIQAGAIAAALgAC+knQACAJAAAJQAAAXgKATAhMjgIAnAAQgCgFAHABIAJAAQAIAAADABQAEABAFAEQAEAFAAAFQAAACgBAHQAAAGACACQACACAIAEIAAADIgnADQgDAAgHgBQgIgBgCgBQgMgHAAgDQABgDAAgBQABgDgFgFIgFgFQgFgDgCgBQgDgDABgEgABIk+QitgKiRA/QgGADgHADQAAAVAaAVQAEgBAEgCQADgBADgBQCGg3CTAHIAAAAQAAgBAAgCIAAgEQAAgXAKgSgABYg2QgCgDgIgGQgCgBgGgBQgGAAgBgCQgGgGgFAAQgHAAgBADQgBABABAJQAAAFgBADQgCADAAAGQAAAFALAIQAJAFACAGQAAACABAHQABAGADADQACABAGACIAKABQAGAAAEgCIAEgBQADAAACABQACADACAAQABAAAHgEQAAAAADgCQACgCAAgDQAAgCgDgCQgDgCAAgBQgCgCAAgCIgCgEQgCgCgBgBQgBgDAAgCIAAgMIgLAAQgEgIgFgEgACBC9QgEgBgCgCQgBgCgBgEQgCgEgBgBQgFAEgCABIgIABIgJgCQgFgCgBgCQgCADAAAMQAAAKAAACQABAAAKAGQABABAEAAQAFACABABQABAGAGAAQABAAAEgBQAEgCADAAQACAAAIADQADAAACgDQACgDAAgDQAAgHgHgFQgCgDgEgBQgBgCgBgCgACmDkQAFgGABgHQAAgGAAgDQAAgJABAAQADgCAFAAQADAAAIADQAIADAEAAQADAAAFgCQAFgCADAAQAEAAACAFQACAFAAADIgCALQAAADAFAHQAFAHAAAHQAAAEgEAGIgEAHQgFAGgBALQgCACgGABQgGACgCABQgCABgCABQgCAAgBADIAAALIgMAAQgEgEgCgBQgDgDAAgDIAAgTQgHABgEgBQgGgBgBgFIAAgLQAAAAgIgDQgBgCADgEQACgDACgBQAFgFAAgFACQE3QgHAIgCADQgDAFAAAIQABAGgHACQgGACAAAEQAAADACACQABAAAEgDQAEgDADAAQAKgBAGAAQACgKAIAAQAIAAAAgHQAAgEgDgDQgCgDgCgCQgGgHgHAB");
	this.shape.setTransform(54.1,44.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5).p("Ag8gmQAFgJACABQAZAPAWARQAJAIAXAXQATAUAOAK");
	this.shape_1.setTransform(87.1091,81.9148);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2,1,1).p("AEvAfIA3ghIARgLQAOAOgOAKIgdAZIgXAUQANAsg3BjIAeAJIAQAFQADAOgDAIQgEAJgOAAIgOgLIgYgSAg1AmIhuhpIg6g3IhbhWIgsgqQgpgIAaAsIAAABIAuAoIBdBRIAxArIB2BnQAEgLAIgFQAHgFAKgCQDzg7BgA7QABABABAAQANAJAFAPAgkDXIg7AVIgOAFQgpgEAVgXIABAAIBPgiQgfhbAPgjAgkDXQgHgTgGgQAEZDHQgFAIgFAIQgfAjhSABQizAIgPgs");
	this.shape_2.setTransform(48.0711,59.125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2.5,1,1).p("AFxg5QABABAAABQAMAgACAiQABAZgNApQgCAGgBAGAF9iUQgCgWgGgWQgOgxgWgkAFxg5QACgJAEgVQAGghAAgEQABgMgBgMACWisQAPAGALADQAHACAjALQAaAJAQAEQAqALAQAMQAOAJAOATQAIAJAPAUAFlCAQgCAJgBAEQgFAdgHA5QgGAngOAiAFSFHQARALAXAKQAEABAtAJQAXAFALAEQAHACACACQgKgNgcgvQgXglgUgTQgVgUgagIAFDkdQAHAEAHAEQgFgIgGgHAiYAYQABAAAAgBQAMgNAng1QAfgqAZgUQAhgZAogLQAZgIA3gFQAYgDARgPAA0BQQgTALgUgBQgbAAgYgRQgYgSgMgnQgMglAkgBQAkgCA2gNQA3gNgBA1QAAA1gqAYgACsjLQApAIAoASIAcg9QAaAKAYAQQArAdAHAjACsjLQgDAHgFAHQgGAKgIAHAE6BEQAkgSABgwQACgwgXABQgYAAgbAHQgbAHgWAGQgWAGAIAeQAHAdAYARQANAJAUAEQAWAFAMgHgAEZjuIAPggAi0lGIAFAIAi0lGQgxAagiAeQgzAugfBCAFAlFIAfhDQhGi1jLB/QjXhQhjByIA4BWAk6hRQAAABgBABQgQA1gEAvQgDAoAGAqQAAAAAAABQACAQADAQIAAAAQAEAVAHAWQAAACABAEAloh6QgFAOgDARQgGAegCAmQgDBCAMAyQAFAWAMAdQAAABABABQAHARAKAUQgWAAgJALQgKAOAOAYQACAEADADQhIAygeA6QgXAvASBdIAAABQABAFACAGQACgCACgDQAGgGAIgHQAQgOAZgQQAqgbARgWQAtg4gCgwQgBgTgDgNQAGAAAGgBQAQgCAGgKQAIgMgGgUQgBgDgCgCQAAgBgBgBQgHgMgQgJQgLgGgMgCQgIgCgJAAAhbi8IALAQQCCg3B6AYAjSgeQAGgSAKgSQAGgNAIgLQAQgbATgWQATgVAjgcAiakRQglAWgdAbQg1AvgcA9AiUkTIA5BXAjzCuQgKgDgLgFQgegOgNgYQgCgEgBgEIgBgCQAAgBAAgBQgBgBAAgBQgBgHgBgGQAAgCAAgCIAAgEQAAgBAAgBQAAgBAAgBQAAgJACgJQAJguAvgFQAPgCAOADQAbAFAVAYQADgEAEgEIAAAAAjhAQQACgIACgIAkIBEQAQgEAPADQABAAABABQAPAEAIAMAj1DcQgGgDgEgCQgFgBgIACAj1DcQABAAABABQAIADAKAFQARAIAPgBQABgDABgDQAEgQgDgWQgBgFgBgFQgFAAgGAAQgFAAgFgBQgPgCgPgFQgDAZABAVgAjAC2QAdgDAEgZAlaD4QABAAACABQAGAFAIAEQAHADAIACIAAAAQAGACAHABAk6EHQgBAagKAVQgHAQgSAYQgWAdgNANQgZAbgJAMQgRAXgIAXAnNHoQAAgBABAAQAFgGACgGQAAgBAAAAQAHgVAHgfQALgwAGgSQAMgkATgXQANgRAIgJQAMgOAMgJAh1EyQgPgLgOgMQgbgXgSgeAliDvQADAFAFAEAEyFFQgEAGgGAGQggAig0APQgtANg1gDQhEgFhGgfQgfgOgdgS");
	this.shape_3.setTransform(46.9926,49.9274);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#0099FF").s().p("AijBYIgNgjQgfhaAPgjQAEgLAIgFQAHgFAKgCQDzg8BgA8IACABQANAJAFAPQAMAsg3BiIgJAQQgfAjhSABIgwACQiGAAgMgmgABDAxQgDAFABAJQAAAGgGACQgGACAAAEQAAADACACIAFgDQAEgDADAAIAQgBQABgKAJAAQAIAAAAgHQAAgFgDgCIgEgFQgHgHgGABIgEgBIgKAKgABvASQAAADADADIAGAFIAMAAIAAgLQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBIAEgBIAIgDIAIgDQABgKAFgGIAEgHQAEgHAAgDQAAgHgFgHQgFgHAAgEIACgKQAAgEgCgEQgDgFgDAAQgEAAgFACIgIACQgDAAgIgDQgIgDgEAAQgFAAgCACQgBAAAAAJIAAAJQgBAGgFAHIgDADQgBAEgEAGIgEAEQgEADACADIAIADIAAALQAAAFAHABIALAAgABFg1QADAAADgDQACgDAAgDQAAgIgHgFIgGgDIgDgEIgFgDIgDgGIgCgFIgHAFIgIABIgJgCQgGgCgBgCQgCADAAAMIABALIALAHIAFABQAFABABACQABAGAFAAIAGgCIAGgBIAKADg");
	this.shape_4.setTransform(60.8212,71.8046);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AiMAOQgEgEAAgGQAAgFAEgEIAFgDIAFgBQAGAAAEADIABABQAEAEAAAFQAAAGgEAEQgFAEgGAAQgFAAgFgEgAB4AGQgEgEAAgFQAAgGAEgEQAFgEAFAAQAEAAADABIAEADQADADABAEIAAADQAAAFgEAEQgFAEgGAAQgFAAgFgEg");
	this.shape_5.setTransform(63.775,52);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#82D8CB").s().p("AAAgHIAAAEIABALQgBgIAAgHg");
	this.shape_6.setTransform(15.575,60.4625);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#EAE42A").s().p("AkxCaIgBAAQgHgCgHgEIgPgIIgCgCIgJgIIgFgHQgNgZAKgNQAIgMAWAAQAJAAAJACQALADAMAFQAQAJAHAMIABACIACAGQAHAUgIAMQgHAKgQABIgLABIgNgCgAAVgSQgaAAgYgSQgYgSgMgmQgNgnAkgBQAlgBA2gNQA2gOAAA2QgBA2gqAYQgRAKgTAAIgDAAgAAphhIgFADQgEAEAAAGQAAAGAEAEQAEAEAGAAQAGAAAEgEQAEgEAAgGQAAgGgEgEIgBgBQgEgDgFAAIgFABgAEggmQgUgFgNgJQgYgQgHgeQgHgeAWgGIAxgNQAbgIAXAAQAXAAgBAwQgCAwgjATQgIADgLAAQgHAAgJgBgAEphmQgEAEAAAGQAAAGAEAEQAEAEAGAAQAGAAAEgEQAEgEAAgGIAAgDQgBgEgDgDIgEgDQgDgBgDAAQgGAAgEAEg");
	this.shape_7.setTransform(46.1418,60.8997);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CC0000").s().p("AApEeQAAgEAGgCQAGgCAAgGQgBgIADgFIAKgLIAEABQAGgBAHAHIAEAFQADADAAAEQAAAHgIAAQgJABgBAJIgQABQgDAAgEADIgFADQgCgCAAgDgABsDuIgGgFQgDgDAAgDIAAgTIgLAAQgHgBAAgFIAAgLIgIgDQgCgCAEgEIAEgEQAEgFABgFIADgDQAFgGABgHIAAgJQAAgIABgBQACgCAFAAQAEAAAIADQAIADADAAIAIgCQAFgCAEAAQADAAADAFQACAFAAADIgCALQAAADAFAHQAFAHAAAHQAAAEgEAGIgEAHQgFAGgBALIgIAEIgIACIgEACQgBAAAAAAQgBABAAAAQgBABAAAAQAAABAAAAIAAALgAAvCYIgGACIgGABQgFAAgBgGQgBgBgFgBIgFgCIgLgGIgBgMQAAgMACgDQABACAGACIAJACIAIgBIAHgFIACAGIADAFIAFAEIADADIAGAEQAHAFAAAIQAAACgCADQgDADgDAAIgKgDgAAZg8QgCgDgCAAIgEACQgEACgHAAIgJgBQgFgBgDgDQgCgCgBgHIgCgJQgCgGgJgFQgLgHAAgGQAAgFACgDIABgIQAAgJABgCQABgCAGAAQAGAAAFAGQABABAGABIAIACIAKAIQAEAFAEAHIALABIAAALQAAADACACIACADIACAEIACAEIAEADQACADAAACQAAAAAAABQAAABAAAAQAAABgBAAQAAABgBAAIgDACIgIAFQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBgBAAgAh1j2IgKgCQgMgHAAgEIACgEQAAgCgFgFIgFgFIgGgFQgEgCABgEIAnAAQgBgFAGABIAJAAIALABQAEABAFAEQAFAEAAAFIgBAJQAAAGADADQABACAIAEIAAADIgnADIgLgBg");
	this.shape_8.setTransform(62.0139,50.8667);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#CCCCCC").s().p("AgtA2QgRgUgCgbIAAgDIAAgEQAAgWAKgSIAJgNQATgWAagBQAbABATAWQANAPAEAVQACAJAAAIQAAAXgKASIgJANQgTAXgbgBQgaABgTgXgAgKgSQgFAHgBALQABAKAFAJQAGAHAIABQAJgBAFgHQAHgJAAgKQAAgLgHgHQgFgIgJAAQgIAAgGAIg");
	this.shape_9.setTransform(66.75,16.85);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#3399FF").s().p("AiUCTIg5hXQCGg3CTAHIAAAAQACAbARAUQATAXAbAAQAbAAATgXIAJgMQAdAFAOANIgPAgIgcA9QgogSgpgIQh5gYiDA3gAg8BBIAHAEIAFAFQAFAFgBADIgBAEQAAADAMAHIAKACIAKABIAngDIAAgDQgIgEgCgCQgCgCAAgGIABgJQAAgFgFgFQgFgEgEgBIgKgBIgJAAQgHgBACAFIgnAAQgBAEADADgAjtAJIg4hVQBjhyDXBQQDLh/BGC1IgfBCQgZgNgigJQgEgUgNgQQgTgWgbAAQgbAAgTAWIgJANQitgKiRA+gABMAMIAAgDIAAADg");
	this.shape_10.setTransform(52.675,16.3274);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AE1FiIgOgKIgYgTIAKgQIAeAKIAQAFQADAOgDAHQgEAJgMAAIgCAAgAiBFEIABAAIBPgiIANAjIg7AVIgOAFQgpgEAVgXgAExCPIgCgBIA3gjIARgLQAOAQgOAJIgdAaIgXAUQgFgQgNgIgAi3A9IgxgrIhdhRIgugoIAAAAQgagsApAHIAsAqIBbBWIA6A3IBuBpQgIAGgEAKgAEdj8QgOgMgdgGQAKgSAAgXQAAgKgCgJQAiAJAZAPIALAHQAAAOgFALIgDAHQgHAOgOAJQgCgEgEgEgAjHkmIANgFQCRg/CtAKQgKASAAAXIAAAEIAAADQiTgIiGA3IgGADIgIADQgagVAAgWgACwklQgGgIAAgLQAAgLAGgIQAGgIAJAAQAIAAAGAIQAGAIAAALQAAALgGAIQgGAIgIAAQgJAAgGgIg");
	this.shape_11.setTransform(48.0711,48.0578);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF6600").s().p("AnNGXQgShdAXgwQAeg6BIgxIAIAIQgMAKgMAOIgVAaQgTAXgMAkQgGASgLAvQgHAggHAVIAAAAQgCAHgFAGIgBABgAm8GMQAIgWARgXQAJgMAZgbQANgNAWgdQASgYAHgQQAKgVABgaQgBAagKAVQgHAQgSAYQgWAdgNANQgZAbgJAMQgRAXgIAWIgJgCQAHgVAHggQALgvAGgSQAMgkATgXIAVgaQAMgOAMgKIADACIAOAIQAHAEAIACIAAAAIANACIAMAAQAQgCAGgKQAIgMgGgUIgDgGIACAAIAGgBIAAAAIAAAAIAFABIAKAFIAAgNQAAgQACgRQgCARAAAQIAAANIgKgFIgFgBIAAAAIAAAAIgGABIgCAAIgBgCQgHgMgQgIQgLgGgMgCQgIgCgJAAQgKgUgHgRIgBgCQgMgdgFgWQgMgyADhCQACgmAGgfQADgQAFgOIAAABIAuAnIgBADQgQA0gEAxIgBAdQAAAaAEAaIAAABIAFAgIAAAAQAEAVAHAVIABAHIgBgHQgHgVgEgVIAAAAIgFggIAAgBQgEgaAAgaIABgdQAEgxAQg0IABgDIBdBSIAxArIAAAAIgHAHQgVgXgbgFQgOgDgPACQgvAFgJAtQgCAJAAAIIAAADIAAACIAAAEQAAAIACAIIABACIAAADIABACIADAIQANAYAeAOIAVAIQAPAFAPACIAKABIALAAIACAKQADAWgEAQIgCAGQgPABgRgIIgSgJIgCAAIACAAIg2BOQACAwgtA4QgRAVgqAcQgZAQgQAOgAkpDaQgBgUgDgNQADANABAUgAjhhAIAEgQIgEAQgAHNEeQgLgEgXgEIgxgLQgXgJgRgLQADgIgDgOIgQgFQAOgiAGgnQAaAHAVAVQAUASAXAmQAcAvAKANQgCgCgHgDgAFcDBQAZAPAWARQAJAHAXAZQAUAUAOAJQgOgJgUgUQgXgZgJgHQgWgRgZgPIgBAAIAAAAIAAAAIgBAAIAAAAIgBABIAAAAIAAAAIgCADIgBABIAAABIgBAAIAAABIgBABIAAAAIAAAAIABgBIAAgBIABAAIAAgBIABgBIACgDIAAAAIAAAAIABgBIAAAAIABAAIAAAAIAAAAIABAAgAj1CMIAAAAgAjShvQAGgRAKgSQAGgNAIgMQAQgaATgWQATgWAjgbQgjAbgTAWQgTAWgQAaQgIAMgGANQgKASgGARIhbhWQAcg8A1gwQAdgaAlgWQglAWgdAaQg1AwgcA8IgsgpQAfhDAzgtQAigeAxgbIAFAJIgNAGQAAAVAaAVIAIgDIAGgCIA5BXIALAQQCCg3B6AYQApAIAoASIAcg9IAPghQAEAEACAEQAOgJAHgNIADgHIALAPIgOgIIAOAIQAWAkAOAxQAGAWACAWQgHgjgrgdQgYgQgagKQAaAKAYAQQArAdAHAjQABAMgBAMIgGAlIgGAdIgXgcQgOgTgOgJQgQgMgqgMQgQgDgagJIgqgOIgagIQAIgHAGgKIAIgOIgIAOQgGAKgIAHQgRAPgYACQg3AGgZAIQgoAKghAaQgZAUgfAqQgnA1gMAOIgBABgAk6iig");
	this.shape_12.setTransform(46.9926,57.95);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#E5CCB5").s().p("ABQEcQhFgFhGgfQgegOgdgSIA7gVQAOAsC0gIQBSgBAfgjIAYASIgKAMQghAigzAPQgjALgpAAIgWgBgAi1CrQgagXgTgeQAFgQgDgWIgCgKQAdgDAEgZQgEAZgdADIgLAAIgLgBQgOgCgPgFIgWgIQgegOgMgYIgDgIIgBgCIgBgCIAAgCIgCgMIgBgEIAAgEIAAgCIAAgCQAAgJACgJQAJguAvgFQAQgCAOADQAaAFAVAYIAHgIIABAAIB2BnQgPAjAfBbIhPAiIgegXgAkMgsIADABQAOAEAIAMQgIgMgOgEIgDgBIAAAAIgMgBIgBAAIAAAAQgIAAgIACIgCAAIACAAQAIgCAIAAIAAAAIABAAIAMABIAAAAgAEBCzQA3hjgMgsIAXgUIgDANQgFAdgHA5QgGAngPAigAi7hXIACgBQAMgNAng2QAfgqAZgUQAggZApgLQAZgIA2gFQAYgDASgPIAZAJIArANQAZAJARAEQAqALAQAMQANAJAPATIAXAdIABACQAMAgABAjQABAZgMApIgEAMIg2AhQhgg7jzA7QgKACgHAFgAAGiVQg2ANglACQgkABANAmQAMAnAYASQAYARAbAAQAVABARgLQAqgYABg1QAAgrgiAAQgJAAgLACgAEnidQgXAAgbAHIgxANQgWAGAHAfQAHAdAYARQANAJAUAEQAWAFANgHQAjgSACgwQABgwgWAAIgBAAgACNijQABABAAAAQABABAAAAQABABAAAAQABAAAAAAIAIgFIADgCQABgBAAAAQABgBAAAAQAAgBAAAAQAAgBAAgBQAAgCgCgCIgEgDIgCgEIgCgEIgCgEQgCgCAAgDIAAgLIgLAAQgEgIgEgEIgLgJIgIgCQgGAAgBgCQgFgGgGAAQgGAAgBADQgBABAAAJIgBAIQgCADAAAGQAAAFALAHQAJAGACAGIACAJQABAGACADQADACAFACIAKABQAHAAAEgCIAEgCQACAAACACg");
	this.shape_13.setTransform(50.4037,61.1121);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nurse5, new cjs.Rectangle(-1.2,-1.2,100.4,102.3), null);


(lib.nurse4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AnHigIg0AAQALACALAHQANgHARgCQAeAEAXApQAAACABACAnnCRQgUgLgPgcQgYgtAAhBQAAhBAYguQAPgZAWgLAoBCYIgCAAQgDAAgDAAQgfgFgWgpQgYgtAAhBQAAhBAYguQAWgoAtgFAmXByIgfAAQgEgGgEgGQgYguAAhAQAAg7AUgsIAxAAAmXByQgXAmggAAQgCAAgCAAIgvAAAnnCRQgNAHgNAAAnSCYQgBAAgCAAQgKgCgIgFAD8CgQgfgEgWgpQgYguAAhBQAAhAAYguQAWgpAfgEQADgBAEAAQADAAAEABIgOAAIlKgBIjggCQgeAFgVAmIgwAAAFVAoIhVALQgvg0AvggIBWALIEBAeIkCAgQgFAqgSAhQgYAugjAAQgEAAgDgBIlNgBQgdgGgVgnQgZguAAhBQAAhAAZguQAWgoAfgFAEKiXQAeAEAWApQATAkAFAwAlhByQgBgBgBgBQgSgigEgvQgCgOAAgQQAAgQACgPQAFgtARgiQABgBABgBAlhByIg2AAAhRCfIjdgBQgZgFgUgdQgDgDgCgFQAAAAgBgC");
	this.shape.setTransform(42.05,15.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBFDFF").s().p("AhICbQgagEgTgdIgFgIIgCgCIgBgCQgSgjgFguQgBgOAAgPQAAgRACgPQAEgtASgiIABgCQAWgmAegFIDeACQgeAFgWAoQgZAuAABAQAABBAZAuQAVAnAcAGg");
	this.shape_1.setTransform(19.075,16.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AAbCcIgHAAQgdgFgWgpQgYgtAAhBQAAhAAYguQAWgpAsgEQALABAKAHQgWALgOAaQgYAuAABAQAABBAYAtQAPAcATALQgMAHgNAAg");
	this.shape_2.setTransform(-12.2,15.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AAHCcIgDAAQgJgCgIgFQgTgLgPgcQgZgtAAhBQAAhAAZguQAOgaAWgLQANgHAQgBQAfAEAWApIACAEIgxAAQgVArAAA8QAABAAZAtIAHAMIAfAAQgXAmggAAIgEAAg");
	this.shape_3.setTransform(-5.375,15.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#999999").s().p("AAFBxIgeAAIgIgMQgYguAAhAQAAg7AUgsIAwAAIAvAAIgBACQgSAigEAtQgCAPAAAQQAAAQABAOQAFAuASAjIABACg");
	this.shape_4.setTransform(0.775,15.925);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#CCCCCC").s().p("AifgpIBWALIEAAeIkBAfIhVALQgvgzAvggg");
	this.shape_5.setTransform(83.6125,16.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFEC").s().p("AgGAAIAGAAIAHAAg");
	this.shape_6.setTransform(67.9,0.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#B00000").s().p("AgFCcQgfgFgWgpQgYgtgBhBQABhAAYguQAWgpAfgEIAMAAQAfAEAWApQATAkAFAwIhVgLQgwAgAwAzIBUgKQgGAqgRAgQgYAugkAAIgFAAg");
	this.shape_7.setTransform(67.85,16.225);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#850000").s().p("AiBCbQgdgFgUgoQgZgtAAhBQAAhAAZguQAVgpAfgEIFKABQgfAEgWApQgYAtAABAQAABBAYAuQAWApAfAEg");
	this.shape_8.setTransform(46.8,16.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nurse4, new cjs.Rectangle(-19.1,-1.5,122.30000000000001,34.6), null);


(lib.nurse2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhBGlIAcAzQFMApAPhcIhEi0Qg3iSBGhtQBGhtgGhxQgChehAhYQgggYggAWIAsB3QAPAxgPApQhth7jBgvQgIgBgIgCICIhjIBzAAIAXA/Ah8BFQCXAQBXh+QAng4gTg4QgghgiKhNQhQgsg5AjQBDg2AnAJIgQgEAh8BFQgEC9A/CjIg2gfIg1AhIg0g8Ig4A6IgoguICIisQADhLgghPQgRgqgJguQgShcAUhUQAVhUArgkAjVAxQAvAQAqAE");
	this.shape.setTransform(21.1268,48.4295);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhvG9IgcgyQg/ikAEi8QCYAQBWh/QAng4gTg4QgghfiKhNQhQgsg5AjQBDg2AnAIIAAAAQDCAvBsB7QAPgpgPgxIgsh3QAggXAgAYQBABZACBeQAGBxhGBtQhFBsA2CSIBEC0QgKBAijAAQhHAAhngNg");
	this.shape_1.setTransform(28.5018,51.0627);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#0099FF").s().p("AiGFHIg4A6IgoguICJisQADhLgghOQAvAPAqAFQgEC8A9CkIg0ggIg1AhgAghAiQgqgFgvgPQgSgqgJgvQgRhcAUhUQAUhUAsgkQA4gjBPAsQCMBNAgBgQASA4gmA4QhOBwh/AAQgQAAgRgBgAh6AOIAAAAg");
	this.shape_2.setTransform(12.0752,52.0247);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E5CCB5").s().p("AiSggIgRgEICJhjIByAAIAYA/IAsB2QAPAxgPApQhth7jBgtg");
	this.shape_3.setTransform(29.05,13.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nurse2, new cjs.Rectangle(-12.2,-1.2,66.7,99.3), null);


(lib.nurse1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AEugGIAAgBQAVgQgLgVQgNgUgTgHQgTgGgXAIQgWAGgbAiQAQg/gUgMQgIgIgOAFQgPAEgLA1QgMA0gBADQgDAGgFADQgDADg8gFAD1AGQARgMAYAAQALgBAFABQAEgBABABQAKAEAQAJIgFAOQgMAcgpADQgCAAAAAAQAPABARAHQARAIABAIQAAAFgDAEQgQAkhMgLQhPgShgAYQhmARhYgZQhpgchFhJQg+hmBzgbQCGA7AhArICQAgAA1B0QAugkguhE");
	this.shape.setTransform(33.3505,12.2811);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0099FF").s().p("AgIBsQhpgchFhJQg+hmBzgbQCFA7AhArICRAgQAuBEguAkQgqAHgoAAQg5AAgzgPg");
	this.shape_1.setTransform(20.4818,12.2811);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E5CCB5").s().p("AiLAJQA8AFADgDQAFgDADgGIANg3QALg1APgEQAOgFAIAIQATAMgPA/QAagiAWgGQAXgIATAGQATAHANAUQALAVgVAQIAAABIgQAAQgYAAgRAMQARgMAYAAIAQAAIAFAAQAKAEAQAJIgFAOQgMAcgpADIgCAAQAPABARAHQARAIABAIQAAAFgDAEQgQAkhMgLQhOgShgAYQAugkguhEg");
	this.shape_2.setTransform(52.675,12.569);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nurse1, new cjs.Rectangle(-1.2,-1.2,69.2,27), null);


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


(lib.mummy6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AExiaQgJgTgHgSQgBgCAAgBQAehRhdgfQgIgKgIgdQgHgegjgMQgigMg5AJQgDgBgfgPQgegPhNAbIgBAAQgkgfgkASQgjARgDAKQgDAKgGADQg8gDALAlQgKADgPAFQgPAGgGAqQgFgEgaARQgaAQABAXQAAAYAZAPQglAoAMAiQANAhAJAQQgJgDABAFQAAAEgMAHQgMAHgBArQAAAQABAMQACAWAIALQALAQAkAVQABABACABQgCACgCADQAAAAAAABQAAgDAAgFIAAAHADhkyQhAAnhJAbQg+AXhEANAEahhQgCgXgsgaQgJgEgIgEQAjgTAigVABoBGQgLgHgLgGQgvgcglgeQBKAgBNhPQANAWAhACQAgACAZgTIAeg4IAXg5ADHAwIA1hZABoBGQAvgKAwgMQAtgLAvgNQAHgDAHgBQAKgEALgDQADgNABgKQABgMANgXQAJgQgLgYQgFgNgLgOAhHhEQA+g2A3gBQA5gBAaAcQAfhEA7AKAFHhxQgMgUgKgVAE6AiQAJgBADgQQAAgCAAgCAE3AlQAAgBAAgBQABAAACgBAE3AlQABgBACgCAEjAYQALAFAMAFAExAUQgBgCgBgBIgMAHAh2kjQAiAtAqAqQglAHg0AGQhAAHgoAFQgPgpAJgxQAZACAZgDIgrg/AgDlDQghgigdglAjrizQg1AHgXgOAkYkVQAUAGATACAk6g/QARACARAAAjmAZQgfgngTgvQA9ADAOACQBNgFA5gHAlaAcQA4ABA8gEQAvgCAygGQglgigjgnAgCgBQgBgBgBAAQgmgfgdgjAi5lvQAeAnAlAlAi/kOQAsgDAdgSAiDi/QgmgogWgnAgXBvQgKgHgJgIQgvglgsgqAiKCYQBrgkAIgFAkiBiIABAAQBCgFAdgDICYAGAkiBqQgCAFAAAFQAAAFACAGQAJASAjAiQgcAvAWAdQAVAdAWANQgBBcBOgEQATgBALAAQABAAACAAQADABAEACIACAAQBmAfBJgEQAtgDArg4QA4gdAMgoQAMgpgMgRQAAgBANgJQAMgJALgOQALgPgQgaQghgPgfgPQA9gsAqgrAA8FPQg1AchcAUQgCAAgCAAIgFAAIgIAAQABAAABABIABAAQADgBACAAAhmGAQABgBABABAhmF/IAAABAiKCYQgYAAggg+Aj2CzQBOgQAegLAjREpQBugRAhgMQAsAkBSAfADxDkQhQgOg1gYQhHggg8gvACtFjQg8ACg1gWAgDlDQA5gaAWgpAhCEMQCMg3AigXAEQCaQBEgmgdhPADQB8Qg2gagygcABYjwQgxgmgqgt");
	this.shape.setTransform(34.7963,41.4595);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#95B777").s().p("AAAAAIABAAIAAAAIAAAAIgBAAg");
	this.shape_1.setTransform(24.625,79.8632);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhtC7IgHgDIAAgBIAGAAIAEAAIAAAEgAk1hUQAAgFACgEIABgCIgBACIABgJIAAAHIADgEIACABIAIAEQgDADgCgGIgIAZQgDgGAAgGgAEgizIAWgHIgBADQgDARgJABIgJgOg");
	this.shape_2.setTransform(36.425,61.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AhXAdQgEgGAAgJQAAgJAEgFQAGgGAIAAQAHAAAFAGQAGAFAAAJQAAAJgGAGQgFAGgHAAQgIAAgGgGgAA+ABQgGgFAAgJQAAgJAGgGQAFgGAHAAQAIAAAFAGQAFAGAAAJQAAAJgFAFQgFAGgIAAQgHAAgFgGg");
	this.shape_3.setTransform(48.45,34.325);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFE6DE").s().p("AhgAnQgJgKAAgPQAAgOAJgKQAJgLAOAAQANAAAJALQAJAKAAAOQAAAPgJAKQgJALgNAAQgOAAgJgLgAhQABQgFAGAAAJQAAAIAFAGQAFAHAIgBQAHABAFgHQAGgGAAgIQAAgJgGgGQgFgFgHAAQgIAAgFAFgAA0ALQgJgKAAgOQAAgPAJgKQAJgLAOAAQANAAAJALQAJAKAAAPQAAAOgJAKQgJALgNAAQgOAAgJgLgABEgaQgFAGAAAJQAAAIAFAFQAFAHAIAAQAHAAAFgHQAGgFAAgIQAAgJgGgGQgFgGgHAAQgIAAgFAGg");
	this.shape_4.setTransform(47.825,34.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhrBJIgCgCQgmgfgdgiQA+g2A4AAQA5gBAZAbQAfhEA7AKIARAJQAsAZACAXIgeA3QgZAUgggCQghgDgNgWQg2A5g1AAQgWAAgWgJgAhGgJQgJAJAAAPQAAAPAJALQAJAKANAAQANAAAJgKQAJgLAAgPQAAgPgJgJQgJgLgNAAQgNAAgJALgABOglQgJAKAAAPQAAAOAJALQAJAKANAAQANAAAJgKQAJgLAAgOQAAgPgJgKQgJgLgNAAQgNAAgJALg");
	this.shape_5.setTransform(45.275,34.0406);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E1E7CA").s().p("Ai7E4QBvgRAhgMQCMg3AigXQA1AYBQAOQALARgLApQgMAog4AdQg9ACg0gWQhTgfgrgkQArAkBTAfQg2AchcAUIgEAAIgEAAIgIAAIAAABIgeABIgHAAQhHAAAAhYgABTFeIAAAAgAisBpICZAGIASAPQgHAFhrAkIgBAAQgYAAggg+gAkCguIgigCQgJgQgMghQgNgiAmgoQAXAOA1gHIBogMQA0gGAlgHQBDgNA/gXQgygmgrgtQA7gaAWgpQA4gJAjAMQAiAMAIAeQAHAdAIAKQhAAnhIAbQBIgbBAgnQBeAfgfBRQghAVgkATQg6gKgfBEQgbgcg4ABQg5ABg9A2Qg4AHhNAFQgPgCg9gDgAioj/QAsgDAcgSQgkglgfgnQAGgDADgKQADgKAkgRQAjgSAlAfIAAAAQAdAlAgAiQArAtAyAmQg/AXhDANQgqgqgjgtQAjAtAqAqQglAHg0AGQgmgogWgngAgTi9IAAAAg");
	this.shape_6.setTransform(32.5439,39.9894);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#E7E2C7").s().p("AhaGCIABgEIAEAAQBcgUA1gcQA1AWA8gCQgrA4gtADIgTAAQhCAAhagbgAj8D+QgWgdAcgvQgjgigJgSIAJgYQABAGADgEIgHgEIgCgBIgDgCIBfgIQAgA+AYAAQgeALhOAQQBOgQAegLQBrgkAIgFIgTgPIiYgGIhfAIQgkgVgLgQQgIgLgCgWIAJAAIADAAIANAAIAAAAIABAAQAqAAArgCIAFgBQAvgCAygGQAsAqAvAlQgvglgsgqQglgigjgnQBNgFA5gHQAdAjAmAfIACABQAlAeAvAcIAWANQAyAcA2AaIBAAeQAQAagLAPQgLAOgMAJQgNAJAAABQhQgOg1gYQhHggg8gvQA8AvBHAgQgiAXiMA3QghAMhuARQgWgNgVgdgAEQCZIhAgeQA9gsAqgrQgqArg9AsQg2gagygcQAvgKAwgMQgwAMgvAKIgWgNQgvgcglgeQBKAgBNhPQANAWAhACQAgACAZgTIAeg4IAXg5QAKAVAMAUIAGgBIgHACQALAOAFANQALAYgJAQQgNAXgBAMIgEAXIgVAHIgCgDIgMAHQgvANgtALIA1hZIg1BZQAtgLAvgNIAXAKIgDABIAAACQAdBPhEAmIAAAAgADQB7IAAAAgAlBAbIgNAAIgDAAIgJAAQgBgMAAgPQABgsAMgHQAMgHAAgEQgBgFAJADIAiACQATAvAfAnIgFABQgrACgqAAIgBAAIAAAAgAkYg+QA9ADAOACQAjAnAlAiQgyAGgvACQgfgngTgvgAgCgCIAAAAgAjNg5IAAAAgAkYg+IAAAAgADsiTIgRgIQAjgTAigVIABADIAQAlIgXA5QgCgXgsgagAk3i7QgZgPAAgYQgBgXAagQQAagRAFAEQAUAGATACIADAAIAEAAIADABIALAAIAAAAIAAAAQANAAANgCIADAAIgDAAQgNACgNAAIAAAAIAAAAIgLAAIgDgBIgEAAIgDAAQgTgCgUgGQAGgqAPgGIAZgIQgLglA8ADQAeAnAlAlQgdASgsADIgrg/IArA/QAWAnAmAoIhoAMQgKgZAAgdQAAgRAEgTQgEATAAARQAAAdAKAZQgSACgPAAQgcAAgPgJgAjri0IAAAAgAhBmLQBNgbAeAPIAiAQQgWApg5AaQghgigdglg");
	this.shape_7.setTransform(34.7963,41.5709);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mummy6, new cjs.Rectangle(-1.2,-1.2,72.10000000000001,85.4), null);


(lib.mummy5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AiGlwQAig6A1gLQAIgBAIgCQA0gKA4gBQAeAAAfACQBgAGAaAHQASAGAJBGQAhAXgOAhQgEAKgJALQAPArgEAtQgBAGAAAGQgDAVgHAVQAKAgACAgQANAWgHAaQgDANgIANQgDATgGAUQADAUACASIhNg9IBRgQADulcIAxgMADWkEIBPgXAEwjDIhahBAEChFIAvgIAChiPIBhBKAChiPICOgoAgUkaICXgnIBrgbAivjzQABgLADgMQADgPAEgOQANgrARgeIByBWAi1jrQADgEADgEIA6gOIgvgmAikiYQgygiAhgxAh2ilIAAAAIBcBKIBIA6IBfgQIhShCIhchKIhUhEIBhgZAh2ilIg/hGAikiYIAugNAiqhrQAEgSAGgSQgCgEgCgFAiuAEQAAgBABAAQgCgLgBgMQgDgsAJgrAiuAEIABAAIAUgEIgXgUAitADQAEgGgEAHQAAgBAAAAgAi4AuQgCgNADgIQAGgQADgFQhSgEg/A7IAnAqQAsgjA0gUgAiqBaQgLgagDgSAiqBaIBcgSIhLhIAhCgNIg4gzIgwgrAAJA2IB1gXIBdgSAAJA2IhLhDIBwgUAh6hAIBggbABqCPIhiALIibASIgBAAIgKABQgCgIgBgIIAHAHAihCdIAAgBQgEgVgCgUQgCgMgBgNAkYBlQgTAQgSASIBCA9QAbgxA5ggAiyEJIAFgPQgcg9ArgQAhtFTQgzANgtgQIAbhHAhWDwIABAAICkgSIBlgMIBngMIAlCKQguARgvAJIiUiMAhPD3IgGgHAhWDwIAHAHIBiBuIA0BDIhUAcQgJgkgegYIg5g1IhFhKAiTCsIA9BEAiUCsIgGgIIAHAIAFAFQIiMh+AEkB6IhCAHIh4AOIhhhZAEkB6QANA7gWARAAICaIhWhSAEoBKQABAbgFAVAB+AfIBkBiAghi9ID3hHACNgxIB1gUAA7hzIBmgcADjFqQhoAThogYACDlBIiih3ABNnDIChBn");
	this.shape.setTransform(25.45,39.8065);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E1E7CA").s().p("Ag0GIIg5g1IhFhKIAFgPQgcg9ArgQIALgBIAAAAIA+BEIg+hEICbgSIhVhSIBVBSIibASIgHgIIgHgHIAAgBIgGgpIgDgZIBdgSIhMhIIBMBIIhdASQgLgagDgSQADASALAaIADAZQg5AggbAxIhCg9QASgSATgQIgngqQA/g7BSAEIgJAVQgCAFAAAHIABAJIgBgJQAAgHACgFIAJgVIABgBIAAABIgBAAIABAAIAUgEIgXgUQgDgsAJgrIAwArIA4AzIg4gzIBggbIhgAbIgwgrQAEgSAGgSIgEgJIAugNIAAAAIBcBKIhchKIAAAAIg/hGIAGgIIAEgXIAHgdIAvAmIg6AOIA6gOIgvgmQANgrARgeQAig6A1gLIAQgDQA0gKA4gBQAeAAAfACQBgAGAaAHQASAGAJBGQAhAXgOAhQgEAKgIALQAOArgEAtIhahBIBaBBIgBAMIiOAoICOgoQgDAVgHAVQAKAgACAgIgvAIIAvgIQANAWgHAaQgDANgIANIhRAQIhdASIBdgSIBMA9IhMg9IBRgQQgDATgGAUQADAUABASQACAbgFAVQANA7gWARIAlCKIiMh+IBngMIhnAMICMB+QguARgvAJIiUiMIBlgMIhlAMICUCMQhoAThogYIA0BDIhTAcQgKgkgegYgAhPD3IBiBuIhihuIgGgHICkgSIikASIAAAAgAAICaIBigLIB4gOIhkhiIBkBiIh4AOIhhhZIB1gXIh1AXIBhBZgADiCBIBCgHgAkYBlQAsgjA0gUQg0AUgsAjgAhCgNIBLBDIhLhDIBwgUIBfgQIhShCIBmgcIhmAcIhbhKID2hHIj2BHIhVhEIBhgZIhyhWIByBWIhhAZIBVBEIBbBKIBSBCIhfAQIhIg6IBIA6IhwAUgACNgxIB1gUIhhhKIBhBKgADWkEIBQgXgAgUkaICXgnIBrgbIAxgMIgxAMIihhnIChBnIhrAbIiih3ICiB3gAjNFQIAbhHIBFBKQgXAGgWAAQgaAAgZgJgAFAFQgAiTCsgADiCBgAinBzIAAAAgAiqBaIAAAAgAEsgDIAAAAgAAughgAh6hAgAA7hzgAi1jrIA/BGIguANQgygiAhgxgAh2ilgAEvi3IAAAAgAggi9gAEwjDgADulcg");
	this.shape_1.setTransform(25.45,39.8065);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mummy5, new cjs.Rectangle(-7.8,-6.6,66.5,92.89999999999999), null);


(lib.mummy4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ACJjHQgCgGgCgGQhbh8h4BYQgNAUgLAaQgjAQAFAbQAFAbgBASQgJAqgFAyIARAHIBbhAIBVg9gACXhiQgDg4gLgtABRgkIBGg+Ag4i3IBrAsAgihOIhegjAhmjJIAuASAAJCAIhUgcIBLhDIBRhFAhJDIIBShIACNBYQApgngfg8QACgugCgpACBCmIgYgHIAfgjACBCmQAEgVADgVQADgTACgRACXgLIhGgZABpCfIhggfABEkBIh8BKAAAAhICNA3AiYCdQAAAdABAeQASASAWAOQA5AjBLABQBqABgKg8QAfgcgTgfAAdDtQA6AQAegcAAdDtIBMhOAhJDIQAhAXBFAOAiOgVQgBAKgBAKQgiBLAaBTIBNg5AiQgBIATgNAiYCdIBPAr");
	this.shape.setTransform(13.7629,28.4247);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E1E7CA").s().p("AAVEcQhLgBg5gjQgWgOgSgSIgBg7IBPArIhPgrIBNg5IhNA5QgahTAihLIATgNIgRgHQAFgyAJgqQABgSgFgbQgFgbAjgQQALgaANgUQB4hYBbB8IAEAMIhWA8IhrgsIB8hKIh8BKIBrAsIhVA9IBVg9IBWg8QALAtADA4QACApgCAuQAfA8gpAnIiNg3IBRhFIBGg+IhGA+IhRBFIhLBDIBUAcIhUgcIBLhDICNA3IgFAkIgfAiIAYAIQATAfgfAcQAKA7hmAAIgEAAgABDDzQAeAAATgQIABgCIgBACQgTAQgeAAIAAAAIgBAAQgRAAgUgGIBMhPIhMBPQAUAGARAAIABAAIAAAAgAhJDIQAhAXBFAOQhFgOghgXIBShIIhSBIgABpCeIhggegACXgLIhGgZgAh9gOIBbhAIhegjIBeAjgAg4i3IgugSgAg4i3g");
	this.shape_1.setTransform(13.7629,28.4247);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mummy4, new cjs.Rectangle(-3.9,-1.2,35.4,59.300000000000004), null);


(lib.mummy3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AD8AcQgYgHgrAMQgLgIgOgGQgwgVhVgKQgigDgpgCIgKgpIgJgpQgzAXgugMQgcgHgZgUQgXAbgWAlQgCAEgCAEQgRAhADAhQAEAmAHANQAHANAEAKQAEAJAgAEQAWADALACQAGABADAAQAmgBAggPQAiACAdACIAdgtIAWgkIAXgjABmBuQAsgEAYgBQAOgCAOACQAOABAPADQAeAHAQgOQAPgOgMgmQgFgRgTgFIg2BNACDBAIAdgtAgvBoQB5AHAPgBQAHAAAGAAIh4gzIhigpIA6hMAjQgTIg6gYAi9BzIBJhhIhcglIAshFAkNBKIA9hdABmBuIAdguAAEAXIB/Ap");
	this.shape.setTransform(27.9475,11.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E1E7CA").s().p("Ai9BzIBJhhIhcglIAshFIgsBFIBcAlIhJBhIghgFQgggEgEgKIgLgWIA9hdIg6gYIAEgIQAWglAXgbQAZAUAcAHQAuAMAzgYIAJAqIAKApQApACAiADIgXAjIB/ApIgdAuIh4gzIB4AzIgNABQgPAAh5gHIAdgtIAWgkIgWAkIhigpIBiApIgdAtIg/gEQggAPgmABIgJgBgAh0ASIA6hMgADjBtQgPgDgOgCQgOgBgOABIhEAGIAdguIAdgtQAOAGALAIQArgMAYAHIg2BMIA2hMQATAFAFARQAMAmgPAOQgLAKgRAAQgIAAgKgDgABmBugAkYAXQgDghARghIA6AYIg9BdQgHgNgEgmgACDBAgACDBAIh/gpIAXgjQBVAKAwAVIgdAtgAgSA7gACgATIAAAAgAkKgrg");
	this.shape_1.setTransform(27.9475,11.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mummy3, new cjs.Rectangle(-1.4,-1.2,58.8,25.7), null);


(lib.mummy2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABVi3Qgdgug4ADQhLgTgYBCIBbA8IBcA/IAQhhQgHgRgIgNgAhjizIAAB5IBaA6IBdg4AhjA2IBag2Ahjg6IAABwIAAByQADALAEAJQAiBRBjhGIAGgiAgBCAIAwAlIAMhNIAZiQAgBCAIA8goAhcC8IBbg8AgIh3IBdhA");
	this.shape.setTransform(9.95,18.0357);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E1E7CA").s().p("AhcC8IBbg8IhbA8IgHgUIAAhyIBag2IBcg4IgYCQIg8AoIA8goIgNBNIgvglIAvAlIgFAiQgtAgggAAQgmAAgSgrgAhjg6IAAh5QAYhCBLATQA4gDAdAuIhdBAIhbg8IBbA8IBbA/IhcA4Ihag6IBaA6IhaA2gAgJAAgABTg4gAgIh3IBdhAQAIANAGARIgQBhg");
	this.shape_1.setTransform(9.95,18.0357);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mummy2, new cjs.Rectangle(-1.2,-6.3,22.4,48.699999999999996), null);


(lib.mummy1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AFOgKQgMgIgOgIQgXgOgRgKQgXgNgKgFQgMgFgfgBQgRAAgWABIgVgHAAXhkIAQgKIgYgIIhYgdAA6gdIBKgzIhdgeAC2BrQgRgdgugOQgIgCgJgBIAAAAIgshaAC2BrQAGAKADAMQAFADAHAEQAFADAEADIADACQAFAEADADIABACQAEAFABAFQgBAAAAAAIgfAFQgMADgGADQgVAMgCAnIABAAQASABAaAKQAeALANACQAXAEANgQQAAABAAABQAAADABABQACADAIgBQAagEAEgCQARgEALgQQAHgLAEgTQABgDACgDIAAgBIAAgCIABgIQAAgJABgFQACAHgEAcIgBAKQgBAGgCAIIAAACQAAABACAAIAFAAQATgEANgaQAIgTADgSIAAgBQAAgFAAgMIgDgdQAAgCAAgDIAAAAQgFgkgEgOQAAgDgBgBQgDgKgFgGQgPgRgngYACdDhQASAAAaAKQAeALANADQAWAEAOgOAEQBUIAwgNIBNgUAEQBUIAAAAIATBbIgLA+AEQBUIggg/IgwhfAEZDzQADACAHgBQAZgEAFgBQARgDALgRQAHgLAFgTQAAgDACgDAFnDbQAAABACAAIAFgBQATgDAMgbQAJgSADgTAFtCeIgthXAC2BrIBagXADwAVIBegfAiMABIA+glIg9hJIBCgmAi5i7QAmATAxAOQAMADANAEAjFizIAMgIAj7jjQAMAHAOAJQASANAWALAlzjkIAmAwIBSgvAlZhKIA9grIBXg+AjsgkQgFgCgFgCQgDgBgDgCQgRgHgPgIQgkgGgZgKQg4gWgGgpIBKgrAjigfQgFgCgFgDAjigfIABAAIgLgFAkch1IA6BWAggAhIAHgFIBTg5AgSAkQgIgBgGgCQg4gOg0gSQgsgOgqgSAgSAkIgHgIAiLhtIg6hGABmA9Qg/gKg5gPAhOgkIBlhAIgIgSAmXiJQgEgcAVgmQAJgPAKgKQAsgqBMAr");
	this.shape.setTransform(38.2933,24.4255);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E1E7CA").s().p("AD0D5QgNgDgegLQgagKgSAAIgBAAQACgnAVgMQAGgDAMgDIAfgFIABAAQgBgFgEgFIgBgCIgIgHIgDgCIgJgGIgMgHQgDgMgGgJQgRgegugOIgRgDIAAAAIgshaIAsBaQg/gKg5gPIgHgIIBTg5IhTA5IgHAFQg4gOg0gSQgsgOgqgSIg6hWIBXg9IhXA9IA6BWIgKgEIgKgFIgGgDIgggPQgkgGgZgKIA9grIg9ArQg4gWgGgpIBKgqIhKAqQgEgcAVgmQAJgPAKgKIAmAxIgmgxQAsgqBMArIAaAQQASANAWALIgMAJIAMgJQAmATAxAOIAZAHIhCAmIA9BKIg+AkIA+gkIg9hKIBCgmIBYAdIAIASIhlBBIBlhBIAQgKIBdAeIhKAzIBKgzIAVAHIAngBQAfABAMAFIAhASIAoAYIAaAQIheAfIgwhfIAwBfIBegfQAnAYAPARQAFAGADAKIABAEIhNAUIBNgUQAEAPAFAjIAAAAIAAAFIADAdIAAARQgDATgJASQgMAbgTADIgFABQgBAAAAAAQAAAAgBAAQAAAAAAgBQAAAAAAAAIAAgCIADgOIABgKQAEgcgCgHIgthXIgwANIggg/IAgA/IhaAYIBagYIAAAAIATBbIgLA+QgLANgQAAIgJgBgAiLhtIg6hFgAlNizIBSgwgAEZDzQAAAAgBAAQAAgBAAAAQAAgBAAAAQAAgBAAgBIAAgCIALg+IgThbIAAAAIAwgNIAtBXQgBAFAAAJIgBAIIAAACIAAABIgDAGQgEATgHALQgLAQgRAEIgeAFIgGABIgEgCgAFtCegAEQBUg");
	this.shape_1.setTransform(38.2933,24.4118);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mummy1, new cjs.Rectangle(-3.8,-1.8,84.2,52.5), null);


(lib.monster5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAYAqIjShXQhRg+BqANIDeAnQBRgpBQA1QhhgBATArQANANAvARQhDAdg+grQAHAqBEAjQhSAXgshJQAKgeApAD");
	this.shape.setTransform(22.1627,9.7465);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("Ag+gNQAKgeApADQAHApBDAjQgUAGgRAAQg3AAghg3g");
	this.shape_1.setTransform(30.9,15.3318);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#00CC00").s().p("Ai6gRQhRg/BqAOIDeAnQBRgpBQA0QhhgBATArQANANAvASQhDAcg+grQgpgCgKAeg");
	this.shape_2.setTransform(22.1627,6.9801);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monster5, new cjs.Rectangle(-1.2,-1.2,46.800000000000004,22), null);


(lib.monster4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhXBkQA+BLAyhWQCJg5Ach4Ig/gtQgyCFhlA/QhHhCheAOQBfAnAHAyQALgiA0gD");
	this.shape.setTransform(18.975,13.4469);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00CC00").s().p("AiKBkQALgiA0gDQBlg/AyiFIA/AtQgcB4iHA5QgcAtgeAAQgbAAgdgig");
	this.shape_1.setTransform(24.05,13.4469);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AhSgqQBegPBGBCQg0ADgLAiQgHgxhegng");
	this.shape_2.setTransform(8.25,18.8136);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monster4, new cjs.Rectangle(-1.2,-1.2,40.400000000000006,29.4), null);


(lib.monster3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ACbC2QAPAZBAAPQgEhRgagoQgZgpgigKQgjgKgKgCACbC2QgvAHgjglQgEgEgEgEQADgCACgDQAagcgggOIirhXQjGhiByhxQBLgoBCAlQBBAvgFBYQgEBPBaAbQACABACAAACbC2QAChQg5hA");
	this.shape.setTransform(23.3789,22.261);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00CC00").s().p("ABwCrIgHgIIAEgEQAbgdghgOIirhXQjFhhBxhxQBMgoBBAlQBCAugGBZQgDBPBaAaIAEABQA4BBgCBQIgNABQgnAAgeggg");
	this.shape_1.setTransform(19.4323,20.3096);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AgLA0QAChPg5hAIAtAMQAhAKAZApQAaAnAEBRQhAgPgOgZg");
	this.shape_2.setTransform(40.075,35.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monster3, new cjs.Rectangle(-1.2,-1.2,49.2,47), null);


(lib.monster2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AGGC9QADgUAMgNQAGgFAbgRQABgCACAAQAagPAxAZQA0AZg+BkQgJAKgQAHAD4CuQAHgGAagRQADgCAEgBQAWgKAnAQQAFADAGACQAUAKAKAUQgDAFACAKQACAIgOAgAFwEmQAfAXADAnQgFA9Azg4QAegeADgvAFeEkQAJACAJAAQBMAFAlgPAEDEZQAGAjAYAXQAzA5gEg+QABgXANgTAHBC6QA2AGgdApAE0C9QAnAIgZAqAEUgwQB+iVgpjbQgwh7htgLQA8A1ANBOQAQB8hpBZQgPANgRALQACAWAGATABhj/QgCAdgHAfQg5AbgggvQAOgYAKgYQAihRgWhTQBDBIgFBkQAXAJBEAoAjUjzQBFgTBXApQAogjAngHADDhZQhGAMg6geQAzgLAugXQAygaAsgoQAhAnACAtQg0AaguAIQAdAeA0ALQAFAsgVAmAlgAxQjDiAAIj/QAciBBrgcQg0A+AABPQAECCB/BIQAQggAagXQACgCADgCQAFAWAJAYQAJADAJABQgSAmAGAnQCKApBWhDQhjgDhWgwQgKgGgKgGQgEAGgDAGQAPACAMgCQAagHAPgdQgUgZgOgZQgohKAKhSQg9BVAZBrAlFiUQAMAHAOAGQAUB+gwBKQgNgHgMgJAgCgQQABAQg1APQgCABgCAAQgcAIgZAEQgWADgUAAQgsAAgYgOQgZgOAAgLQAAgMAigFQAJgCALgBQAWgCAbAAQAEAAAFAAQAsAAArgCQArgBACARgAk3IeQAwjigziBQgdhIgJhCAApgYQAAANApAKQAkAHAfAAQAEAAAEAAQASgBAOgEQALgCAIgFQASgMAAgJQgBgIgZgDQgagDgiABQgWACgWAAQgLABgLAAQggAAgBANgAgMDDQAcANAoAOQAlAOAuAOIAAABQgWAfg6AOQAYgggbgqAh1EYQAUgLAgAUQAGAFAGAFQAGAGAHAGQArgOgDgfQAlAvgFAqQAZAMAdALQAeALAiAKQAcAKAgAIQAVgSgBghQAyAQAJAmQBWgIhXA+QgkA5j8iEQgeBAAABYAg1ErQgkg5BNgvAhNFlQApAXAkATAgoE3QAeAXAqAVADjEUQAQADAQACQAyAIApADABWF6QAYgVADggQAsAogHAiADSGhQASAEASAFQAZgFASgBADjEUQgWArgqANQAFgwgdghACLD6QAoAMAwAOAh1EYQAHiIBLAoQALAFAMAGAhyB2QA7hKE7gKAA5CRQBZhHBYAgAiQFYQAFg0AWgMAG5CEQikgVgRhN");
	this.shape.setTransform(54.0202,55.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJBdQAUgSgBghQAyAPAJAnQgSABgZAFIgjgJgAiFA2QAYgUADghQAsAogHAiQgigKgegLgAC2AfQgDglgfgXQBMAEAlgPQgDAvgeAeQgYAbgMAAQgNAAADghgABFAPQgYgWgGgjQAyAIApADQgNATgBAXQACAggNAAQgLAAgZgcgAkEgNQAsgMgDghQAlAwgFApQgrgVgegXgAhQhIQgWAgg6ANQAYghgbgpQAlAOAuAOIAAABIAAgBQAoAMAvANQgVAtgqALQAFgvgdghg");
	this.shape_1.setTransform(76.025,87.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#008200").s().p("AAAAzQgggTgUALQAHiHBLAnIAWAMQhMAtAjA6IgLgLg");
	this.shape_2.setTransform(47.5,78.8055);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Ai+gVQAWgCAbgBQA/ALAWAkQgcAIgZADQhBAAgQg3gABigfIAsgCQAyATgBAWQgOADgSABIgIABQgzgUgCgYg");
	this.shape_3.setTransform(53.8022,54.475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#EAE42A").s().p("AjTAWQgYgOAAgLQAAgMAhgFIAUgCQAQA2BBABQgWADgTAAQgtAAgYgOgAiFgZIAJAAQAtAAArgCQAqgBABARQACAQg1APIgEACQgWgkg/gLgABcADQgpgJABgNQAAgNAhAAIAVgBQACAZA0ATQgfABglgJgACXgjQAigBAaADQAZACAAAKQABAJgSALQgIAEgMAEQACgWgygUg");
	this.shape_4.setTransform(52.9757,54.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#0D4410").s().p("AkSA3QgGgmASglQAPACAMgCQBWAvBjADQg1AphJAAQgtAAg1gQgAAzAdQAzgLAugWQAygaAsgoQAhAnACAsQg0AaguAIQgUADgSAAQgwAAgqgVg");
	this.shape_5.setTransform(55.6356,41.4437);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#C6CC91").s().p("AkLEkQjDiBAIj+QAciBBqgcQgzA+AABQQADCAB/BIIAaAOQAUB+gvBKIgZgQgAEXCaQAvgJAzgZQgCgughgmQgrAogzAaQgGgTgCgXQARgLAPgMQBphZgQh8QgMhOg9g1QBuALAwB7QApDah/CVQgzgLgegdgAi0BRQgJgYgFgWQgYhpA9hWQgKBTAnBJQAOAZAUAYQgPAdgaAHIgUgMIgGAMIgTgEgABTAbQAPgYAKgXQAhhRgVhTQBDBIgFBkQgCAcgIAfQgUAKgSAAQgeAAgVgeg");
	this.shape_6.setTransform(45.586,30.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#00CC00").s().p("AmVF5QAxjhg0iBQgchHgJhCIAZAQQAvhLgUh+IgagNQARggAZgXIAFgEQAFAWAJAYIATAEQgSAmAFAmQCLAqBWhDQhkgDhWgwQAagHAPgdQgUgZgOgZQBFgTBYApQAngjApgHQgKAYgPAYQAhAvA4gbQAHgfACgdQAWAJBEAoQgPANgRALQACAWAGATQgtAXgyALQA5AeBFgMQAeAeAzALQAFAsgUAnQk7AJg8BLQA8hLE7gJQAQBNCkAUIgDACQgaARgHAGQgLALgEAVQgKgUgUgJIgLgFIgCgBIAAAAQgWgJgRAAIgBAAIAAAAQgKAAgJAEIgGADQgbAQgGAFQAGgFAbgQIAGgDQAJgEAKAAIAAAAIABAAQARAAAWAJIAAAAIACABIALAFQAUAJAKAUQgBADAAAEIABAHIAAACQAAAKgNAdQANgdAAgKIAAgCIgBgHQAAgEABgDQAEgVALgLQAHgGAagRIADgCQAagOAyAZQA0AYg+BjQgJALgQAGQgmAPhMgEIgRgCQgpgDgzgIIgggGQgvgNgogMQgugOglgOQgogOgcgNIgXgMQhMgmgGCHQATgLAhATIALALIANALQAeAYAsAVQAYALAeAMQAcALAiAKQAdAJAfAIIAlAJQAZgEARgBQBXgIhXA+QgkA5j8iEIhNgqIBNAqQgeBAgBBYQhBAphCAAQhKAAhMgzgAjtC0QAEg0AXgMQgXAMgEA0gADlBLQAJgQAAgMQAAgRgYgFQAYAFAAARQAAAMgJAQgAF9BFQAKgPAAgKQAAgTgkgDQAkADAAATQAAAKgKAPgAgkgSQA8gxA9AAIABAAIAAAAQAaAAAaAJIAAAAIACABIgCgBIAAAAQgagJgaAAIAAAAIgBAAQg9AAg8AxgAkejAIgUADQghAFAAAMQAAAMAYAOQAYAOAtAAQATAAAWgDQAZgEAcgIIAEgBQA2gPgCgRQgBgRgrABQgrACgtAAIgJAAQgaAAgXACgAAvjMIgtACIgUABQghAAAAANQgBANApAKQAkAIAfAAIAHAAQATgBANgEQAMgDAIgFQASgMgBgJQAAgJgZgCQgSgCgVAAIgVAAgAEoAZIAAAAgAFbggIAAAAg");
	this.shape_7.setTransform(63.386,71.5231);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monster2, new cjs.Rectangle(-1.2,-1.2,110.5,115.5), null);


(lib.monster1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AgRD3QCCh9hunLQBZiwB4AuQBWAhBOCOQADAdACAbQAKB3gCBjQgDBxgTBYQglClhgBJADRAAQBkAeBQgwAjLF0QCtALBPhdQBhhdADi0QADhrAqhNQArhNCQAIACpDMQBgAuBmhDAgRD3QiLARgqiMQgYhKgTgsQgUgrgQgeQiYkiA3GVQALA8AeBLQA5B1BJBIQBFBEBTAbQCzAjBqhRAgRD3QgsAqhJAEABbFxQA6AwBVAE");
	this.shape.setTransform(-9.465,29.2523);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AiQFbQhTgbhFhEQCtALBQhdQBghdADizQADhsAqhNQArhNCQAIQALB3gDBjIgFADQgvAbg1AAIAAAAIAAAAQgjAAgmgMIgCAAIACAAQAmAMAjAAIAAAAIAAAAQA1AAAvgbIAFgDQgDBygTBXIgCABIgBABIgBABIgDACQg5Ajg3AAIAAAAIAAAAQgmAAglgRIgBAAIAAAAIgCgBIgBgBIABABIACABIAAAAIABAAQAlARAmAAIAAAAIAAAAQA3AAA5gjIADgCIABgBIABgBIACgBQglClhfBJQhVgEg6gwQA6AwBVAEQhLA5huAAQgvAAg2gLgAESA/IAAAAg");
	this.shape_1.setTransform(-0.1885,41.2661);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#00CC00").s().p("AjHGpQhJhJg5h1QgehLgLg7Qg3mWCYEiQAQAdAUAsQATAsAYBLQAqCLCMgRQCBh9hunLQBZiwB4AuQBWAhBOCPIAFA4QiQgJgrBNQgqBNgDBsQgDCzhhBeQhHBTiTAAIgigBgAiCFZQBJgEAtgqQgtAqhJAEg");
	this.shape_2.setTransform(-9.8765,24.0458);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monster1, new cjs.Rectangle(-49.6,-19.7,80.4,98), null);


(lib.mn9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sky
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#ACACA0").s().p("AAaCQQgFgDgCgFQgBgEABgFQACgFAGgDQADgBADAAQAGAAADAEQAEAEABAFQAAAFgDAFQgEAEgFABIgDAAQgDAAgDgCgAhMB9QgHgBgBgHQgBgHAHgEIADAAIABgBQAFABABACQAGAFgDAHQgCAFgHAAIgCAAgAAjA8QgEgEABgGIACgDQACgDAEgBIACAAQADAAADACQACACABADIAAAEQgBAGgFACIgEABQgDAAgDgDgAB4A5QgDgDgBgDQAAgEABgDQACgDADgBIADgBIABAAQAGABADAEQACAGgDAEQgCADgEABIgDAAQgDAAgCgBgAg5AeQgGgCgBgGIAAgFQABgHAIAAIABAAQAGABACAFQADAFgEAFQgDAEgEAAIgDAAgAh9AaQgGgCgDgEQgEgHADgHQADgGAHgBQAFgBAFACQAFACACAFQACAFgCAFQgCAGgFACIgFACIgFgBgAAXgXQgHgCACgIQABgHAHgBIABgBQAEAAADADQADADAAAEIgBADIgCAFQgCACgDAAIgBAAIgFgBgAB8gkQgDAAgCgEQgDgEACgFQADgEAFgBIABgBQAGABACAEQADADgCAFQAAAEgEACIgFABIgDgBgAhSg2QgDgBgCgCQgDgDAAgEQAAgDACgDQACgDAEgBIACAAQAHAAACAHIAAAFIAAACQgCAGgGAAIgDAAgAgrhsQgGgEgCgIQgDgHAEgHQADgGAIgDQAHgDAHACQALAEABAMQACAMgKAHQgEAEgIAAQgEAAgGgDgAA1h8QgCgIAHgDIAEgBIABgBQAFAAADAFQADAEgCAFQgBADgDACIgFABQgHAAgDgHg");
	this.shape.setTransform(918.5721,22.4825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CECEBF").s().p("AiACBIgDgDQgyg1AAhJQAAhKA1g2QA1g1BLAAQAuAAAmAUQAYAMAUAVQA2A2AABKQAABLg2A2Qg1A1hLAAQhLAAg1g1gAAXB2QgGADgBAFQgCAFACAEQABAFAFADQAEADAGgBQAFgBADgEQADgFAAgFQAAgFgFgEQgDgEgGAAQgDAAgDABgAhPBpIgDAAQgGAEAAAHQACAHAGABQAJABACgGQADgHgFgFQgCgCgFgBgAAkAqQgDABgDADIgCADQgBAGAEAEQAEAEAGgCQAGgCAAgGIAAgEQgBgDgCgCQgDgCgDAAgAB6AmIgEABQgCABgCADQgCADABAEQAAADADADQADACAFgBQAEgBADgDQACgEgCgGQgDgEgFgBgAg7AJQgHAAgCAHIAAAFQACAGAFACQAGABAEgFQAEgFgDgFQgCgFgGgBgAiAgCQgIABgCAGQgEAHAFAHQADAEAFACQAFACAGgDQAEgCACgGQACgFgBgFQgDgFgEgCQgEgCgEAAIgCABgAAXgqQgIABgBAHQgBAIAGACIAGABQAEAAABgCIADgFIAAgDQAAgEgDgDQgCgDgEAAgAB6g3QgFABgCAEQgCAFACAEQADAEACAAQAEACAEgCQAEgCABgEQABgFgDgDQgCgEgFgBgAhWhLQgDABgCADQgDADABADQAAAEACADQACACADABQAJABACgHIABgCIAAgFQgDgHgHAAgAgriQQgHADgEAGQgEAHADAHQACAIAHAEQAGADAEAAQAHAAAEgEQAKgHgCgMQgBgMgLgEIgGgBQgEAAgEACgAA7iJIgFABQgHADADAIQACAHAIAAIAEgBQAEgCABgDQABgFgDgEQgCgFgGAAg");
	this.shape_1.setTransform(918.95,22.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E9E9D8").s().p("Eg7JAIiIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEAwCAHSIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA7bAG0IAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIAEAEIABACIAAADQABAFgDAHIgRACQgFgHgDgFgEgpQAG2IgIgCIgDgBIgBgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgEhGZAGgIAAgDIABgCIADgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEA+hAFcIgCgCIgDgGIgDgGQAAgFAEgGQABgEACAAIADgBIAKABIADACIAEAFQAFAHgFAHIgFAGIgDACIgCAAgEg6hAE8IAAgDIAAgCIAFgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEgz9AEyIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgkpAEKIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEgsxAEAIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA2mAD2IAAgDIAAgCIAEgFIADgBQAFgCAEAAIADABIACABIAEAEIABACIABADQgBAFgCAHIgRACQgGgHgBgFgEgyjADiIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEBFlADYIAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIADAEIACACIAAADQAAAFgCAHIgSACQgEgHgDgFgEhCpADEIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgAgZCwIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIABACIAAADQAAAFgCAHIgRACQgFgHgCgFgEhGjACmIAAgDIABgCIADgFIAEgBQAFgCADAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA8mCyIgIgCIgCgBIgCgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgANWCIIAAgDIABgCIAEgFIACgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEAmCAB+IAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAt1B+IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAdcBqIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA1BBqIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEAu4ABsIgJgCIgCgBIgCgBIgDgGIAAgCIAEgJIADgDIAFgBQAEAAADgCIAGAEIAFAFQAEAHgGAGIgEADQgBABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgEgnJABWIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAoNA4IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA7lAAuIAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIADAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAX+AuIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEg2JAAuIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEgvHAAaIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEg61AAGIAAgDIAAgCIAFgEIACgBQAFgCAEAAIADABIADABIADAEIABABIABADQAAAFgCAHIgSACQgFgHgCgFgEhCpgANIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEBAAgASIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEAuegAhIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEgtZgA1IAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEA1pgBJIAAgDIABgCIAEgFIADgBQAFgCAEAAIADABIACABIAEAEIABACIAAADQAAAFgCAHIgRACQgFgHgDgFgAFYhJIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAcWhTIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAXChdIAAgDIAAgCIAFgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgAByhdIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgiJgBdIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEgx7gBdIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEBGJgBmIAAgCIAAgCIAFgFIACgBQAFgCAEAAIAEAAIACACIADADIABACIABADQAAAGgDAGIgRADQgFgHgCgGgAQyhnIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEg3FgBxIAAgDIABgCIADgFIAEgBQAFgCADAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA0th7IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEg6NgCFIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgAkJiPIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAuxiZIAAgDIABgCIAEgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEhGFgCtIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgrrgDBIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEg/ugC1IgCgCIgDgGIgCgGQAAgFAEgGQABgEACAAIADgBIAKABIACACIAFAGQAEAGgEAHIgGAGIgCACgEAnYgC1IgJgCIgDgBIgBgBIgDgGIAAgCIAEgJIADgDIAFgBQAEAAAEgCIAFAEIAFAFQAEAHgGAGIgFADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgA8DjVIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgvlgDfIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA/0gD4IAAgDIABgCIAEgFIADgBQAFgCADAAIAEABIACABIADAEIACACIAAADQAAAFgCAHIgSACQgEgHgDgFgAfAj9IAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEgkVgD9IAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEAzAgEHIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgAaokRIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAGyklIAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgA0tk5IAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEAq/gFVIgCgCIgDgGIgCgGQAAgFAEgGQABgEACAAIADgBIAKABQAAAAAAAAQABAAAAABQABAAAAABQABAAAAABIAEAEQAEAHgEAHIgFAGIgDACIgDAAgEgyZgFhIAAgDIAAgCIAFgFIADgBQAEgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEA7ZgFpIgCgCIgEgGIgCgGQABgFADgGQABgEADAAIACgBIAKABIADACIAEAGQAEAGgEAHIgFAGIgDACgAgZl1IAAgDIABgCIADgFIAEgBQAFgCADAAIAEABIABABIAEAEIABACIAAADQAAAFgCAHIgRACQgFgHgCgFgEg8jgF1IAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAUYmJIAAgDIABgCIAEgFIACgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEg4fgGJIAAgDIABgCIADgFIAEgBQAFgCADAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgAoDl9IgIgCIgDgBIgBgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgANMmTIAAgDIAAgCIAFgFIACgBQAFgCAEAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEA2wgGdIAAgDIAAgCIAEgFIADgBQAFgCAEAAIADABIACABIAEAEIABACIABADQgBAFgCAHIgRACQgGgHgBgFgEAiIgGdIAAgDIAAgCIAFgFIACgBQAFgCAEAAIADABIADABIADAEIABACIABADQAAAFgCAHIgSACQgFgHgCgFgEgufgGdIAAgDIAAgCIAEgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEhCpgGxIAAgDIABgCIADgFIADgBQAGgCADAAIAEABIACABIADAEIACACIAAADQAAAFgDAHIgRACQgFgHgCgFgEgg+gGlIgIgCIgCgBIgCgBIgDgGIAAgCIAEgJIACgDIAGgBQAEAAAEgCIAFAEIAFAFQAFAHgGAGIgGADQAAABgBAAQAAAAgBAAQAAABgBAAQAAAAgBAAgAyXnFIAAgDIABgCIADgFIAEgBQAEgCAEAAIADABIACABIAEAEIACACIAAADQAAAFgCAHIgSACQgFgHgCgFgEAx6gHjIAAgDIABgCIAEgFIACgBQAGgCADAAIAEABIACABIADAEIABACIABADQAAAFgDAHIgRACQgFgHgCgFgEBAbgIhIAAgCIABgCIADgFIAEgBQAFgCADAAIAEAAIABACIAEADIACACIAAADQAAAGgDAGIgRADQgFgHgCgGg");
	this.shape_2.setTransform(472.15,63.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#2E4D98","#3D66CB"],[0,1],0,-86.6,0,86.7).s().p("EhJlANjIAA7FMCTLAAAIAAbFgEg62AEvIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEAwVADfIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEA7vADBIgEABIgDAFIgBACIAAADQACAFAFAHIARgCQADgHAAgFIAAgDIgCgCIgEgEIgBgBIgEgBQgDAAgFACgEgpIAC1IgFABIgDADIgDAJIAAACIACAGIACABIADABIAIACIADAAQABAAABAAQAAAAABgBQAAAAABAAQAAAAABgBIAFgDQAGgGgFgHIgEgFIgGgEQgEACgEAAgEhGGACtIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEA+sABXQgDAAgBAEQgDAGAAAFIACAGIADAGIADACIAJAAIACAAIACgCIAGgGQAEgHgEgHIgFgFIgCgCIgKgBgEg6OABJIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEgzqAA/IgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEgkWAAXIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEgseAANIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEA24AADIgCABIgFAFIAAACIAAADQACAFAFAHIASgCQACgHAAgFIgBgDIgBgCIgDgEIgDgBIgDgBQgEAAgFACgEgyQgAQIgDABIgEAFIAAACIAAADQACAFAEAGIASgCQADgGAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEBF5gAaIgEABIgEAFIAAACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgEgEIgCgBIgDgBQgEAAgEACgEhCWgAuIgDABIgEAFIgBACIAAADQADAFAFAHIARgCQADgHgBgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgAgGhCIgDABIgEAFIgBACIAAADQADAFAEAHIARgCQADgHgBgFIAAgDIgCgCIgDgEIgCgBIgEgBQgCAAgFACgEhGQgBMIgDABIgEAFIgBACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgA8ehOIgFABIgDADIgEAJIAAACIADAGIACABIADABIAIACIADAAQABAAABAAQAAAAABgBQAAAAABAAQAAAAABgBIAFgDQAGgGgFgHIgEgFIgGgEQgEACgEAAgANphqIgDABIgEAFIgBACIAAADQACAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEAmVgB0IgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAtih0IgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAdviIIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgA0uiIIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEAvAgCUIgGABIgDADIgDAJIAAACIACAGIACABIACABIAJACIAEAAQAAAAABAAQAAAAABgBQAAAAABAAQABAAAAgBIAFgDQAGgGgFgHIgFgFIgFgEQgEACgDAAgEgm2gCcIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAn6i6IgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEA75gDEIgEABIgDAFIgBACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgEgEIgBgBIgEgBQgDAAgFACgAYRjEIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEg12gDEIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHAAgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEgu0gDYIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHAAgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEg6igDsIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEhCWgEAIgDABIgEAFIgBACIAAADQADAFAFAHIARgCQADgHgBgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEBATgEFIgDABIgEAFIgBACIAAADQADAFAFAHIARgCQADgHgBgFIAAgDIgBgCIgEgEIgCgBIgEgBQgDAAgFACgEAuxgEUIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEgtGgEoIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQADgHgBgFIAAgDIgBgCIgEgEIgCgBIgEgBQgDAAgFACgEA18gE8IgDABIgDAFIgBACIAAADQACAFAFAHIARgCQADgHAAgFIAAgDIgCgCIgEgEIgBgBIgEgBQgDAAgGACgAFrk8IgDABIgEAFIgBACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAcplGIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAXVlQIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgACFlQIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEgh2gFQIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQADgHgBgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEgxogFQIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHAAgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEBGcgFYIgDABIgEAFIAAACIAAACQABAGAGAHIARgDQACgGABgGIgBgDIgBgCIgEgDIgCgCIgDAAQgEAAgFACgARFlaIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEg2ygFkIgDABIgEAFIgBACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgA0aluIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEg56gF4IgDABIgEAFIgBACIAAADQADAFAFAHIARgCQADgHgBgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgAj2mCIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAuemMIgDABIgEAFIgBACIAAADQACAFAGAHIARgCQACgHAAgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEhFygGgIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEgrYgG0IgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEg/igG6QgDAAgBAEQgDAGgBAFIACAGIAEAGIACACIALAAIADgCIAFgGQAEgHgEgGIgEgGIgDgCIgKgBgEAnggG2IgGABIgCADIgFAJIAAACIAEAGIABABIACABIAJACIADAAQABAAABAAQAAAAABgBQAAAAABAAQAAAAABgBIAFgDQAGgGgEgHIgGgFIgFgEQgDACgEAAgA7wnIIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEgvSgHSIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEBD+gMBQg1A2AABLQABBJAyA1IACADQA2A1BMAAQBLAAA1g1QA1g2ABhLQgBhLg1g2QgUgVgYgMQgmgUguAAQhMAAg2A1gEBAIgHrIgEABIgEAFIAAACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgEgEIgCgBIgDgBQgEAAgEACgAfTnwIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEgkCgHwIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEAzTgH6IgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgAa7oEIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAHFoYIgDABIgEAFIgBACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgA0aosIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEArLgJaQgDAAgBAEQgDAGgBAFIACAGIAEAGIACACIAJAAIACAAIADgCIAGgGQADgHgDgHIgEgEQgBgBAAAAQgBgBAAAAQgBgBAAAAQAAAAgBAAIgKgBgEgyGgJUIgDABIgEAFIAAACIAAADQACAFAEAHIASgCQADgHAAgFIgBgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEA7kgJuQgCAAgCAEQgDAGAAAFIACAGIADAGIACACIAMAAIACgCIAGgGQAEgHgEgGIgFgGIgCgCIgKgBgAgGpoIgDABIgEAFIgBACIAAADQADAFAEAHIARgCQADgHgBgFIAAgDIgCgCIgDgEIgCgBIgEgBQgCAAgFACgEg8QgJoIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAUrp8IgDABIgEAFIgBACIAAADQACAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEg4MgJ8IgDABIgEAFIgBACIAAADQACAFAFAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgAn7p+IgFABIgCADIgFAJIAAACIADAGIACABIADABIAIACIADAAQABAAABAAQAAAAABgBQAAAAABAAQAAAAABgBIAFgDQAGgGgFgHIgEgFIgGgEQgDACgFAAgANfqGIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEA3CgKQIgCABIgFAFIAAACIAAADQACAFAFAHIARgCQADgHAAgFIgBgDIgBgCIgDgEIgCgBIgEgBQgEAAgFACgEAibgKQIgDABIgEAFIAAACIAAADQABAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEguMgKQIgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEhCWgKkIgDABIgEAFIgBACIAAADQADAFAFAHIARgCQADgHgBgFIAAgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEgg2gKmIgFABIgDADIgDAJIAAACIACAGIACABIADABIAIACIADAAQABAAABAAQAAAAABgBQAAAAABAAQABAAAAgBIAFgDQAGgGgFgHIgEgFIgGgEQgDACgFAAgAyEq4IgDABIgEAFIgBACIAAADQADAFAEAHIASgCQACgHAAgFIAAgDIgCgCIgDgEIgCgBIgEgBQgDAAgFACgEAyNgLWIgDABIgEAFIgBACIAAADQACAFAGAHIARgCQACgHABgFIgBgDIgBgCIgEgEIgCgBIgDgBQgEAAgFACgEBAugMTIgDABIgEAFIgBACIAAACQADAGAEAHIASgDQADgGgBgGIAAgDIgBgCIgEgDIgCgCIgEAAQgDAAgFACg");
	this.shape_3.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mn9, new cjs.Rectangle(0,0,942,173.4), null);


(lib.lowerLegcopy2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// skin
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AhQg5QAeArAhAoIAAABQAVAnARA5IA8g0QgSgigWg/IAAgBQgRgwgUgv");
	this.shape.setTransform(3.8,9.0375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E5CCB5").s().p("AgQAbIgBgBQghgogegrIBUhBQAUAvARAwIAAABQAWA/ASAiIg8A0QgRg5gUgng");
	this.shape_1.setTransform(3.8,9.0375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5.3,-4.2,18.2,26.5);


(lib.knight7 = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AANg5QACAnABAJQAAAFABAEQAAABAAABQABAJAAAHIgBAIIgCAIQgDAFABACIABAfIgBALQgEAHgDAAQgBAAgDgGQgCgFAAgBQgBgHABgKQAAgIgFgGQgFgDAAgJQAAgHAGgJQABgDABgFIABgKQAAgEgHgHQgJgHAAgCQAAgDAGgGQAGgGAAgGQAAgEgFgJQgFgKAAgEQAAgFADgDQADgCAHgCQACgBAIgDQAEgBAAgBQAAAAABgEg");
	this.shape.setTransform(37.05,35.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AACBUIgCgGQgBgIABgJQAAgIgGgGQgEgEAAgIQAAgIAGgJIACgHIABgJQAAgFgIgHQgHgHgBgDQABgCAFgGQAGgGgBgGQAAgFgEgJQgFgJgBgDQAAgGAFgDIAJgFIAKgDIAEgCIABgEIAAAgIADAvIABAKIAAACIAAAPIAAAJIgCAIQgDAEABADIABAfIgBALQgEAHgDAAQgCAAgCgGg");
	this.shape_1.setTransform(37.05,35.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2.5,1,1).p("ABqAuIgjAAIhXAPQgwAYAMAiQBWAVBfgXQAWgcgtgrgAAIgZIAzgQIAvATQAdAngdAdAgQA9IgMACQg2gNAcgtQASgOAggMIAAg4QAJhEgqAWQhFAygdBPQAAABAAAA");
	this.shape_2.setTransform(35.3282,110.3615);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#9AA3A2").s().p("AgqB3QgMgiAwgYIgMACQg2gNAcgtQASgOAfgMQgfAMgSAOQiKBVAyhJIAHgKIABgBQAchPBFgyQAqgWgKBEIAAA4IANgEIAzgQIAvATQAdAngdAdIgjAAIhXAPIBXgPIAjAAQAtArgWAcQgxAMgvAAQgrAAgqgKg");
	this.shape_3.setTransform(34.3194,110.3615);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2.5,1,1).p("AAuDTIgyrpIguifIghChIAYLjIA1ACIgNlmAg7DPIhQgWIhCgqIAzBgIB6A9IADBlIAAAUIANCfQgUAVAAAbQgCBDA5gCQAuACAFgsQAFgrgggjIgMiyIgBhjICChMIAuhKIigBBAgGDRIA0ACAAnJ3QABAOgGAIQgGAKgJABQgJAAgJgJQgFgHgCgOQAAgMAGgKQAFgKAJAAQAKgBAHAJQAIAJAAAMgAgeGRIABAU");
	this.shape_4.setTransform(38,69.5543);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF0000").s().p("AgOAWQgHgHgBgOQAAgLAFgKQAHgKAJAAQAJgBAHAJQAHAJABAMQABANgGAIQgGAKgKABQgIAAgIgJg");
	this.shape_5.setTransform(39.6071,132.8947);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#666666").s().p("AATETQg5ACAChDQAAgbAUgVIgNifIAAgTIgDhlIh5g9Ig0hgIBCAqIBQAWIA1ACIA1ACICfhBIgtBKIiDBMIABBjIAMCxQAgAjgFArQgFAqgrAAIgDAAgAAOC4QgJAAgFAKQgGAKAAAMQACAOAGAHQAHAJAKAAQAJgBAGgKQAGgIgBgOQAAgMgIgJQgGgIgJAAIgCAAgAgegQIABAAIAAATg");
	this.shape_6.setTransform(38,111.3793);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCCCCC").s().p("AALHCIgLlmIALFmIgzgCIgYrjIAgihIAtCgIA0Lpg");
	this.shape_7.setTransform(36.15,45.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// Layer_3
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(2.5,1,1).p("AiQhTIDqgUIA2gRIABCkIgugKIjyBXg");
	this.shape_8.setTransform(27.3375,118.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#9AA3A2").s().p("AiQhSIDqgVIA2gRIABCkIgugKIjyBXg");
	this.shape_9.setTransform(27.3375,118.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8}]}).wait(1));

	// Layer_2
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(2.5,1,1).p("AA0iiQgRAYgbALQgjAPgjgQQgJgEgGgEQgZgQgKgbQgPgkAQgkQAPgjAjgPQAkgOAjAQQAkAPAOAkQAOAkgPAjQgEAIgDAHIA8DoIAHASIABDNIgbAQQiigwAGh6IAwgUAhNiIIAqEDIAUgEICGgf");
	this.shape_10.setTransform(0.8746,101.4928);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#9AA3A2").s().p("Ahih0QAGAEAJAEQAjAQAkgPQAagLARgYIA8DoIAHASIiGAfIgUAEg");
	this.shape_11.setTransform(2.95,99.475);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#5C6160").s().p("Ag/CLIAwgUICGgfIABDNIgbAQQiigwAGh6gAg+iAQgJgEgGgEQgZgQgKgbQgPgkAQgkQAPgjAjgPQAkgOAjAQQAkAPAOAkQAOAkgPAjIgHAPQgRAYgbALQgQAHgRAAQgTAAgSgIg");
	this.shape_12.setTransform(0.8746,101.4928);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.knight7, new cjs.Rectangle(-12.4,-1,72.3,141.2), null);


(lib.knight6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AiZj8QAAAAABAAQAEgEADgFIACgFQAAgMABgCQAAgDABgDQADgEAAgBQAEgEAHAAIAFABIACAAIABABIAHABQADAAAHgBQAGgCAEAAQAHAAABAAQACABAFAEQAEAEAAABIABAHQAAADgFAEQgFACgBADQgBABgBAAQgBAAABABIgCAAQgCACgCAAIgEABQgBAAgDABIgDABQgBAAAAABIgDACQgCAAgBAEQgCABgBACIgFAFQgCACAAAGIAAAFIAAACIACAAIACADIABABIACABQgBABABAAIADAAQAAAAAEABIAHADIACACIABACIACAAIAEAHQAAADACADQACAEAAADQAAAEgCAIQAAAGACADIACAEIACADQAAABABABIABACQABAAAAACIABABQABABAAAHIgBAHIgCAEQgEADgHAAQgHAAgDgCIgIgFQgFgDgCgMQgCgBAAgBIAAgBIAAgCIgBgFQgBgDgBgCQgBgDgBgBIgCgCIgDAAQAAgBgBAAIgBgBIgJgCIgEACQgCADgCAAQAAAAgBACQgBACAAABIgBAGIgFAIQgDADgHAAQgFAAgDgCQgBgBgDAAIgBAAIgBgBIgBgBIgCgBQAAgBgBgBIgBgHQABgKAAgEQAAgCgBgFIgDgFIgFgDQgBgBgFAAIgLgEQgEgCAAgDQgBgBAAgFQAAgFACgDQACgGAAgCIgFgOQgCgDAAgCIAAgEIACAAIAAgCIACgBIABgCQACgCAHgCIADgBQAAAAACAAIAAgCIABgBIACgBQABgBACgEQACgDACAAQAEAAAEAIIAFAJIAAACIACABIAAADQAAABADAAIABACIABABQAAABABAAQACAAAAABQAAABABABIABgCQAGAAADgCgAiij6IAAAAIADgCQAAgBACAAQAAgBAEACACugtIAGABIAFgKQgBgBABgBQAAAAABgBIABgDQAAgDAFAAQAEAAAAABQgBACACAAIABAAIACABQAHAFABABIAEADIABACQAAACAAAAQACgBAAADIAAABIAAADQACgCAAAEQAAACgCACQgCADgBAAQgCACgCAFQgCAEAAAAIgBAFQAAAIABABQACAIgGAGQgHAGgIAAIgFAAQgCgBgCgBIgIgDIgCgCIgDgBIgIgBQgFAAgCABQgHADAAAAQgBAAgCADIgCAAIgBACIgCABIAAACQgCAAAAABIgBABQgCABgFAGIgCACIgDABIgCACIgEACIgHAAQgFAAgFgCQgIgCgBgCIgBgCIgCgCQgBgBgCgDQgCgEAAgBQAAgBAAgCQAAgFADgFQACgEAAgFQAAgDgCgGIgGgKIgCgBIAAgDQAAABgBgCQgBgCAAgHQAAgIACgCQADgCAAgBIACAAIAAgBIACAAQADAAAAAAQAAABAAAAIACAAIADADQAFACACAAQADAAAAgBIACgBIAKgJIACgDQABAAAAgBQAAgCABABIACgDIACgBQgBgBACAAQABgBACgBQABgBAAAAIAHgBIAGACIAGADQACABACACQABAAAAABQAAAAABABQACAAAAADQAAABABAAIADAFQADADAAACQABAAACACIACACIADABQACAAABABQACAAACgBgAh1DDQAEgGABgGQAAgEAAgLIACgGQAFgBAEAEQADACAEADQAAABACABQABACADAAIAJABIABACQAAACgCACQgCADAAAEQAAAGAFAFQAFAGAAAIQAAAHAAAAQAAAAgFAEQgDACgJAAIgbABQgGAAgEgEQgEgEAAgGQAAgJAIgLAgqDqQAEgIABgCQAEgCAOgDIAEAAQAFAAAHAGQAFAGABAEQAAALABADQAAABADAEQACACAAADQAAACgLAQQgBACgBAIQgCAIgGAAIgvABQgEAAgMgGQgMgGAAgHQAAgCAAgBQABgBAEgCQAEgCADgCQABgBAMgHQAFgDADgLQADgKAFgC");
	this.shape.setTransform(58.05,45.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AhMEiQgLgGAAgHIAAgDIAEgDIAHgEIAPgIQAEgDADgLQADgKAFgCIAEABIAFgKQAEgCAOgDIAEAAQAFAAAHAGQAFAGABAEQAAALABADIACAFQACACAAADQAAACgLAQIgBAKQgCAIgGAAIgvABQgFAAgMgGgAh+DfQgEgEAAgGQAAgJAIgLIAEACQAFgGABgGIAAgPIABgGQAFgBAFAEIAHAFIABACIAFACIAJABIABACIgCAEQgCADAAAEQABAGAFAFQAEAGAAAIIAAAHIgEAEQgEACgKAAIgaABQgGAAgEgEgABgAfQgHgCgBgCIgCgCIgBgCIgDgEIgDgFIAAgDQAAgFAEgFQACgEAAgFQAAgDgCgGIgGgKIgBgBIAAgDIgCgBQgBgCAAgHQAAgIADgCIACgDIABAAIABgBIACAAIADAAQAAABAAAAQAAAAAAAAQAAAAAAAAQAAAAAAAAIACAAIADADIAGACQABAAABAAQAAAAABAAQAAAAAAgBQABAAAAAAIACgBIAKgJIABgDIACgBQAAgBAAAAQAAAAAAAAQAAgBABAAQAAABAAAAIACgDIACgBQgBAAAAgBQAAAAAAAAQABAAAAAAQAAAAABAAIACgCIACgBIAGgBIAHACIAFADIAFADIABABIABABQABAAAAAAQAAAAAAABQAAAAAAABQAAAAAAABIACABIADAFQADADAAACIADACIACACIADABIADABIAEAAIAFAAIAGgKIAAgCIABgBIAAgDQAAgDAGAAQABAAAAAAQABAAABAAQAAAAABABQAAAAAAAAQAAABAAAAQAAAAAAAAQAAABAAAAQAAAAAAAAIACAAIACABIAIAGIADADIABACIABACQABAAAAAAQAAAAAAAAQABAAAAABQAAAAgBABIABABIAAADQABgBAAAAQAAAAAAABQAAAAAAAAQABABAAABQAAAAgBABQAAABAAAAQAAABgBAAQAAABgBAAIgCADIgEAHIgCAEIgBAFIABAJQACAIgGAGQgHAGgJAAIgEAAIgFgCIgHgDIgDgCIgCgBIgIgBQgFAAgCABIgIADIgCADIgCAAIgBACIgCABIgBACQAAAAAAAAQgBAAAAAAQAAAAAAAAQgBAAAAABIAAABIgHAHIgCACIgCABIgDACIgEACIgHAAQgGAAgFgCgAhkiMIgIgFQgFgDgCgMIgCgCIAAgBIAAgCIgCgFIgBgFIgCgEIgCgCIgDAAIgBgBIgBgBIgJgCIgEACQgBABAAAAQgBABAAAAQAAABgBAAQAAAAgBAAIgBACIgBADIgBAGIgFAIQgDADgHAAQgFAAgDgCIgDgBIgCAAIgBgBIgBgBIgCgBIgCgCIgBgHIACgOIgBgHIgDgFIgFgDQgBgBgFAAIgMgEQgDgCAAgDIgBgGQAAgFACgDIACgIIgFgOIgCgFIAAgEIACAAIAAgCIACgBIABgCQACgCAHgCIADgBIABAAIAAgCIADgBIABgBIADgFQACgDADAAQADAAAEAIIAFAJIAAACIACABIAAADQAAAAABAAQAAAAAAABQAAAAABAAQAAAAABAAIABACIACABQgBABAAAAQAAAAAAAAQAAAAAAAAQABAAAAAAIABABIABACIACgCQAGAAADgCIAAAAQAFgEADgFIACgFIABgOQAAgDACgDIACgFQAEgEAHAAIAFABIACAAIAAABIAIABIAKgBQAGgCAEAAIAIAAQADABAEAEIAEAFIAAAHQAAADgDAEQgFACgDADIgBABIAAABIgCAAIgEACIgEABIgEABIgDABQAAAAAAAAQgBAAAAAAQAAAAAAABQAAAAAAAAIgDACQgCAAgCAEIgCADIgFAFQgCACgBAGIAAAFIABACIABAAIADADIABABIACABQgBAAAAAAQAAAAAAAAQAAABAAAAQABAAAAAAIACAAIAFABIAGADIADACIABACIABAAIAEAHQABADACADQACAEAAADIgCAMQAAAGACADIABAEIADADIABACIABACIABACIABABQABABAAAHIAAAHIgDAEQgEADgIAAQgGAAgDgCg");
	this.shape_1.setTransform(58.05,45.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2.5,1,1).p("AB+mpQBLALBKAaQAcCzgFC1QgHCAgXCHQgdCMhCAeQgdANgeAIQACgPADgNQBFmfg+mYgAgYmwQAQgBARABQA7gBA6AIAglGmQhmgLgmhfQhrlTgNllQAngNAngKQBkgaBfgDAByGqQhKAQhNgUQBimahVm8");
	this.shape_2.setTransform(54.8951,44.7106);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#666666").s().p("AB3GRQBFmfg+mYQBLALBKAaQAcCzgFC1QgHCAgXCHQgdCMhCAeQgdANgeAJQACgQADgNgAixE/QhrlTgNllQAngNAngKQBkgaBfgDQBVG9hiGZQhmgLgmhfg");
	this.shape_3.setTransform(54.8951,44.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC4747").s().p("AhfGmQBhmahUm8QAPgBATABQA6gBA5AIQA+GYhFGfQgDANgBAPQghAIghAAQgqAAgrgMg");
	this.shape_4.setTransform(60.7422,44.7106);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer_2
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(2.5,1,1).p("AhUikQgRgYAAgeQAAgmAcgcQAbgbAnAAQAlAAAcAbQAbAcAAAmQAAAngbAbQgGAGgHAFQgXARgdAAQgnAAgbgcQgGgGgFgGIg4EAIATADICJAWIhKC/IggAEQiFhoAzhwIAzgBAAtiNIgdDvIAAATAg6E0ID1hmIAAh3IirAe");
	this.shape_5.setTransform(20.5032,21.675);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#5C6160").s().p("Ah5BgIAzgBICJAWIhKC/IggAEQiFhoAzhwgAgWiYIgLgNQgRgXAAgeQAAgmAcgcQAagbAnAAQAmAAAcAbQAbAcAAAmQAAAngbAbIgNALQgXARgeAAQgnAAgagcg");
	this.shape_6.setTransform(15.4282,21.675);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#9AA3A2").s().p("AgGAuIiKgWIgTgDIA4kBIALANQAcAcAmAAQAeAAAWgRIgcDvIAAATICqgeIAAB3Ij1Bmg");
	this.shape_7.setTransform(22.8,28.7875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.knight6, new cjs.Rectangle(0.6,-10.8,85.4,100.1), null);


(lib.knight5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AB5jSQAEgQADgRQAAgBAAgCQADgYABgLIAUjSIiOgDADnhwIgFABQhAA4h7gJIkHAAADnhwQgEgJgFgIQgggyhFgfIg8j7QgKgfgpgCADdgoQgpArhSgJAlJhoIggh+QCTjXCrgqQAdgHAUAAQACgBABABIABAAAhlj4IgWhDAisjmQgPAFgmAfQgXASgfAcQgPAMgQAPQgKAIgJAJAjnBCQgMATgPAAQgSAAgMgbQgNgbAAglQAAgmANgbQAMgbASAAQASAAANAbQABADACAEQAJAZAAAhQAAAEAAACQAAATgEAPQgDANgFALQgCAFgCADgAAJj2QgBgBgBAAQg2gKg2AJQgkAEgjAOIgkhsAAJj2IgkiZAgqCoIhJgnIAQgsIhIgeIALgkIg3gTAgdByIALgvIhDgXIhLgZAgdByIhGgdIAOgpAAeDQIhIgoIANg2Ai3BcIgwgaAirA3IgwgVAi3BcIAMglAj2EKQgrgsgahQQgKgfgFggIgEguQgNhWASgzAj2EKQAHAGAGAGQA2ArBrAcQBVAXBmgpQgbAxBGBTQhkAsjAgQQjAgkA7haQAqgogOgtQgCgHgFgHgAhzCBIhEglAEiCuIAAABIgMA1QgfAGgeADQg2AFgygFQAAAAAAAAQAAgCAAgBIAQhBQgpgIgpgOIAOg1IhPgbAEiCuQAFgBAFAAQAVgFAZgFIAQg2QgfADgeACIgLA8QggAEggAAIAJg+QgzAAgpgEQgvgGgjgMIAAAAAFKDYIAQg1AFKDYQgbAHgZAFADZDtIAJg7QgBAAgBAAQgvAAgwgJIAOg5ABzFLQARgfBSgSQBRgRAjgxAEtByQgiACggAAAAeDQIARg9IhMghAFqBtIiDjdAB5jSQg3gZg5gLABxDtIhTgd");
	this.shape.setTransform(36.2,49.5607);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFC5C5").s().p("AABAAIgCAAIADAAIgBAAg");
	this.shape_1.setTransform(60.925,49.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#868E8D").s().p("AhHBoQjAgjA6hZQArgpgPgsIAHgDQA1ArBrAcQBVAXBmgoQgaAxBFBRQhJAhh6AAQgsAAg0gFg");
	this.shape_2.setTransform(29.9919,88.2232);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#606565").s().p("AgeBBQgMgbAAgmQAAglAMgbQANgbARAAQASAAANAbIACAGQAKAaAAAgIAAAHQAAASgEAQQgEANgEALIgFAIQgLATgPAAQgRAAgNgbg");
	this.shape_3.setTransform(10.35,48.9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#640000").s().p("AjxBFQCUjWCqgqQAcgHAVAAIAEAAIAAAAQApACALAfIA8D6Qg3gZg5gLIgmiYIAmCYIgDgBQg3gKg2AJIgUhCIAUBCQgiAEgkAOIgjhrIAjBrQgOAFgmAfQgXASggAcIgfAbIgTARg");
	this.shape_4.setTransform(24.175,19.5625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#9AA3A2").s().p("AhDEpQhrgcg1grIgNgMQgsgsgahQQgJgfgGggIgDgtQgNhXARgzIATgRIAfgbQAggcAXgSQAmgfAOgFQAkgOAjgEQA2gJA2AKIADABQA5ALA3AZQBEAfAgAyIAEASQhAA4h6gJIkIAAIgDgHQgMgbgSAAQgSAAgNAbQgMAbAAAmQAAAmAMAaQANAbASAAQAPAAALgTIAwAaIBFAlIBJAnIBIAoIBSAdIABAAQAxAFA2gFQAegDAggGQAZgFAagHQgjAxhQARQhTASgRAfQhBAag5AAQgiAAgfgIg");
	this.shape_5.setTransform(35.673,54.7713);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#666F86").s().p("AgEgIIAJAQIgFABg");
	this.shape_6.setTransform(58.825,37.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#6C7272").s().p("AAwCuIAAgEIgBAEIhRgdIARg+IhNggIALgvIhDgWIBDAWIgLAvIhGgeIAOgnIhLgZIg2gTIA2ATIgLAjIALgjIBLAZIgOAnIBGAeIgMA2IhJgnIAPgtIhIgdIgwgUIAwAUIBIAdIgPAtIhFglIAMglIgMAlIgwgaIAEgHQAFgLADgNQAEgQABgSIAAgHQAAgigKgZIEIAAQB6AJBAg3IAFgBICDDdIg9AFIhBACQg0AAgpgFQgugGgigLIgBAAIABAAQAiALAuAGQApAFA0AAIgKA+IAKg+IBBgCIgLA8IAKgCIAugKIgRA2QgZAHgZAFIALg2IAAAAQggAEggAAQAgAAAggEIAAAAIgLA2QggAGgeADIAJg7IgCAAQgvAAgwgKIAOg5IgOA5QgogIgpgOIAOg0IhQgbIBQAbIgOA0QApAOAoAIIgQBBIAQhBQAwAKAvAAIACAAIgJA7QgbACgaAAQgaAAgZgCgAC3g6IABAAIgEgBIADABgAA+hEQA7AAAhgiIACgCIgCACQghAig7AAIAAAAIAAAAQgOAAgPgCQAPACAOAAIAAAAIAAAAgADWClgAgiCRIhIgoIAMg2IBNAgIgRA+gADhBvgADsAzIA9gFIgQA1IguAKIgKACgABABpIAAAAgAEpAugAgDAfgAikAVgAjhgrg");
	this.shape_7.setTransform(42.7,55.925);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#3D3D3D").s().p("AAAAAIABAAIgBABIAAgBg");
	this.shape_8.setTransform(49.1,25.05);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#740000").s().p("AgShsQgLgfgpgCICNADIgUDRIgDAjIgBADIgGAhg");
	this.shape_9.setTransform(44.275,14.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.knight5, new cjs.Rectangle(-1.2,-1.2,74.9,101.60000000000001), null);


(lib.knight4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhMA1QgRgXAAgeQAAgmAcgbQAbgcAmAAQAnAAAbAcQAcAbAAAmQAAAngcAbQgGAGgGAFQgYARgeAAQgmAAgbgcQgGgGgFgHg");
	this.shape.setTransform(79.973,13.9764,1.1179,1.1179);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5C6160").s().p("AhBBCIgLgNQgRgXAAgeQABgmAbgbQAcgcAlABQAngBAbAcQAbAbABAmQgBAngbAbIgNALQgXAQgeABQglAAgcgcg");
	this.shape_1.setTransform(79.973,13.9764,1.1179,1.1179);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2.5,1,1).p("AE4lGIhpAvIiAh7IjKBIQhpgThTg9Qh1hWAACfICuLcQEBBaC/hWQglh4AyhvQCrknAniBQApiGhlAsIgtAUIBpBG");
	this.shape_2.setTransform(42.8705,44.1238);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#9AA3A2").s().p("Aj+GLIiurcQAAifB1BWQBTA9BpATIDKhIICAB7IBpgvIBpBGIhphGIAtgUQBlgsgpCGQgnCBirEnQgyBvAlB4QheAqhsAAQhyAAiEgug");
	this.shape_3.setTransform(42.8705,44.1238);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.knight4, new cjs.Rectangle(-1.2,-1.2,92.9,90.7), null);


(lib.knight3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAJBxQAwgBAPAAQAXgBA6gCQA6gCATADQATAEAAgIQABgHgEg9QgEg8g9AXQgkAOhDgUQgugOg8geIggg2Qg+ArhEgzQgVAZgRAdQgEAHgDAGQgRAmAEAzQABAGABAVQAAASADAGQAFALBAAEQAHABAnAAAiGArIAGBFQAcAAAsAAQAmAAAbABIBFh2AjrgsIBlBXIBqhc");
	this.shape.setTransform(31.9323,23.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#868E8D").s().p("AAJBxIBFh2QBDAUAkgOQA9gXAEA8QAEA9gBAHQAAAIgTgEQgTgDg6ACIhRADIg/ABgAg4BwIhIAAIgGhFIBqhcIhqBcIhlhXIBlBXIAGBFIguAAQhAgFgFgLQgDgGAAgTIgCgbQgEgyARgmIAHgMQARgeAVgZQBEAzA+grIAgA2QA8AeAuAOIhFB2IhBgBgAiGArgABOgFIAAAAg");
	this.shape_1.setTransform(31.9323,23.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.knight3, new cjs.Rectangle(5.7,11.2,52.5,25.000000000000004), null);


(lib.knight2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhACCQgBAAAAAAIhWjvQAyhgCGA6IBKCvgABrAcQBBAmgbBoQhYADh5gr");
	this.shape.setTransform(15.2463,16.9828);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5A605F").s().p("AhsAfICrhlQBBAmgbBnIgMAAQhUAAhxgog");
	this.shape_1.setTransform(19.6213,26.8848);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#868E8D").s().p("AgqCWIhXjvQAzhgCGA6IBKCvIirBmIgBAAg");
	this.shape_2.setTransform(12.95,14.998);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.knight2, new cjs.Rectangle(-1.2,-1.2,33,36.400000000000006), null);


(lib.knight1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAfCQQhLAzg1hGIA6kJQBCg6BHBQg");
	this.shape.setTransform(8.475,17.6476);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#868E8D").s().p("AhhB9IA6kJQBCg6BHBQIhDEGQgfAVgcAAQgnAAgegog");
	this.shape_1.setTransform(8.475,17.6476);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.knight1, new cjs.Rectangle(-2.5,-0.1,22,35.6), null);


(lib.ghost3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ADJHKQgcgDgWgFQgSgDgXAHQgeAJgcgMIAAAAQgXgKgYgHQgZgJgSgIIAAAAIgrgUQgbgMgYgOIABABQgagOgRgRIAAgBIgiggQgTgRgNgWIgZgpQgOgWgIgVQgJgWgFggIAAAAQgEgegFgRIAAgBQgEgUAGgbQAFgXAAgcIAAAAQABgegCgYIgCgxIAAAAQgBgVgKgTIgUgqQgKgTgSgSIAAABQgTgTgUgRIAAAAQgUgQgVgNQgcgRgGgWQgGgTADgaIAAAAQADgdAigSIABgBQAdgOAWgGIAAAAQAXgGAcACIAAAAIA0AEIABAAQAaACAVgBIABAAIAAAAIAwgCQAcgBAWAJIAAAAQAUAIAYAFIA3AMQAfAHAXAJIAuAQIAAAAIAuAPIgBAAQAaAIAZAVQAVAQAOADQATAEAgAPIA0AaIAAAAQAaAOAMAXQAJAQAUAMIAAAAQAbAOARAWQARAVAIAbQAHAXAKASIAAAAQALAUAKAaIAAAAQALAdAAANIAAAAQABALAHAvIABADQADAcgMAbIAAAAQgJAWgBAXQgBAcgIAYIABgBQgIAagVAVIAAAAQgSASgLAYQgMAagMAWQgMAWgRAXIAAAAQgRAZgaALIABAAIguAWIABAAQgVAKgYAAIgNgBgACcGqQAVAEAbADQAYADAUgKIAAAAIAtgVIAAAAQATgJAOgUIAAAAQAPgVAMgVQAMgVAMgaQANgbAUgVIAAAAQAQgRAHgUIAAAAQAHgVAAgYIAAAAQABgbALgbIAAAAQAJgVgCgVIAAgCQgIgzgBgKIAAgBQAAgKgJgXIAAAAQgJgYgLgTIAAABQgLgUgIgbQgHgWgOgSQgOgRgWgMIAAAAQgcgQgLgWQgJgRgTgKIAAAAIgzgaQgcgNgQgDIAAAAQgUgDgagWQgWgRgVgHIgugQIAAAAIgvgQQgWgIgdgHIg3gMQgagFgVgJIAAAAQgSgHgWABIgwACIgBAAQgWABgcgCIg1gEIgBAAQgWgCgUAFIABAAQgVAFgaAOIAAAAQgVALgDAQIAAABQgDAUAFAPQAFANASAMQAXAOAVARIAAAAQAUARAUAUIAAAAQAVAVAMAVIAVArQAMAYABAaIACAwQACAagBAeIAAAAQAAAfgGAZQgEAVADAQQAEASAFAfQAFAdAHAUQAIATAMAUIAZApQALATARAPIAiAhIAAAAQAQAPAWAMIAAAAQAXANAZAMIArATIAAAAQARAIAXAIQAaAIAYAKIAAAAQAUAIAVgGQASgGARAAQAJAAAJACgAC+F0QgXgEgLgJIgDAAIAAgDQgEgEgCgEQgKgQAFgeQADgYAAgYQAAgbAMgcIAOggQACgFABgMIACgFIADgEQATgPAWgPIAAAAQAbgSAbAJQAaAHAQAPQAVATgIAdIAAABIgKAtQgHAagUAUIABAAQgPAPgGAZQgIAggTAUIAAAAQgPASgZAAQgHAAgIgCgAA0BBQgEgCgDgDQgCgEABgEQADgegBgWIAAAAQgCgZAEgPIAAAAIADgHQAIgSATgDIACgBIAAAAQAagJAZAPIABAAQAMAIAEAGIAPAJIgLADQAAAJgJAHQgLAKgYAMIAAAAQgPAJgCADQAAAMgZAjQgCAEgEABIgEABIgEgBgAFvATQgagRgIgMIgBAAQgFgGgLgDQgSgFgPgJIAAABQgIgFgFgFQgNgBgNABIAUgSIABgDIAAgBQACgRAggDQAkgRATAcQAOALAIAdIAKAnQABAEgBADQgCAEgDACQgDACgEAAIAAAAQgEAAgDgCg");
	this.shape.setTransform(47.5446,44.9338);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFEC").s().p("ADMGxQgbgDgVgEQgYgFgdAJQgVAGgUgIIAAAAQgYgKgagIQgXgIgRgIIAAAAIgrgTQgZgMgXgNIAAAAQgWgMgQgPIAAAAIgighQgRgPgLgTIgZgpQgMgUgIgTQgHgUgFgdQgFgfgEgSQgDgQAEgVQAGgZAAgfIAAAAQABgegCgaIgCgwQgBgagMgYIgVgrQgMgVgVgVIAAAAQgUgUgUgRIAAAAQgVgRgXgOQgSgLgFgOQgFgPADgUIAAgBQADgQAVgLIAAAAQAagNAVgGIgBAAQAUgFAWACIABAAIA1AEQAcACAWgBIABAAIAwgCQAWgBASAHIAAAAQAVAJAaAFIA3AMQAdAHAWAIIAvAQIAAAAIAuAQQAVAHAWARQAaAWAUADIAAAAQAQADAcANIAzAaIAAAAQATAKAJARQALAWAcAQIAAAAQAWAMAOARQAOASAHAWQAIAbALAUIAAgBQALATAJAYIAAAAQAJAXAAAKIAAABQABAKAIAzIAAACQACAVgJAVIAAAAQgLAbgBAbIAAAAQAAAYgHAVIAAAAQgHAUgQARIAAAAQgUAVgNAbQgMAagMAVQgMAVgPAVIAAAAQgOAUgTAJIAAAAIgtAVIAAAAQgQAIgSAAIgKgBgADcBvIAAAAQgWAPgTAPIgDAEIgCAFQgBAMgCAFIgOAgQgMAcAAAbQAAAYgDAYQgFAeAKAQQACAEAEAEIAAADIADAAQALAJAXAEQAjAHAUgXIAAAAQATgUAIggQAGgZAPgPIgBAAQAUgUAHgaIAKgtIAAgBQAIgdgVgTQgQgPgagHQgJgDgIAAQgTAAgSAMgABOhEQgTADgIASIgDAHIAAAAQgEAPACAZIAAAAQABAWgDAeQgBAEACAEQADADAEACQAEACAEgCQAEgBACgEQAZgjAAgMQACgDAPgJIAAAAQAYgMALgKQAJgHAAgJIALgDIgPgJQgEgGgMgIIgBAAQgZgPgaAJIAAAAIgCABgAE8gTQALADAFAGIABAAQAIAMAaARQADACAEAAQAEAAADgCQADgCACgEQABgDgBgEIgKgnQgIgcgOgMQgTgcgkARQggADgCARIAAABIgBADIgUASQANgBANABQAFAFAIAFIAAgBQAPAJASAFg");
	this.shape_1.setTransform(47.5445,44.9276);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ghost3, new cjs.Rectangle(-0.9,-0.9,96.9,91.80000000000001), null);


(lib.ghost2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ADOHjIAAAAIgsgGQgXgDgXAFIgBAAQgaAFgagDIAAAAQgagDgfgOQgZgNgUgDQgVgEgcgKQgbgKgOgHIAAAAIgqgUQgagNgcgKIABAAQgdgKgRgKIAAAAQgQgJgXgZIAAAAQgSgUgTgGIABAAQgYgHgZgPQgagRgNgVIAAAAQgKgQgSgNQgWgQgRgZIgfgrQgSgXgGgbIAAAAIgHgsQgDgRgNgQQgRgWgBggQgBgagHgYIAAAAQgHgagEgbQgFgdAJgcIAAAAQAIgXADgcQADgZgFgOIgBgBQgIgTAPghIAAAAQANgaAIgaIAAAAQAKgdAOgSQAQgXAYABIAOACQAFAAAFACIATAHIAAAAQAZALAKAkIAAAAQAHAcAOAVIAAAAQARAZAIAdIAAgBQAHAYAOAQIAAAAQARASARAYQAPAVATAPIgBAAIAcAWIABAAQAHAFAaAZQARgLAPgNIABAAQAUgOARgRIAAAAQASgRAWgRIABAAQATgPANgSIAAAAIAhgsIAAAAQAUgZAKgLIAAAAIAZgeIABAAQAQgVAigKQAcgJASgKIAAAAQAVgNAfgJIAAAAQAggJAYAAIAAAAQAZAAATAGQAUAFAcAOIAAAAIAxAaQAZAPANAQQAMAPAXAVIAoAlIAAAAIAjAkIAAAAQAVAWAJARIAXAtQAQAeAEAVQAFATAIAZQAKAcAHAeQAHAcAIAPQAKATABAYQACAWgEAjQgDAgABAZQABAggRAWQgNARAAARIAAAAQABAZgSAeIAAAAQgRAdgWAOQgSAMgTAUQgWAXgRANIAAAAQgSAOgYAHQgUAHgTALIABAAQgVAMgbAEIg8AKQgYAFgRAAQgKAAgHgCgACmHEIAAAAIAsAHIABAAQAQADAhgGIA8gKQAWgEARgKIAAAAQAVgMAWgIQAUgGAOgLIABAAQAPgMAVgVQAWgXAUgNQARgLANgYIAAAAQAOgWAAgTIAAgBQAAgZASgYQAMgQgBgWQgBgaADgjIAAAAQAEgggCgVIAAAAQgBgSgHgPQgKgQgIggIAAAAQgGgegJgaQgJgagFgVIAAAAQgEgSgOgbIgXgsQgIgPgSgTIAAAAIgjgjIABAAIgoglQgZgWgNgQQgKgOgVgLIgwgaIABAAQgagMgRgFQgRgFgVAAIgBAAQgUAAgcAIIAAAAQgcAIgSALIAAAAQgUAMggAKQgaAIgNAPIAAAAIgaAfIAAAAIgcAjIAAgBIghAsIAAAAQgOAUgXASIAAAAQgVARgSAQIAAgBQgSASgVAPIAAAAQgUAPgVAOIgDACQgZANgPABQgMACgWALQgbAOgWAGQgUAEgXAIQgFACgFgCQgEgDgCgFQgCgEACgFQADgFAFgBQAYgJAVgFQAUgEAXgNQAcgOAPgCQAGAAAJgEIgYgWIAAAAIgdgWIAAAAQgWgSgRgYQgPgWgQgRIAAAAQgSgUgJgeIAAAAQgHgZgPgVIAAAAQgQgZgIggIAAAAQgGgXgPgHIgBAAQgRgIgQgBQgLABgIALQgMAQgIAYIAAAAQgJAbgNAcIAAAAQgKAVAEALIAAAAQAHASgDAiQgDAfgJAaIAAgBQgHAWADAYQAEAZAHAZIAAgBQAIAbABAdQABAYAMAQQARAWADAWIAIArQAEAVAPATQARAWAPAWQAOAVATAOQAWAQAMAUIAAAAQAKAQAVANQAWAOAVAGIAAAAQAZAIAXAZIAAAAQATAVAOAJIAAAAQAPAJAaAJIAAAAQAdAKAbAOIApAUIABAAQANAGAaAKQAZAJAUADIAAAAQAWAEAdAOQAaANAWACIABAAQAWADAWgFIABAAIABAAQAQgDASAAIAUABg");
	this.shape.setTransform(60.3348,48.3087);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFEC").s().p("ADTHLIgBAAIgsgHIAAAAQgcgDgaAFIgBAAIgBAAQgWAFgWgDIgBAAQgWgCgagNQgdgOgWgEIAAAAQgUgDgZgJQgagKgNgGIgBAAIgpgUQgbgOgdgKIAAAAQgagJgPgJIAAAAQgOgJgTgVIAAAAQgXgZgZgIIAAAAQgVgGgWgOQgVgNgKgQIAAAAQgMgUgWgQQgTgOgOgVQgPgWgRgWQgOgTgFgVIgIgrQgDgWgRgWQgMgQgBgYQgBgdgIgbIAAABQgHgZgEgZQgDgYAHgWIAAABQAJgaADgfQAEgigIgSIAAAAQgEgLAKgVIAAAAQANgcAJgbIAAAAQAIgYAMgQQAIgLALgBQAQABARAIIABAAQAPAHAGAXIAAAAQAIAgAQAZIAAAAQAPAVAHAZIAAAAQAJAeASAUIAAAAQAQARAPAWQARAYAWASIAAAAIAdAWIAAAAIAYAWQgJAEgGAAQgPACgcAOQgXAMgUAFQgVAFgYAJQgFABgDAFQgCAFACAEQACAFAEADQAFACAFgCQAXgIAUgEQAWgGAbgOQAWgLAMgCQAPgBAZgNIADgCQAVgOAUgPIAAAAQAVgPASgSIAAABQASgRAVgQIAAAAQAXgSAOgUIAAAAIAhgsIAAABIAcgjIAAAAIAagfIAAAAQANgPAagIQAggKAUgMIAAAAQATgLAbgIIAAAAQAcgIAUAAIABAAQAVAAARAFQASAFAZAMIgBAAIAwAaQAVALAKAOQANAQAZAWIAoAlIgBAAIAjAjIAAAAQASATAIAPIAXAsQAOAbAEASIAAAAQAFAVAJAaQAJAaAGAeIAAAAQAJAgAJAQQAHAPABASIAAAAQACAVgEAgIAAAAQgDAjABAaQABAWgMAQQgSAYAAAZIAAABQAAASgOAXIAAAAQgNAYgRALQgUANgWAXQgUAVgQAMIgBAAQgOALgUAGQgWAIgVAMIAAAAQgRAKgWAEIg8AKQgWAEgPAAIgMgBg");
	this.shape_1.setTransform(60.3264,48.311);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ghost2, new cjs.Rectangle(-1.4,-0.1,123.5,96.89999999999999), null);


(lib.ghost1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ADlE0IAAAAQgTgOgXgOIABAAQgYgPgTgRQgRgOgVgMIgugZQgYgOgPgSIAAAAQgMgNgcgMQgkgNgOgPIAAAAQgMgLgZgLQgdgLgYgVIABAAQgVgRgQgKQgQgJgWgSQgUgOgSgIQgWgKgSgQIgBAAQgQgOgVgMQgXgOgLgNIgBgBQgIgKgRgGQgEgCgCgFQgCgFACgFQABgEAFgCQAFgCAFACIADABQAVAJAKANIABABQAJAKATALQAXAOASAPIAAAAQAPAOATAIQAVAJAWARQAVAQAPAJQARAKAXATIAAAAQAUASAaAKQAfANAOAOIgBAAQAMAMAeALQAjAOAPASIAAAAQANAPAUALIAtAZQAYAOASAQQASAPAWANIAAABQAXAOATAOIABABQAPALAPgBIABAAQAPgBAMgOIAAAAQAPgRAKgUIAAAAIAbgyQAOgaACgRIAAAAIAFgrIAAgBQAEgXABgVQABgWAIgfIAAAAQAGgXgKgaIAAAAQgMgfgEgXIAAgBQgDgVgFgUIAAAAQgFgVgHgVQgGgQgWgLQgXgLgTACIgBAAQgaAGgZgIQgWgIgagMQgWgKgTACQgXADgfgGQgcgEgUgCQgWgCgZgLIAAAAQgUgIgcADQggAFgUgCQgTgDgigOQgcgMgLAAIgBAAQgOABglgEQgEgBgCgCIgCgCQgDgEAAgFQABgFAEgEQAEgDAFABQAiAEANgBIAAAAQAPgBAjAPQAeAMARADQASACAcgEQAjgFAaALIAAAAQAVAJASACQAWACAcAFQAbAFAUgDQAagDAdANQAYAMAVAHQATAGAUgEIAAAAQAagFAgAPIANAHIABACQAWAOAFATQAHAWAFAWIAAgBQAGAWADAXIAAAAQADAVALAcIAAAAQAOAigJAfIAAAAQgHAbgBAUQgBAWgEAZIAAAAIgFAqQgBAVgSAgIgbAyIAAgBQgLAXgSATIABAAQgOARgRAFQgHACgHAAIgBAAIgDAAQgWAAgVgPg");
	this.shape.setTransform(40.3854,31.0763);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFEC").s().p("AEWE1IAAAAQAIAAAHgCIgHAIgAD2ESIAAAAQgUgOgXgPIAAAAQgWgOgRgPQgTgQgYgOIgtgYQgUgMgNgPIAAAAQgPgSgjgOQgegLgLgLIAAAAQgOgPgfgNQgagKgUgSIAAAAQgXgTgRgJQgPgJgUgQQgXgSgVgJQgSgIgQgNIAAgBQgSgPgXgNQgTgLgJgLIgBgBQgKgNgUgJICFikQADACADABQAlAEAOgBIABAAQALABAcALQAiAOATADQAUADAhgFQAbgEAVAIIgBAAQAZALAWACQAVACAbAFQAfAGAYgEQATgCAVAKQAaANAXAHQAYAIAbgFIAAAAQATgDAXALQAXALAFAQQAHAVAFAVIAAAAQAFAUADAWIABAAQADAXAMAfIAAABQALAZgHAYIAAABQgIAdgBAWQgBAVgDAYIgBAAIgFArIAAAAQgBARgPAaIgbAyIAAAAQgKAUgPARIAAAAQgMAOgPABIAAAAIgCAAQgOAAgPgKgAFbjnIABAAIABABIgCgBg");
	this.shape_1.setTransform(40.1724,32.4625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ghost1, new cjs.Rectangle(-1.2,-1.2,83.2,65.2), null);


(lib.frank7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AleAhQgagfgMgXIgCgGQgJgTgFggQgJg1gBgBQgUhfAfhHQASgnAZgaQAigkAigRQAmgTAuAAQAPAAAsAFQAlAEAWgDQAXgCAugHQAngGAcAAIAHAAQAfABAoAEQAEAABEAIQA9AHAUAFQAuALAbAZQAxAvARA8QAVBIgsAuQALgpgRglQgSgpgogKQAKAagDAvQgEAvgOAWQgHgzgVgkQgMgUgPgNAkKD7QAQAiATAUQBLBMBNAgQAsASAyAJQA6AKAngKQAMgDAVgVQATgUAOgBQAHgBAmAFQAdADARgJQAhgTALgoQAJghgGgqQgDgVgMghQgBgDgBgDQgRgtgEgPQgHgfAHgiQAMgoAHgXQABgEABgEQAHgegIgpQgNg1gFgaQgDgMgHg/QgDgYgEgTQgTgRgXgHQACAkgYAwQgbA1ghAFQADgggNgcQgPgigcABQgJABg4ABQgiABgYADQgOACgHABQgNABgIAEQgGADgIAJQgJAIgFADQgVAMgigDQgmgFgRgCQgBA4gCATQgDApgKAhQgCAHgCAIQgDALgCANQgCAMgEAZQgFAfgHARQgQgjgrgFQgRgCgOADQgUADgPAMQgEADgDAEQgXAYAXAcQAIAJASASQAPARACAOQACAJgBAXQgBAUAEALQAGARAOAHQALAGATAAQACAAACAAQABAAABAAQANgBAKgGgAAFgBQACAFABAHQAFAXgHAXQAAAAgBABQgGAWgRAPQgbAYgngEQgqgFgVgoQgOgaAGgXAAFgBQAHgDAFgDQARgKAEgWQABgHAAgJQgBgUgKghABVhQQAAAJgEAeQgBADAAACQgBAXAFAIQAHALAZADQADABAEAAQgCANADAOQACAIADAHQAKATAZAMQAiARAYgVQAWgTgKgnAB7AKQAMABATABIAYADQApAHAPgBIABAAQAcgDAIgIQAFgFACgFQACgIAAgJQgCgVAAgJAjUgeQAIAcAGAHQAKAMAZADQAEAAAEABQASAAAXgEQAQgDAggGQANgCAegCQARgCALgDAgkEXQgCgRAAgKQgBgVAEgDQAFgDAuAJQAAAEgBAGQgBAHgEALQgCAGgBAGQgCAJABAHQANADAMACQAVAEASACAh7EVQAOgjAeAOQASAOAZAJAluBPQA3AAASAMQAOAJAGAWQAFASgBAVQgPAAgHAKQgHAJACAQAjoDQQgKAOgPAWQgEAEgFADABLEtQAhADAUgDQAfgFAagRQABgBABgBQAKgHAOgNQAGgGAHgGQAWgXAaAjACzEMQgMgaADgHQABgCAEgCQADgCAGgCQAGgCAKgDQAAAQAFALABfBKQABAEARAaQANATgDANQgBAJgFAFQgFAFgIACQgDAAgbAAAAGEiIAAABAAgEfQgBgeABgKQABgEABgBQAEgFARACQACAAADABQAHABALACQgDAOAAAsQAAABAAABAABEhIglgK");
	this.shape.setTransform(42.2747,44.4814);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#669900").s().p("AhNAXIgZgFQAAgHACgJIADgLIAFgTIARADQgCALABAdIAmANIgngFgABHgDIAagTIAGAIQgOANgKAGIgDACg");
	this.shape_1.setTransform(53.12,71.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgMAmIgmgNQgBgdABgLIACgEQAEgFARABIAFACIASADQgDAOAAArIAAACgAhRAbIgmgKIgCgaQgBgVAEgDQAFgDAvAJIgBAJIgFASIgDAMQgCAJABAHIAAAAgABXgaQABgDAEgBIAJgFIAQgEQAAAPAFAMIgaASQgMgaADgGg");
	this.shape_2.setTransform(50.5659,70.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EAE42A").s().p("Ah7A7QgrgFgUgoQgOgaAFgXQASABAXgEIAwgKIArgEQARgCANgEIADANQAEAYgHAVIAAACQgIAWgRAPQgXAUghAAIgJAAgAiEgnQgEAEAAAGQAAAGAEAEQAFAEAFAAQAGAAAFgEQAEgEAAgGQAAgGgEgEQgFgEgGAAQgFAAgFAEgAB8AbQgYgMgKgTQgEgHgCgHQgDgOACgNIAfABIAZAEQAoAGAQgBQAJAmgWATQgNAMgRAAQgNAAgPgHgACJgnQgEAEAAAGQAAAGAEAEQAEAEAGAAQAFAAAFgEQAEgEAAgGQAAgFgWgGIgCABg");
	this.shape_3.setTransform(46.2407,50.1477);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1F73CD").s().p("AA6FqQgzgIgrgTQhNgghLhMQgTgUgQghQAFgDAEgFIAZgkIgZAkQgEAFgFADQgKAFgNABIgCAAIgEAAQgTAAgLgFQgOgHgGgRQgEgLABgVQABgWgCgKQgCgNgPgRIgagcQgXgcAXgXIAHgGQAPgMAUgEQAOgDARACQArAFAQAjQAHgRAFgeIAGgnIAFgXIAEgPQAKgiADgpQACgSABg5IA3AIQAiACAVgLQAFgDAJgJQAIgIAGgDQAIgEANgCIAUgCQAYgEAjgBIBBgBQAcgCAPAiQANAdgDAgQAhgGAbg0QAYgwgCgkQAXAHATAQQAEATADAZQAHA+ADANIASBOQAIApgHAgIgCAHIgTA/QgHAhAHAfQAEAPARAtIACAHQAMAgADAWQAGAqgJAhQgLAoghASQgRAKgdgEQgmgEgHAAQgOABgTAUQgVAWgMADQgTAEgXAAQgZAAgegFgABKDaIAnAFIAFACIAAgBQAAgsADgPIgSgDIgFgBQgRgCgEAGIgCAEIgRgDIABgKQgvgIgFADQgEADABAUIACAbQgYgJgSgNQgIgEgHAAIgBAAIAAAAQgRAAgKAXIAAABIgBAAIABAAIAAgBQAKgXARAAIAAAAIABAAQAHAAAIAEQASANAYAJIAmALIAFABIAAAAIAZAFgACSDhQANAAAKgCIACAAQAfgFAagRIACgCQAKgGAOgNIANgNIAAAAQAJgJAJAAIAAAAIAAAAQANAAAOARIABABIAAABIACABIAAABIAAgBIgCgBIAAgBIgBgBQgOgRgNAAIAAAAIAAAAQgJAAgJAJIAAAAIgNANIgGgIQgFgMAAgQIgQAFIgJAEQgEACgBADQgDAGAMAbIAGAKQgaARgfAFIgCAAQgKACgNAAIAAAAIAAAAIgYgBIgEAAIAEAAIAYABIAAAAIAAAAgAj9B2IgBgGQAAgMAGgHQAHgJAPgBIAAgHQAAgQgEgPQgGgXgOgJQgSgLg3AAQA3AAASALQAOAJAGAXQAEAPAAAQIAAAHQgPABgHAJQgGAHAAAMIABAGgACmA7QgBAIgFAGQgFAFgIABIgeABIAegBQAIgBAFgFQAFgGABgIIABgFQAAgMgLgPQgRgagBgEQABAEARAaQALAPAAAMIgBAFgAibhIQAKANAZACIAIABQgGAXAOAbQAVAnAqAFQAnADAagXQARgPAHgVIABgCQAHgWgFgYIgDgNIAMgGQARgJAEgWIABgQQgBgUgKgiQAKAiABAUIgBAQQgEAWgRAJIgMAGQgMAEgRACIgqAEIgwAKQgXAEgSgBIgIgBQgZgCgKgNQgGgHgIgdQAIAdAGAHgACngnQACAHADAHQAKAUAZALQAiAQAYgVQAWgSgKgnIABAAQAcgCAIgJQAFgEACgHQACgHAAgKIgCgdIACAdQAAAKgCAHQgCAHgFAEQgIAJgcACIgBAAQgPABgpgGIASABQgEgEgGAAQgFAAgDADIgYgEIgfgBQgCANADAOgAB/hSQAHALAZAEIAHABIgHgBQgZgEgHgLQgEgHAAgPIAAgJIABgGQAEgdAAgKQAAAKgEAdIgBAGIAAAJQAAAPAEAHgADkDJg");
	this.shape_4.setTransform(37.9675,52.2314);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ak/DaQgRgCgOADQgagegMgZIgCgFQgJgUgFggIgKg1QgUhfAfhHQASgnAZgZQAigkAigRQAmgTAugBQAPAAAsAFQAlAFAWgDIBFgKQAngFAcAAIAHAAQAfAAAoAEIBIAIQA9AHAUAFQAuALAbAaQAxAvARA8QAVBHgsAtQALgngRgmQgSgogogKQAKAZgDAvQgEAvgOAVQgHgxgVgkQgMgUgPgOQgTgQgXgHQACAkgYAwQgbAzghAGQADgggNgcQgPgigcACIhBABQgiABgYAEIgVACQgNACgIAEQgGADgIAIQgJAJgFADQgVALgigCIg3gIQgBA4gCASQgDApgKAiIgEAPIgFAXIgGAnQgFAegHARQgQgjgrgFgACwDfQgEgEAAgGQAAgGAEgEIACgBQADgDAFAAQAGAAAEAEIgSgBQAWAGAAAFQAAAGgEAEQgEAEgGAAQgGAAgEgEgAhcDfQgEgEAAgGQAAgGAEgEQAEgEAGAAQAGAAAEAEQAEAEAAAGQAAAGgEAEQgEAEgGAAQgGAAgEgEg");
	this.shape_5.setTransform(42.2747,25.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frank7, new cjs.Rectangle(-1.2,-1.2,87,91.4), null);


(lib.frank6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("Ajsl3QBjAXBqADQDBAUBTgwQBSgxANCcQAMCbiUCqQARBUgjAqIAwCvQjFBIjFhRQhGAdg9gUIA0iKQgVhdAIhEQhaiVACioQACiJBmAWgAglCbIgkgYIgjgWIgnATIghAPAhgCaIAXgXIAQgQACGD/IgkAiIhzAAIgugpIAhglIgNg6IAGACIBSATIAbgmIAvAOIgOBEIAgAhIgDAEIAnAuAiTCAIALAUAikBeIARAi");
	this.shape.setTransform(34.0578,37.8569);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1F73CD").s().p("Ag2BNIgugpIAhgkIgMg6IAGABIBRATIAbgmIAvAPIgOBDIAhAhIgEAEIgjAig");
	this.shape_1.setTransform(37.725,59.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("AigFbQhGAdg9gUIA0iKQgVhdAIhEQhaiVACioQACiJBmAWQBjAXBqADQDBAUBTgwQBSgxANCcQAMCbiUCqQARBUgjAqIAwCvQhdAihdAAQhnAAhpgrgACtEtIgnguIADgEIggghIAOhEIgvgOIgbAmIhSgTIgGgCIANA6IghAlIAuApIBzAAIAkgigAglCbIgkgYIAQgQIgQAQgAhgCaIAXgXIgjgWIgnATIgRgiIARAiIghAPIAhgPIALAUIgLgUIAngTIAjAWgAhJCDgAiTCAgAiTCAg");
	this.shape_2.setTransform(34.0578,37.8569);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frank6, new cjs.Rectangle(-1.2,-2.3,70.60000000000001,80.39999999999999), null);


(lib.frank5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABGgiIgGAHIgrA0IAKADIAxAPIgNAMIguAtIAMAFIArAPIhxBeIgnAAIAhg7IgxgbIAoggIAJgHIgegbIgKgKIAwgfIAMgIIgTgNIgOgMIB0glgAhNj3QhQB4AGFXQBEBDBpABQBpABgIhGQA7kVgsiVQhch8h3BYg");
	this.shape.setTransform(13.7483,28.4245);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1F73CD").s().p("AhGCEIAig7IgxgbIAngfIAKgIIgegaIgLgJIAxggIALgHIgSgPIgPgLIB1gmIAJAPIgFAHIgsA2IALACIAwAPIgMAMIgvAsIAMAFIArAPIhwBeg");
	this.shape_1.setTransform(13.075,36.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#336600").s().p("AAWEcQhpgBhEhDQgGlXBQh4QB3hYBcB8QAsCVg7EVQAIBFhmAAIgDAAgAg4gMIAOAMIgOADIAVASIgwAfIAKAKIgKAGIAfAcIgoAgIAxAbIghA7IAnAAIBxheIgrgPIAvguIgNgEIANgMIgxgPIAnguIgGgJIAGgHIgKgPg");
	this.shape_2.setTransform(13.7483,28.4245);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frank5, new cjs.Rectangle(-2.7,-1.2,33,59.300000000000004), null);


(lib.frank4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AhNj3QhQB4AGFXQBEBDBpABQBpABgIhGQA7kVgsiVQhch8h3BYg");
	this.shape.setTransform(13.7483,28.4245);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#336600").s().p("AAWEcQhpgBhEhDQgGlXBQh4QB3hYBcB8QAsCVg7EVQAIBFhmAAIgDAAg");
	this.shape_1.setTransform(13.7483,28.4245);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frank4, new cjs.Rectangle(-2.7,-1.2,33,59.300000000000004), null);


(lib.frank3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AjGhzQgXAagSAfQgYArAEA9QABAHABAVQAAATAEAGQAEALBCAFQAMAAAKABQD3gEAWgCQA2gDAbgCQAbgDAUgFQATgHABgIQAAgJAEgrQAEgrggg4QhmhhifCVIgThSQhRAkhFg0g");
	this.shape.setTransform(26.037,11.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ai3BzQhCgFgEgLQgEgHAAgSIgCgcQgEg9AYgrQASgeAXgbQBFA1BRgmIATBTQCfiVBmBiQAgA2gEAsQgEArAAAJQgBAJgTAFQgUAGgbACIhRAHQgWABj3AEIgWgBg");
	this.shape_1.setTransform(26.037,11.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frank3, new cjs.Rectangle(-1.2,-1.2,54.6,25.7), null);


(lib.frank2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AApDHIA7lgQgchNhIAEQhLgTgYBCIAAFbQAeBsBuhNg");
	this.shape.setTransform(9.95,18.0367);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1F73CD").s().p("AhjCoIAAlbQAYhCBLATQBIgEAbBNIg6FgQgtAgggAAQgtAAgSg/g");
	this.shape_1.setTransform(9.95,18.0367);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frank2, new cjs.Rectangle(-1.2,-6.3,22.4,48.699999999999996), null);


(lib.frank1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AGZCYQAAgFAAgMIgDgdQAAgCAAgDIAAAAQgFgpgFgNQgDgKgFgGQgUgWg8gjQg3ghgPgEQgOgFgMADQgDABgLAGIgJAEQgRAJgXgHQgEgBgEgCQgEgCgEgCIgDgBQgSgJgLgGIgBgBIgBAAIgBAAIAAgBQgCAAgBgBQgBgBAAAAABPAGQAHAJADAKIAAADIABABQgCABgCABIgBAAIgCABQgGACgGAAQgPgBgFADIgBABQACADAEAFIAFAIIABAAIAAABQAGAGAGAKIATAiIgPADQgIAAgJgDQgKgFgIgFIgPgGQAAgBgBABIg7gcQhMggi2grQilhJBBhzQAyhYBzBQQAzAjBMAWQAMADANAEIBTASQASAGAjAIQAeAGAXgCQgDABgEAFQgFAGgBACQgGAFgIAEQgBABgHACQgIADgOAEQAKALAIAKQALAOABACQADAEABABIADAFQgKACgPgBQgUgCgGABIAEAEQAEAFAHAHQACADADADIAFAEIABACIAAAAIAGAFQAAABABACQABAAAAABQARACAGACQAHADAXAFQAUAGAJALQAJAMgEAZQgEAbAIANQAAABAAAAQADAEAIAFIAKAHQAFADAHAEQAFADAEADIADACQAFAEADADIABACQAEAFABAFQgBAAAAAAIgfAFQgMADgGADQgVAMgCAnIABAAQASABAaAKQAeALANACQAXAEANgQQAAABAAABQAAADABABQACADAIgBQAagEAEgCQARgEALgQQAHgLAEgTQACgDABgDIAAgBIAAgCIABgIQAAgJABgFQACAHgEAcIgBAKQgBAGgCAIIAAACQAAABACAAIAFAAQATgEANgaQAIgTADgSIAAgBABihNQgCAAgBgBQgBgBAAAAQgEgCgDgCQgDgBgDgBACVg0QgDgBgEgCQgFgCgEgCABPAGQARACAHADQAGACAXAFACdDhQASAAAaAKQAeALANADQAWAEAOgOAEZDzQADACAHgBQAZgEAFgBQARgDALgRQAHgLAFgTQABgDABgDAEjCvIgLA+AFnDbQAAABACAAIAFgBQATgDAMgbQAJgSADgT");
	this.shape.setTransform(38.2713,24.4253);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("ADPCvIgSgJIgOgHIgBAAIg9gcQhMgfi1gtQikhIBBhyQAyhYByBQQAzAjBMAWIAZAGIBTATQATAFAjAIQAdAHAXgCQgCAAgEAFIgHAJQgFAFgIADIgIAEIgXAGQALAKAIALIAMAQIADAFIAEAFQgKACgQgBQgTgCgHAAIAFAFIALALIAFAHIAEAEIABABIABAAIAFAHIACACIABABQAGAKAEAJIAAADIAAABIgDADIgBAAIgDABIgMABQgPAAgFADIAAAAIAFAJIAFAHIABABIAAABQAGAGAGAJIAUAjIgQACQgIAAgJgDg");
	this.shape_1.setTransform(23.6088,17.2706);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1F73CD").s().p("AARCnQgNgDgdgLQgagKgSAAIgBAAQACgnAVgMQAGgDAMgDIAegFIABAAQgBgFgDgFIgBgCIgIgHIgDgCIgJgGIgMgHIgKgHQgIgFgDgEIAAgBQgIgNAEgaQAEgZgJgMQgJgLgUgGIgegIQgGgCgRgCIgBgBIgBgDIgGgGIAAAAIgBgCIgFgEIgFgGIgLgMIgEgEQAGgBAUACQAPABAKgCIgDgFIgEgFIgMgQQgIgKgKgLIAWgHIAGACIAHAEIABABIADACIAAAAIABAAIABAAIABABIAdAPIADABIAIAEIAIADQAXAHARgJIAJgEQALgGADgBQAMgDANAFQAPAEA3AhQA8AkAUAWQAFAGADAKQAFANAFAoIAAAAIAAAFIADAdIAAARQgDATgJASQgMAbgTADIgFABQAAAAgBAAQAAAAAAAAQAAgBgBAAQAAAAAAAAIAAgCIADgOIABgKQAEgcgCgHQgBAFAAAJIgBAIIAAACIAAABIgDAGQgEATgHALQgLAQgRAEIgeAFQgHABgDgCQAAAAAAAAQAAgBgBAAQAAgBAAAAQAAgBAAgBIAAgCIALg+IgLA+QgKANgRAAIgJgBg");
	this.shape_2.setTransform(60.9625,32.616);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frank1, new cjs.Rectangle(-3.9,-1.8,84.30000000000001,52.5), null);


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



(lib.demon7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AjZhuIgcAYIgUgVIAAg5IAAgFIACACIAYAQIARgeIAgAfIAlgfIARAXIAagXIAUAaIAegWIANAbIgWAqIgmgOIgRAVIgmgRIgcAZIgVgQABOh/IgfAUIgSgXIAJg9IAYAVIAMgQIAJgMIAbAkIAngaIABgBIANAYIABACIABAAIAcgUIAQAdIAhgSIAKAdIgcAmIgDgBIghgRIgTASIgkgWIgfAWIgTgTABWDGIBUgLIA5gIIAOgCIAZgEIgVgCIgVgCIh9gNQACAagPAQgAhBDHIilgPICZgcQgCAaAOARg");
	this.shape.setTransform(52.575,55.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AFEhAQAAgBABgBQAQgTAPgXQAhg2ANALQAOAKgFBDQAAAKgBAIQgGA2gUAeQgJAOgIAMQgLATgIAOQgKAUABAOQABAJAHAVQAGAUgBAMQgBAMgFAJAEHiEQCohsgGjXQgJiCgrByQghBvhJA6QgZATgdANQgNAGgNAFQgSBBBRAogAAdgEQAHgDAFgDQAJgEAFgIQACgEACgEQACgFABgGQAAgBAAAAQABgHAAgIQAAgEgBgEACviZQgGADgGABABrg6QgBAGgBAIQgBADAAADQgBAWAFAJQAHAKAZAEQADAAAEABQAMABATAAIAYAEQAXADAPACQAMABAGgBQAKAngWATQgYAVgigQQgZgMgKgUQgDgHgCgHQgDgOACgNAECiBQADgBACgCAFEhAQgBgDgBgEQAAgBAAgBAkXiiQhfhlAEijQAKiCAqBzQAiByBNA6QAFADAFAEQAOAJAPAIQARAJAUAGQAAAsgSAgQgGALgHAJQgCACgBABQgPASgXAOQgggUgagYQgKgJgIgKQglAxgHBLQgVgOgUgTQgugsgLAOQgKAOAWA/QADAJADAIQAUAyAbAZQAMALALAKQAQAPAKALQAPARADANQACAKgBAWQgBAVAEALQAFARAOAHQAJAEAPABQADAAAEAAQACAAACAAQABAAABAAQAMgBAKgFQAFgDAEgFQAPgVAKgPAAdgEQACAFABAHQAFAYgHAWQAAABgBABQgHAWgRAPQgaAXgngDQgqgFgVgoQgOgbAGgXQASABAXgEQAQgDAggHQANgCAdgCQARgBAMgEgAjJA0QgEgLgHgKQgUgdglgMQgcgKgagSAkyA8QA3AAASALQADADAEADQAIAJAFARQAFASgBAUQgPABgIAJQgHAJACAQAjyD5QAQAhBCAaQBDAaArAtQAHAHAHAGQAPAOANAJQAPAMAMAEQAaAHAGABQAmBMAcgUQAdgUA1AhQA0AhAAgdQgBgdgGgkQgGgkAmgPQADgwg1gKQgGAcgpgOQgyAagxgVQgmAeAJA0AFOAhQgMAEgKADQAFgTAEgNQABgDABgEQACgLABgNQAAgCAAgDQAAgRgCgTAFFDKQgBgDgBgDQgRgtgEgPQgHgfAHgiQAFgRAFgOAFVDSQgBABAAAAQgFAEgGADQgFACgHACQgCABgEABQgCABgCAAQgBAAgBABQgMACgLgCQgGgCgFgEIAAAAABQADQABADACACIAAABQAqA+AXAiQARAaADAgQACAhgGAHQgHAHgigeQgjgegiAhAAgEgQAFgOAIAAQADAAAEACQAIAIAMAFIAUAGQACABABAAQAPAEALABQARACAKgCQAGgBAGgDQAIgDAHgGQAGgGAKgMQADgDADgCQAIgDAJAOAEUGMQAKgCAQgKQAQgLgJgjQgIgiASgiQAOgbgEgZQAAgDgBgDAjFkGQDbiFC/B9");
	this.shape_1.setTransform(42.5407,52.5222);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D7E5A2").s().p("AkgCpIgTgTQhfhlAFiiQAJiCArBzQAiByBNA5IAKAHQAOAJAPAIQARAJAUAGQgBAsgRAgQgGALgIAJIgCgBIAAAEQgQASgWAOQgggUgagYgADfCdIgBABQhQgoARhBQAOgFANgGQAdgNAYgTQBKg5AhhvQAqhyAKCCQAGDWioBsg");
	this.shape_2.setTransform(45.2502,21.244);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Ah1AoIgBAAIgNgbQgRggAAgGQAAgGAEgEQAFgEAFAAQAGAAAFAEQAEAEADAjQADAkgEAAIAAAAgAB/AKQgFgNAAgOQgBgOAEgEIACgCQAWAHAAAFQAAAGgKAUQgIARAAAEIgEgMgAB/glQADgCAFAAQAFAAAFAEQAAAAgBAAIgRgCg");
	this.shape_3.setTransform(50.075,57.5513);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#EAE42A").s().p("Ah7A7QgrgFgUgoQgOgaAFgXQASABAXgEIAwgKIArgEQARgCANgEIADANQAEAYgHAVIAAACQgIAWgRAPQgXAUghAAIgJAAgAhpAkQAEABgDgkQgDgkgEgEQgFgEgGAAQgFAAgFAEQgEAEAAAGQAAAGARAhIANAaIAAAAIABAAgAB8AbQgYgMgKgTQgEgHgCgHQgDgOACgNIAfABIAZAEIAmAFIASAAQAJAmgWATQgNAMgRAAQgNAAgPgHgACJgnQgEAEABAPQAAAOAFANIAEALQAAgEAIgQQAKgVAAgGQAAgFgWgGIgCABg");
	this.shape_4.setTransform(48.8907,57.9477);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("ABiFIQg1ghgcAUQgcAUgmhMQgJg0AngeQAwAVAxgaQApAOAGgcQA2AKgEAwQglAPAGAkQAGAkAAAdQAAANgLAAQgNAAgcgRgAjmAmICZgdQgCAaAOARgABjAJIB9ANIAVACIAVACIgZAEIgOACIg5AIIhUALQAPgQgCgagAkJj+IAAg5IAAgEIACABIAYARIARgfIAgAgIAlggIARAYIAagYIAUAbIAegXIANAbIgWAqIgmgNIgRAUIgmgQIgcAZIgVgQIgGgCIgcAYgAkJk3IACgDIgCADgADdj9IghgRIgTASIgkgVIgfAVIgTgTIgFgDIgfAVIgSgYIAJg9IAYAWIAMgRIAJgLIAbAkIAngaIABgBIANAXIABADIABAAIAcgUIAQAdIAhgTIAKAdIgcAngACek1IAFgDIgFADgACjk4IgOgWg");
	this.shape_5.setTransform(52.575,70.5282);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CC0000").s().p("AAaF5QgNgEgPgMQgMgJgPgOIgOgNQgsgthCgaQhDgagQghIABgLQgPgBgJgEQgOgHgGgRQgEgLABgVQABgWgCgKQgCgNgPgRIgbgaIgWgVQgcgYgUgzIgGgRQgWg/ALgOQAKgOAuAsQAUATAVAOQAHhLAlgxIATATQAaAYAgAUQAWgOAQgSIAAA5IAUAVIAcgYIAGACIAVAQIAcgZIAmAQIARgUIAlANIAWgqIgNgbIgeAXIgTgbIgaAYIgRgYIglAgIggggIgRAfIgYgRQAIgJAGgLQARggAAgsQgTgGgRgJQgQgIgNgJQDbiFC/B9QgNAGgOAFQgRBBBQAoIgnAaIgbgkIgJALIgMAEIAMgEIgMARIgYgWIgJA9IASAYIAfgVIAFADIATATIAfgVIAkAVIATgSIAhARIABACIABAHIABgCQAQgTAPgXQAhg2AOALQAOAKgFBDIgCASQgGA2gUAfIgQAZIgTAhQgKAUABAOQAAAJAHAVQAGAUgBAMQAAAMgGAJIgVgCIgCgGQgQgtgEgPQgEgPAAgQQAAgRAEgRIAJgeIgJAeQgEARAAARQAAAQAEAPQAEAPAQAtIACAGIh9gNQACAagPAQIBUgLIA5gIIAOgCIgCABIgKAHIgCgGIACAGIgMAEIgGACIgEABIgCABQgMACgLgCQgGgCgFgEIgBAAIABAAQAFAEAGACQALACAMgCIACgBIAEgBIAGgCIAMgEQADAZgOAbQgSAiAJAiQAIAjgQALQgQAKgKACQAEgwg2gKQgGAcgpgOQgxAagxgVQgnAeAJA0IgfgIgAA7DeQAIAIALAFIAUAGIAEABIAZAFQASACAJgCIANgEQAHgDAHgGQAHgGAKgMIAFgFIADAAIAAAAIABAAQAFAAAGAIIAAAAIABACIAAABIABAAIgBAAIAAgBIgBgCIAAAAQgGgIgFAAIgBAAIAAAAIgDAAIgFAFQgKAMgHAGQgHAGgHADIgNAEQgJACgSgCIgZgFIgEgBIgUgGQgLgFgIgIIgBAAIgFgCIAAAAIgBAAIgBAAIAAAAQgHABgEAKIgBADIABgDQAEgKAHgBIAAAAIABAAIABAAIAAAAIAFACIABAAIAAAAgAjfC4QANgBAKgFQAFgDAEgFIAZgkIgZAkQgEAFgFADQgKAFgNABIgCAAIgEAAIgGAAIAGAAIAEAAIACAAIAAAAgAh7CkICkAOQgOgRACgagACnCXIADgBIABgBQAEgFAAgRIgBgSQgDgggRgaIhAhfIAAgBIgEgFIAEAFIAAABIBABfQARAaADAgIABASQAAARgEAFIgBABIgDABIAAAAIgFgBIAAAAIgBgBIgBAAIAAAAIAAAAIgBgBIAAAAIgBAAIgBgBIAAAAIgBAAIAAgBIgDgBIAAAAIgLgIIgEgDIgBgCIgCgBIgCgCIgBAAIAAgBIgBAAIgCgCIgBgBIgBgBIAAAAIgBAAQgOgMgPAAIgBAAIAAAAQgSAAgRARQARgRASAAIAAAAIABAAQAPAAAOAMIABAAIAAAAIABABIABABIACACIABAAIAAABIABAAIACACIACABIABACIAEADIALAIIAAAAIADABIAAABIABAAIAAAAIABABIABAAIAAAAIABABIAAAAIAAAAIABAAIABABIAAAAIAFABIAAAAgAjmB6IgBgGQAAgMAGgHQAHgJAPgBIAAgHQAAgQgEgPQgEgRgJgJIgHgGQgSgLg3AAQA3AAASALIAHAGQAJAJAEARQAEAPAAAQIAAAHQgPABgHAJQgGAHAAAMIABAGgAh0AOQAUAoArAFQAmADAagXQARgPAIgWIAAgCQAHgVgEgYIgDgNIAMgGQAIgEAGgIIADgIIADgLIABgBIAAgPIAAgIIAAAIIAAAPIgBABIgDALIgDAIQgGAIgIAEIgMAGQgNAEgRACIgqAEIgwAKQgXAEgSgBQgFAXAOAagACagSQACAHAEAHQAKATAYAMQAiAQAYgVQAWgTgJgmIgSAAIgmgFIASABQgFgEgFAAQgFAAgDADIgZgEIgfgBQgCANADAOgAkGhAQAlANAUAdQAGAKAFALQgFgLgGgKQgUgdglgNQgcgKgbgSQAbASAcAKgAE+gNIAWgHIgWAHIAJggIACgHQADgMABgNIAAgFQAAgRgDgTQADATAAARIAAAFQgBANgDAMIgCAHIgJAgIAAAAgAByg9QAIALAZAEIAGABIgGgBQgZgEgIgLQgEgHAAgOIABgKIAAgGIACgOIgCAOIAAAGIgBAKQAAAOAEAHgAFQCkIAAAAgAE+gNIAAAAgAC1jPg");
	this.shape_6.setTransform(41.8962,57.9035);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.demon7, new cjs.Rectangle(-1.2,-1.2,87.5,107.5), null);


(lib.demon6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AA6gdQBAAjgJA+Qh9AWhagfQgXgmAXgkQABgYAWgVQA5AdAlgtQAdAWAOAZg");
	this.shape.setTransform(11.4301,7.6902);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AhmA7QgXgmAXgkQABgYAWgVQA5AdAlgtQAdAWAOAZQBAAjgJA+Qg0AJgtAAQhBAAg1gSg");
	this.shape_1.setTransform(11.4301,7.6902);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.demon6, new cjs.Rectangle(-1,-1,24.9,17.4), null);


(lib.demon5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAHh6QBPBFACCaQgZAhg0gQIgOgkQhEhCgQho");
	this.shape.setTransform(8.8,12.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AAMB2IgPgkQhEhCgQhoIBegiQBPBFACCaQgRAWgcAAQgOAAgRgFg");
	this.shape_1.setTransform(8.8,12.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.demon5, new cjs.Rectangle(-1.2,-1.2,20.099999999999998,27.099999999999998), null);


(lib.demon4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AC6DoIAviRQAZhXhCgWQgIgrhGAHAjJDlIgQiqQAghwBNgJQCGh+gnikIBbBDQgMB1AwBuAhhDmIhogBQDIh+BzihAC6DoIAoBcQhYgUg4AxQhYgehdAeQgrgthhAQIAmhfAC6DoIkbgCQDLh5BWiD");
	this.shape.setTransform(23.9684,35.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#300000").s().p("AhcDPQgrgthhAPIAmhfQDHh9B0iiQBGgHAIAsQhWCDjLB4IhogBIBoABIEbACIAoBcQhYgTg4AxQhZgfhcAfg");
	this.shape_1.setTransform(23.275,49.9265);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("AhrEiQDLh5BViDQBCAWgZBYIguCQgAjkB3QAhhxBNgIQCFh9gnikIBbBDQgLB0AvBtQhzCijIB+g");
	this.shape_2.setTransform(25.0434,29.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.demon4, new cjs.Rectangle(-1.2,-1.2,50.400000000000006,73.10000000000001), null);


(lib.demon3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AA6gEQAEADAOgGQAOgGAOAHQAOAGANANQAWABAWgEQAEgBAEgBQA8gOAjAVQANAIAgACAASBZQgLACgLADQg7APhWhGQg6gFg1gLQhrghhHhQQgGgHgFgGABiBvQAJgDAJAKQABACABACQAQAXAVAIQACAAACABQABAAABABQABAAACAAQABABABAAQA9A6AIgqQgBAJAGAMQBZAVBHAwQgHhMhKghQgVgJgZgGQgBAAgBABQgiANgCAUABiBvQgFACgaADQgaAEgXgfQAngmABg3ABiBvQAjgvgCgzAEhBOQgRgiAzgTAEhBOQAFACAFACQgpAQADAZQABAHAEAHAFIBbQgOgFgPgEAEhBOQAAABABABQAEABAFABACyB0QAFABACAAQApAAAbANQAHAEAGADQACABADABADLBBQAyABAkAMAlckFQBsAYBhB4QBOAxB7BAAE/CZQA6AUAxAhQgHhUhbgfQBCAVA4AlQgIhgh3gc");
	this.shape.setTransform(46.9,26.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D7E5A2").s().p("AhlAxQgGgLABgKQACgUAigMIgFgBQgEgIgBgHQgEgZAqgPIgKgEQgRgiAzgTQB2AbAIBgQg4glhBgVQBaAgAHBTQgxgig5gUQgVgJgZgFIgCABIACgBQAZAFAVAJQBJAhAHBMQhGgwhZgVgAgNg0QgOgFgPgDQAPADAOAFgAgzg+IgBgCIAKAEIgJgCg");
	this.shape_1.setTransform(81.1429,40.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("ADvDBIgCgBIgDAAIgCgBIgEgBQgVgIgQgXIgCgEQgJgKgJADQAjgvgCgzQAWABAWgEIAIgCQA8gPAjAWQAMAIAhACQgzATARAiIABACIAJACQgqAQAEAZQABAHAEAHIAFACQgiANgCAUQgDARgNAAQgSAAgjghgAECCaQApAAAbANIANAHIgNgHQgbgNgpAAIgHgBIAHABgAFqBzQgkgMgygBQAyABAkAMgAhMBMQg6gFg1gLQhrgihHhPIgLgNQhDivCoARQBsAYBhB4QBNAxB8A/QgBA4gnAmIgXAFQgKADgLAAQg0AAhHg6g");
	this.shape_2.setTransform(39.6051,22.6398);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCCA2C").s().p("Ag4AkQAoglAAg4QAFADANgGQAOgGAOAHQAOAGAMAOQADAygkAvQgEACgZADIgFABQgYAAgVgcg");
	this.shape_3.setTransform(54.3582,31.6238);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.demon3, new cjs.Rectangle(0,-1.1,93.2,54.9), null);


(lib.demon2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ACUhHQgCBih+BEQg4Aeg4AFQhhACBKhfQBkhaAWhMQBjADAqA3g");
	this.shape.setTransform(14.8035,13.0021);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AhzAlQBkhaAWhMQBjADAqA3QgCBih+BEQg4Aeg4AFIgDAAQhdAABJhdg");
	this.shape_1.setTransform(14.8035,13.0021);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.demon2, new cjs.Rectangle(-1,-1,31.6,28), null);


(lib.demon1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABnNhICXjhQi4AIg+h6QhVhzAOiPQACgVAFgVQAAgDABgCQAfimhXisQgDgHgDgGQhjjOATiQQAMhaA5hDQAxgMAMA9QAXigC0hnQjUg5ixDBQBCAMgJAoQAAACgBABQgeBXgKBXIAAAAQAAABAAAAQgBABAAAAQgCATgBATQgKCtBJCrQACAEABAEQBECgggCSQgCAJgDAJQgCANgBAOQgBAAAAABQAAACAAABIAAABQgqFmElD1g");
	this.shape.setTransform(25.375,86.5265);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AiUEGIAAgBIAAgDIABgBIADgbIAFgSQAgiShEigIgDgIQhJirAKitIADgmIABgBIAAgBIAAAAQAKhXAehXIABgDQAJgohCgMQCxjBDUA5Qi0BngXCgQgMg9gxAMQg5BDgMBaQgTCQBjDOIAGANQBXCsgfCmIgBAFQgFAVgCAVQgOCPBVBzQA+B6C4gIIiXDhQklj1Aqlmg");
	this.shape_1.setTransform(25.375,86.5265);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.demon1, new cjs.Rectangle(-1.2,-1.2,53.2,175.5), null);


(lib.death4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ABCgWQAGAEASAKQABABAEADQAEAEABAAQABACAAAFQAAAGgCABQgFAFgCACQAFAJAFAFQAFAEABAEIADAIQAAAIgMAEIgSAGQgIABgCABQgIABgCABQAAABgFgBQgEgBgBACQgBACgBAAQgBAAgFABQgEAAgDABQgBAAgBAAQgDAAAGgIQgBgBAAAAIgDgIIAAgWIgDgCIAAAAQgBgBAAgBQgBgBAAABQAAABgBgEQgDgBgBgEQgEgHgCgFQgCgGAAgHQgXAMgpAAIgRgCIgOgKAhHhmIAGAMAhLhdIgDAHAhLhdIAEAHAhJhiIgCAFAhTAAIAAgBQgDgDgBgCQAAgBAAgHQgBgJACgFQABAAAAgBQACgEAFgGQADgEAGgEQAHgDAGABIACAAQACAAAEACQAEACAGAEQAHADAEABIABAAIADAAIAQACIAAABQAAgBACABQACgBADAAQAIAAAHgCQAFgBALgFQACgCAFgDQABgCADAAIADgCQABgCADgCQABgBACgBQACgBACAAQACAAAFACQAFACABABIAFADQACACACAFQABAFgBAEQgBABgFAHIgGAFIgIAGQgEAEgMAGIgBABQgBAAAAABIgHAEQgFACgFAAQgEAAgDgBQAAABgBAAIAAgBQgIgCgFgIQgCgFgCgJQgDgIAAgDAhTAAQABAAABABIABABAhBApQgBAAAAAAQgBgBgDAAIAAgEIgDgEQgFgIAAgEIgCgMIAAgGAAQABQAAAAgBAAAAgAnQgBgBgBgBAAhAnIgBAAQggARgHABQgEAAgOAAQgQAAgIgDQgEgDgMgKABcAVQgMAHgDACIgNAHQgIADgKAAQgFAAgDAAQgDgBgCAAAAkBPQgIAAgSAGQgGADgFABQgJABgSAAQgLAAgFgCQgHgEgEgDIgFAAQAAgDAAgCIgEgFQgEgGAAgJQAAgJABgCQAAgBACgDAhuBRQAzAbgBgbQAeAthQgtQgCguAdgj");
	this.shape.setTransform(71.9151,70.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AhuA7QAyAbAAgaIAAgBQAPAXgMAAQgNAAgogXgAhuA7QgCguAdgjIACACIABABIAAAGIACAMQAAADAFAJIADAEIAAADIAEABIABABIgBgBIgEgBIAAgDIgDgEQgFgJAAgDIgCgMIAAgGIgBgBIgCgCIAAAAIgEgFIAAgJQgBgIACgFIABgCIAHgKQADgDAGgEQAHgDAGAAIACAAQACAAAEADIAKAGIALADIABAAIADABIAQACIAAAAIACAAIAFAAIAPgCIAQgHIAHgEQAAgBAAAAQABgBAAAAQABAAAAAAQABgBABAAIADgCIAEgDIADgCIAEgCIAHACIAGADIAFAEIAEAHQABAFgBAEIgGAHIgGAFQAGAFASAKIAFAEIAFAFQABABAAAFQAAAHgCABIgHAGQAFAIAFAFQAFAEABAFIADAHQAAAIgMAFIgSAGIgKABIgKADIgFgBQgBAAgBAAQgBAAAAAAQgBABAAAAQgBAAAAABIgCACIgGAAIgHABIgCAAQAAAAAAAAQAAAAAAAAQgBAAAAAAQAAgBAAAAQAAgCAEgFIgBgBIgDgIIAAgWIgDgBIACABQggARgHABIgSABQgQAAgIgEIgQgMIAQAMQAIAEAQAAIASgBQAHgBAggRIgCgBIADABIgBAAIABAAIAAAWIADAIIABABQgEAFAAACQAAAAAAABQAAAAABAAQAAAAAAAAQAAAAAAAAIACAAIAAACQgIAAgSAGQgGADgFABIgbABQgLAAgFgDQgHgDgEgEIgFAAIAAgFIgEgFQgEgFAAgJIABgLIACgEIgCAEIgBALQAAAJAEAFIAEAFIAAAFIAAABQAAANgMAAQgMAAgagOgAAmASIAIAAQAKAAAIgCIANgIIAPgIIgPAIIgNAIQgIACgKAAIgIAAIgFgBIAFABgAAdANIABACIAAABIAAgBIgBgCQAAAAgBAAQAAAAAAAAQAAAAAAAAQAAAAAAAAIAAAAIAAAAIgBgCIAAAAQgDgBgBgEIgGgLQgCgGAAgFIAAgCIABgBIAHAAQAFAAAFgCIAHgFIABAAIABgBQAMgHAEgDIAIgHIgIAHQgEADgMAHIgBABIgBAAIgHAFQgFACgFAAIgHAAIgBAAIABAAIgBABIAAgBQgIgDgFgJIgEgNQgDgIAAgEQAAAEADAIIAEANQAFAJAIADIAAABQgXAMgpAAIgRgCIgOgLIAOALIARACQApAAAXgMIAAACQAAAFACAGIAGALQABAEADABIAAAAIABACIAAAAIAAAAIAAAAIABAAgAhuA7IAAAAgAAhARgAAgARIAAAAgAAQgTIAAAAg");
	this.shape_1.setTransform(71.9151,72.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2.5,1,1).p("ACMjjQgpgigsgVQhCgghJgBABXE8QBziWgpkdQgIg0gNg4QgaAzgRA5Qg5C6AvD5gAirg+QCJDRB5Cp");
	this.shape_2.setTransform(50.5198,83.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AiZg+QgXibBuhiQBHABBEAhQAsAUApAiQgbAzgRA5Qg4C6AvD5Qh5ipiJjRg");
	this.shape_3.setTransform(48.7421,83.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgVijQARg5AagzQAMA4AIA0QAqEdhzCWQgvj5A5i6g");
	this.shape_4.setTransform(62.3898,87.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer_1
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(2.5,1,1).p("AjVpqQBNBNA9BjQAqBDAhBNQAQAlAOAnQAUA2AgA7QAFAJAFAKQAKAVAIAVQALAfAIAhQAeCCBICBQBNC7AFD6QgNAuA5AmQAvAbAThLQAuARgJhPIgchnQiXlUhtlIIgfhdQgTg6gbg+Qgohag3hiQg/huhGhsQguijhiBsQANgCALABQA3AAAHAwQBQAthmAxgAkVr3QlnIWFYE5QibmaDqko");
	this.shape_5.setTransform(60.2696,80.3271);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D7E5A2").s().p("AAfmnQANgBALABQA3AAAHAwQBQAshmAxQjpEnCaGbQlXk6FmoVg");
	this.shape_6.setTransform(29.3542,46.655);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#663300").s().p("AEJMcQg4gmAMguQgFj6hNi7QhHiBgfiCQgHghgMgfQgIgVgKgVIgIgTQggg7gUg2QgPgngQglQgihNgphDQg9hjhOhNQBmgxhQgtQgHgwg2AAQgLgBgNACQBihsAtCjQBHBsA/BuQA4BiAmBaQAbA+AUA6IAeBdQBuFICWFUIAcBnQAJBPgugRQgOA3gdAAQgKAAgNgHg");
	this.shape_7.setTransform(69.4486,80.3271);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.death4, new cjs.Rectangle(12.9,-1.2,94.8,163.1), null);


(lib.death3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ADnGSQC8BXAEjvQADizgVh3QgHgpgKgiQgeiJiKhjQgZgSgdgRQiPhrixgCQk1gVAvFpQAhCVByiLIgWCBQgVCHgIBXQgeFYExg1QDeA5A0iPQAAgBAAgBQABABABAAQgBAAgBABQg9ASgzgSQg0glgchCQgmhfgwgwQhnh3AliuQAEgEAFgEQBYhFBrgpQAPgGAPgFADnGSQAVgHAWgLQAvgIAVgiQAHgLAEgOQAEgbgCgcQAAgGAAgFQgGhBgehHQAegwgHhTQALg7gahAIgfhOQg6hEhTAJQgSAFgSAGIAZgXAk5k4QAwheASB9IgTBxIgDAP");
	this.shape.setTransform(42.2835,50.4896);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AACFQQgzglgchCQgnhfgwgwQhnh2AlivIAJgIQAwgUCUhaIAdgLIAkgLQBTgJA6BEIAfBOQAaBAgLA7QAHBTgeAwQAeBHAGBBIAAALQACAcgEAbQgEAOgHALQgVAigvAIQgWALgVAHIgCgBIAAACQgfAJgcAAQgcAAgZgJgAArBPQg5AcAoCFQAMAkAYAKQAIADAKABQAmABArgrQAwhUgjhCQgTgmgqAAQgeAAgoATgAAJhXIgfBuQAAAiA5gSQBDgPgMggIgmhdQgGgQgQgKQgPANgGAbgAiYjKQgXARgJAmQgDANgBAPIgBANQAJAkANAhIAjA8QASAIAVgEIAIgDQARgGAMgMQAXgVACgoQAFg/ghg7IgBgBQgXgogdgBIgBAAQgSAAgVARgABPkFQgXARgJAmQgDANgBAPIgBANQAJAkANAhIAjA9QASAIAVgEIAIgDQARgGAMgMQAXgWACgoQAFg/ghg7IgBgBQgXgogdgBIgBAAQgSAAgVARg");
	this.shape_1.setTransform(53.7586,57.1666);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgtHpQkxA1AelYQAIhXAViHIAWiBQhyCLghiVQgvlpE1AVQCxACCPBrQAdARAZASQgpgWhyBAQkDDRBYgkIgJAIQglCuBnB3QAwAwAmBfQAcBCA0AlQAzASA9gSQgmBmh9AAQgxAAg+gQgAkKioIgDAPIADgPIAThxQgSh9gwBeQAwAogBBogADnGSQAVgHAWgLQAvgIAVgiQAHgLAEgOQAEgbgCgcIAAgLQgLirA9iAQAVB3gDCzQgDCvhmAAQglAAgygXgACQkgIALAMIgkALIAZgXIgZAXIgeALIA3gig");
	this.shape_2.setTransform(42.2835,50.4896);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("ACVFpQgJAAgIgEQgYgJgNgkQgoiFA5gcQBiguAiBBQAjBBgxBVQgpApgmAAIgCAAgAESB3QAdgvgGhTQALg8gahAIgghNQg6hFhSAJIgLgMIg4AiQhqAphYBFQhYAkEDjRQBxg/AqAWQCKBiAeCJQAJAiAHApQg8CAALCsQgGhBgehIgAAvBfIAfhuQAGgbAQgNQAPAKAHAPIAmBdQAMAhhDAPQgUAGgNAAQgZAAAAgWgAg+BfIgjg9QgNgigKgiIABgOQACgPADgNQAJgmAWgRQAWgRATABQAcAAAXApIABABQAhA6gFA+QgCApgXAWQgMALgQAHIgIACQgIACgHAAQgNAAgLgFgACpAkIgjg8QgNgigJgjIAAgOQACgPADgNQAJgmAWgRQAWgRASABQAeAAAXApIAAABQAiA6gFA/QgCApgXAVQgMALgSAHIgHACQgIACgHAAQgNAAgLgFgAiXiMIAAAAgAArj6QiSBbgwATQBYhFBqgpgAlmkzQAwhfASB9IgTByQABhogwgogAArj6IAAAAg");
	this.shape_3.setTransform(46.8,50.0431);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.death3, new cjs.Rectangle(-1.2,-1.2,87.10000000000001,103.5), null);


(lib.death2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AhzhqQgUDhiKCxQhhB+h2A6AETnfQALEsCIENQAcA2AQA1QAnB/gbB2");
	this.shape.setTransform(70.1902,101.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("Ak8EEQiCEYh6AnQimBeCzgKQAFgCAGgCQAvgOA6AAQA/gBBKASQCiA1DNg1QDAgoEDAoQCbAOgbjAQgCgFgCgGQgBgBAAgDQgjhdgchfQgQg3gNg1QhclsAEmHIg/hqInVBEIifFxQiDHMAvAzgAjoA4QgqBygqBa");
	this.shape_1.setTransform(64.8567,91.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#883131").s().p("AgCgGIABADIADAHIABADg");
	this.shape_2.setTransform(69.775,61.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AkuKWQhKgRg/AAQg6AAgvAPIgLADQizAKCmhdQB6goCCkYQAqhaAqhyQgqBygqBaQgvgzCDnMICflxIHVhDIA/BqQgEGGBcFrQANA2AQA2QAcBgAjBdIABAFIAEAKQAbDAibgOQkDgojAAoQhmAbhcAAQhcAAhRgbgAjcGMQhhB9h2A7QB2g7Bhh9QCKixAUjiQgUDiiKCxgAITIeQALgwAAgxQAAhJgXhLQgQg1gcg3QiIkMgLksQALEsCIEMQAcA3AQA1QAXBLAABJQAAAxgLAwgAA0kiIgBgDIgEgIIgBgDg");
	this.shape_3.setTransform(64.8567,91.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.death2, new cjs.Rectangle(-1.2,21.1,132.2,140.20000000000002), null);


(lib.death1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ACngPQAggLgKgeQgVABgVAAQgXgBgVgCIAIArQARAAATAAQAKAAAKAAgAAghAQAcAFAcACIAIApABhgNQgMAAgKABQgWACgVADIAAg5Ahmg8QALgJAPgCQAIgBAIgBQACAAABAAQACAAABAAQAggDAbAHQAGABAGABIAAA+QggAFgNAJQAIAJAMAEAAggHQgFABgFABQgDAAgCAAAARhDQAIACAHABAAGAbQAEAAADAAIAgAEQAQgCANAMQADALgEAHQgGAPgdAAAgbBDQAJABAJACQATACAYADAgbBDIATgtQAHADAHACIgPArABLgMQAiAqgjALAiNgeQANgFAKgJQAHgKAJgGIAjA3IANgQQAJATARALAiFAUIAMApQArAEAJgJQARAGAZAFAiFAUIAlALIAdgkAhjAlIAeATAiFAUIgIgyAh5A9QgYgDgugDIAShSQASABAOgE");
	this.shape.setTransform(65.369,12.7653);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7E3E1").s().p("AgJBGIAPgrIgOgFQgMgEgIgJQANgJAggFQggAFgNAJQgRgLgJgTIgNAQIgjg3IAjA3IANgQQAJATARALQAIAJAMAEIgTAtQgZgFgRgGIgegTIAeATQgJAJgrgEIgMgpIAlALIAdgkIgdAkIglgLIAMApIhGgGIAShSQASABAOgEIAIAyIgIgyQANgFAKgJQAHgKAJgGQALgJAPgCIAQgCIADAAIADAAQAggDAbAHIAMACIAPADIAAA5IAAg5QAcAFAcACIAIApIABADIgWABIgrAFIArgFQAiAqgjALQADALgEAHQgGAPgdAAIgEABIgrgFgABKApQgLgKgOAAIgBAAIAAAAIgBAAIgCAAIgggEIgHAAIAHAAIAgAEIACAAIABAAIAAAAIABAAQAOAAALAKgAAWgFIgFAAIAFAAIAKgCIgKACgAARgFIAAg+gAgJBGIgSgDIATgtIAOAFIgPArIAAAAgAgIAWIAAAAgAiFAUgAgcAJIAAAAgACTgPIgkAAIgIgrIAsADIAqgBQAKAeggALIgUAAg");
	this.shape_1.setTransform(65.369,12.7653);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2.5,1,1).p("ADLjuQgRA3gIA6QgaDCBWDuQBaimhXkUQgQgygWg1QgugagugNQgbgIg6gGQhegKizgFQhTBQBpCcQCPBnBsBYQCDBpBRBR");
	this.shape_2.setTransform(28.406,30.725);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AAxB5QhshYiPhnQhpicBThQQCzAFBeAKQA6AGAbAIQAuANAuAaQgRA3gIA6QgaDCBWDuQhRhRiDhpg");
	this.shape_3.setTransform(26.1178,30.725);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgxifQAIg7ARg2QAWA1APAyQBXEThaCnQhVjuAajCg");
	this.shape_4.setTransform(51.2215,34.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.death1, new cjs.Rectangle(-1.2,-1.2,86.8,63.900000000000006), null);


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


(lib.crazy6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#666666").ss(2,1,1).p("ABeAAIBUggAg8AhIh1gT");
	this.shape.setTransform(46.1,28.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#A18F7F").ss(1,1,1).p("ABSgsIA3AGABdAOQAjABAkAEAiigPQA5gSA8gFAiVAtQA8gRA7gH");
	this.shape_1.setTransform(43.9,18.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2,1,1).p("AE6hjIgBAAQgGglgPglQgCgLgJgGQgLgxglgfQgMgggbgVQgKgHgTACQgbgdgsgJQAMAiAKAiQAAABAAAAQAJAfAIAfQAAAAABABQAIAiAGAkQAEAVADAVQACAOABANQACAVADAUQABAOABANQAGAGAJACQANADASgFQAfgJATgXQAagegJgiQgIghghAEQgDAAgCAAQgfAGgbAaQgKAJgGAKABDmsQACACABADQAOAfAHAUQACADABADAkKB5IACAAQBfAMB9gjQB9gkACg4QABh7gXhyQgGgigIggQgGgXgPgvQgBgCAAgBIAAAAQgsADgkAYQhAAHghAnQgdALgOAbQgJARAAAXQgQAlAMAmQgKAqAXArQgDBogwhKQgCgCgCgDQgSgUgXgGQgUikBJhhQBJhhB0gLQAEAAADgBQAdgCAcAAQAdgVAXAZQAFAAAFABQA1AHA8AUQBXAcAkBkQAjBkgFBHQgBADAAADAAAhbQAkAVAAAgQgBAOgDAIQgLAYgjABQgFAAgFgBQgagCgUgMQgfgVAAgkQAAgbAVgKQAHgEAKgBQAfgCAgAQgAClgbQABASABARQgGAqBPAgQAWAFAegIIABAAQABAAABAAAFMhjQAFACAFACAFMhjQABAAAAAAQAFABAEADIAAAAQAdAPAHAnQAHAkgNAbQgBACgBACQgNAZgbAOQgHAEgGACQAAAAgBAAQgKAFgLADAE6hjQAJgBAJABAAYl1QgBgEgCgEQgGgVgIgXQADgEAEgCQABAAAAgBQABAAADAAQAAABAAAAIgFAAAkjg8QgOgDgQACQgvAGgJAzIAAABQgHAjANAbQABADABACQANAYAbAPQAHADAHADQAUAIASADAlJgHQAQgFAPAEQAQAEAJAOAA3DBQgZABgWgBQgoABgGAhQgGAgAAAOQAoAGAngBAkKB5QAAAAgCAAQACAAAAAAgAjTD7QgLgFgMgGQgzg3AIhAIAAgBQAEABAEAAAjTD7QATAoA0AuQAhAdAtAdQBgA+BngTQBXgQAphsQAVgQAehGQAdhEgdhTQAAgDABgDQABgEAAgEQAPhVgThNAjTD7QAkAOA0gDQAEA4BpAhQBoAhCvhGAE8BNQgLADgKgBADUDwQAkgPAjgVQgXhPgkASQgFADgFACgAB7DcIgIAyQAxgKAwgUAAvDjIgMAzQAogBAogHAA3DBIgIAiQAlgIAnABQASABATACACBC0IgGAoAA3DBQAjgDAngKQApgLAsgVAALDsQASgGASgD");
	this.shape_2.setTransform(38,44.2758);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Ah2AcQgFgDgBgGQgCgGADgFQACgFAGgBQAFgCAEADQAEADACAGQABAFgCAGQgDAFgFACIgCAAQgEAAgDgCgABogEQgDgFAAgGQAAgGADgEQAEgEAFAAQAGAAADAEQAEAEAAAGQAAAGgEAFQgDAEgGAAQgFAAgEgEg");
	this.shape_3.setTransform(47.225,38.9375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#EAE42A").s().p("AhxBOQgagCgUgOQgfgVAAgjQAAgbAVgJQAHgEAKgBQAfgDAgAQQAlAVAAAgQgBANgDAIQgLAaglAAIgJAAgAhwASQgGABgCAFQgDAFACAGQABAGAFADQAEADAFgBQAFgCADgFQACgGgBgFQgCgGgEgDQgCgCgDAAIgEABgABaAxQgIgCgGgFIgDgbIgEgoQAGgKAKgKQAbgZAegGIAGgBQAggDAJAgQAIAjgZAdQgUAWgeAJQgMADgJAAIgLgBgABrgJQgDAEAAAFQAAAGADAFQAEAEAFAAQAGAAADgEQAEgFAAgGQAAgFgEgEQgDgEgGAAQgFAAgEAEg");
	this.shape_4.setTransform(46.9063,37.333);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#94754C").s().p("AgoGHQhpghgDg3Qg1ADgjgOIgXgMQgzg2AHhAIAJAAIABAKIAEgCIgBgCIAAAAIAAgBIgDgFIACAAIABAAQBfALB9gjQB9gjACg4QABh8gWhyQgHghgIghQgGgWgPgvIAAgEIACAAIgDgCIgCgJIgPgsIAHgGIAFAAIAAAAIgEAAQAcgWAXAZIADAGQAOAfAIAUIACAGQAMAhAKAjIABABIAQA9IABACQAIAiAGAjIAHArIADAbIAFApIACAaIACAjQgGAqBPAgQAWAGAegJIABAAIACABQAKAAALgCQAdBTgdBEQgeBGgVAPQh3AwhWAAQgoAAgigLgAhAELQgGAhAAANQAoAGAngBQAoAAAogIQAxgJAwgUQAkgPAjgVQgXhPgkASIgKAFQgsAUgpALQgmALgkACQgYACgWgCQgoACgHAgg");
	this.shape_5.setTransform(40.5707,40.2066);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D7E5A2").s().p("AgZAdIABAAIgBgCIADACIgCAAgAARgcIAKACIgIADIgCgFg");
	this.shape_6.setTransform(43.05,4.25);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCCCCC").s().p("AkOC6IgDgGQgSgUgXgFQgVikBJhgQBJhhB0gLIAIgBIA4gCIgHAGIAPAsIABAJIABACIAAAAQgrADglAZQhAAHggAmQgeALgOAcQgJARABAWQgRAkANAmQgLAqAYArQgCA+gSAAQgMAAgUgfgAEMApQgCgKgJgGQgLgwglggQgMgggbgUQgKgIgSACQgcgdgsgIIgCgGQgIgUgOgfIAHgEQA1AHA8ATQBXAdAkBkQAkBjgGBGQgPgBgOADQgHglgPglg");
	this.shape_7.setTransform(40.3872,22.721);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E5CCB5").s().p("Ag9FoQgugdghgdQg0gugTgoQAkAOA0gDQAEA3BpAhQBnAhCwhGQgpBthXAQQgZAEgXAAQhOAAhIgvgAgsDtQgBgNAHghQAGggAogCQAWACAZgCIgIAiIABAAIAHgCIAFAAQAYgFAZAAIABAAIABAAIALABIAHgpQApgLArgUIgCBcIAChcIALgFQAkgSAXBPQgjAVglAPQgvAUgyAJIAIgxIgIAxQgnAIgoAAIAMgzQgSAEgSAFQASgFASgEIgMAzIgLAAQgiAAgigFgACgC8QgTgDgTAAQATAAATADgAByDqgAA3CdQAjgCAngLIgHApIgLgBIgBAAIgBAAQgZAAgYAFIgFAAIgHACIgBAAgAB6C5IAAAAgAkMBWIAAgBIgJAAQgSgDgUgJIgOgGQgbgOgMgZIgDgEQgMgbAGgkIAAAAQAKgzAugHQAQgCAOAEQAYAFASAUIADAGQAwBJADhoQgXgrALgqQgNgmAQglQAAgWAJgRQAOgcAegLQAggmBAgHQAlgZAqgDIABAAIABAEQAPAvAGAWQAIAhAHAhQAVByAAB9QgCA3h9AjQh9AjhfgLIgCAAIAAgBIgBAAIAAABIACAFIAAABIABAAIAAACIgDACIgBgKgAkqgsQAQAFAJAOQgJgOgQgFIgNgCIAAAAIgBAAQgHABgHABIgDABIADgBQAHgBAHgBIABAAIAAAAIANACIAAAAgAg+iMQgKABgIAEQgVAJAAAcQAAAjAfAVQAUAOAaACIAKAAQAjAAALgaQADgIABgNQAAghgkgVQgcgOgaAAIgIABgAAUihIh0gSgAhajzQA8gRA6gHQg6AHg8ARgAhokvQA5gTA8gEQg8AEg5ATgADwAuQhPggAGgpIgCgjQAGAFAJACQAMADATgFQAfgJATgWQAagegJgjQgJggggADIgGABQgeAGgbAZQgKAKgGAKIgDgbIgHgrQgHgjgHgiIgBgCIgQg9IgBgBQgKgjgNghQAtAIAbAdQASgCAKAIQAcAUAMAgQAlAgALAxQAIAGADAKQAOAlAIAlIAAABQAKArAAAuQAAAkgGAlIgBAIIgBAAIgVAIIgDgBIAAAAQgSAFgPAAQgKAAgJgCgACujDIBVgfgADekMQgjgFgjAAQAjAAAjAFgADElGIg3gHgAEnAsIAVgIIABAAIgBAGQgKACgIAAIgDAAgAE+AcQAGglAAgkQAAgugKgrQAJgBAJABIAKAEIAAAAQAdAOAHAoQAGAkgMAbIgCAFQgNAXgbAPgAE6iGIAAAAg");
	this.shape_8.setTransform(38,47.8478);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.crazy6, new cjs.Rectangle(-1,-1,78,90.6), null);


(lib.crazy5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AgNhIQhGAVAHA1QAiARAMAUQgqA/gwAnIAcAbIDVkBQgKgUgWgCQAIgZgMgTQgMgUgeAMQgeALgDAyIgXAeQARAZAWAMIA/hM");
	this.shape.setTransform(5.2,0.3121);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("Ah3BxQAvgnArg/QgNgTgigRQgHg2BHgVQAQAZAVAMIBAhMQAWACAKAUIjVEBg");
	this.shape_1.setTransform(5.2,3.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E5CCB5").s().p("Ag0AdIAYgdQACgyAegLQAegMAMAUQAMATgIAZIg/BLQgWgMgRgZg");
	this.shape_2.setTransform(9.1365,-9.8879);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-8.1,-17.8,26.6,36.2);


(lib.crazy4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AFFg0QgPhhhagtAFFg0QAhgjAagcQAfgngmgtQgSgWglgMQgugSg3A3QgBABAAABACwiSQAYgaAUgWAB5CKQgXARgVANQhaA8hGAGQg4AEgSAAQAyhagrhaQAoADAwgIQAZgEAlgaQBLA1ACBcAB5CKQABhghPg0QAbgXAhggAAAAXQAUgOAXgTAETACQgHAIgGAHAEFARQhLBJhBAwABnhBQAogsAhglQBJAnAaBtAFFg0QgXAagbAcAjNAwQADABAEABQAWAGAaACAjNAwQAAACABACQAiBNgtBtQg7gDgXgNQgrgagWgfQgXgfgJgiQgJgiARglQAQgjA5ATQA2ATA2AQgAidDuQgrABgPgB");
	this.shape.setTransform(6.2908,-21.3934);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#94754C").s().p("AkODYQAuhtgihNIAFgCQAWAHAaABQArBbgyBaIgRAAIgpgBgAg2ABQAUgNAXgUQBOA0gBBgQgWARgVAOQgDhdhKg1gAB5ioIAsgwQBaAtAQBhIgzA4QgZhuhKgog");
	this.shape_1.setTransform(11.7375,-19.223);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFEC").s().p("AiWA6QAoADAwgIQAZgEAlgaQBLA1ACBcQhaA8hGAGQg4AEgSAAQAyhagrhagAkpDeQgrgagWgfQgXgfgJgiQgJgiARglQAQgjA5ATQA2ATA2AQIABAEIgBgEIAHACIgGACQAiBNgtBtQg7gCgXgOgAArgKQAbgXAhggIgCAEIACgEIBJhRQBJAnAaBtIgNAPIgBAAQhLBJhBAwQABhghPg0gADcjCIABgCQA3g3AuASQAlAMASAWQAmAtgfAnIg7A/QgPhhhagtg");
	this.shape_2.setTransform(6.2908,-21.3954);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34.7,-46.5,82.1,50.2);


(lib.crazy3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ACOlXQAAgEAAgDQABgSgBgXQgBg2AAgHQgegBgRgBQgSgChCgFQAAAdgFAiQgDAOgCAYQgBAEAAAFQgCAFgBAHQAAAGgGAVQgEAUAEAGQAIAOA1AEQACAAABAAQBAAEAKgHQAJgFADgXQACgZAAgGQAAgGAAgHgADugBQgCgYABgYQABgmAKhJQAIg5AAgLQABgsgTgVQgXgZg3gUQgKgDgIgCAAxjAIAogLAAxjAIgJCNIAvgSAA2kMIgFBMAD3A/IgJhAAD3A/QgBgBAAgCQgFgfgDgeAgEGpQCoA9Ceg6QgvgdgUhIQgHgZACjVIgDgaAAZDGIAlgOAAgBLIgHB7IgIB5AAgBLIAogMAgEGpQAJgMAHgIIAFhWIApgMAAogzIgIB+AgBlfQgCAAgCAAQhxALhHAiQg3AZgSBAQgLAkgHBJQgKA+ANB+QgHEDgLA/QgCASgYAfQCiAgCbg6AgPiuIBAgSAgBgiIApgRAgFBYIAlgNAgPDXIAogRAgXFMIAogN");
	this.shape.setTransform(-0.3,1.9283);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFEC").s().p("AlBGMQAYgfACgSQALg/AHkDQgMh+AJg+QAIhJAKgkQAThAA2gZQBHgiBxgLIABAMQAAAGgGAVQgEAUAEAGQAHAOA2AEIADAAQBAADAKgGQAJgFADgXIACgfIAAgNIASAFQA2AUAYAZQATAVgBAsQgBALgHA5QgKBJgCAmQAAAYACAYQADAfAFAeIABADIADAaQgCDVAGAZQAVBIAvAdQieA6iog9IAPgUIAGhWIApgMIgpAMIAIh5IAkgOIgkAOIAHh7IAngMIgnAMIAIh+IgpARIApgRIgIB+IgmANIAmgNIgHB7IgpARIApgRIgIB5IgoANIAogNIgGBWIgPAUQhlAlhnAAQg4AAg5gLgAAohqIAvgSIgvASIAJiNIAogLIgoALIAFhMIgFBMIhBASIBBgSIgJCNgAAREIgAAZCPgAAgAUgAAxj3g");
	this.shape_1.setTransform(-0.3,7.4408);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// neck
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E5CCB5").s().p("AgNBgQg2gEgIgOQgEgGAEgUQAGgVAAgGIAKg6QAFgiAAgZIAAgEIBTAHIAvACIABA9QABAkgBAYIgCAfQgDAXgJAFQgGAEgcAAIgqgBg");
	this.shape_2.setTransform(6.1583,-34.5738);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// color
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#006838").s().p("AgBgEIADgBIgCALg");
	this.shape_3.setTransform(-0.725,-32.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-33.7,-45.5,66.9,94.9);


(lib.crazy2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// clothes
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ACEBcQAJhCgMh9QAAgSgCgnQgDgnghgNQgggOggADQgRABgjAKQgdAIgIAIQgKAJgPAYQgQAZgFA9QgGA+gMBLQgBAEAAAEQgGAggBAXQgCAbADAPQAGAcBFAOQBDAPAjgJQAigJANgJQAMgIAPgsQADgJAEgKQAFgPACgVgAB2CTQiIAth0hBAh/BIQCABLCDg3");
	this.shape.setTransform(-0.3356,1.9125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#94754C").s().p("AiFAIQACgWAFggQCABKCEg2QgDAVgFAOIgGAUQg4ASg1AAQhLAAhFgng");
	this.shape_1.setTransform(-0.4875,13.7874);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFEC").s().p("Ag6DTQhFgOgGgcQgDgPACgbQB0BBCIgtQgPAsgMAIQgNAJgiAJQgNAEgRAAQgdAAgrgKgAh/BIIABgIQAMhLAGg+QAFg9AQgZQAPgYAKgJQAIgIAdgIQAjgKARgBQAggDAgAOQAhANADAnQACAnAAASQAMB9gJBCQg3AXg3AAQhLAAhKgrg");
	this.shape_2.setTransform(-0.3356,1.9125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.2,-21.4,29.7,46.599999999999994);


(lib.crazy1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// clothes
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABLAXQgliAhFh+QgMgNgMgMQgNAPg7ArQgiAfAAAaQBCB7BdBjABLAXQAPA4AgA1QA6AhgaAWQgaAWgZARQgZASgWANQgrgcAIg1QADhDgdgf");
	this.shape.setTransform(1.724,4.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E5CCB5").s().p("AAVCwQADhDgdgfIADADQhdhjhCh7QAAgaAigfQA7grANgPIAYAaQBFB9AlCAIAAABQAPA3AgA1QA6AhgaAWQgaAWgZARQgZASgWANQgrgcAIg1g");
	this.shape_1.setTransform(1.724,4.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.7,-22.2,34.9,53.9);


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



(lib.clown7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABeo1IAAAAABzqNQggArBHAZQgeANgeAHQFqQllsg2QitELjAhFAA+qBQATAmANAmQg5ALg7gOQA3gWgKgx");
	this.shape.setTransform(22.3422,123.5282);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,0,1).p("ADzgnQABB6hLBSQhKBRgEAVQgZAKgcADQgDAAgDABQgRABgQgBQgfgEhehJQhdhJgTh7QgSh6A/hNQBAhNBogLQBngLBSBAQBSBAABB7g");
	this.shape_1.setTransform(24.7515,31.3906);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0000").s().p("AgvE5QA3gWgJgxIAGAAIAHAAIAAAAIAAAAIATgBIABAAIAGgBQATAmANAmQgaAFgaAAQgfAAgigIgABGE8QgNgmgTgmQAcgDAZgJQghArBHAZQgdANgeAHgAAMDyIgHAAIgGAAQgfgEhehJQhdhJgTh6QgSh7A/hNQBAhNBogLQBngLBSBAQBSBAABB7QABB6hLBRQhKBSgEAVQgZAJgcADIgGABIgBAAIgTABIAAAAIAAAAgAAmDwIAAAAg");
	this.shape_2.setTransform(24.7515,35.3298);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clown7, new cjs.Rectangle(-6.3,2,57.4,188.2), null);


(lib.clown6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#D5D5D5").ss(2.5,1,1).p("AhKAfQBzAHBOhFAh2gZQB0AHBNhGAgLBYQBbAHAlgr");
	this.shape.setTransform(57.775,18.549);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AFKC4QAbgMAdgfQBvh4hBgfQhAghBmhKQhwhEA0h2Qg2AhgkAJQAfBZgtAeIAAAAQAAABgBABQgDgBgCgBQgCAAgCgBIAJADAj0jLQgCgGAAgHQgBgBAAAAQgSiODahYQDYhZBnCvQAhA5APArAgBgfQACgbAcgRQAhgUAfAKQAeAKAHAfQAOhJgxgQQgygQgkAiQgfAfAVA1gAB0AYQAAAagNATQgLASgSAAQgRAAgMgSQgMgTAAgaQAAgZAMgTQAMgSARAAQASAAALASQANATAAAZgAEoiPQgCgBgCAAQgtgLghAfQgfAfAVA1QACgbAcgRQAhgUAgAKQASAGAKAPQADAKADALQAMAsAAAxQAABGgXA8QAEAGAEAHQAIATAAAVQAAAxgxAjQgqAfg7ADQgIABgJAAQhFAAgwgjQgWgPgMgTQhEgPAABwQgqASgihAAFHhJQAFAJADALQAOhFgsgSAE1AVQAAAagNASQgLATgRAAQgRAAgNgTQgMgSAAgaQAAgZAMgTQANgSARAAQARAAALASQANATAAAZgAkGErQg4AchDhHQhvh4BBghQBAghhmhIQBwhEg0h2QCgBiAFhxQAIgHAJgHQBUg/AvApQBOBEhCAsQgmATAVCfQAFCZh3A0QgWAfgZAMgAishpQhxCThMhFACPGFQgMANgMAPQguA9hDAAQhCAAgOgdQgOgdgigEQgigEgpgaQgegUgjhDAidBBQhuCsh8g8AAUESQgPgXAAgbQAAgyAxgjQAwgiBFAAQBFAAAxAiQAUAPANARAC8FWQgLALgLALQgMAMgLANQhfgwhgAeAiegfQhKCQh1gV");
	this.shape_1.setTransform(47.025,47.7638);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A00000").s().p("Ah1BUQgVgPgNgSQgPgYAAgbQABgwAwgjQAxgjBEAAQBFAAAwAjQAVAOAMARIAIAOQAJASgBAUQAAAygxAiQgqAfg6ADIgRABQhEAAgxgjg");
	this.shape_2.setTransform(64.2,70.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("ABbAKQgEgDgBgEQgCgEADgEQACgEAFgBQAEgBAEACQADADACAEQABADgCAFQgCAEgFABIgDAAIgFgBgAhlAKQgEgDgBgEQgBgEACgEQACgEAFgBQAEgBAEACQAEADABAEQABADgCAFQgCAEgEABIgDAAIgGgBg");
	this.shape_3.setTransform(64.725,51.925);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFF9E9").s().p("AEHAjIAOACIAAABgAkUglIAUAAIgTACIgBgCg");
	this.shape_4.setTransform(49.925,29.725);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#339900").s().p("AgDgBIADABIAFABg");
	this.shape_5.setTransform(77.1,33.55);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#EAE42A").s().p("Ah9AuQgMgSAAgbQAAgZAMgTQAMgSARAAQASAAALASQANATAAAZQAAAbgNASQgLATgSAAQgRAAgMgTgAhcAIQgFABgCAEQgCAEABAFQABAEAEADQAEACAFgBQAEgBACgEQACgFgBgEQgBgEgEgDIgFgBIgDAAgABDArQgMgSAAgaQAAgaAMgTQANgSARAAQARAAALASQANATAAAaQAAAagNASQgLATgRAAQgRAAgNgTgABkAIQgFABgCAEQgDAEACAFQABAEAEADQADACAFgBQAFgBACgEQACgFgBgEQgCgEgDgDIgGgBIgCAAg");
	this.shape_6.setTransform(64.125,50.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFDFD").s().p("AhzHBQgOgdgigEQgigEgqgaQgegUgihDQAYgMAWgfQB4g0gFiZQgVifAmgTQBCgshPhEQgugphUA/IgUAAQgSiODahYQDYhZBmCvQAiA5APArQAfBZguAeIgNgCQgtgLghAfQggAfAWA1QACgbAcgRQAhgUAfAKQATAGAKAPIAGAVQAMAsAAAxQAABGgYA8QgMgRgVgPQgwgihFAAQhFAAgxAiQgvAjAAAyQAAAbAOAXQhFgPABBwQgJAEgJAAIAAAAIAAAAQgeAAgaguIgBgBIgBgDIABADIABABQAaAuAeAAIAAAAIAAAAQAJAAAJgEQBggeBfAwIgYAcQguA9hCAAQhDAAgOgdgAAEgUQgLATAAAZQAAAaALATQAMASARAAQARAAAMgSQAMgTAAgaQAAgZgMgTQgMgSgRAAQgRAAgMASgADFgXQgMATAAAZQAAAaAMASQANATAQAAQARAAAMgTQANgSAAgaQAAgZgNgTQgMgSgRAAQgQAAgNASgAgghzQgfAfAVA1QADgbAcgRQAfgUAgAKQAdAKAIAfQAOhJgxgQQgQgFgPAAQgeAAgZAXgABPjKQBIAAAgglQggAlhIAAIAAAAIAAAAIgUgBIgFAAIAFAAIAUABIAAAAIAAAAgAAMkEQBjAABGg8IAAAAIABgBIADgDIgDADIgBABIAAAAQhGA8hjAAIAAAAIAAAAIgUgBIAUABIAAAAIAAAAgAgek9QBiAABFg7IAAAAIACgCIADgCIgDACIgCACIAAAAQhFA7hiAAIgBAAIAAAAIgVAAIAVAAIAAAAIABAAg");
	this.shape_7.setTransform(51.15,47.7638);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CD1CA8").s().p("AmBD+Qhvh4BBggQBAghhmhJQBwhEg0h2QCgBiAFhwIARgPQBUg+AvAoQBOBEhCAsQgmATAVCfQAFCZh3A0QgWAfgZAMQgQAIgRAAQgqAAgwgzgAlHC/QBVgBBPh2IAAAAIACgDIABgBIABgCIACgDIgCADIgBACIgBABIgCADIAAAAQhPB2hVABIgBAAIAAAAQgdAAgegNIAAAAIgEgCIAEACIAAAAQAeANAdAAIAAAAIABAAgAlABdQBgAABBh7IABgDIgBADQhBB7hgAAIgBAAIAAAAQgMAAgNgCIgBAAIgBAAIgBAAIABAAIABAAIABAAQANACAMAAIAAAAIABAAgAkzgGQA4gBBIhbIABAAIAAgBIABgBIACgDIADgDIgDADIgCADIgBABIAAABIgBAAQhIBbg4ABIgBAAIAAAAQgcAAgYgVIAAgBIgBAAIABAAIAAABQAYAVAcAAIAAAAIABAAgAFCCpQAXg8AAhFQAAgxgMgtIACAAQADgRAAgOQAAgrghgNIABgCIAAgBQAtgdgfhZQAkgJA2ghQg0B2BwBEQhmBJBAAhQBBAghvB4QgdAfgbAMIgIgOgAAJh0QAkgiAyAQQAxAQgOBJQgHgggegKQgfgKghAVQgcAQgCAcQgVg2AfgegADWh9QAhggAtALIAEACIAJADQAhANAAArQAAAOgDARQgDgMgFgIQgKgPgSgHQgggKghAVQgcAQgCAbQgVg1AfgegAExiNIAAAAg");
	this.shape_8.setTransform(47.025,47.921);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clown6, new cjs.Rectangle(-1.2,-1.2,96.5,98), null);


(lib.clown5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AjBhvQgVAZgRAeQgYAqAEA7QABAGABAVQAAASADAGQAFALBAAFQAMAAAJAAQDwgDAUgCQA1gEAagCQAagCATgFQATgGAAgIQAAgJAFgqQAEgqgngsQhbhnidBvIggg2Qg+ArhEgzg");
	this.shape.setTransform(32.2081,23.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AixBwQhAgFgFgLQgDgGAAgSIgCgbQgEg7AYgqQARgeAVgZQBEAzA+grIAgA2QCdhvBbBnQAnAsgEAqQgFAqAAAJQAAAIgTAGQgTAFgaACIhPAGQgUACjwADIgVAAg");
	this.shape_1.setTransform(32.2081,23.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clown5, new cjs.Rectangle(5.8,11.2,52.900000000000006,24.900000000000002), null);


(lib.clown4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABTAAQAAA8gZApQgYArgiAAQghAAgZgrQgYgpAAg8QAAg7AYgqQAZgqAhAAQAiAAAYAqQAZAqAAA7g");
	this.shape.setTransform(21.8,50.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,0,1).p("AFyDbIg2AGIARA3Ig5gGIAFA3Ig5gSIgHA0Ig3gcIgTAvIgzgmIgdAnIgsgtIgmAeIgjgzIgvAUIgYg2Ig1AIIgNg3Ig4gDIgCg2Ig6gPIALgzIg4gZIAWgsIgzgjIAggkIgugrIAqgcIgmgyIAxgQIgcg2IA3gFIgRg4IA5AGIgFg3IA5ASIAIg0IA2AcIATgvIAzAmIAegnIArAtIAmgeIAjAzIAvgUIAZA2IA0gIIAOA3IA4ADIABA2IA6APIgLAzIA4AZIgWAtIAzAiIgfAkIAtArIgqAcIAmAyIgxAQg");
	this.shape_1.setTransform(67.725,34.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#339900").s().p("Ag6BmQgYgrAAg7QAAg7AYgqQAYgqAiAAQAiAAAYAqQAZAqAAA7QAAA7gZArQgYAqgiAAQgiAAgYgqg");
	this.shape_2.setTransform(21.8,50.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AATFSIgmAeIgjgzIgvAUIgYg2Ig1AIIgNg3Ig4gDIgCg2Ig6gPIALgzIg4gZIAWgsIgzgjIAggkIgugrIAqgcIgmgyIAxgQIgcg2IA3gFIgRg4IA5AGIgFg3IA5ASIAIg0IA2AcIATgvIAzAmIAegnIArAtIAmgeIAjAzIAvgUIAZA2IA0gIIAOA3IA4ADIABA2IA6APIgLAzIA4AZIgWAtIAzAiIgfAkIAtArIgqAcIAmAyIgxAQIAbA2Ig2AGIARA3Ig5gGIAFA3Ig5gSIgHA0Ig3gcIgTAvIgzgmIgdAng");
	this.shape_3.setTransform(67.725,34.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2.5,1,1).p("AlfFyQgKjNAzi7QBMi2gKhuQgTjVDpAsQChiRCODbQCODcgkCyQgvDnh5C/QggAzAYBHQkfAekthGQAlg8gDg/QEQBEEigb");
	this.shape_4.setTransform(38.6463,44.2814);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#704300").s().p("AkqAlQAmg7gDg/QEPBEEigbQgfAyAXBHQhWAJhXAAQjLAAjUgxg");
	this.shape_5.setTransform(29.85,89.875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF9900").s().p("AlwGwQgJjOAyi7QBNi2gKhuQgTjVDpAsQCgiQCPDbQCODbgkCyQgvDnh6DAQhSAHhQAAQjMAAjEgwg");
	this.shape_6.setTransform(40.2759,38.1299);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clown4, new cjs.Rectangle(-1.2,-11.1,109.8,110.8), null);


(lib.clown3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AgRCgIhvkIQAyhgCHA5IBIEUQgxAthhgSg");
	this.shape.setTransform(12.9,16.5019);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0099FF").s().p("AgQCgIhwkIQAzhgCFA5IBJEUQgjAgg8AAQgYAAgagFg");
	this.shape_1.setTransform(12.9,16.5019);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clown3, new cjs.Rectangle(-1.2,-1.2,28.3,35.5), null);


(lib.clown2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAXCVQg9A0gqhGIAvkJQA0g6A+Akg");
	this.shape.setTransform(8.725,17.0837);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFDFD").s().p("AhQCDIAvkJQA0g6A+AkIg6ExQgZAWgXAAQgeAAgZgog");
	this.shape_1.setTransform(8.725,17.0837);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clown2, new cjs.Rectangle(-0.6,-1.2,18.700000000000003,36.7), null);


(lib.clown1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABOgzQgQhOhZA8QhZA7BGBbQAVAMASAD");
	this.shape.setTransform(15.8177,31.5835);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("ABiAiQA3gkAuAZQAigLACAuQAhAchMAqQACBMgugBQABBRhBg+QhTBLAVi0QgfggjJgvQgfifgDhQAAWB1IAvAqIAbgsIBGgwIhEghAiUj4QAaAugCCiQCUAYBKAy");
	this.shape_1.setTransform(24.5101,27.8271);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#339900").s().p("AA9CwQgfggjIgvQggifgDhPQAGh8BaBNQAbAugDChQCUAYBLAzIBEAhIhHAwIgbAsg");
	this.shape_2.setTransform(20.575,21.8751);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AguBcQhTBKAVizIAvAqIAbgrIBFgwIhDghQA2glAuAaQAigMACAvQAhAbhMArQACBLgugCQAAAugTAAQgQAAgcgag");
	this.shape_3.setTransform(37.6491,40.8906);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_3
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2.5,1,1).p("ACVg2QAHAEAFAGQAhAeACArQACAtgeAhQgcAegnAFQgEAAgEAAQgbABgygkQgagTgigfQgtgmgWAHQgWAIgsgVQgsgUAngYQAngYAVgjQAWgkA0AAQA0AAgSgNQBEAMAWgGQAWgHAYgBQAYgBAgAYQAgAYgMAWQgMAXglgFgABZhIQAigBAaATABQgFIApAVAA0A2IAnAU");
	this.shape_4.setTransform(49.5019,47.6859);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FBFFE6").s().p("AAQBrQgagTgigfQgtgmgWAHQgWAIgsgVQgsgUAngYQAngYAVgjQAWgkA0AAQA0AAgSgNQBEAMAWgGQAWgHAYgBQAYgBAgAYQAgAYgMAWQgMAXglgFIgDgCIgBgBIgBAAIAAAAQgYgPgdAAIAAAAIgCAAIACAAIAAAAQAdAAAYAPIAAAAIABAAIABABIADACQAHAEAFAGQAhAeACArQACAtgeAhQgcAegnAFIgIAAIgBAAQgbAAgxgjgABbBKIgngUgAB5AQIgpgVg");
	this.shape_5.setTransform(49.5019,47.6859);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// Layer_4
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(2.5,1,1).p("AgsAQQA3AIAigp");
	this.shape_6.setTransform(19.5,39.556);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clown1, new cjs.Rectangle(-1.2,0,72.2,63.2), null);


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


(lib.carrace_42 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_42, new cjs.Rectangle(0,-5,400,10), null);


(lib.carrace_40 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_40, new cjs.Rectangle(0,0,17,14), null);


(lib.carrace_39 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_39, new cjs.Rectangle(0,0,17,14), null);


(lib.carrace_38 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_38, new cjs.Rectangle(0,0,16,16), null);


(lib.carrace_35 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_35, new cjs.Rectangle(0,9.5,257.7,30), null);


(lib.carrace_34 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_34, new cjs.Rectangle(0,0,460.9,90.8), null);


(lib.carrace_33 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_33, new cjs.Rectangle(-2,-2,230,188.5), null);


(lib.carrace_32 = function(mode,startPosition,loop,reversed) {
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


(lib.carrace_30 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_30, new cjs.Rectangle(-1.5,-1.5,450.4,53), null);


(lib.carrace_29 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_29, new cjs.Rectangle(-2,1,93.5,37.5), null);


(lib.carrace_28 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_28, new cjs.Rectangle(0,-0.1,150,37.5), null);


(lib.carrace_27 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_27, new cjs.Rectangle(0,0,152.9,37.4), null);


(lib.carrace_26 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_26, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.carrace_24 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_24, new cjs.Rectangle(0,0,50,50), null);


(lib.carrace_22 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_22, new cjs.Rectangle(0,0,18.3,24.5), null);


(lib.carrace_19 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_19, new cjs.Rectangle(0,0,44,45), null);


(lib.carrace_18 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_18, new cjs.Rectangle(-4,-4,951,540), null);


(lib.carrace_17 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_17, new cjs.Rectangle(0,0,700,42.8), null);


(lib.carrace_16 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_16, new cjs.Rectangle(0,0,700,42.8), null);


(lib.carrace_15 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_15, new cjs.Rectangle(0,0,735.4,76.9), null);


(lib.carrace_12 = function(mode,startPosition,loop,reversed) {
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


(lib.carrace_11 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_11, new cjs.Rectangle(0,0,348.9,270.2), null);


(lib.carrace_10 = function(mode,startPosition,loop,reversed) {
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


(lib.carrace_9 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_9, new cjs.Rectangle(0,0,50.2,24.4), null);


(lib.carrace_8 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_8, new cjs.Rectangle(0,0,20.9,20.9), null);


(lib.carrace_7 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_7, new cjs.Rectangle(0,0,21.4,16.9), null);


(lib.carrace_6 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_6, new cjs.Rectangle(0,0,21.4,15.8), null);


(lib.carrace_4 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_4, new cjs.Rectangle(0,0,40,40), null);


(lib.carrace_3 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.carrace_3, new cjs.Rectangle(0,0,40,40), null);


(lib.bubble4 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.bubble4, new cjs.Rectangle(0,0,50,60.2), null);


(lib.bubble3 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.bubble3, new cjs.Rectangle(0,0,17,52), null);


(lib.bubble2 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.bubble2, new cjs.Rectangle(0,0,14,52), null);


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


(lib.alien5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAQgwQAGgBAFgBQATgCAUgBAgigjQAJgEALgDQAOgEAQgCIgHAxIgXgrAAkAnIhKAPQAcgSAPgTQARAHAOAPQApgNgLhPIgZAoIgOglAgigjIARAnIgugYQAMgJARgGgAgmA2QgoAAAPhK");
	this.shape.setTransform(45.3375,78.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AC8l2QAPgCAMgMQAPgPAAgWQAAgWgPgQQgQgPgVAAQgWAAgQAPQgPAQAAAWQAAASALAOQACADACACQAQAQAWAAQAFAAAFgCgABCkeQASgSAOgSQAZgjANgkACkkpQAHgqARgjADAjAQAaACAXAOACAimQAUgaAlAAQADAAAEAAABigmQACg7APgsQAFgPAIgKQAUA6AKA3QAkgPAbgZQgKgxgTgyABsA9QgLgjAAgpQAAgMABgLQAggFAcgKQAIAxABAtQAAAtgHAqQAfgHAbgLQAmgQAdgXQASgPAPgSQgJAngUAfQgJAOgJAKQAKgeAEgfQAIg6gLg9QgJgtgRgvQAEgIAEgKQAIAIAIAKQASAWAKAYQAPAkAAArQAAAcgFAZADmAEQAAgwgJgxQAUgUAPgbQgHgSgIgSQAMAHALALAEagwQAPgVALgZAChjeQgCgoAFgjQAxAZArArQBqBpAACVQAACVhqBrQgrAqgmAmQgYAZgYAeQgxA/hFAAQhFAAgxg/QgUgbgggZQgqgggzgzQhqhrAAiVQAAh0BBhaQgGgpgRgkQgPgCgMgMQgQgQAAgWQAAgVAQgQQAPgPAWAAQAWAAAPAPQAQAQAAAVQAAATgLAOQgDACgCADQgPAPgWAAQgFAAgFgBADmAEQAegWAWgeAj3jsQgMgUgHgVAkkhrQADgngGgjAg8gNQgGg5gPg6IAAgBQgBgBAAgBAiIhcQAZggAdgHIAAAAQAIgCAJAAQARAAAPAJQAXANAQAhAiIhcQACAHABAHQAMAxAEAwQADAngBAoQAfgMAbgNQAcgPAYgSQgDgugIgtQAMgNAKgOQABACACADQAQAjAHAnQAFAbAAAdQAAAVgDAUQgHAvgXAkQgLATgOAMQAIgmAEgmQAXgRAUgVAi7AoQAEg+Aig0QAGgKAHgIAgQgzQgGglgLgkAg8gNQAYgRAUgVAj3jsQBnhjCQAAQA0AAAuANAjFirQgfgfgTgiAgJCIQAFgwgBgwQAUgSARgVAiVC9QgDgEgCgEQgUgdgIglQgGgbAAgfQAAgJABgIQAmgHAggOQAfgNAagTAiVC9QAMgCAMgDQAfgGAcgLQAIgvABgvQACgrgFgrAgVDUQgYAUgeAAQgDAAgDAAQgbgCgXgVQgJgIgJgMAhPDfQAHgcAGgcQAegNAbgSAh9C4QgDANgDAMAhzBiQgCArgIArAkIAeQgaAIAJAmQgRAiAfAVAilBvQAagGAYgHACTCCQAGgBAHgBQgBAGgBAGQgGgEgFgGQgJgJgIgNQgOgWgIgZQAfgIAcgMQAjgQAcgVABvCPIANAtQADANgQAHIgSAGADMCfQgZgCgVgRAEPCEQgcAbghAAQgDAAgDAAQAJgYAFgZQAMg0AAg2");
	this.shape_1.setTransform(36.175,47.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCCCCC").s().p("AAEARQARAHAOAPIhKAPQAcgSAPgTgAhAgUQAMgJARgGIARAngAgPgqQAOgEAQgCIgHAxgAAagyIAngDIgZAog");
	this.shape_2.setTransform(45.425,78.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#611925").s().p("Ag/gUIAuAYIgRgnIAUgHIAXArIAHgxIALgCIAOAlIAZgoQALBPgpANQgOgPgRgHQgPATgcASQgoAAAPhKg");
	this.shape_3.setTransform(45.3375,78.625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFF99").s().p("AjpCsIAYgEIgFAZQgKgJgJgMgABAByIAMgDIgCANIgKgKgADKA2QARgPAPgSQgJAngUAfQgJAOgJALQAKgeAFgggAjchsIADANIgQAFQAGgLAHgHgAiliRIgBgCIABACIgBgCIAAAAQAJgCAIAAIgQAEgACdjAQAMAHALALIgIASIgPgkg");
	this.shape_4.setTransform(44.55,49.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#1C001C").s().p("AiEDHIACgJQAHgcAFgbQAfgOAbgSQgEAmgJAnQgYATgdAAIgGAAgAjOCUQgTgdgIglIARgDQAagHAYgHQgDAsgHArIgZAEIgFgIgACZB/QAJgZAFgZQAmgQAdgXQgEAggKAeQgcAbgiAAIgFAAgABqBsIACgNIgMADQgJgKgJgNQgNgWgIgZQAfgIAbgMQAAgtgJgxQAlgOAagZQAKAxAAAwQgcAWgkAOQABAtgIAqQAggHAbgLQgFAZgJAZQgZgCgWgRgAhDhUIAXgbIADAFQAQAkAHAoQgSAUgVARQgCgtgIgugAA/itQAGgPAIgKQAUA6AJA2QgbALggAEQABg6APgsg");
	this.shape_5.setTransform(41.3,51.15);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#9A009A").s().p("AhMB+QAYgQAUgVQgHAugXAlQgMATgOAMQAIgnAEgmgAi2BYQAfgLAbgOQgBAvgIAwQgcALgfAGQAIgrACgsgAhIAeQAVgRARgUQAFAaAAAdQAAAVgDAUQgUAVgYAQQAFgwgBgwgABkAfQAjgPAcgVQAAA1gMA1QgbAKgfAHQAHgqAAgtgAj/AwIABgSQAmgGAggPQgEgwgMgwIgDgOQAZggAdgHIABACIAAAAQAPA6AGA6QAYgRAUgVQAIAtADAtQgYASgcAPQACgrgFgqQgaATgfAMQADAngBAoQgYAIgaAGIgRADQgGgbAAgegAggBZIAAAAgADXg5QAPgWALgYQAPAjAAArQAAAdgFAZQgPASgSAOQAIg6gLg8gACahmQAUgUAPgbQARAvAJAtQgWAdgeAXQAAgwgJgxgADXg5IAAAAgAA9ivQAUgbAlABIAHAAQATAyAKAxQgbAZgkAOQgKg2gUg6gACahmIAAAAg");
	this.shape_6.setTransform(42.875,48.8495);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#660066").s().p("Ai+C+IAFgZQAfgHAcgLQgGAcgHAcIgCAJQgbgCgWgUgAh0A1QgbAOggALQABgogDgmQAfgNAagTQAFAqgBArQAbgPAYgSQABAwgFAwQgbASgeANQAIgvACgvgACrgPQAdgXAWgeQgJgsgRgwQgOAbgVAUQgKgxgTgxQAaABAXAPIAPAjIAIgRQAJAHAHAKQASAWAKAYQgLAZgPAVQALA+gHA5QgdAXgnAQQAMg0ABg1gAAlgjIABgXQAggEAcgLQAJAxAAAtQgbAMggAIQgLgjAAgpgAjRheIAQgEQANAxADAxQggANgmAHQAEg+Aig0gAixAAIAAAAgAiNiUIAQgEQARAAAPAIQAYANARAhIgYAbQgGglgLgkQALAkAGAlQgUAVgYASQgFg6gQg6g");
	this.shape_7.setTransform(42.15,49.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#33CC00").s().p("AhuF1QgUgagggZQgqghgygzQhqhqAAiVQAAh0BBhbQAEAZAAAaIgBAYIABgYQAAgagEgZQgHgpgRgjIAKABQAWAAAQgPIAEgGQAIAWALAUQBohjCQAAQAzAAAvAMQgPASgRASQARgSAPgSQAZgiAMglIAFAFQAPAQAWAAIAKgBQgRAjgGAqQgEAYAAAaIABAYIgBgYQAAgaAEgYQAxAZAqAqQBqBqAACVQAACVhqBqIhQBQQgZAZgYAeQgwA/hGAAQhEAAgyg/gAB2DWIgLACQgRACgOAEIgUAHQgRAGgMAJQgPBKAoAAIBLgOQApgNgLhQIgnADgAiJiGQgHAHgGALQgiAzgEA/IAAARQAAAeAGAbQAIAlATAdIAFAIQAJAMAKAJQAWAVAcABIAGAAQAdAAAYgTQAOgMAMgUQAXgkAHgvQACgTAAgVQAAgdgEgaQgHgogRgkIgCgFQgQghgYgNQgPgIgRAAQgIAAgIACIgBAAQgdAHgZAggABuClIgRAHIARgHQAOgFAAgLIAAgEIgNgtIANAtIAAAEQAAALgOAFgACAjQQgJAKgFAPQgPAsgCA6IAAAXQAAAqALAiQAHAZAOAWQAJANAJAKIAKAKQAVARAaACIAFAAQAiAAAbgbQAKgLAJgOQAUgfAIgmQAFgYAAgeQAAgrgPgjQgKgZgRgVQgIgKgJgIQgLgLgMgHQgXgPgagBIgGAAIgCgBQgkAAgTAbgAkMBZQgUgOAAgTQAAgLAHgMQgDgKAAgIQAAgVAUgFQgUAFAAAVQAAAIADAKQgHAMAAALQAAATAUAOgAjFjVQgggfgTgiQATAiAgAfg");
	this.shape_8.setTransform(36.225,52.15);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#186100").s().p("Aj9BuQgPgDgMgMQgPgPAAgWQAAgWAPgPQAQgQAVAAQAXAAAPAQQAPAPAAAWQABASgMAOIgEAFQgPAQgXAAIgKgBgADOgUIgEgFQgLgOAAgSQAAgWAPgPQAQgQAVAAQAWAAAQAQQAPAPAAAWQAAAWgPAPQgMAMgPADIgLABQgVAAgQgQg");
	this.shape_9.setTransform(29.6,11.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alien5, new cjs.Rectangle(-1.2,-1.2,74.8,98.3), null);


(lib.alien4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("Ah2D8QgCgCgCgDQgBgEAAgDQANhPgThmQgKg6AUgeQAUgiAzgFQAkgEALgrQALg0gRhiQAAgDABgEQACgDADgCQACgCAEAAIAvAAQADAAADACQADABACAEQACADgBADQgLB2A5BlIABABQAnBOgeBXIAAABQgaA7ALBFQABAFgCAEQgDAEgFABQhDASgxAAQg+AAgkgcgAAWhuQgPA/g0AEQglAEgQAXQgOAYAIAuQASBmgLBQQA5AkB3gfQgJhGAbg9IgBABQAbhNgjhFIABAAQg6hlAHh2IgTAAQAQBegNAyg");
	this.shape.setTransform(16.2256,26.7923);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CC00").s().p("AhuDyQANhRgThoQgThoBZgIQBYgJgljLIAvAAQgMB6A8BoQAlBKgdBSQgbA+AMBJQhBASgvAAQg6AAghgag");
	this.shape_1.setTransform(16.2259,26.7843);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alien4, new cjs.Rectangle(2.9,-1.2,26.700000000000003,56.1), null);


(lib.alien3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ABnA9Ighg7Qgph/AwA6QAmAsAOAVQACACABACIAEAEQAGhAgDgsQABg/AoArQAIBIADBAQAtgaAGhDQAhAAAAAtQgBArghApQgiAogNAgQguAZgqgIQgrgIiihRQijhQgMg6AB4BcIgRgfAjmh4QAJALAzAdQDqCHAnAG");
	this.shape.setTransform(27.5004,14.0998);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CC00").s().p("ABqCLQgrgIiihRQijhQgMg6IAsggQAJAKAzAeQDrCHAnAGIAQAfIgQgfIgig7Qgph/AwA6QAmAsAOAVIADADIAEAFQAGhBgCgrQAAg/AoAqQAIBJADBAQAugaAFhDQAhAAAAAtQgBArghApQgiAogNAgQgiATghAAQgLAAgKgCg");
	this.shape_1.setTransform(27.5004,14.0998);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alien3, new cjs.Rectangle(-1.2,-1.2,57.5,30.7), null);


(lib.alien2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AAkgdIAVBpQghAVhQgSIAAheIAqhIg");
	this.shape.setTransform(5.7,8.7634);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3300CC").s().p("Ag4BPIAAheIAqhIIAyA6IAVBpQgSAMggAAQgaAAglgJg");
	this.shape_1.setTransform(5.7,8.7634);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alien2, new cjs.Rectangle(-1.2,-1.2,13.899999999999999,20), null);


(lib.alien1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AgzhjIATCXQDwA2jxgJQg6APAVg1IgQiOg");
	this.shape.setTransform(8.7125,10.0254);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CC00").s().p("AhGA7IgQiOIAjgQIATCXQDwA2jxgJQgNADgJAAQgfAAAQgpg");
	this.shape_1.setTransform(8.7125,10.0254);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alien1, new cjs.Rectangle(-1.2,-1.2,19.9,22.5), null);


(lib.zombie7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AAsgjQgYA+g/AJ");
	this.shape.setTransform(-11.1,-2.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2.5,1,1).p("AijAQQACAZAGAaQAKAkAkAeQAEAEALALQAKAJAGACQAIADAlggQAHgGAFgFQCCiFAKgMQAbgfAMgeQAFgLABgFQABgLgFgGQgEgDgcgZQgUgSgXANQgpAQhBB0Ig2gi");
	this.shape_1.setTransform(0.9,-0.4551);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shoe2 = new lib.zombie8();
	this.shoe2.name = "shoe2";
	this.shoe2.setTransform(0.9,-0.4,1,1,0,0,0,16.4,16);

	this.timeline.addTween(cjs.Tween.get(this.shoe2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-16.7,-17.6,35.3,34.400000000000006);


(lib.zombie1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("AgkAXQgFABgHgBQgMgCgFAAQABAFAFAHQADAEADAFIAIAVQgNABgNgGQgOgIgIgFIgqgXQg0gagsgaQgqgWgVgNQglgXgSgXQgVgZATgcQATgbAZAOQBNAqBZAkQAiANAtAQQAOAFAZAJQAWAIARACQgCAAgEACQgGADgBAAQgEACgHABQgDABgaAAQACACACADQAEADAFAEQADADACAGQADAHABACQgIAAgMgDQgPgEgFAAQABACANAOQAKALgBAKQgCAAgCAAQAbAKAwASQBkAkAIAGQAGAFAHAKQADAGAHALQAIALAQAHQAJAFAUAHQAfAOAJAEQAZAJADAAQATAEAFgLQAJgVglgLQgrgNgDgMQAKgBA5ARQAzAKgGgcQgDgOgQgEQgTgDgJgCQgwgLAAgKIAAgBQAFgGAYAEQAhAGAAAAQAFAAALABQAJgBAFgDQAHgEACgHQADgIgEgHQgFgHgWgCQgZgBgHgCQgWgDgKgCQgLgCgBgDQgBgCAFgIQAFgIAMgMQACgEAJgEQAJgFADgDQAJgKgEgKQgDgLgLADQgGACgHAFQgLAHgBAAQgGAEgUAHQgQAGgKAHQgLAJgQADQgEACgaAGQgPAEhugcQglgKgbgG");
	this.shape.setTransform(0.8573,0.3422);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#95B777").s().p("ACLB0IgdgJIgogSQgTgHgJgFQgQgHgIgLIgLgRQgGgKgGgFQgIgGhjgjIhNgbIAEgBQABgKgJgLIgOgRIAUAEIAUADIgFgJQgCgGgDgDIgIgHIBAAQQBuAdAPgEIAdgIQAQgEAMgJQAJgHAQgGIAbgLIALgHQAIgFAGgCQAKgDAEALQADAKgJAKQgCADgKAFQgIAEgDAEQgMANgFAIQgFAIABACQACADAKACIAgAFQAHACAZABQAXACAFAHQAEAHgDAIQgDAGgGAEQgGADgJABIgPgBIgigGQgXgDgGAFIAAABQAAAKAxALIAcAFQAPAEADAOQAHAcgzgKQg6gRgKABQADAMArANQAlALgJAVQgDAIgLAAIgJgBg");
	this.shape_1.setTransform(16.1143,6.9111);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// color
	this.arm0 = new lib.zombie2();
	this.arm0.name = "arm0";
	this.arm0.setTransform(-16.3,-5.65,1,1,0,0,0,18.9,12.3);

	this.timeline.addTween(cjs.Tween.get(this.arm0).wait(1));

	// skin
	this.armskin0 = new lib.zombie3();
	this.armskin0.name = "armskin0";
	this.armskin0.setTransform(16.1,6.95,1,1,0,0,0,20.8,11.8);

	this.timeline.addTween(cjs.Tween.get(this.armskin0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-36.4,-19.2,74.6,39.099999999999994);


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


(lib.Symbol4 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol7();
	this.instance.setTransform(492.9,188.8,1,1,0,0,0,492.9,188.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0.1,0,983.1999999999999,428.1), null);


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
	this.instance.setTransform(1413,86.7,1,1,0,0,0,471,86.7);

	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,41.7,1884,494.2), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("EAyPgAiQABgCAAgCQADgIAFgGQANgPAigWQALgGAMgIQAVgMAOgJQAUgLAKgEQAKgFAbgBQAPAAAUABIASgGEA0agA9IAqhUEA0agA9IhTgcEAzTgAQIhEgSEA+rgOrIAAAAQAggbAfAQQAgAPACAJQADAIAFADQA1gCgKAgQAJACANAFQANAFAGAmQAEgEAXAPQAXAOgBAUQAAAVgWANQAhAkgLAeQgLAdgIAOQgPABgPABQg2ADgNABQhDgFgygFEA/kgL4QAigjATgjIAmg3EBBAgLtQAOgkgJgsQgWACgWgDQgngCgZgQQgeAoglAlQAgAGAuAFQA5AHAjAEQAvAGAUgNEBBogNDQgSAEgRACEA90gNsQg0gXgTgkQADgBAbgNQAbgOBFAYEA8igMjQAsgiAmgnQAdgeAaghEA8igMjQA4AUA8AMEA8UgIRQALgGAJgGQAqgYAhgbQABgBAAgBQAigbAageQg3gwgygBQgxgBgYAZQgbg8gzAJQgggRgdgTQgbhHBSgbQAHgJAHgaQAGgaAfgKQAegLAyAIEBCGgKHQAIgDgBAEQAAAEAKAHQALAGABAnQAAANgBALQgCATgHAKQgKAOgfASQgBABgCABQACACABADQABAAAAABQACAEAAAEQAAAFgDAFQgHAQgfAeQAYAqgTAZQgQAVgQAMQgCACgEACQgygIgggGQgegHgOgFQgRgGgQgHQgEgBgFgCQhXgjgZgRQA/gdA2gpQAIgGAIgHEBA8gI4QgqgDgsgFQAhgfAegiEBBwgH5IAAAAQg6gEgagCIiGAFQApghAnglEBA8gI4QAbgkARgpEBCigI2QgyABg0gDEBAUgOTQgbAjggAgEA5kgLXQAHgRAHgQQAAgBABgCEA5RgJDQgCgNgBgJQgBgKgMgUQgIgPAKgVQAFgLAJgMEA54gKlQABgVAngWQAIgEAIgDEA6SgJ0IgagxIgUgyEA5QgKzQALgSAJgSEA5kgI9QABgCAAgBIALAGQgGgCgGgBQgJgDgKgDEA5cgIxQgIAAgDgPQAAgCAAgBEA5egIuQgBgBgBgCEA5egIuQAAgBAAgBQgBAAgBgBEA5wgI6QgKAFgKAEEA9zgJQQhCAdhEhHQgMATgcACQgdACgWgREA7BgIlIgvhPEA7BgIlQgogJgpgMEA6cgGGQAAgBgLgHQgLgIgKgNQgKgNAPgXQAdgNAbgNQAvgXAsgZQgpgJgqgLEA7YgEWQgGgDgFgCQgCACgBACQgLAGgKAIQgQALgUAJQghARgsANQgKACgMAEEA7YgEWQAWABAVgDQAdgEAbgLQAYAMAiALQAgALAnAIQACgBACABIAFAAIAGAAQgBAAgBAAIAAAAQgCAAgCAAEA7NgEbQgogYgJggQgKgkAKgPQBGgMAvgVEA3LgCxIAVgGIBOgaEA3ZgCoIAHgPEA3ZgCoIgOgJEA1NAAPQAPgZAogNQAIgBAHgBIAnhQIhBgtIBSgbEA3FgAQQALgGAMgIQAOgIALgGQAFgEAFgCQACgCACgBIABgBIhKgzEA4FgA2IgBAAEA4DgA1QABAAABgBQAPgJAIgDQALgFAbgBQAJAAALAAQAHAAAIABIASgGEA4zgBvIhag5EA2TgAZQAzgIAvgLEA7KgEXQgMARAIAUQAEAJAHAJQgDALgCAKQgGAcACAdQABAEAAAFQABABAAABEA6cgDtIgLgIEA5pgCwIAzg9EA5WgBIQAJgDAKgDQAngNAlgQQADgCADgBIADgBQAEgCAEgCQAEgBADgBQABAFACAGQABAEABAEIAAAAEA7dgBuIAggKIgzgPQABAJACAJEA7JgBoIAHgCIANgEEA61gBrIAAAAIAGgDEA7WgBfIgEgDIgJgGEA7WgBfIAHgPEA7MgDLIgwgiEA64gAgIhBgtIBSgbEA7JgCJIgUAeEA4zgBvIA2hBIg7ghEA5pgBOIg2ghEBBKgGxQhFgOgbgKQhegfgGgFEBBKgEqQgMgVgPgOEA+rgFjQgnAghJAcEA/LgD9QgBAAgBAAEA/LgD9IAAAAQgBAAgBABQgEABgDABIgCAAQgRAGgQAEQhFARg0gDQgpgDglgxEA/JgDOQgLAGgLAIQgRALgTAJQgCABgCABQggAQgpAMQgKADgMADEA+ZgCkIgKgIEA8xgAmIA1hAIg6giEA+3gAkIABAAQAAAAABgBIACgBQAFgCAEgCQADgBADgBQAPgHANgHQAHgBAGgBIgIAGIhAAzIgygIQAdgLAdgMIAAAAgEA+zgAiQACgBACgBEA9mgBmIAzg+EA+LgCqIh0ghEBBvgC8QgBgKgCgKQgDgOgEgMQgLgmgQgaIhkBMIhHgSEBB0gC1QgCgEgDgDIgzgNIgEgBQgDgDgCgCQgcgcgtAOIgEgBEBBSgCPQgCgTgNgXQgEgIgFgGIACgCIApghEBBSgCPIAigmEBA6gDHQgBgBgBgCEBARgClIgBAAIhHgpEBAzgDPIgiAqEA/zgA8QAXgFARgHIg1gmIgzBMEBBPgByQADgGAAgHQABgIgBgIEBBqgBFQgDgPgFgQQACgEABgEIgWgGEBBAgAfIAqgmEBBSgB/IhBgmEBBAgAfIhVgXEBAbgBIQApgQALgaEBBlgBsQAsgegdgrEA/mgBuIhNg2EA/qgDdQgPAEgSALEBApgFJQABBRhFgEQgQgBgKAAEBBxgHxQAAgDgBgFIAAAHEA6qgNdQA5AiA/AYEA/qgHJQAWAAAcg2EA6BgHHQg8giAZhFEA65gHhQg2gnglgmEA7IgCSIBPg5IhGgVEA8xgAmIhbg5EA79gB4IAvgQEBDMABzQAQAOAQAQIg6A1QgYgrgygcQACgLAAgLQALgXACgQQACgLgDgHQgGgOgCgEQBJgEA3A0IgiAlQgngggugREBBcAAaIATgTQAEglgJgnEBBtAAcQgDgGADAHIgRgDEBBtAAdQAAAAAAgBQACgKAAgLEBBuAAeIgBgBEBBuAAeQAAgBgBgBEA/NAChIAfAEQAPgBAQAEIBLAJIABAAIAGgGIgHAGIg2A8IAAAAEBBgACyQACgHABgHIAAgBQADgSACgSEBBXACxIAJABEBBjACkIgGAHEBAZABZIBDg/EBBqABpIhRgQEA/MABKIhngVIhSgQIgngIQAIgCAIgCQAGgBAGgCIgGgEIhKgyEA+OADdIhZgKIhagLIgIAfIgDAMIgGAVIgQA6QAEABAEACEA92ACYIBXAJIBMhIEA92ACYIBWhOIBDg9IhkgQEA94AFqQAAgGAAgFQANgBAMgBQAZgDAZgFIgYAfIgRAVEA95AGVIAhgMIgFAGIBLAZQAAgCABgDQAJgcAZgUIAbgZIABgBIAWgUIA8hCIAAgBQABACABADIgCgEEA95AGVQgBgXAAgUIgOgKQAHAAAHgBEA+rAF0IgagXEBBxAECIgEgMQAZg2gmgOEBBLAFJQAVABATgCQALgCALgEIgWg7EA/+AG9IgdgaEBB8AGMIgPAGIhPg4EBB+AGeIgRgMEBB8AGMQACAIAAAKQAeBCgXBKQAAAZgBAaQgLAMgNAJIAABAIhOA1IhTgzIgFgdQgdgEgMgPQgJgLADgTQgKgKgEgJIhKhAIBFgWEBBzAFIQAGAfADAlEBAfAFZIAsgQEBA1AFFQALACALACEBAgADtIgEAEIAEgEIiSgQEBAcADxIhZBkEA78AAZIAGgHEA7OAAkQAPgDAPgEEA7OAAkQADAKADALQgDASgBAQQgCAYAFASIA6AHIBpAMEA5KABYQAQgaAogNQAIgBAHgBQAfgFAegGEA5KABYQgFAJgCAKQgFADgGADQgEACgEADIgCACQgEADgDADIgBACQgEAFAAAEQAAAAABAAIAaAEQALADAGADQASAKACAiIgBAAQgQABgXAJQgaAKgMABQgUAEgMgOQAAABAAABQABACgCACQgCABgGgBQgWgDgFgBQgPgDgJgPQgHgJgEgRQAAgCgBgBIAAgBIgBAAIAAgEIgBgHQABgIgBgFQgCAHAEAYIABAJQAAAGACAGIAAACQAAABgCAAIgEgBQgRgDgLgXQgIgQgCgRQAAgEAAgLIACgaQAAgBABgDQAEgfADgNQABgCAAgCQADgIAFgGQANgPAigVEA7TACFQgMA1AUAOEA7PADyQACgFABgFQAAgBABAAEA38ABDIAcg3IhTgcEA3RAA4IhEgSEA2vAC6QAAABgCAAIgEAAQgRgDgLgYQgIgQgCgQIAAgBEA3QADMQgOgEgKgOQgGgKgEgQQgBgCgBgBEA3zADQQgBACgHgBQgXgDgEgCEA5hAC/QgQABgXAIQgaAKgMACQgTAEgNgMEA38ABDIgRBRIAJA2EA38ABDIgrgLEA2qACEIAnhMEA7CAFLQAAgDAAgDQAlANAlAHQAvAIAvgBEA7QADzIgBgBEA7KAEIQACgLADgLEA7CAGYIA+gWIg+g3EA7CAGYQgCgpACgkEA5KABYIhOgVEA7QAIQQgDgRgCgPQgkgiAbg2EA7WAI1IAVgGIgbgfEA8uAJ0QgvANgbgUQgCgCgCgCQgbgZARgbQgDgTgDgSEA7pAKLQgNgNAEgVEA7wAK0IgHgpEA30APHQAUgFAmAKQAKgHAMgGQArgTBLgIQAegDAlgCIAIgkIAHgdIACgIQARAIAQADQAPADAPAAQALgBALgDQAYgGAWgREA7PAPHQABAAABAAIgDgEIgUgfEA7RAPHQATgFAlAKQAKgHAMgGQAJgEALgDQAZgJAhgGQAQgDARgBIgEgIIAzgVQAGAMADAMQAJAAAJgBIAIgkIAHgdIACgIQAQAIARADQAPADAPAAQALgBALgDQAXgGAXgRQAAAAABAAQAUAXATAhQACADACAEQAPAdgDAeQgDAhgHAMQgGAMgEAIQgDAIgdAEQgSADgKABQgFAAgDABQghgBgdgNQgeACgZABQgdACgXABQgGACgIABQgSADgKABIgEgEQgSAAgFAAQgGAAgGgBIgZgoIgagoEA8MANeIgHgpIgViBEBCFAIqIhEgyIhDg7Ih8AwQgkgjAbg1EBA/AJQIhJhAIBLgYEBA/AJQQgWAPgpALQgNADgOADQgVAGgQgBQgFAAgEgBQgTgCgNgMEA/yAKaQgDAAgEAAQgVAAgQgDEBBsAJyQgFAEgGADQgvAehAADIgnAaEBCFAIqIhGAmEA+DAH0QgBgEAAgDEA+GAIMQgBgHgBgIQgBgEAAgFIg8g0IhHg+EA+JAJTQgHgQALgRIAVgHIgcgfEA+NAIyQgDgTgEgTEA+JAJTQgOAKgVAIQgWAIgeAGQgCAAgCABIhDhFIBUgcEA+RAKLQgpARgzABQgTAAgOgCIgkAZEA+dAKEQgGAEgGADIAAAnIhOA1IhTgzEA+RAMWIAAAzQAAAAABAAQAUAXATAhQACADACAEEA+VAOkQAXgDAagBEA+pAPDIgUgfEA+OAOlQADgBAEAAEA9NANkIgSgMIgMAJEA+KAOdIgng9EA9tAOpIAdgMEA+RAMWIhOgvEBBsAMWIAAAzEBAWANYIg2gjIgViBEBATAO/IgzhEEBBlAOdIAzgVEBAWANYIgMAJEA/nANeIgHgpEBBlAOdIgng9EBATAO/IBSgiEBAoANkIgSgMEBBsAMWIhOgvEA/lAJwIhDhFIBUgbEA+RAKyIAABkEBBsAKyIAABkEA7QABbIBDg2EA8IAAWQAxgMAugPIg2ghEA8UAKbQgegEgNgMEA87ANYIg2gjEA8zAO4Igug9EA8MAFZICCh8EA9HAHAIh8AwEA66AFCIB7hvEA9lAA1IhYBXEA+jAQNQgdACgRABEA/XAQKIgagnIgUggIhwAkEA9SAQPQgGAAgGgBQgegCgRgBQgMgBgNABEA95AQUQgFAAgDABQgXgBgUgGEA9SAQPIBrgsIBWgkEA7PAPHIAuBDIABABQgMABgOADQgTAFgOgGQgEgCgDgDQgHgHgBgMQAAgLAFgQQAFgPARgFgEA7DAQOQg2ACgKAAQgGAAgFgBIgagoIgagoEA54AQPIA8gZEA4jAQLQgMABgOADQgaAGgOgMQgOgNALghQAFgPARgFgEA54AQPQgogDgUgBQgMgBgNABEBBUAQUIhBhVEBCaAPwIg1hTEA7OAPDIhwAkEA1NAAPQgFAIgDALQgEADgHADQgEACgDADIgDACQgEADgDADIgBACQgEAFAAAEQAAAAABAAIAbAEQALADAFADQASAKACAiIgBAAQgPABgYAJQgaAKgLABQgUAEgMgOQAAABAAABQAAACgBABQgCACgHgBQgWgDgFgBQgOgEgKgOQgGgKgEgRQgBgBgBgCIAAAAIgBgBIAAgKQAAgIgBgFQgCAHAEAYIABAJQABAFABAHIAAACQAAABgBAAIgFgBQgRgDgKgXQgIgQgDgRQAAgFAAgKIADgaQAAgBAAgDIAAAAQAEgeADgNEAz+gAFIgRBQIAKA2EAz2ACGQgCADgHgBQgXgDgEgCQgOgDgKgPQgGgJgEgRQgBgCgBgCEA1jAB2QgPABgXAIQgbAKgLACQgUAEgMgMEA1NAAPIhPgUIgrgLEAyxABxQAAABgCAAIgEAAQgRgDgLgYQgHgQgDgQIAAgBEAysAA7IAnhLEAz+gAFIAcg4EA4YAAMIAqhUEA6RAAvIAnhPEA9ngAFQAJgDAJgDEBAPAANIAxgsEhBMgKgQhAjaB6h+QB5h9DAA7QC5hKBMBUQBLBTAaBkQAeCPhHB2QAFgiABgjQAAg/gcg/QgXhShLgzQhMgzhSCHQiOh0hdB5Qg9BGBZCZQgcAQgwhCQgBgDgCgCQgegdgqAFQguAFgKAuIAAAAQgGAgAMAZQABACACACQAMAVAbANQAHADAHADQAaAJAWABQABADACADIAAAAQAAABABABIABADQACAHACAJQAAACACASQAAAFABAGQACAcgSAUQgQATgDgFQg0gogaiCEg7sgMTQg2gmgeAEQgeADgNAOEhAbgKjQAQgEAOADQARAEAIANEg/egIxQACAAACAAQAjAAAFgcEg73gLqQAmATgBAdQAAAMgEAHQgLAWgkABQggAAgYgOQgfgTAAggQAAghAngEQAegCAgAOgEg43gGGQhPAlg2gHQgOgBgMgCQgxgLgZgmQgNgeAIgZQADgPAKgMEg68gICQg/AIgUAIQgFABgEADIABABIAyBNgEg/TgICQAQAbAgAuQAFAHAFAHQAfArBCArQASAMAWAMQA6AiA+AHQAnAEAogHQADAAAEgBQAsgJAhggQAlglAUhDQAJgfAHgcQAVhZgBg3EhDtACvQDZj/AlglQADgDAEgDQAhgiAXgSQABgBABAAQAXgTAZgQQAagQAaAVQAaAVgQAYQgwBJgrBWQgBADgCADQgPAfgQAnQgHANgLAYQgJAWglB+QgRAkgQgJEg40gMDQggAbAIAcQAEALAFAGQAQATAkgJQAegIAUgUQAZgagIgfQgJgfgmAGQgeAFgbAXgEg5PgMrQARggAbgHQAbgIAWAIEg6WgLYQAhAmAJALQAJAKAJANQAIANgKAKQgLAJggALEg5fgIMQg3AFgmAFEg4PgIQQgDAAgEAAQgGAAgIgBQggADgbACEg4FgI7QALACAEAOQADAMgHAIQgFAFgQACEg4ogGOIgDglIg0hZEg4BgGEQgTgSgUAIQgHAEgIAEEg56gGKQAAgXgTgRQAPgTAaAIIAtA3Eg7UgF2IAegwQATgeAWASEgxWADkQi0kagggqQghgrgVgXQgWgWgYgUQgDgCgDgCQgVgNgZAPQgcARAMAaQAhBGAcBOQAEALAEAKQALAjANAtQAEAOAJAaQAGAXATCCQANAlAQgGEg4rgGzIAchdEgzcAExQAFAGAJAHQAGAEAKAIQALAIAHARQAEAJAFAUQANAgADAJQAHAZABAEQADATgMAEQgWAIgIgmQgLgrgLgEQgCAKAOA6QAHA0gcgIQgNgEgEgQQgBgTgCgJQgIgxgKgBIgBAAQgHAGADAXQAFAiAAAAQgBAFAAALQgBAJgEAFQgDAGgIACQgIADgHgFQgHgFgBgXQABgZgBgHQgDgVgBgLQgBgLgDgBQgCgBgJAEQgHAFgOALQgEACgFAJQgCADgCACQgDAFgBABQgLAJgKgEQgLgFAEgKQADgGAFgHQAHgKABgBQACgFAGgMQACgEACgFQAHgQAHgJQAKgLAFgQQACgDAHgZIAAgBQABgEgJgpEgzsADiQANBKADAFQBTABAzhOEg1PAEXQB4hdCBAqEg7pALpQARi2gKh4QgDgfgFgcQgpgMhtAPQAAAJAAALQABBigQDnEg3RALiQAEi/gVh5QgEgZgGgWQgpgKhsAXQACAZACAlQAFBjAAC8Eg5LAOzQgKALgIANQgGAIgEAIQgMAVgDAcQhLgfhJANIgEgQIgLguQgNAGgMADQALgGAMgIIAhjJEg5oALqIAYC+QADAGACAFEg4HAPIQgjAAgfgXQgBABgBABEg4HAPIQAOgIAQgPIAIjJEg5WARbQAKABAOABQAJAAAIABQC4gDAQgBQAKgBAIAAQC5ALhng9Qhng+hjARIgNg1IgCgJQgXALgWABEhByAEOQgGAGgKAFQgGAEgLAGQgMAHgJAPQgFAJgJATQgRAegEAIQgLAYAAAEQgGASALAGQAUAKAOgkQAOgiAKgHQADgCACgBQAAAKgVA4QgPAzAdgFQAOgCAGgPQAEgTACgIQAPgwAKABIABAAQAGAGgHAXQgIAhAAAAQAAAFgBALQgBAJADAFQADAHAHADQAIAEAHgEQAIgEADgWQADgZACgHQAGgVACgLQADgKADgBQADgBAHAFQAHAGAMANQAEADAEAJQAEAKACACQAKAKALgDQALgCgDgLQgBgGgFgIQgFgLgBgBQgDgHgGgUQgFgQgFgKQgIgNgEgQQgBgEgEgaIAAAAQAAgFAOgnEhBYADCQgOArgGATQgCAEgCAFQAAAAAAABQAAAAgBABQAAAAAAABQgBABAAABQhTgLgohUEg/9AEDQgqgqgugWQhHgihRAOEg+AALmIAAC7QAFASAIALEg8yAPFQgiAIgfgPQgLgFgLgIQgDAEgEAEQgMAQgLASQgSAgADAuQAAAGABAPQAAAOADAFQAEAJAxADQAJAAAHABQC5gDAQgBQAJgBAJAAQAjACAZAAQBpgChTgyQgbgRgbgK");
	this.shape.setTransform(464.925,396.7366);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("Ag1o9QgXgcgfgTQg/gohegDQBUggBWgWAhForQAIgKAIgIQAdgdAjgPAikmPQAPgzANgvQAQhAANg7AhqnEIgDgmQARgmAXgbAGWp7QgSAggLAjQAMAKALALQAGAGAFAIQgDgzgCgzgAFOpVQAXAMAUARADtnSIgxAAIgugeIgVAnIgmgTIiYhPAEoneQgIgTgJgTQgKgTgMgVAFHnyIgfAUAGvkjIAAABQAPCgAZCZQAIAzAJAxAFiA0IAumNIhJiZAE1BFIAtmTIg6iQACrooIgdA4AEXoEIgqAyIA7DiIhBDoIhjjjIA4jnAGQojIhJAxAGboVQASAUACAdAGXr4QAxAEAyAHQg/AxglBBABhCoIBFAPIAhgFAFiA0QARgHAQgIIAslHAE1BFQAXgHAWgKAFiCXIAkgHIgDhrACDBbIg+lhIA0jDACDBbQBaAGBYgcADMHRQAIADAIACQBGAVBBgXQAHgCAIgDAhKHMQAHADAHADQBEAZBCgRQAIgCAJgDABEBRQhBgNhBgfIABBeIACAAABEBRIg2lXIBFjWAg+AlIgbk0AhLKmQhZgbiaA+Qi6heiJCOQCzlwB8kxADmK4QhogShJAwABEBRQAgAHAfADAHwCoQA4EuBaEUQiJh1iNA8");
	this.shape_1.setTransform(74.075,424.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#95B777").s().p("AAAAAIAAAAIABAAIgBAAg");
	this.shape_2.setTransform(869.1,371.3633);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFE6DE").s().p("AAuAjQgIgJAAgNQAAgNAIgJQAIgKALAAQAMAAAIAKQAIAJAAANQAAANgIAJQgIAJgMAAQgLAAgIgJgAAxABQgEAFAAAIQAAAHAEAGQAFAFAGAAQAHAAAFgFQAEgGAAgHQAAgIgEgFQgFgEgHAAQgGAAgFAEgAhUAKQgIgJAAgMQAAgNAIgKQAIgJALAAQAMAAAIAJQAIAKAAANQAAAMgIAJQgIAKgMAAQgLAAgIgKgAhRgXQgFAGAAAHQAAAIAFAEQAFAFAGAAQAGAAAFgFQAFgEAAgIQAAgHgFgGQgFgFgGAAQgGAAgFAFg");
	this.shape_3.setTransform(848.65,331.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E7E2C7").s().p("AhJFsQgpgDglgxQAWABAVgDQAdgEAbgLQAYAMAhALQAgALAnAIIAEAAIAAADIghAKQg6AOguAAIgQAAgABnD3QgegHgOgFIghgNIgJgDQhWgjgZgRQA/gdA1gpQg1Apg/AdQgvAVhGAMIgLgIQgLgIgKgNQgKgNAPgXIA4gaQAvgXAsgZQgsAZgvAXQg2gnglgmQAlAmA2AnIg4AaQg8giAZhFIAAgCIgCgBIAUgJIgLgGIgBADIgTgGIgDgVQgBgKgMgUQgIgPAKgVQAFgLAJgMIgGgCIAFABQALgSAJgSIAOghIABgDQAdATAgARIgQAHQgnAWgBAVIgUgyIAUAyIAaAxIAvBOIBTAUIhTgUIgvhOQAWARAdgCQAcgCAMgTQBEBGBBgcQggAagqAYIgUAMIAUgMQAqgYAggaIABgCQAigbAageQAyAFBDAFIBDgEIAegCQAIgDgBAEQAAAEAKAHQALAGABAmQAAANgBALIgZAAQgmAAgngCQAnACAmAAIAZAAQgCATgHAKQgKAOgfASIhUgGIBUAGIgDACIgBABIgDACIgEACQADADABgFIAHAVQgHAQgfAeQAYAqgTAZQgQAVgQAMIgGAEIhSgOgAAmBUIgQANQAGAFBeAfQAbAKBFAOQhFgOgbgKQAWAAAcg2IiGAFQApghAnglQgnAlgpAhIAAAAgAiuApQgogJgpgMQApAMAoAJgADMAWQAbgjARgpQgRApgbAjQgqgDgsgFIACgCQAggdAdghQgdAhggAdIgCACQAsAFAqADgAi2BtIAAAAgAEABVIAAAAgAEyAYIAAAAgAB2AOIAAAAgADQieQAIgXAAgZQAAgPgDgRQARgCASgEQAEgEAXAPQAXAOgBAUQAAAVgWANQgOAJgZAAQgNAAgPgCgAB0ipQAigjATgjIABAAQAMACANAAIAAAAIABAAIARgBQADARAAAPQAAAZgIAXIhcgLgADDjtQgNAAgMgCIgBAAIAmg3IAWAHQANAFAGAmQgSAEgRACIgRABIgBAAIAAAAgADVjuIAAAAgACpjvIAAAAgACpjvQgngCgZgQQAgggAbgjQA1gCgKAgIgmA3IAAAAgAhClYIAegOQAbgOBEAYQgaAhgdAeQgzgXgTgkg");
	this.shape_4.setTransform(860.1408,337.6295);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E1E7CA").s().p("AFVPbIg3ADIgagnIBWgkIBABVIgIABQghgBgcgNgACMPiIANABIgNgBIgvgDQgMgBgNABIAAgBIgvhDIACAAIgDgEIADAEIgCAAQgQAFgFAPQgEAPAAALIAAABIg9AZIgZgoIBugkIgUgfIAUAfIhuAkIgagoIAaAoIAZAoIg8gEQgMgBgMABIgwhEIAwBEQgNABgNADQgaAGgPgMQgNgNALghQAFgPAQgFQAVgFAmAKIAWgNQAqgTBKgIQAfgDAkgCIAIgkIAIgdIgIgpIA3AjIgNAJIADABQAMACAKAAIABAAIAAAAIACAAIACAAQAMgBAKgDIAnA9IAFAIIgFgIIAzgVIgzAVIgng9QAYgGAXgRQgXARgYAGQgKADgMABIgRgMIg3gjIgViBIBTAzIhTgzIAlgZQgfgEgNgMQgMgNADgVQgbgZARgbIAVgGIgbgfIgFggIB9gwIhHg+IBHA+Ih9AwQgigiAag2QgCgpACgkIA+A3Ig+AWIA+gWIg+g3IAAgGIgIgDIB6hvIhZgLIBZALIh6BvIAPg6IAGgVIgBgBIADgKIABgBIAJgfQgVgOAMg1IA6AHIg6gHQgEgSABgYQABgQAEgSIgHgUIAegHIgeAHIg7AKIAmhPIBJAzIgFAHIAMgDIgHgEIhJgzIgmBPIgPACQgpANgPAaIhPgVIBPAVQgFAJgCAKIgLAGIgIAFIgCACIgIAGIgBACQgDAFgBAEIABAAIAbAEQALADAFADQASAKACAiIAAAAQgQABgXAIQgbAKgLACQgUAEgMgOIgKg2IARhRIAcg2IAqhVIAUAAIgUAAIgqBVIhSgdIBSAdIgcA2IgrgLIhEgRIBEARIgnBMQgCAHAEAYIABAJIACAMIAAACQAAAAAAAAQAAAAAAABQAAAAAAAAQgBAAAAAAIgEgBQgSgDgKgXQgIgQgCgRIAAgPIACgaIAAgEQAEgfADgMIACgEQACgIAFgGQANgPAjgWIAXgOIAYgOQgvALgyAIIAnhQIgnBQIgPACQgpANgPAaIhOgVIAbg4IhSgcIBSAcIgbA4IgsgLIgmBLQgDAHAEAYIABAJIADAMIAAACQAAAAAAAAQAAAAgBABQAAAAAAAAQAAAAgBAAIgEgBQgRgDgLgXQgIgQgCgRIAAgOIACgaIABgEIAAAAQAEgfADgNIBDASIhDgSIABgEQADgIAEgGQAOgPAigWIAXgOIAjgVQAUgLAJgEQALgFAbgBIgrBUIArhUIAiABIASgGIBCAtIhCgtIBSgbIAOAJIAHgPIBPgaIAWgGQArgNAigRQATgJAQgLIAUgOIAEgEQgogYgJggQgKgkAKgPQBGgMAugVQAZARBYAjIAJADIAhANQAOAFAeAHIBSAOIAGgEQAPAOAMAVQAQAaAKAmIAHAaQADAKABAKIAEAHIghAmQgCgTgNgXQgEgIgFgGIABgCIgEgBIgFgFIgCgCQgSgRgYAAIAAAAIgBAAQgLAAgNAEIgBAAIgCABIgEgBIBkhMIhkBMIhHgSIBHASIAEABIACgBIABAAQANgEALAAIABAAIAAAAQAYAAASARIACACIAFAFIAEABIgBACIgDgDIADADQAFAGAEAIQANAXACATIAhgmQAeArgtAeIgWgGQADgGABgHIAAgIIAAgIIAAAIIAAAIIhBgmIBBAmQgBAHgDAGIAWAGIgDAIQAGAQADAPQAIAngDAmIgUATIASADIAAgBIABACIgBgBIABABQBIgEA3AzIgiAlQARAOAPAQIg6A1QgYgrgygcIADgWQAKgXACgQIABgIQAAgGgCgEIgHgRIAHARQACAEAAAGIgBAIQgCAQgKAXIhRgQIBCg+IhCA+IBRAQIgDAWQgBASgEASIAAABIgGAHIgGAGIhMgJIgDAAQgMgDgLAAIgBAAIAAAAIgCAAIgCAAIgfgEIBNhIIhNBIIAfAEIACAAIACAAIAAAAIABAAQALAAAMADIADAAIBMAJIAAAAIAKABQAlAOgZA2IAEAMIACAFIgBgEIABAEIAXA7QgLAEgMACIgEAAIgUABIgQAAIAQAAIAUgBIAEAAQAGAfAEAlIgQAGIASAMQAdBCgXBKIhDgyIBDAyIhFAmIhKhAIBMgYIhEg7Ih8AwIABAHIABAJIADAPIAbAfIgVAHIgGgmIAGAmQgGAKAAAKQAAAHACAGIhJhAIBJBAQgNAKgWAIQgVAIgeAGIgFABIhDhFIBVgcIBEgWIhEAWIhVAcIBDBFIAAAAIgBAAQgSAFgOAAIgBAAIAAAAQgXAAgQgLIAAAAIgBgBIgEgEIAEAEIABABIAAAAQAQALAXAAIAAAAIABAAQAOAAASgFIABAAIAAAAIAFgBQAegGAVgIQAWgIANgKQAEAJAKAKIAAAIQAAAOAHAIIgMAHQgpARg0ABQgSAAgOgCQAOACASAAQA0gBApgRIAAAnIhPA1IBPAvIAAAzIAAAAQAUAXATAhIAEAHQAGAMADAMQgaABgXADQAXgDAagBIASgBIAIgkIAHgdIgHgpIA3AjIgNAJIANgJIARAMIABAAIAVgEIgVAEIgBAAIgRgMIg3gjIgViBIBTAzIBOAvIAAAzIABAAQAUAXATAhIAEAHQAPAdgDAeQgDAhgGAMIg2hTIA2BTIgKAUQgEAIgcAEIgdAEIhAhVIBRgiIAzgVIgzAVIgng9QAYgGAWgRQgWARgYAGIAnA9IhRAiIg0hEIA0BEIhWAkIAaAnIg1ADIgtADIgXAAIgMgBIBrgsIgVggIgUgfIAUAfIhwAkIgZgoIAZAoIAaAoIAMABIAXAAIAtgDIgNADIgdAEIgDgEIADAEIgIABQgWgBgVgGgABQOgIAWgNIgWANIgGgCIgBAAIAAAAQgUgEgOgBIgBAAIAAAAQgIAAgHACQAHgCAIAAIAAAAIABAAQAOABAUAEIAAAAIABAAIAGACIAAAAgABmOTIATgHQAZgJAhgGQghAGgZAJIgug9IAuA9IgTAHgACzN9IAigEIAGgBIgGABIgiAEIAdgMIgdAMgAFqM4IACAAIACAAIgCAAIgCAAIAAAAIgBAAQgKAAgMgCIgDgBQgQgDgRgIIgCAIIACgIQARAIAQADIADABQAMACAKAAIABAAIAAAAgAB1M1QgQgDgRgIIgBAIIABgIQARAIAQADgADJHIIg7g0gADIHBQgUgUAAgaQAAgTAMgXQgMAXAAATQAAAaAUAUgAFEGRIgcgagADcFjIBKAZIACgFIgCAFIhKgZIAEgGIggAMIgCgrIAAgLIAagCQAZgDAZgFIgZAfIAZgfQgZAFgZADIgaACIgNABIANAKIACArIAggMIgEAGgAFJFHQgYAUgJAcQAJgcAYgUIAbgZgAGzFmIhPg4gADgFdIARgVIgZgXIAZAXgACnE0IAFAAIAFAAIgFAAIgFAAIAAAAIgBAAQgjAAgjgFIgEgBIgJgBICCh8IiCB8IAJABIAEABQAjAFAjAAIABAAIAAAAgAFkEuIACgBIArgQIgWgEIA9hCIg9BCIAWAEIgrAQIAVgUIgVAUgABTEtQglgHglgNQAlANAlAHgAEKEpIBZhkgAG4DXIgBgBgAAWDHIADgMgAFjDFIAEgEIA2g8Ig2A8IgBAAIABAAIgEAEIADgEIiRgQIhagKIBaAKICRAQIgDAEgAC9BsIBWAJIhWgJIBWhOIBDg8IhkgRIBAgzIhAAzIgzgIQAegLAcgMIAAAAIAFgCIgFACIAFgCIgFACIAAAAIA0hMIA1AmQgRAHgXAFIgNACIgcAOIgGACIgJAEIgCABIgCABIAAAAIAAAAIACgBIACgBIAJgEIAGgCIAcgOIANgCIgIAGIAIgGQAXgFARgHIg1gmIhNg2IgLgIIALAIIgzA+IAzg+IBNA2Ig0BMQgcAMgeALIAzAIIBkARIhDA8IhogVIhRgPIBRAPIBoAVIhWBOgAC9BsIhqgMIBYhXIhYBXgAISBHQgngggugRQAuARAnAggAAWAvIBEg1gAAygOIAoAIIgogIIARgEIgRAEIAAAAgABPgVQAxgMAtgQIASgGIgSAGIg1ghIA1AhQgtAQgxAMgAFWgeIAxgtIAqgmIgqAmIhVgXIBVAXgAgBhMIhBgtIBRgbIAJAGIAFADIgFgDIAAAAIgCgIIAOgEIgHAPIBbA5IA1hAIg6giIAWgGQApgMAggQIh0ghIB0AhQggAQgpAMIgWAGIgwAQIAwgQIA6AiIg1BAIhbg5IAHgPIAfgKIgzgPIADASIgGACIgJAEIgCABIgGADIAUgeIgUAeQgkAQgnANIgUAGIAPABIASgGgAi6heIgKAGIAKgGIAEgDIgEADgAi0hiIgCABIADgBIgBAAIhKgzgAichuIgXAMIAXgMQAKgFAbgBQgbABgKAFgAFih0QAogQALgaQgLAagoAQgAiFibIA2AhIg2ghIA1hBIAzg9IgKgIIAKAIIgzA9Ig6ghIA6AhIg1BBIhbg5IBbA5gAAQi1IAAACIAAgCIgBgJIBPg5IhGgVQgIgJgDgJQgEgIAAgIQAAgLAHgKQgHAKAAALQAAAIAEAIQADAJAIAJIgGAVIgvgiIAvAiQgEAUAAAUIABARIABAJgAFYjRIAhgqgAFWjRIACAAIgCAAIhHgpQASgLAQgEQgQAEgSALQgLAGgLAIQgQALgUAJIgDACIADgCQAUgJAQgLQALgIALgGgAGCj1IA0ANIg0gNIApghIgpAhgAAelCQAmAxAoADQA0ADBGgRIAhgKIACAAIAGgCIACgBIAAAAIgFAAIgGAAIgDAAQgogIgggLQghgLgYgMQBJgcAnggQgnAghJAcQgbALgeAEQgVADgWgBIgKgFIAKAFgAEykoQA+AAAAhLIAAgCIAAACQAABLg+AAIgBAAIAAAAIgFAAIgCAAIgZgBIAZABIACAAIAFAAIAAAAIABAAgAAKPiIgIgFQgGgHAAgMIAAgBQAAgLAEgPQAFgPAQgFIAvBDIAAABQgMABgNADQgJADgHAAQgJAAgIgEgAhBPjIA9gZQAAAMAGAHIAIAFIg/ACIgMgBgACZPjIgagoIBwgkIAVAgIhrAsIAAAAgABEPfgAiVPfgAgEPKIAAAAgAHhPEgAB/O7gAhaO7gAEEO3gACzN9gACOM4QgKAAgMgCIgDgBIANgJIARAMIgCAAIgCAAIAAAAIgBAAgACTM4gAB1M1IAAAAgAGEM0gACCMsgAEmMJgABLMJgAFkK7IBOg1IAABkgACJK7IBPg1IAABkgAFkK7IhTgzIgFgdQgdgEgLgPQgHgIAAgOIAAgIQgKgKgEgJQgCgGAAgHQAAgKAGgKIAVgHIgbgfIgDgPIgBgJIgBgHIB8gwIBEA7IhMAYIhUAbIBUgbIBKBAQgWAPgpALIgcAGIAcgGQApgLAWgPIBFgmIAAAzQgMAMgNAJIgLAHQgvAeg/ADIgHAAQgWAAgQgDQAQADAWAAIAHAAIgoAaIAogaQA/gDAvgeIALgHIAABAIhOA1gAELJJQAMAAAOgDIADgBIAAAAIADgBIhDhFIBDBFIgDABIAAAAIgDABQgOADgMAAIgBAAIgBAAIgBAAIgBAAIgKgBQgTgCgNgMQANAMATACIAKABIABAAIABAAIABAAIABAAgAERKIgAA2KIIgHgpQANAMAfAEIglAZgADYKGgAAvJfIAAAAgAGyJGgADPIngADTIGIAAAAgAHLH+IAAAAgAGIHMgADIHBIAAAAgACxE0IANgBIAAALgAAVDGIABABIgGAVIAFgWgAAWDHgAFjDFgAjNCkIgbgEQgPgEgKgOQgGgKgEgQIgBgDIgBgBIAAAAIAAgEIgBgHQAAgIgBgFIAnhMIArALIgRBRIAKA2IAAACQAAABAAAAQAAABAAAAQAAABAAAAQgBAAAAABIgDABIgFgBgAnCBVIAAACQAAAAAAABQAAABAAAAQAAAAAAABQAAAAgBAAQgCACgGgBIgbgEQgPgEgKgOQgFgKgEgRIgCgDIgBAAIAAgBIgBgKQABgIgBgFIAmhLIAsALIgSBQIAKA2IgKg2IAShQIBOAVQgFAIgCALIgLAGIgIAEIgCACIgIAGIgBACQgDAFgBAEIABAAIAbAEQALADAGADQASAKABAiIAAAAQgQABgXAIQgaAKgMACIgIABQgOAAgKgLgAi9AXgABDgSgABIgZIAHAEIgMADgABIgZgAihgfgAm6gxgAm6gxgACtgxgAAdiLgAAWiWIgDgLIgDgSIAzAPIgfAKIgOAEIAAAAgAATihIAAAAgAGZirgAAPi+IAAAAgAAOjPQAAgUAEgUIAGgVIBGAVIhPA5IgBgRgADSjWgAEtkKgAAYkMIAAAAgAgdkZgAEQkpIABAAIAAAAIgBAAgAEPkpIgDAAIAFAAIgBAAgAEMkpgAExn1QhegfgHgFIAQgNICHgFQgcA2gWAAIAAAAgAD2q3Qg2gwgygBQgygBgXAZQgbg8gzAJQgfgRgegTQgbhHBTgbQA3AiBAAYQA3AUA8AMQg8gMg3gUQAsgiAlgnQglAngsAiQhAgYg3giQAHgJAGgaQAGgaAegKQAfgLAyAIQATAkAzAXQAegeAZghIABAAQAggbAfAQQAfAPADAJQADAIAFADQgbAjggAgQgfAoglAlQAlglAfgoQAZAQAnACQgUAjghAjIBbALQAvAGAUgNQAhAkgLAeQgLAdgIAOIgeACIhCAEQhEgFgygFgAErskQgugFghgGQAhAGAuAFgABptPIAAAAg");
	this.shape_5.setTransform(841.8625,401.1174);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FEFEFE").s().p("AhPEvIg/lhIA1jCIAUgnIAuAdIg4DnIBiDiIBBjnIg7jiIAqgxIARAlIA7CQIguGTQhHAXhIAAIghgBg");
	this.shape_6.setTransform(95.25,403.0612);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#A80000").s().p("AiKE6Ig2lXIBFjWIAmATIg0DDIA+FhQgfgDgggHgACThlIg6iQIAfgVIBJCaIguGNQgWAKgXAHgAhKgCIA4jnIgugdIAdg5QAmAEAogHIAHgBIAWApIgqAxIgwAAIAwAAIA7DiIhBDng");
	this.shape_7.setTransform(94.775,401);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CC0000").s().p("Ag1ArQgOgBgMgCIACgLIAfgvQASgeAWASQASARAAAWQAAgWgSgRQAOgTAaAIIAuA2QhEAfgwAAIgRgBg");
	this.shape_8.setTransform(93,356.305);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("Eg+LADSIAEgCQABAKgWA4QgOAyAdgEQANgCAGgPIAHgcQAPgwAJABIABAAQAGAGgGAYIgIAhIgCAPQAAAJACAGQADAHAIADQAHADAHgDQAIgFAEgWQADgZACgHIAIgfQADgLACgBQADgBAIAGQAHAFAMAOQAEACADAJIAHANQAJAKALgDQALgDgCgKQgCgHgEgIIgGgMQgDgGgGgVQgFgQgGgKQgIgMgDgRIgFgdQAPAIASgjQAkh+AJgVIASgmQARgnAPgeIADgHQArhWAwhJQAGgKAAgIQAAgPgQgMIgBgBQgPgLgOAAIAAAAIAAAAQgLAAgKAGIgBABIgBAAQgZAPgXATIgDgmQARglAXgcQgXAcgRAlIADAmIgCACQgWARgiAiQAPgyANgwQAQg/ANg7Qg/gphegDQBUggBWgWIAKAOQAfArBBArQATANAVAMQA7AhA9AHIgdA5IgVAnIgmgUIiZhPIAQgSQAdgdAkgPQgkAPgdAdIgQASICZBPIhFDWIA2FYQhBgOhCgfIABBeIACAAQAABigPDnIAOAGIAAC7QAFATAIALQgLgGgKgIIgHAJQhZgbiaA+Qi6hdiJCNQCzlwB8kxgEg53ACfIgbkzgEg5ugHDQgXgbgfgTQAfATAXAbgEgzMAMrIgCgIQgYALgWAAQAOgIAQgOIAJjJIAPgGQAEi/gUh5IAkgHIgDhrIAslGIgsFGIghAPIAumNIhJiZIBJgwIhJAwIgfAUIgRglIgWgoQAtgKAggfQAlglAUhEIAQg6QAxAEAyAGQg/AyglBAQgSAggLAjQAMAKALAMIALANQASAVACAcIAHAFQAXATAWAXQAWAWAgArQAgAqC0EaQiBgph3BdQgUiCgGgWIgMgoQgNgugMgjIgHgVQgchPghhFQgEgIAAgHQAAgRAUgMIAAAAIABAAIABgBIAAAAQAMgHALAAIAAAAIAAAAQAJAAAJAFIABAAIAAABIAAAAIABAAIAAAAIAAAAIgBAAIAAAAIAAgBIgBAAQgJgFgJAAIAAAAIAAAAQgLAAgMAHIAAAAIgBABIgBAAIAAAAQgUAMAAARQAAAHAEAIQAhBFAcBPIAAABQAPCgAZCZIARBkIgJAQIgIAMQgFAHgCAGQgEAKAKAEQALAEAKgIIAFgGQA4EtBaEUQiJh1iNA8gEgy/gG+QgUgQgXgMQAXAMAUAQgEg4OAMjQgMAFgMADIAWgNIAijJIARgGQAQi2gKh3IBFAQIAhgGQAEBkABC7IAQAFIAYC+IAFALQgKAMgJANQhogRhJAvgEg9JAApQhHghhRAOQDYkAAmglIAGgGQAigiAWgRIACgCQAXgTAZgPIABAAIABgBQAKgGALAAIAAAAIAAAAQAOAAAPALIABABQAQAMAAAPQAAAIgGAKQgwBJgrBWIgDAHQgPAegRAnIgSAmQgJAVgkB+QgqgrgugWgEg6jgFKgEgydgGbIAAAAgEgyogGoQgLgMgMgKQALgjASggIAFBmIgLgNgEg5+gGxgEg4UgI1QgNgfAHgZQAEgOAKgNIAAABIAyBOIAqhjQAmgFA2gEIA0BYIAEAmIgPAHIgug3QgZgIgQATQgWgRgSAdIgeAwIgCALQgxgKgZgmgEA/4gMUQgLAUgdACQgcACgWgRIgbgyQACgUAngWIAPgIQA0gJAbA8QAXgYAyABQAyAAA2AwQgZAfgiAbIgBABQgTAJgUAAQgvAAgxgzgEBA3gMzQgIAJAAAOQAAANAIAJQAIAJALAAQAMAAAIgJQAIgJAAgNQAAgOgIgJQgIgJgMAAQgLAAgIAJgEA+0gNMQgIAKAAANQAAANAIAJQAHAKAMAAQAMAAAIgKQAIgJAAgNQAAgNgIgKQgIgJgMAAQgMAAgHAJg");
	this.shape_9.setTransform(438.175,412.0663);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFF99").s().p("AgDACQADgCAEgCIgHAFg");
	this.shape_10.setTransform(78.875,347.05);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#EAE42A").s().p("AipA6QgfgTAAggQAAggAngEQAegCAgAOQAmASgBAdQAAAMgEAHQgLAWgkABQggAAgYgOgAh6ASQgFABgCAFQgDAEABAGQACAEAEADQAEADAGgBQAFgCACgEQADgFgCgFQgBgFgEgDQgDgBgDAAIgEAAgABQAdQgFgGgEgLQgIgbAggbQAbgXAegFQAmgGAJAfQAIAfgZAZQgUAUgeAIQgMADgJAAQgUAAgLgNgAB1gKQgDADAAAGQAAAEADAEQAEADAFAAQAGAAADgDQAEgEAAgEQAAgGgEgDQgDgEgGAAQgFAAgEAEg");
	this.shape_11.setTransform(91.7313,323.802);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#E5CCB5").s().p("AGbLlQgHgFgBgXQAAgZgBgHIgDggQgCgLgCgCQgDgBgIAFQgIAEgNAMQgFACgFAIIgDAGIgFAGQgKAIgLgEQgKgEAEgKQACgGAFgHIAIgMIAJgQIAEgJQAGgQAHgJQAKgLAFgQQACgDAIgaIAAAAQABgFgJgoIBOgmQAMBJAEAFQAEAHAKAHIAQALQAKAJAHAQQAEAKAFATIAQApIAIAeQADATgLAEQgWAHgJglQgKgsgMgEQgCAKAOA7QAIAzgcgIQgOgDgDgQIgDgcQgIgygKAAIgBAAQgHAFADAYIAEAiIAAAPQgBAJgEAFQgEAHgIACIgFABQgFAAgEgDgAmwLIQgIgDgDgHQgCgGAAgJIACgPIAIghQAGgYgGgGIgBAAQgJgBgPAwIgHAcQgGAPgNACQgdAEAOgyQAWg4gBgKIgEACQgLAIgNAiQgOAkgVgLQgKgFAFgTQABgDALgZIAVgmQAIgTAGgIQAIgQAMgHIARgJQALgGAFgGIABgBIABgCIAAgBIABAAIADgJIAUg+IBJAvQgPAoABAEIAAABIAFAdQADARAIAMQAGAKAFAQQAGAVADAGIAGAMQAEAIACAHQACAKgLADQgLADgJgKIgHgNQgDgJgEgCQgMgOgHgFQgIgGgDABQgCABgDALIgIAfQgCAHgDAZQgEAWgIAFQgDABgEAAQgEAAgDgBgAAZgxQg8gHg7ghQgVgMgTgNQhBgrgfgrIgKgOQghgtgQgbIgCgVIgEgQIAAgKQAjAAAFgcQgFAcgjAAIgFAAQgWgBgZgKIgOgFQgbgNgNgWIgCgEQgNgYAHggIAAgBQAJgtAvgGQAqgFAdAdIAEAFQAwBCAbgPQhZiZA9hHQBeh4CMBzQBSiHBMA0QBMAzAXBSQAcA/gBA/QAAAjgGAhQACA4gWBZIgQA6QgUBEglAlQggAfgtAKIgHABQgZAEgYAAQgPAAgPgCgABSkoQg2AEglAFQg/AIgVAIQgFACgDACQgKANgEAOQgHAZANAfQAZAmAxAKQAMADANABQA2AGBPglIAPgHIgEgmIAchdQAQgBAGgGQAEgFAAgHIgBgIQgEgNgKgDQAKADAEANIABAIQAAAHgEAFQgGAGgQABIgGAAIgPAAIg7AFgACwigIAAgBIgBAAIgBgBIAAAAQgMgLgMAAIAAAAIAAAAQgFAAgGACIgBAAIAAABIAAgBIABAAQAGgCAFAAIAAAAIAAAAQAMAAAMALIAAAAIABABIABAAIAAABgABVmWQgLAJgfALQAfgLALgJQAGgFAAgGQAAgGgEgFQgJgNgJgLIgpgwIApAwQAJALAJANQAEAFAAAGQAAAGgGAFgAiDoSQgmAEAAAhQAAAfAfATQAYAOAfAAQAlAAALgXQADgHABgMQAAgdglgSQgcgNgaAAIgJABgAlKnBQAQAEAJANQgJgNgQgEIgDAAIgKgBIAAAAIgBAAIgNABIgBAAIgDABIADgBIABAAIANgBIABAAIAAAAIAKABIADAAgAC3o8QgfAGgbAWQgfAbAIAcQADAMAGAGQAQATAjgJQAfgIATgUQAagbgJgeQgHgbgcAAIgLABgAg5ovIgIgFIgDgCIAAgBQgmgZgYgCIgBAAIgEAAIgBAAIAAAAIgFAAIAAAAQgeAEgOANQAOgNAegEIAAAAIAFAAIAAAAIABAAIAEAAIABAAQAYACAmAZIAAABIADACIAIAFIAAAAgACPpvQgcAIgRAgQARggAcgIQAbgIAWAIQgLgEgNAAQgMAAgNAEg");
	this.shape_12.setTransform(88.6865,373.9836);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("EA8TAClIAAgEIAFAAIAEABIAAAAIgHADgEg/FgBOIAIgFQAVgIA/gIIgpBjgEg8MgBsIA6gFIAPAAIAHAAIgdBdgEA+7gBVIAEgBIABgBIADAEIAAABQACAEAAAFQAAAFgCAEgEA+4gBSIADgDQAAABAAABQAAAAAAABQgBAAAAABQAAAAgBAAIgBgBgEA/DgBTIAAgGIAAAHIAAgBgEA2kgCgIAAgEIATAGIgIANQgJgBgCgOg");
	this.shape_13.setTransform(482.25,355.175);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("Eg1rARdIgZgCQA7gBAAgRQAAgMglgWQgbgRgagKQAaAKAbARQAlAWAAAMQAAARg7ABQgZAAgjgCIgSABIjJAEIgQgBQgxgDgDgJQgEgFAAgOIgBgVQgDguATggQAKgSAMgQIAHgIQALAIALAFIABAAIABABQATAIAUAAIABAAIAAAAQAMAAAMgCQAMgDAMgGIALAuIAEAQQBJgNBMAfQACgcAMgVIAKgQQAJgNAJgLIgEgLIgZi+IAGABIAAAAQAfAIAeABIAAAAIAAAAQAjgBAhgLQghALgjABIAAAAIAAAAQgegBgfgIIAAAAIgGgBIgQgFQAAi8gEhjIgFg+IACgBIAAAAQBJgPAqAAIACAAIAAAAQAPAAALACIACAAIAAAAIAAAAIABAAIABABQAGAWAEAZQgEgZgGgWIgBgBIgBAAIAAAAIAAAAIgCAAQgLgCgPAAIAAAAIgCAAQgqAAhJAPIAAAAIgCABIAFA+IgiAFIhEgQQgDgfgEgcIgDAAQgSgFgeAAIgBAAIAAAAQgmAAg3AHIgEAAIgCABIAAAUIAAgUIACgBIAEAAQA3gHAmAAIAAAAIABAAQAeAAASAFIADAAQAEAcADAfQAKB4gQC2IgSAFIgBAAIgCABIAAAAIgBAAQgYAGgYAAIgBAAIAAAAQglAAglgNIgEgBIgBgBIgCAAIgPgGQAQjngBhiIgBgBIgBhdQBCAfBAANQAhAHAfACQBaAHBXgcQAYgHAWgKIAhgPIADBrIglAGQAVB5gEC/IgQAGIgIDJQgQAPgOAIIgBAAIgBAAQgfgBgdgTIgBgBIgDgCIgCACIACgCIADACIABABQAdATAfABIABAAIABAAQAWgBAXgLIACAJIAOA1QBigRBnA+QBnA9i5gLIgSABIjIAEIgQgBgEg54APHQgUAAgTgIIgBgBIgBAAQgIgLgFgSIAAi7IACAAIABABIAEABQAlANAlAAIAAAAIABAAQAYAAAYgGIABAAIAAAAIACgBIABAAIghDJIgWAOQgMACgMAAIAAAAIgBAAgEgx9AEXQB4hdCBAqQgzBOhTgBQgDgFgNhKIhNAmQAIApAAAEIAAABIgFAAQgOAAgLgfgEg9LAEeIAAAAQgBgFAOgnIhIgwIgUA+IgEAJIAAABIgBABIAAABIgBACQhTgLgnhUQBRgOBGAiQAvAWApAqQgOAdgMAAQgEAAgCgCgEg8jgG5Qg0gogaiCQANAVAbANIANAGQAaAJAWABIADAGIAAAAIABACIABADIAEAQIACAUIABALQACAcgSAUQgNAPgEAAIgCgBgEBABgJ0QgFgGAAgIQAAgHAFgFQAEgGAGAAQAHAAAFAGQAEAFABAHQgBAIgEAGQgFAFgHAAQgGAAgEgFgEgzAgK5QAAg/gbg/QgYhShLgzQhMgzhSCHQiOh0hdB5Qg9BGBZCZQgbAQgxhCIgDgFQgdgdgqAFQgvAFgKAuIAAAAQhAjaB6h+QB5h9DBA7QC5hKBLBUQBLBTAbBkQAdCPhHB2QAFgiABgjgEA99gKNQgEgFAAgIQAAgIAEgFQAFgFAHAAQAGAAAFAFQAEAFAAAIQAAAIgEAFQgFAFgGAAQgHAAgFgFgEg4/gKvQgEgDgBgEQgCgGADgEQACgFAGgBQAEgBAFACQAEADABAFQACAFgDAFQgCAEgFACIgDAAQgEAAgDgCgEg1MgLRQgDgEAAgFQAAgGADgDQAFgEAEAAQAGAAADAEQAEADAAAGQAAAFgEAEQgDADgGAAQgEAAgFgDg");
	this.shape_14.setTransform(443.9,396.7366);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_8
	this.instance = new lib.shadow();
	this.instance.setTransform(861.35,503.3,1.4584,0.5886,0,0,180,55.3,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_5
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape_15.setTransform(475.85,71.825);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_16.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_16},{t:this.shape_15}]}).wait(1));

	// Layer_4
	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_17.setTransform(474.725,146.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_17).wait(1));

	// Layer_2
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(475.4,112,1,1,0,0,0,475.4,112);

	this.instance_2 = new lib.mn9();
	this.instance_2.setTransform(471,262.1,1,1,0,0,0,471,263.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Layer_6
	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape_18.setTransform(475.85,71.825);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_19.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_19},{t:this.shape_18}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(0,-1.2,942,537.1), null);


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


(lib.nurse3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2.5,1,1).p("ACQEEQAZALAMgVQALgVgDgUQgEgUgSgPQgRgQgrgHQA4g3ACgEQAHgNABgCQgDgDgGgDQgLgFgYADQgWACgdAVQgfAUgDABQgGAAgFgDQgFgBgZg2AhWBqQhDhQgWhYQgchpAchgQA6hpBRBWQAQCRgUAyIArCOABoDaQATAIANAVQAGAJACAFQACADAAABQACAKgBAUIgPACQgdAEgYgiQgBgCAAAAQAHANACATQACATgHAEQgEADgFgBQgnAEgdhGQgXhOhEhIQA2AWAjhJ");
	this.shape.setTransform(40.6533,32.1905);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0099FF").s().p("AAGDTQhBhQgWhZQgdhoAdhgQA6hpBQBWQAPCRgUAxIAsCPQgbA5gnAAQgLAAgNgGg");
	this.shape_1.setTransform(31.3125,21.6547);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E5CCB5").s().p("AAWCFQgmAFgdhHQgYhMhEhIQA2AWAkhKQAZA2AFACQAFADAGgBQADAAAegVQAdgUAWgDQAYgDALAFIAJAGIgIAQQgCAEg4A3QArAHARAPQASAPAEAUQADAUgLAVQgMAUgZgKIAAAAIgIgOQgNgUgTgJQATAJANAUIAIAOIACAFQACAKgBATIgPADQgdADgYgiIgBgBQAHANACASQACATgHAFQgDACgDAAIgDgBg");
	this.shape_2.setTransform(45.7908,51.0143);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.instance = new lib.nurse4();
	this.instance.setTransform(53.05,40.9,1,1,-10.4691,0,0,51,16);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nurse3, new cjs.Rectangle(-19,-1.2,126.5,71.60000000000001), null);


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
	this.info = new cjs.Text("11:30am", "15px 'Arial'");
	this.info.name = "info";
	this.info.lineHeight = 17;
	this.info.lineWidth = 100;
	this.info.parent = this;
	this.info.setTransform(21.45,2);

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

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-5.6,-4.3,134.79999999999998,29), null);


(lib.carrace_41 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.carrace_42();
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

}).prototype = getMCSymbolPrototype(lib.carrace_41, new cjs.Rectangle(0,27.5,472.3,98.9), null);


(lib.carrace_37 = function(mode,startPosition,loop,reversed) {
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
	this.cross = new lib.carrace_38();
	this.cross.name = "cross";
	this.cross.setTransform(235,3);

	this.timeline.addTween(cjs.Tween.get(this.cross).wait(1));

	// Layer_6
	this.tick = new lib.carrace_39();
	this.tick.name = "tick";
	this.tick.setTransform(235,5);

	this.timeline.addTween(cjs.Tween.get(this.tick).wait(1));

	// Layer_1
	this.tickLock = new lib.carrace_40();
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

}).prototype = getMCSymbolPrototype(lib.carrace_37, new cjs.Rectangle(0,-4.2,259.2,30.4), null);


(lib.carrace_36 = function(mode,startPosition,loop,reversed) {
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
	this.tickcross = new lib.carrace_37();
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

}).prototype = getMCSymbolPrototype(lib.carrace_36, new cjs.Rectangle(0,-1.7,268.1,48.6), null);


(lib.carrace_31 = function(mode,startPosition,loop,reversed) {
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
	this.btn = new lib.carrace_10();
	this.btn.name = "btn";
	this.btn.setTransform(15.45,-28.3,1,3.1773,0,0,0,0,0.4);
	new cjs.ButtonHelper(this.btn, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn).to({_off:true},1).wait(1));

	// Layer_2
	this.empty1000 = new lib.carrace_32();
	this.empty1000.name = "empty1000";
	this.empty1000.setTransform(12.1,-14.35);

	this.timeline.addTween(cjs.Tween.get(this.empty1000).to({_off:true},1).wait(1));

	// box
	this.instance = new lib.carrace_33();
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
	this.shape_1.graphics.f().s("#000000").ss(4,1,1).p("AFqjTIgQAAIALgBQADAAACABQABAAAAAAQBRAEA6A5IAAAAQA+A/AABXQAABYg+A+Qg4A4hMAGAE6DUIA4AAQgDAAgEAAQgCABgDAAIgsgBIpyAAIg4AAQACAAAEAAQACABADAAIAtgBAlpjTQgBAAAAAAQhQAEg7A5IAAAAQg+A/AABXQAABYA+A+QA4A4BNAGAlpjTIAQAAIgLgBQgCAAgDABgAlZjTIKzAA");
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


(lib.carrace_25 = function(mode,startPosition,loop,reversed) {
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
	this.bubble = new lib.carrace_26();
	this.bubble.name = "bubble";
	this.bubble.setTransform(50,33.5,1,1,0,0,0,50,33.5);

	this.timeline.addTween(cjs.Tween.get(this.bubble).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_25, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.carrace_23 = function(mode,startPosition,loop,reversed) {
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
	this.circle = new lib.carrace_24();
	this.circle.name = "circle";
	this.circle.setTransform(25.1,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.circle).wait(1));

	// Layer_3
	this.bigShow = new lib.carrace_25();
	this.bigShow.name = "bigShow";
	this.bigShow.setTransform(25,-36.85,1,1,0,0,0,50,33.5);
	this.bigShow.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.bigShow).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_23, new cjs.Rectangle(-27,-72.3,104,122.3), null);


(lib.carrace_21 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.carrace_22();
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

}).prototype = getMCSymbolPrototype(lib.carrace_21, new cjs.Rectangle(-6.7,1.2,396.4,37.5), null);


(lib.carrace_20 = function(mode,startPosition,loop,reversed) {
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
	this.premium1 = new lib.carrace_21();
	this.premium1.name = "premium1";
	this.premium1.setTransform(475.45,500.95,1,1,0,0,0,191.2,22.2);

	this.timeline.addTween(cjs.Tween.get(this.premium1).wait(3));

	// slider_point
	this.thumb = new lib.carrace_23();
	this.thumb.name = "thumb";
	this.thumb.setTransform(251.45,343.6);

	this.timeline.addTween(cjs.Tween.get(this.thumb).to({_off:true},1).wait(2));

	// tabButtons
	this.tab1 = new lib.carrace_10();
	this.tab1.name = "tab1";
	this.tab1.setTransform(480.75,303.35,0.8738,0.3825,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.tab1, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.tab0 = new lib.carrace_10();
	this.tab0.name = "tab0";
	this.tab0.setTransform(280.4,303.35,0.8929,0.3825,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.tab0, 0, 1, 2, false, new lib.carrace_10(), 3);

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
	this.btn_new = new lib.carrace_10();
	this.btn_new.name = "btn_new";
	this.btn_new.setTransform(513.75,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_new, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.btn_update = new lib.carrace_10();
	this.btn_update.name = "btn_update";
	this.btn_update.setTransform(361.05,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_update, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.btn_delete = new lib.carrace_10();
	this.btn_delete.name = "btn_delete";
	this.btn_delete.setTransform(284.75,479.85,0.3473,0.5103,0,0,0,0,-0.2);
	new cjs.ButtonHelper(this.btn_delete, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_delete},{t:this.btn_update},{t:this.btn_new}]}).wait(3));

	// buttons
	this.btn_editList = new lib.carrace_10();
	this.btn_editList.name = "btn_editList";
	this.btn_editList.setTransform(254.05,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_editList, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.btn_done = new lib.carrace_10();
	this.btn_done.name = "btn_done";
	this.btn_done.setTransform(252,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_done, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_editList}]},1).to({state:[{t:this.btn_done}]},1).wait(1));

	// clear_list_button
	this.btn_clearList = new lib.carrace_10();
	this.btn_clearList.name = "btn_clearList";
	this.btn_clearList.setTransform(541.6,17.3,0.5714,0.394,0,0,0,0,-0.1);
	this.btn_clearList._off = true;
	new cjs.ButtonHelper(this.btn_clearList, 0, 1, 2, false, new lib.carrace_10(), 3);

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
	this.mc_delete = new lib.carrace_29();
	this.mc_delete.name = "mc_delete";
	this.mc_delete.setTransform(317,497.05,1,1,0,0,0,38.2,18.7);

	this.mc_save = new lib.carrace_28();
	this.mc_save.name = "mc_save";
	this.mc_save.setTransform(600.25,498.35,1,1,0,0,0,76.4,18.7);

	this.mc_update = new lib.carrace_27();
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
	this.instance = new lib.carrace_30();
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
	this.premiumOver = new lib.carrace_31();
	this.premiumOver.name = "premiumOver";
	this.premiumOver.setTransform(829.7,365.85,1,1,0,0,0,131.8,50.1);

	this.timeline.addTween(cjs.Tween.get(this.premiumOver).wait(3));

	// edit_list
	this.dragBarCover = new lib.carrace_34();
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
	this.premium0 = new lib.carrace_35();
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
	this.ownLogoPromo = new lib.carrace_36();
	this.ownLogoPromo.name = "ownLogoPromo";
	this.ownLogoPromo.setTransform(474.9,433.6,1,1,0,0,0,134,18.6);
	this.ownLogoPromo.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.ownLogoPromo).to({_off:true},2).wait(1));

	// tickcross
	this.tickcross = new lib.carrace_37();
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
	this.bg = new lib.carrace_41();
	this.bg.name = "bg";
	this.bg.setTransform(477.05,356.7,1,1,0,0,0,236.2,50);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(3));

	// bg
	this.listCover = new lib.carrace_12();
	this.listCover.name = "listCover";
	this.listCover.setTransform(470.6,264.8,1,1,0,0,0,475.6,270.8);
	this.listCover._off = true;
	new cjs.ButtonHelper(this.listCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.listCover).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-6,951.2,541.5);


(lib.carrace_14 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.carrace_15();
	this.instance.setTransform(347.7,18.5,1,1,0,0,0,367.7,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.resizable = new lib.carrace_16();
	this.resizable.name = "resizable";
	this.resizable.setTransform(-1.45,18.8,0.05,1,0,0,0,-1,21.4);

	this.timeline.addTween(cjs.Tween.get(this.resizable).wait(1));

	// Layer_3
	this.instance_1 = new lib.carrace_17();
	this.instance_1.setTransform(348.55,18.8,1,1,0,0,0,350,21.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_14, new cjs.Rectangle(-20,-20,735.4,76.9), null);


(lib.carrace_13 = function(mode,startPosition,loop,reversed) {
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
	this.bar = new lib.carrace_14();
	this.bar.name = "bar";
	this.bar.setTransform(459.65,260.85,1,1,0,0,0,347.7,18.4);

	this.timeline.addTween(cjs.Tween.get(this.bar).wait(1));

	// bg
	this.instance = new lib.carrace_18();
	this.instance.setTransform(471,265,1,1,0,0,0,471,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_13, new cjs.Rectangle(-4,-4,951,540), null);


(lib.carrace_5 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.carrace_6();
	this.instance.setTransform(14.25,12.1,1,1,0,0,0,10.7,7.9);

	this.instance_1 = new lib.carrace_7();
	this.instance_1.setTransform(35.65,12.05,1,1,0,0,0,10.7,8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// Layer_2
	this.instance_2 = new lib.carrace_8();
	this.instance_2.setTransform(38.2,12.2,1,1,0,0,0,10.5,10.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:13},1).wait(1));

	// Layer_3
	this.instance_3 = new lib.carrace_9();
	this.instance_3.setTransform(25.1,12.2,1,1,0,0,0,25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-74.4,-1.1,124.60000000000001,26.3);


(lib.carrace_2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.carrace_3();
	this.instance.setTransform(20,20,1,1,0,0,0,20,20);

	this.instance_1 = new lib.carrace_4();
	this.instance_1.setTransform(20,20,1,1,0,0,0,20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,40,40);


(lib.carrace_1 = function(mode,startPosition,loop,reversed) {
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
	this.previewSound = new lib.carrace_2();
	this.previewSound.name = "previewSound";
	this.previewSound.setTransform(595.45,165.2,1,1,0,0,0,20,20);
	this.previewSound.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.previewSound).wait(1));

	// looponoff
	this.nsLenLoop = new lib.carrace_5();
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
	this.grc_set = new lib.carrace_10();
	this.grc_set.name = "grc_set";
	this.grc_set.setTransform(469.7,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_set, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.grc_cancel = new lib.carrace_10();
	this.grc_cancel.name = "grc_cancel";
	this.grc_cancel.setTransform(303.2,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_cancel, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.grc_cancel},{t:this.grc_set}]}).wait(1));

	// bg1
	this.instance = new lib.carrace_11();
	this.instance.setTransform(463.3,261.45,1,1,0,0,0,174.4,135.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg0
	this.saveCover = new lib.carrace_12();
	this.saveCover.name = "saveCover";
	this.saveCover.setTransform(470.6,268.8,1,1,0,0,0,475.6,270.8);
	new cjs.ButtonHelper(this.saveCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.saveCover).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_1, new cjs.Rectangle(-5,-2,951.2,541.5), null);


(lib.bubble1 = function(mode,startPosition,loop,reversed) {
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
	this.center = new lib.bubble2();
	this.center.name = "center";
	this.center.setTransform(18,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.center).wait(1));

	// Layer_2
	this.left = new lib.bubble3();
	this.left.name = "left";
	this.left.setTransform(2,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.left).wait(1));

	// Layer_3
	this.instance = new lib.bubble4();
	this.instance.setTransform(31,26.5,1,1,0,0,0,0,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bubble1, new cjs.Rectangle(-0.2,-0.2,81.2,64.8), null);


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

	// Layer_5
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

	// Layer_3
	this.info = new cjs.Text("00:00:00", "74px 'Arial'");
	this.info.name = "info";
	this.info.lineHeight = 83;
	this.info.lineWidth = 317;
	this.info.parent = this;
	this.info.setTransform(-55.85,24);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// text
	this.tClear = new cjs.Text("Clear", "22px 'Arial'", "#FFFFFF");
	this.tClear.name = "tClear";
	this.tClear.textAlign = "center";
	this.tClear.lineHeight = 25;
	this.tClear.lineWidth = 85;
	this.tClear.parent = this;
	this.tClear.setTransform(-137.5,78);

	this.tStart = new cjs.Text("Start", "22px 'Arial'", "#FFFFFF");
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
	this.instance = new lib.Symbol3();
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


(lib.Character19 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {wait:0,run:72,lose:120,loseloop:129,win:155,winloop:166};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_119 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_154 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_189 = function() {
		this.gotoAndPlay('winloop');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(35).call(this.frame_154).wait(35).call(this.frame_189).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-154.05,-204.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(120).to({x:-98.25},9).wait(25).to({x:-170.65},1).wait(35));

	// zombie_head
	this.instance = new lib.zombie9();
	this.instance.setTransform(-28.55,-142.7,1,1,10.1954,0,0,40.1,88);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:40.2,rotation:4.4607,x:-28.5,y:-142.6},32).to({regX:40.1,rotation:10.1954,x:-28.55,y:-142.7},39).wait(1).to({regY:87.9,rotation:-1.5048,y:-142.75},21).to({regY:88,rotation:10.1954,y:-142.7},26).wait(1).to({regY:87.9,rotation:55.1939,x:-5.9,y:-132.85},9).to({regY:87.8,scaleX:0.9999,scaleY:0.9999,rotation:59.4057,x:-5.85},12).to({regY:87.9,scaleX:1,scaleY:1,rotation:55.1939,x:-5.9},13).to({regY:88,rotation:10.1954,x:-28.55,y:-142.7},1).to({regY:87.9,rotation:-4.8037,y:-142.75},11).to({rotation:-10.2773,x:-35,y:-139.15},10).to({rotation:-4.8037,x:-28.55,y:-142.75},13).wait(1));

	// rightShoe
	this.rightShoe = new lib.zombie7();
	this.rightShoe.name = "rightShoe";
	this.rightShoe.setTransform(-48.15,-18.45,1,1,51.1575,0,0,-12.8,-6);

	this.timeline.addTween(cjs.Tween.get(this.rightShoe).wait(71).to({rotation:21.1582,x:-24.15,y:-18.9},1).to({regX:-13,scaleX:0.9999,scaleY:0.9999,rotation:81.1594,x:-59.1,y:-22.35},21).to({rotation:80.5039,x:-51.65,y:-19.95},8).to({regX:-12.8,scaleX:1,scaleY:1,rotation:21.1582,x:-24.15,y:-18.9},18).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:45.3975,x:-41},9).wait(25).to({scaleX:1,scaleY:1,rotation:21.1582,x:-24.15},1).to({scaleX:0.9999,scaleY:0.9999,rotation:51.1583,x:-47.2},11).wait(24));

	// rightLegLower
	this.rightLegLower = new lib.zombie6();
	this.rightLegLower.name = "rightLegLower";
	this.rightLegLower.setTransform(-46.1,-42.95,1,1,37.0315,0,0,-7.1,-13.4);

	this.timeline.addTween(cjs.Tween.get(this.rightLegLower).wait(71).to({regY:-13.5,rotation:7.0322,x:-34.8,y:-45.35},1).to({scaleX:0.9999,scaleY:0.9999,rotation:67.0323,x:-41.25,y:-43.15},21).to({regX:-7.2,rotation:56.6465,x:-38.7,y:-44.05},8).to({regX:-7.1,scaleX:1,scaleY:1,rotation:7.0322,x:-34.8,y:-45.35},18).to({rotation:7.0322},1).to({regY:-13.4,scaleX:0.9999,scaleY:0.9999,rotation:22.0313,x:-44.15,y:-47.35},9).wait(25).to({regY:-13.5,scaleX:1,scaleY:1,rotation:7.0322,x:-34.8,y:-45.35},1).to({regY:-13.4,scaleX:0.9999,scaleY:0.9999,rotation:37.0313,x:-43.5,y:-45.65},11).wait(24));

	// rightShoe
	this.rightShoe_1 = new lib.zombie7();
	this.rightShoe_1.name = "rightShoe_1";
	this.rightShoe_1.setTransform(-28.2,-22.4,1,1,51.1575,0,0,-12.8,-6);

	this.timeline.addTween(cjs.Tween.get(this.rightShoe_1).wait(71).to({rotation:74.3774,x:-52.75,y:-30.15},1).to({regX:-13,scaleX:0.9999,scaleY:0.9999,rotation:44.3786,x:-16.4,y:-21.75},21).to({regX:-12.8,scaleX:1,scaleY:1,rotation:74.3774,x:-52.75,y:-30.15},26).wait(1).to({regX:-12.9,scaleX:0.9999,scaleY:0.9999,rotation:44.378,x:-52.8,y:-20.35},9).wait(25).to({regX:-12.8,scaleX:1,scaleY:1,rotation:74.3774,x:-52.75,y:-30.15},1).to({regX:-12.9,scaleX:0.9999,scaleY:0.9999,rotation:44.378,x:-16.25,y:-22.85},11).wait(24));

	// rightArm
	this.rightArm = new lib.zombie1();
	this.rightArm.name = "rightArm";
	this.rightArm.setTransform(-40.65,-125.1,1,1,63.9882,0,0,-31.2,-14);

	this.timeline.addTween(cjs.Tween.get(this.rightArm).to({regY:-13.9,rotation:72.9448,x:-40.7},32).to({regY:-14,rotation:63.9882,x:-40.65},39).wait(1).to({regX:-31.3,regY:-13.9,scaleX:0.9999,scaleY:0.9999,rotation:58.4735,x:-40.75,y:-125.15},21).to({regX:-31.2,regY:-14,scaleX:1,scaleY:1,rotation:63.9882,x:-40.65,y:-125.1},26).wait(1).to({regY:-13.9,scaleX:0.9999,scaleY:0.9999,rotation:72.4465,x:-19.25,y:-121.45},9).to({rotation:77.1851},12).to({rotation:72.4465},13).to({regY:-14,scaleX:1,scaleY:1,rotation:63.9882,x:-40.65,y:-125.1},1).to({regY:-13.9,scaleX:0.9999,scaleY:0.9999,rotation:176.2158},10).to({rotation:0,skewX:40.2148,skewY:-139.7852,x:-40.7},1).to({regX:-31.1,regY:-14,skewX:10.2155,skewY:-169.7845,x:-49.3,y:-126.9},10).to({regX:-31.2,regY:-13.9,skewX:40.2148,skewY:-139.7852,x:-40.7,y:-125.1},13).wait(1));

	// body
	this.body = new lib.zombie5();
	this.body.name = "body";
	this.body.setTransform(-37.25,-84.55,1,1,0,0,0,-6.2,21.4);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(120).to({rotation:25.4585,x:-34.25,y:-84.25},9).wait(25).to({rotation:0,x:-37.25,y:-84.55},1).wait(11).to({rotation:-6.2441,x:-38,y:-83.75},10).to({rotation:0,x:-37.25,y:-84.55},13).wait(1));

	// leftLegUpper
	this.leftLegUpper = new lib.zombie4();
	this.leftLegUpper.name = "leftLegUpper";
	this.leftLegUpper.setTransform(-47.95,-73.25,1,1,-1.0317,0,0,-1.6,-16.2);

	this.timeline.addTween(cjs.Tween.get(this.leftLegUpper).wait(71).to({rotation:-24.5017,x:-47.9,y:-73.3},1).to({scaleX:0.9999,scaleY:0.9999,rotation:5.4982,x:-39.5,y:-73.25},21).to({scaleX:1,scaleY:1,rotation:-24.5017,x:-47.9,y:-73.3},26).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:1.7332,x:-41.05},9).wait(25).to({scaleX:1,scaleY:1,rotation:-24.5017,x:-47.9},1).to({scaleX:0.9999,scaleY:0.9999,rotation:5.4974,x:-41.95,y:-73.25},11).to({rotation:5.4974},23).wait(1));

	// leftLegUpper
	this.leftLegUpper_1 = new lib.zombie4();
	this.leftLegUpper_1.name = "leftLegUpper_1";
	this.leftLegUpper_1.setTransform(-26.35,-81.7,1,1,-1.0317,0,0,-1.6,-16.2);

	this.timeline.addTween(cjs.Tween.get(this.leftLegUpper_1).wait(71).to({rotation:13.9675},1).to({scaleX:0.9999,scaleY:0.9999,rotation:-9.7581,x:-26.4},21).to({scaleX:1,scaleY:1,rotation:13.9675,x:-26.35},26).wait(1).to({x:-43.85},9).wait(25).to({x:-26.35},1).to({rotation:-10.2331},11).to({rotation:-10.2331},23).wait(1));

	// rightLegLower
	this.rightLegLower_1 = new lib.zombie6();
	this.rightLegLower_1.name = "rightLegLower_1";
	this.rightLegLower_1.setTransform(-24.15,-51.4,1,1,37.0315,0,0,-7.1,-13.4);

	this.timeline.addTween(cjs.Tween.get(this.rightLegLower_1).wait(71).to({scaleX:0.9999,scaleY:0.9999,rotation:67.0315,x:-32.95,y:-52.55},1).to({regX:-7.2,rotation:22.031,x:-20.15,y:-51.85},21).to({regX:-7.1,rotation:67.0315,x:-32.95,y:-52.55},26).wait(1).to({rotation:37.0329,x:-49.1,y:-49.1},9).wait(25).to({rotation:67.0315,x:-32.95,y:-52.55},1).to({regY:-13.3,rotation:22.0323,x:-19.85,y:-52.45},11).wait(24));

	// leftArm
	this.leftArm = new lib.zombie1();
	this.leftArm.name = "leftArm";
	this.leftArm.setTransform(-22.5,-127.3,0.9999,0.9999,59.0356,0,0,-31.7,-11.6);

	this.timeline.addTween(cjs.Tween.get(this.leftArm).to({scaleX:0.9998,scaleY:0.9998,rotation:53.5442},32).to({scaleX:0.9999,scaleY:0.9999,rotation:59.0356},39).wait(1).to({regX:-31.8,rotation:66.2577,x:-22.55,y:-127.35},21).to({regX:-31.7,rotation:59.0356,x:-22.5,y:-127.3},26).wait(1).to({regY:-11.5,rotation:69.2413,x:-5.55,y:-120.3},9).to({rotation:65.8037,x:-5.5,y:-120.2},12).to({rotation:69.2413,x:-5.55,y:-120.3},13).to({regY:-11.6,rotation:59.0356,x:-22.5,y:-127.3},1).to({regY:-11.5,rotation:-45.9645,y:-127.15},11).to({regX:-31.6,rotation:-19.7692,x:-26.95,y:-127.2},10).to({regX:-31.7,rotation:-45.9645,x:-22.5,y:-127.15},13).wait(1));

	// shadow
	this.instance_1 = new lib.shadow();
	this.instance_1.setTransform(-31,0.15,1.3146,0.5367,0,0,0,55.4,55.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(190));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-170.8,-237.8,262.70000000000005,267.6);


(lib.Character18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":141,"win":165};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_164 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_214 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(45).call(this.frame_164).wait(50).call(this.frame_214).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-156.3,-182.45);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(71).to({x:-139.3},1).wait(62).to({y:-124.85},7).wait(23).to({x:-145.05,y:-182.45},1).wait(50));

	// head
	this.head = new lib.scarecrow6();
	this.head.name = "head";
	this.head.setTransform(-10.95,-122.35,1,1,0,0,0,50.5,90.7);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regY:90.6,rotation:13.2782,x:4.3,y:-117.45},33).to({regY:90.7,rotation:0,x:-10.95,y:-122.35},38).to({regY:90.6,rotation:8.9389,x:0.9,y:-116.5},1).to({rotation:5.2065,x:-2.9,y:-121.25},23).to({rotation:8.9389,x:0.9,y:-116.5},24).wait(1).to({x:-13.15,y:-28.4},14).to({regX:50.4,rotation:1.1996,x:-13.2,y:-34},3).to({regX:50.5,rotation:8.9389,x:-13.15,y:-28.4},3).to({rotation:12.6564,y:-28.45},11).to({rotation:8.9389,y:-28.4},13).to({regY:90.7,rotation:0,x:-10.95,y:-122.35},1).to({rotation:4.1994},25).to({rotation:0},24).wait(1));

	// ra
	this.ra = new lib.scarecrow5();
	this.ra.name = "ra";
	this.ra.setTransform(-25.45,-112.05,1,1,13.9709);

	this.timeline.addTween(cjs.Tween.get(this.ra).to({rotation:-1.0282,x:-18.7,y:-110.7},33).to({rotation:13.9709,x:-25.45,y:-112.05},38).to({rotation:1.0168,x:-21,y:-111.05},1).to({regX:-0.1,regY:-0.1,scaleX:0.9999,scaleY:0.9999,rotation:20.0197,x:-25.75,y:-115.2},23).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:1.0168,x:-21,y:-111.05},24).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:25.661,x:-26.3,y:-74.1},5).to({regX:-0.1,regY:-0.1,rotation:18.6357,x:-29.9,y:-44.3},5).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:-13.982,x:-47.3,y:-20.2},4).to({rotation:-28.981,x:-47.4,y:-9.6},3).to({rotation:-13.982,x:-47.3,y:-20.2},3).wait(24).to({regX:0.1,scaleX:0.9999,scaleY:0.9999,rotation:0,skewX:28.4829,skewY:-151.5171,x:-25.4,y:-112.05},1).to({skewX:51.722,skewY:-128.278,x:-25.35,y:-110.15},25).to({skewX:28.4829,skewY:-151.5171,x:-25.4,y:-112.05},24).wait(1));

	// body
	this.body = new lib.scarecrow4();
	this.body.name = "body";
	this.body.setTransform(-15.85,-61,1,1,0,0,0,28.6,55.2);

	this.timeline.addTween(cjs.Tween.get(this.body).to({regY:55.1,rotation:9.6894,x:-15.8,y:-61.1},33).to({regY:55.2,rotation:0,x:-15.85,y:-61},38).to({regX:28.5,rotation:8.1997,x:-15.95,y:-61.05},1).to({regX:28.4,regY:55.1,rotation:1.4672,x:-16,y:-61.1},23).to({regX:28.5,regY:55.2,rotation:8.1997,x:-15.95,y:-61.05},24).wait(1).to({regX:28.4,regY:55.1,rotation:75.6955,x:-40,y:-12.45},14).to({rotation:75.6955,x:-37.1,y:-16.9},3).to({x:-40,y:-12.45},3).wait(24).to({regX:28.6,regY:55.2,rotation:0,x:-15.85,y:-61},1).wait(50));

	// rl
	this.rl = new lib.scarecrow3();
	this.rl.name = "rl";
	this.rl.setTransform(-31.3,-47.25,1,1,0,0,0,9.5,20.4);

	this.timeline.addTween(cjs.Tween.get(this.rl).wait(71).to({regX:9.4,rotation:29.9992,x:-35.9,y:-52.55},1).to({regX:9.5,rotation:-23.0172,x:-11.65,y:-43.3},23).to({regX:9.4,rotation:29.9992,x:-35.9,y:-52.55},24).wait(1).to({x:-27.4,y:-21.3},14).wait(30).to({regX:9.5,rotation:0,x:-31.3,y:-47.25},1).wait(50));

	// rl1
	this.rl1 = new lib.scarecrow2();
	this.rl1.name = "rl1";
	this.rl1.setTransform(-33.3,-18.3,1,1,0,0,0,5.4,20.7);

	this.timeline.addTween(cjs.Tween.get(this.rl1).wait(71).to({regX:5.3,rotation:59.9992,x:-57.55,y:-34.85},1).to({regX:5.4,rotation:-23.0172,x:-2.5,y:-18.05},23).to({regX:5.3,rotation:59.9992,x:-57.55,y:-34.85},24).to({regY:20.8,x:-57.6,y:-34.8},1).to({x:-18.7,y:-11.7},14).wait(30).to({regX:5.4,regY:20.7,rotation:0,x:-33.3,y:-18.3},1).wait(50));

	// ll
	this.ll = new lib.scarecrow3();
	this.ll.name = "ll";
	this.ll.setTransform(-10.05,-46.2,1,1,-14.9983,0,0,9.5,20.5);

	this.timeline.addTween(cjs.Tween.get(this.ll).wait(71).to({regY:20.4,rotation:-23.0227,x:-10.65,y:-45.1},1).to({scaleX:0.9999,scaleY:0.9999,rotation:21.9764,x:-33.2,y:-46.25},23).to({scaleX:1,scaleY:1,rotation:-23.0227,x:-10.65,y:-45.1},24).wait(1).to({x:-14.65,y:-19.3},14).wait(30).to({regY:20.5,rotation:-14.9983,x:-10.05,y:-46.2},1).wait(50));

	// ll1
	this.ll1 = new lib.scarecrow2();
	this.ll1.name = "ll1";
	this.ll1.setTransform(-10.15,-21.1,1,1,0,0,0,5.4,20.7);

	this.timeline.addTween(cjs.Tween.get(this.ll1).wait(71).to({regY:20.6,rotation:-23.0243,x:-2.25,y:-20},1).to({regX:5.3,regY:20.4,scaleX:0.9999,scaleY:0.9999,rotation:51.9738,x:-50.75,y:-25.85},23).to({regX:5.4,regY:20.6,scaleX:1,scaleY:1,rotation:-23.0243,x:-2.25,y:-20},24).to({rotation:-23.0243},1).wait(44).to({regY:20.7,rotation:0,x:-10.15,y:-21.1},1).wait(50));

	// la
	this.la = new lib.scarecrow1();
	this.la.name = "la";
	this.la.setTransform(2.1,-113.2);

	this.timeline.addTween(cjs.Tween.get(this.la).to({rotation:-14.9983,x:11.9,y:-109.1},33).to({rotation:0,x:2.1,y:-113.2},38).to({rotation:-20.4619,x:2.05},1).to({regX:0.1,regY:-0.1,rotation:-2.5634,x:4.4,y:-113.4},23).to({regX:0,regY:0,rotation:-20.4619,x:2.05,y:-113.2},24).wait(1).to({x:-39.2,y:-17.15},14).wait(30).to({rotation:-45,x:2.05,y:-113.2},1).to({regX:0.1,regY:0.1,rotation:-59.9992,x:2.2,y:-113.25},25).to({regX:0,regY:0,rotation:-45,x:2.05,y:-113.2},24).wait(1));

	// Layer_1
	this.instance = new lib.shadow();
	this.instance.setTransform(-20,-0.9,1,0.4666,0,0,0,55.3,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(215));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-156.5,-218.7,230.7,243.6);


(lib.Character17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":132,"loseloop":142,"win":190,"winloop":199};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_131 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_189 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_244 = function() {
		this.gotoAndPlay('winloop');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(60).call(this.frame_131).wait(58).call(this.frame_189).wait(55).call(this.frame_244).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-181.5,-189);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(189).to({x:-204.6},1).wait(55));

	// head
	this.head = new lib.vamp5();
	this.head.name = "head";
	this.head.setTransform(-40.75,-144.25,1,1,0,0,0,49.5,79.1);

	this.timeline.addTween(cjs.Tween.get(this.head).to({rotation:-4.4773,x:-40.8},19).to({regY:79,rotation:3.9392,x:-40.85,y:-144.4},20).to({regY:79.1,rotation:0,x:-40.75,y:-144.25},32).to({regY:79,rotation:-5.7079,x:-45.85,y:-144.35},1).to({rotation:16.2956,x:-34.65,y:-141.85},29).to({rotation:-5.7079,x:-45.85,y:-144.35},30).to({rotation:-5.7079},1).to({regX:49.4,scaleX:0.9999,scaleY:0.9999,rotation:24.2888,x:-49.9,y:-143.45},10).to({rotation:47.5449,x:-38.8,y:-132.45},23).to({rotation:24.2888,x:-49.9,y:-143.45},24).to({regX:49.5,scaleX:1,scaleY:1,rotation:-5.7079,x:-45.85,y:-144.35},1).to({rotation:-20.7065,x:-60.45},9).to({rotation:-10.2471,x:-54.5},24).to({rotation:-20.7065,x:-60.45},21).wait(1));

	// leftArm
	this.leftArm = new lib.vamp6();
	this.leftArm.name = "leftArm";
	this.leftArm.setTransform(-20.95,-129.05,0.9999,0.9999,0,-86.828,93.172,-31.2,-13.9);

	this.timeline.addTween(cjs.Tween.get(this.leftArm).to({regY:-14,skewX:-101.8271,skewY:78.1729,x:-21.05,y:-129.1},35).to({regY:-13.9,skewX:-86.828,skewY:93.172,x:-20.95,y:-129.05},36).to({x:-25.7,y:-131.45},1).to({regY:-13.8,skewX:-118.5664,skewY:61.4336,x:-15.95,y:-127.3},29).to({regY:-13.9,skewX:-86.828,skewY:93.172,x:-25.7,y:-131.45},30).wait(1).to({skewX:-26.8278,skewY:153.1722,x:-25.6,y:-131.5},10).to({regX:-31.1,regY:-14,skewX:-22.3062,skewY:157.6938,x:-16,y:-124.15},23).to({regX:-31.2,regY:-13.9,skewX:-26.8278,skewY:153.1722,x:-25.6,y:-131.5},24).to({skewX:-86.828,skewY:93.172,x:-25.7,y:-131.45},1).to({skewX:-176.828,skewY:3.172,x:-37.95,y:-136.6},8).to({regY:-13.8,rotation:-58.1732,skewX:0,skewY:0,x:-38.5,y:-136.05},1).to({scaleX:0.9998,scaleY:0.9998,rotation:-41.23,x:-31.05,y:-135.3},24).to({scaleX:0.9999,scaleY:0.9999,rotation:-58.1732,x:-38.5,y:-136.05},21).wait(1));

	// rightArm
	this.rightArm = new lib.vamp6();
	this.rightArm.name = "rightArm";
	this.rightArm.setTransform(-64.6,-129.35,0.9999,0.9999,94.5338,0,0,-31.2,-14);

	this.timeline.addTween(cjs.Tween.get(this.rightArm).to({regY:-13.8,rotation:109.533,x:-64.75,y:-129.4},35).to({regY:-14,rotation:94.5338,x:-64.6,y:-129.35},36).to({x:-70.45,y:-128.15},1).to({regY:-13.9,rotation:125.1853,x:-58.95,y:-130.4},29).to({regY:-14,rotation:94.5338,x:-70.45,y:-128.15},30).wait(1).to({rotation:22.8047,x:-70.5,y:-128.25},10).to({rotation:34.5595,x:-59.9,y:-126.15},23).to({rotation:22.8047,x:-70.5,y:-128.25},24).to({rotation:94.5338,x:-70.45,y:-128.15},1).to({regY:-13.9,rotation:162.7447,x:-80.15,y:-120.35},8).to({regY:-14,rotation:0,skewX:24.8325,skewY:-155.1675,x:-78.95,y:-123.2},1).to({scaleX:0.9998,scaleY:0.9998,skewX:9.8328,skewY:-170.1672,x:-74.75,y:-123.7},24).to({scaleX:0.9999,scaleY:0.9999,skewX:24.8325,skewY:-155.1675,x:-78.95,y:-123.2},21).wait(1));

	// rshoe
	this.rshoe = new lib.vamp3();
	this.rshoe.name = "rshoe";
	this.rshoe.setTransform(-62.4,-13.35,1,1,0,0,0,10.3,10);

	this.timeline.addTween(cjs.Tween.get(this.rshoe).wait(71).to({regX:10.2,scaleX:0.9999,scaleY:0.9999,rotation:11.3492,x:-58.6,y:-13.25},1).to({regY:9.9,rotation:17.9229,x:-38.6,y:-19.7},7).to({regY:10,rotation:11.3492,x:-58.6,y:-13.25},7).to({regY:9.9,rotation:17.9229,x:-38.6,y:-19.7},8).to({regY:10,rotation:11.3492,x:-58.6,y:-13.25},7).to({regY:9.9,rotation:17.9229,x:-38.6,y:-19.7},8).to({regY:10,rotation:11.3492,x:-58.6,y:-13.25},7).to({regY:9.9,rotation:17.9229,x:-38.6,y:-19.7},8).to({regY:10,rotation:11.3492,x:-58.6,y:-13.25},7).wait(1).to({scaleX:1,scaleY:1,rotation:0.3865,x:-54.35},10).to({rotation:5.8682,x:-56.45,y:-13.3},23).to({rotation:0.3865,x:-54.35,y:-13.25},24).to({scaleX:0.9999,scaleY:0.9999,rotation:11.3492,x:-58.6},1).wait(55));

	// rl
	this.rl = new lib.vamp4();
	this.rl.name = "rl";
	this.rl.setTransform(-60.25,-73.75,1,1,0,0,0,11.5,5.5);

	this.timeline.addTween(cjs.Tween.get(this.rl).wait(71).to({scaleX:0.9999,scaleY:0.9999,rotation:-6.5615,x:-57.4,y:-73.65},1).to({regX:11.4,regY:5.4,rotation:-5.9211,x:-54.8,y:-73.9},7).to({regX:11.5,regY:5.5,rotation:-13.7987,x:-54.9,y:-73.7},7).to({rotation:-12.7854,x:-57.9,y:-73.75},8).to({rotation:-6.5615,x:-57.4,y:-73.65},7).to({regX:11.4,regY:5.4,rotation:-5.9211,x:-54.8,y:-73.9},8).to({regX:11.5,regY:5.5,rotation:-13.7987,x:-54.9,y:-73.7},7).to({rotation:-12.7854,x:-57.9,y:-73.75},8).to({rotation:-6.5615,x:-57.4,y:-73.65},7).wait(11).to({regY:5.4,rotation:-21.5601,x:-59.6,y:-67.75},23).to({regY:5.5,rotation:-6.5615,x:-57.4,y:-73.65},24).to({rotation:-6.5615},1).wait(55));

	// ll
	this.ll = new lib.vamp4();
	this.ll.name = "ll";
	this.ll.setTransform(-34.8,-68.5,1,1,-4.004,0,0,11.2,10.8);

	this.timeline.addTween(cjs.Tween.get(this.ll).wait(71).to({regY:10.7,scaleX:0.9999,scaleY:0.9999,rotation:-5.9316,x:-38.2,y:-68.65},1).to({rotation:17.067,x:-34.55,y:-68.75},7).to({rotation:-5.9316,x:-34.85,y:-68.2},7).to({rotation:17.067,x:-34.55,y:-68.75},8).to({rotation:-5.9316,x:-38.2,y:-68.65},7).to({rotation:17.067,x:-34.55,y:-68.75},8).to({rotation:-5.9316,x:-34.85,y:-68.2},7).to({rotation:17.067,x:-34.55,y:-68.75},8).to({rotation:-5.9316,x:-38.2,y:-68.65},7).to({rotation:-5.9316},1).to({regX:11.3,rotation:-20.9308,x:-38.15,y:-68.7},10).to({regX:11.2,rotation:-40.1719,x:-33.85,y:-59.9},23).to({regX:11.3,rotation:-20.9308,x:-38.15,y:-68.7},24).to({regX:11.2,rotation:-5.9316,x:-38.2,y:-68.65},1).to({rotation:-5.9316},9).wait(46));

	// rl1
	this.rl1 = new lib.vamp2();
	this.rl1.name = "rl1";
	this.rl1.setTransform(-60.25,-39.5,1,1,0,0,0,7,2.4);

	this.timeline.addTween(cjs.Tween.get(this.rl1).wait(71).to({regX:6.9,regY:2.3,rotation:14.999,x:-51.95,y:-36.55},1).to({regX:6.8,regY:2.2,scaleX:0.9999,scaleY:0.9999,rotation:-5.4448,x:-40.15,y:-42.2},7).to({regX:6.9,regY:2.3,scaleX:1,scaleY:1,rotation:14.999,x:-49.85,y:-36.55},7).to({regX:6.8,regY:2.2,scaleX:0.9999,scaleY:0.9999,rotation:-5.4448,x:-40.15,y:-42.2},8).to({regX:6.9,regY:2.3,scaleX:1,scaleY:1,rotation:14.999,x:-51.95,y:-36.55},7).to({regX:6.8,regY:2.2,scaleX:0.9999,scaleY:0.9999,rotation:-5.4448,x:-40.15,y:-42.2},8).to({regX:6.9,regY:2.3,scaleX:1,scaleY:1,rotation:14.999,x:-49.85,y:-36.55},7).to({regX:6.8,regY:2.2,scaleX:0.9999,scaleY:0.9999,rotation:-5.4448,x:-40.15,y:-42.2},8).to({regX:6.9,regY:2.3,scaleX:1,scaleY:1,rotation:14.999,x:-51.95,y:-36.55},7).wait(1).to({regY:2.2,scaleX:0.9999,scaleY:0.9999,rotation:0,x:-54.1,y:-36.65},10).to({regX:6.8,rotation:14.9984,x:-48.25,y:-35.65},23).to({regX:6.9,rotation:0,x:-54.1,y:-36.65},24).to({regY:2.3,scaleX:1,scaleY:1,rotation:14.999,x:-51.95,y:-36.55},1).wait(55));

	// lshoe
	this.lshoe = new lib.vamp3();
	this.lshoe.name = "lshoe";
	this.lshoe.setTransform(-31.55,-13.45,1,1,0,0,0,9.2,9.9);

	this.timeline.addTween(cjs.Tween.get(this.lshoe).wait(71).to({regX:9.1,regY:9.8,rotation:8.2044,x:-39.8,y:-15.85},1).to({regX:9,rotation:14.4487,x:-59.4,y:-14.75},7).to({regX:9.1,rotation:8.2044,x:-39.8,y:-15.85},7).to({regX:9,rotation:14.4487,x:-59.4,y:-14.75},8).to({regX:9.1,rotation:8.2044,x:-39.8,y:-15.85},7).to({regX:9,rotation:14.4487,x:-59.4,y:-14.75},8).to({regX:9.1,rotation:8.2044,x:-39.8,y:-15.85},7).to({regX:9,rotation:14.4487,x:-59.4,y:-14.75},8).to({regX:9.1,rotation:8.2044,x:-39.8,y:-15.85},7).wait(1).to({rotation:-17.5128,x:-17.05,y:-15.45},10).to({regX:9,scaleX:0.9999,scaleY:0.9999,rotation:4.4539,x:-20.3,y:-15.5},23).to({regX:9.1,scaleX:1,scaleY:1,rotation:-17.5128,x:-17.05,y:-15.45},24).to({rotation:8.2044,x:-39.8,y:-15.85},1).wait(55));

	// ll1
	this.ll1 = new lib.vamp2();
	this.ll1.name = "ll1";
	this.ll1.setTransform(-32.7,-39.3,1,1,-7.2152,0,0,6.7,2.6);

	this.timeline.addTween(cjs.Tween.get(this.ll1).wait(71).to({regX:6.5,scaleX:0.9999,scaleY:0.9999,rotation:7.7828,x:-35.75,y:-39.7},1).to({regY:2.5,rotation:7.781,x:-53.4,y:-36.05},7).to({rotation:13.772,x:-32.05,y:-39.8},7).to({rotation:7.781,x:-53.4,y:-36.05},8).to({regY:2.6,rotation:7.7828,x:-35.75,y:-39.7},7).to({regY:2.5,rotation:7.781,x:-53.4,y:-36.05},8).to({rotation:13.772,x:-32.05,y:-39.8},7).to({rotation:7.781,x:-53.4,y:-36.05},8).to({regY:2.6,rotation:7.7828,x:-35.75,y:-39.7},7).wait(1).to({regX:6.6,regY:2.5,rotation:-26.0039,x:-26.4,y:-36.9},10).to({regY:2.4,rotation:13.4921,x:-14.15,y:-36.7},23).to({regY:2.5,rotation:-26.0039,x:-26.4,y:-36.9},24).to({regX:6.5,regY:2.6,rotation:7.7828,x:-35.75,y:-39.7},1).to({rotation:7.7828},9).wait(46));

	// body
	this.body = new lib.vamp1();
	this.body.name = "body";
	this.body.setTransform(-43.6,-74.3,1,1,0,0,0,82.2,86.2);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(71).to({regX:82.1,rotation:-5.4654,x:-43.7,y:-74.25},1).to({regX:82,rotation:5.4875,x:-43.85,y:-74.3},29).to({regX:82.1,rotation:-5.4654,x:-43.7,y:-74.25},30).wait(11).to({regX:82,rotation:6.0006,x:-43.45,y:-67.35},23).to({regX:82.1,rotation:-5.4654,x:-43.7,y:-74.25},24).wait(1).to({regX:82.2,regY:86.1,rotation:-16.6818,x:-43.65,y:-74.4},9).to({rotation:-10.2149,x:-43.7},24).to({rotation:-16.6818,x:-43.65},21).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-204.8,-237.4,255.10000000000002,251.6);


(lib.Character16 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":90,"loseloop":100,"win":130};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_89 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_129 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_152 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(18).call(this.frame_89).wait(40).call(this.frame_129).wait(23).call(this.frame_152).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-147.6,-165.55);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(90).to({x:-90.1,y:-141.1},10).wait(29).to({x:-147.6,y:-165.55},1).wait(23));

	// troll7
	this.instance = new lib.troll7();
	this.instance.setTransform(-15.35,-70.2,1,1,4.7167,0,0,42.1,74.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:74.8,rotation:8.9506,y:-70.3},4).to({regY:74.9,rotation:4.7167,y:-70.2},6).to({y:-110.9},4).to({rotation:11.7118},3).to({rotation:4.7167,x:-11.5,y:-63.4},7).to({x:-15.35,y:-70.2},8).to({regY:74.8,rotation:0.2728,y:-70.3},16).to({regY:74.9,rotation:4.7167,y:-70.2},23).wait(1).to({y:-110.9},4).to({rotation:11.7118},3).to({rotation:4.7167,x:-11.5,y:-63.4},7).to({x:-15.35,y:-70.2},3).wait(1).to({regY:74.8,rotation:109.7157,x:22.8,y:-72.2},10).to({regY:74.7,rotation:100.248,x:22.85,y:-72.15},14).to({regY:74.8,rotation:109.7157,x:22.8,y:-72.2},15).to({regY:74.9,rotation:4.7167,x:-15.35,y:-70.2},1).to({rotation:4.7167,y:-110.9},4).to({regY:74.8,rotation:-7.3061,y:-123.45},3).to({regY:74.9,rotation:4.7167,x:-11.5,y:-63.4},7).to({x:-15.35,y:-70.2},8).wait(1));

	// troll5
	this.instance_1 = new lib.troll5();
	this.instance_1.setTransform(-32.7,-2.75,1,1,0,0,0,4,-3.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10).to({regX:3.9,rotation:29.96,x:-37.15,y:-25.5},4).to({rotation:17.5236,x:-33.9,y:-34.75},3).to({regX:4,rotation:0,x:-27.9,y:-2.75},7).to({x:-32.7},8).wait(40).to({regX:3.9,rotation:29.96,x:-37.15,y:-25.5},4).to({rotation:17.5236,x:-33.9,y:-34.75},3).to({regX:4,rotation:0,x:-27.9,y:-2.75},7).to({x:-32.7},3).wait(41).to({regX:3.9,rotation:29.96,x:-37.15,y:-25.5},4).to({rotation:17.5236,x:-33.9,y:-34.75},3).to({regX:4,rotation:0,x:-27.9,y:-2.75},7).to({x:-32.7},8).wait(1));

	// troll1
	this.instance_2 = new lib.troll1();
	this.instance_2.setTransform(-33.9,-60.1,1,1,-3.254,0,0,0.4,3.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10).to({rotation:11.7449,y:-92.4},4).to({regY:3.3,rotation:-3.2541,y:-92.5},3).to({regY:3.4,rotation:-3.254,x:-30.05,y:-53.3},7).to({x:-33.9,y:-60.1},8).wait(40).to({rotation:11.7449,y:-92.4},4).to({regY:3.3,rotation:-3.2541,y:-92.5},3).to({regY:3.4,rotation:-3.254,x:-30.05,y:-53.3},7).to({x:-33.9,y:-60.1},3).wait(1).to({x:-13.6},10).wait(29).to({rotation:110.5051,x:-34,y:-60.35},1).to({rotation:135.7728,x:-33.95,y:-92.55},4).to({scaleX:0.9999,scaleY:0.9999,rotation:151.0271,x:-31.75,y:-96.65},3).to({regX:0.5,scaleX:1,scaleY:1,rotation:101.7451,x:-30.1,y:-53.3},7).to({regX:0.4,rotation:110.5051,x:-34,y:-60.35},8).wait(1));

	// troll3
	this.instance_3 = new lib.troll3();
	this.instance_3.setTransform(-42.25,-30.5,1,1,0,0,0,8.8,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10).to({rotation:18.7363,y:-62.75},4).to({rotation:3.7367,y:-62.85},3).to({rotation:0,x:-36.65,y:-26.95},7).to({x:-42.25,y:-30.5},8).wait(40).to({rotation:18.7363,y:-62.75},4).to({rotation:3.7367,y:-62.85},3).to({rotation:0,x:-36.65,y:-26.95},7).to({x:-42.25,y:-30.5},3).wait(41).to({rotation:18.7363,y:-62.75},4).to({rotation:3.7367,y:-62.85},3).to({rotation:0,x:-36.65,y:-26.95},7).to({x:-42.25,y:-30.5},8).wait(1));

	// troll6
	this.instance_4 = new lib.troll6();
	this.instance_4.setTransform(-51.45,-27.35,1,1,14.9983,0,0,14.2,6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:27.7444,x:-51.5},4).to({rotation:14.9983,x:-51.45},6).to({regY:5.9,rotation:-30.0008,y:-59.8},4).to({regX:14.1,scaleX:0.9999,scaleY:0.9999,rotation:-9.0245,x:-50.7,y:-59.7},3).to({regX:14.2,regY:6,scaleX:1,scaleY:1,rotation:44.9975,x:-46.4,y:-20.5},7).to({rotation:14.9983,x:-51.45,y:-27.35},8).to({rotation:22.7312,y:-27.3},7).to({rotation:1.3151,x:-51.55,y:-27.35},9).to({rotation:14.9983,x:-51.45},23).wait(1).to({regY:5.9,rotation:-30.0008,y:-59.8},4).to({regX:14.1,scaleX:0.9999,scaleY:0.9999,rotation:-9.0245,x:-50.7,y:-59.7},3).to({regX:14.2,regY:6,scaleX:1,scaleY:1,rotation:44.9975,x:-46.4,y:-20.5},7).to({rotation:14.9983,x:-51.45,y:-27.35},3).to({rotation:0,skewX:165.0017,skewY:-14.9983,x:-47.85,y:-36.45},1).to({scaleX:0.9999,scaleY:0.9999,skewX:186.2937,skewY:6.2937,x:-48.55,y:-38.75},10).to({skewX:162.3008,skewY:-17.6992,x:-48.45},14).to({skewX:186.2937,skewY:6.2937,x:-48.55},15).to({scaleX:1,scaleY:1,rotation:14.9983,skewX:360,skewY:0,x:-51.45,y:-27.35},1).to({regY:5.9,rotation:-30.0008,y:-59.8},4).to({regX:14.1,scaleX:0.9999,scaleY:0.9999,rotation:42.7236,x:-50.75,y:-59.75},3).to({regY:6,scaleX:1,scaleY:1,rotation:-24.7263,x:-42.9,y:-25.5},7).to({regX:14.2,rotation:14.9983,x:-51.45,y:-27.35},8).wait(1));

	// troll4
	this.instance_5 = new lib.troll4();
	this.instance_5.setTransform(-15.45,-17.6,1,1,0,0,0,7.9,-5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10).to({x:-19.8,y:-41.65},4).to({rotation:8.9433,x:-14.1,y:-48.2},3).to({rotation:0,x:-9.7,y:-17.6},7).to({x:-15.45},8).wait(40).to({x:-19.8,y:-41.65},4).to({rotation:8.9433,x:-14.1,y:-48.2},3).to({rotation:0,x:-9.7,y:-17.6},7).to({x:-15.45},3).wait(41).to({x:-19.8,y:-41.65},4).to({rotation:8.9433,x:-14.1,y:-48.2},3).to({rotation:0,x:-9.7,y:-17.6},7).to({x:-15.45},8).wait(1));

	// body
	this.instance_6 = new lib.troll2();
	this.instance_6.setTransform(-30.7,-50.55,1,1,-59.9996,0,0,55.1,27);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10).to({y:-82.85},4).wait(3).to({x:-26.85,y:-43.75},7).to({x:-30.7,y:-50.55},8).wait(40).to({y:-82.85},4).wait(3).to({x:-26.85,y:-43.75},7).to({x:-30.7,y:-50.55},3).wait(1).to({regX:55,regY:26.9,rotation:-30,x:-27.15,y:-44},10).wait(29).to({regX:55.1,regY:27,rotation:-59.9996,x:-30.7,y:-50.55},1).to({y:-82.85},4).wait(3).to({x:-26.85,y:-43.75},7).to({x:-30.7,y:-50.55},8).wait(1));

	// Layer_10
	this.instance_7 = new lib.troll3();
	this.instance_7.setTransform(-36.65,-36.1,1,1,0,0,0,8.8,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10).to({y:-68.4},4).to({regY:17.3,rotation:-7.2363,x:-36.6,y:-68.5},3).to({regY:17.4,rotation:0,x:-36.65,y:-36.1},7).wait(48).to({y:-68.4},4).to({regY:17.3,rotation:-7.2363,x:-36.6,y:-68.5},3).to({regY:17.4,rotation:0,x:-36.65,y:-36.1},7).wait(44).to({y:-68.4},4).to({regY:17.3,rotation:-7.2363,x:-36.6,y:-68.5},3).to({regY:17.4,rotation:0,x:-36.65,y:-36.1},7).wait(9));

	// Layer_12
	this.instance_8 = new lib.troll5();
	this.instance_8.setTransform(-26.15,-12,1,1,0,0,0,5.7,-4.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10).to({rotation:25.2348,x:-15.4,y:-34.4},4).to({regX:5.6,rotation:13.7811,x:-13.75,y:-38.7},3).to({regX:5.7,rotation:0,x:-26.15,y:-12},7).wait(48).to({rotation:25.2348,x:-15.4,y:-34.4},4).to({regX:5.6,rotation:13.7811,x:-13.75,y:-38.7},3).to({regX:5.7,rotation:0,x:-26.15,y:-12},7).wait(44).to({rotation:25.2348,x:-15.4,y:-34.4},4).to({regX:5.6,rotation:13.7811,x:-13.75,y:-38.7},3).to({regX:5.7,rotation:0,x:-26.15,y:-12},7).wait(9));

	// Layer_11
	this.instance_9 = new lib.troll4();
	this.instance_9.setTransform(-9.05,-16.8,1,1,0,0,0,7.9,3.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10).to({regY:3.2,rotation:-29.9992,x:-3.4,y:-48.5},4).to({regX:7.8,x:-1.55,y:-53.3},3).to({regX:7.9,regY:3.3,rotation:0,x:-9.05,y:-16.8},7).wait(48).to({regY:3.2,rotation:-29.9992,x:-3.4,y:-48.5},4).to({regX:7.8,x:-1.55,y:-53.3},3).to({regX:7.9,regY:3.3,rotation:0,x:-9.05,y:-16.8},7).wait(44).to({regY:3.2,rotation:-29.9992,x:-3.4,y:-48.5},4).to({regX:7.8,x:-1.55,y:-53.3},3).to({regX:7.9,regY:3.3,rotation:0,x:-9.05,y:-16.8},7).wait(9));

	// troll1
	this.instance_10 = new lib.troll1();
	this.instance_10.setTransform(-4.9,-52.65,1,1,-52.7314,0,0,15.8,24.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10).to({scaleX:0.9999,scaleY:0.9999,rotation:-52.7321,x:2.3,y:-76.6},4).to({y:-81.45},3).to({scaleX:1,scaleY:1,rotation:-52.7314,x:-1.05,y:-45.85},7).to({x:-4.9,y:-52.65},8).wait(40).to({scaleX:0.9999,scaleY:0.9999,rotation:-52.7321,x:2.3,y:-76.6},4).to({y:-81.45},3).to({scaleX:1,scaleY:1,rotation:-52.7314,x:-1.05,y:-45.85},7).to({x:-4.9,y:-52.65},3).wait(40).to({regX:15.7,regY:24.2,scaleX:0.9999,scaleY:0.9999,rotation:0,skewX:-82.2702,skewY:97.7298,x:5.3,y:-47.75},1).to({regY:24.3,skewX:-97.2682,skewY:82.7318,x:7.05,y:-88.45},4).to({regY:24.4,skewX:-111.8128,skewY:68.1872,x:21.35,y:-98.5},3).to({scaleX:1,scaleY:1,skewX:-90.3104,skewY:89.6896,x:7.85,y:-39.6},7).to({regY:24.2,scaleX:0.9999,scaleY:0.9999,skewX:-82.2702,skewY:97.7298,x:5.3,y:-47.75},8).wait(1));

	// Layer_1
	this.instance_11 = new lib.shadow();
	this.instance_11.setTransform(-28.8,-1.75,1,0.4891,0,0,0,55.3,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10).to({regY:55.2},4).wait(3).to({regY:55.3},7).wait(48).to({regX:55.2,regY:55.2,scaleX:0.7498,scaleY:0.3667,x:-28.85},4).to({regY:55.1,scaleX:0.8075,scaleY:0.395,x:-28.9,y:-1.8},3).to({regX:55.3,regY:55.2,scaleX:1.243,scaleY:0.608,x:-28.75},7).to({regY:55.3,scaleX:1,scaleY:0.4891,x:-28.8,y:-1.75},3).wait(41).to({regY:55.2},4).wait(3).to({regY:55.3},7).wait(9));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-147.8,-204.8,256.8,236.70000000000002);


(lib.Character15 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":130,"win":165};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_164 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_215 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(45).call(this.frame_164).wait(51).call(this.frame_215).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-144.7,-139.3);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(120).to({y:-106.85},10).wait(34).to({x:-155.7,y:-139.3},1).wait(51));

	// head
	this.head = new lib.alien5();
	this.head.name = "head";
	this.head.setTransform(-17.05,-65.95,1,1,0,0,0,36.1,95.8);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:36.2,rotation:-14.9983,x:-14.35,y:-65.9},14).to({regX:36.1,rotation:-4.8011,x:-12.3,y:-65.95},15).to({regX:36.2,regY:95.7,rotation:9.4743,x:-15.75,y:-66.05},21).to({regX:36.1,regY:95.8,rotation:0,x:-17.05,y:-65.95},21).wait(1).to({x:-26.9},23).to({x:-17.05},24).wait(1).to({rotation:16.9504,x:-24.15,y:-9.65},10).to({regX:36,rotation:21.4267,x:-25.05},16).to({regX:36.1,rotation:16.9504,x:-24.15},18).to({rotation:-7.9817,x:-23.65,y:-66.45},1).to({regX:36,regY:95.7,rotation:-8.2664,x:-14.2,y:-63.9},22).to({regX:36.1,regY:95.8,rotation:-7.9817,x:-23.65,y:-66.45},28).wait(1));

	// ra
	this.ra = new lib.alien3();
	this.ra.name = "ra";
	this.ra.setTransform(-26.65,-47.65,1,1,0,0,0,2.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.ra).to({regX:2.8,regY:4.1,rotation:-38.7076,x:-22.65,y:-47.7},29).to({regX:2.9,regY:4.2,rotation:0,x:-26.65,y:-47.65},42).wait(1).to({regX:2.8,regY:4.1,rotation:10.2058,x:-31.35,y:-46.35},23).to({regX:2.9,regY:4.2,rotation:0,x:-26.65,y:-47.65},24).wait(1).to({regY:4.1,scaleX:0.3427,scaleY:0.6099,x:-28.55,y:-37.35},10).wait(34).to({regY:4.2,scaleX:1,scaleY:1,rotation:172.0183,x:-30.75,y:-47.05},1).to({regY:4.3,rotation:199.2251,x:-25.55,y:-47.3},22).to({regY:4.2,rotation:172.0183,x:-30.75,y:-47.05},28).wait(1));

	// body
	this.body = new lib.alien4();
	this.body.name = "body";
	this.body.setTransform(-20.3,-26.7,1,1,0,0,0,16.8,49.6);

	this.timeline.addTween(cjs.Tween.get(this.body).to({rotation:7.9631},29).to({rotation:0},42).wait(1).to({regY:49.5,rotation:-14.9983,y:-26.8},23).to({regY:49.6,rotation:0,y:-26.7},24).wait(1).to({y:-14.7},10).wait(34).to({regY:49.5,rotation:-7.9817,x:-21.45,y:-27.25},1).to({regY:49.4,rotation:4.2266,x:-20.2,y:-26.3},22).to({regY:49.5,rotation:-7.9817,x:-21.45,y:-27.25},28).wait(1));

	// la
	this.la = new lib.alien3();
	this.la.name = "la";
	this.la.setTransform(-17.3,-51.85,1,1,-14.9983,0,0,0.9,3.9);

	this.timeline.addTween(cjs.Tween.get(this.la).to({regX:0.8,rotation:7.2214,x:-14.5,y:-52.15},29).to({regX:0.9,rotation:-14.9983,x:-17.3,y:-51.85},42).wait(1).to({rotation:-35.6934,x:-23.15,y:-51.9},23).to({rotation:-14.9983,x:-17.3,y:-51.85},24).wait(1).to({regY:3.8,scaleX:0.2062,scaleY:0.5851,rotation:-14.9977,x:-18.35,y:-41.2},10).wait(34).to({regX:0.8,regY:3.9,scaleX:1,scaleY:1,rotation:0,skewX:-172.9847,skewY:7.0153,x:-22,y:-52.45},1).to({regY:4,skewX:-184.7363,skewY:-4.7363,x:-15.4,y:-51.3},22).to({regY:3.9,skewX:-172.9847,skewY:7.0153,x:-22,y:-52.45},28).wait(1));

	// rl
	this.rl = new lib.alien2();
	this.rl.name = "rl";
	this.rl.setTransform(-26.3,-27,1,1,17.7321,0,0,4.2,3.6);

	this.timeline.addTween(cjs.Tween.get(this.rl).wait(71).to({rotation:32.7312,x:-24.6,y:-26.75},1).to({rotation:-21.9858,x:-27.6,y:-25.25},23).to({rotation:32.7312,x:-24.6,y:-26.75},24).wait(1).to({regX:4.1,scaleX:0.9999,scaleY:0.9999,rotation:2.7315,x:-27.15,y:-19.05},10).to({rotation:2.7315},34).to({regX:4.2,scaleX:1,scaleY:1,rotation:17.7318,x:-24.6,y:-26.7},1).to({regX:4.1,scaleX:0.9999,scaleY:0.9999,rotation:47.7311,x:-24.7,y:-26.8},22).to({regX:4.2,scaleX:1,scaleY:1,rotation:17.7318,x:-24.6,y:-26.7},28).wait(1));

	// rl1
	this.rl1 = new lib.alien1();
	this.rl1.name = "rl1";
	this.rl1.setTransform(-30.1,-16.4,1,1,10.9584,0,0,2,3.5);

	this.timeline.addTween(cjs.Tween.get(this.rl1).wait(71).to({regX:1.9,rotation:40.9565,x:-29.45,y:-17.2},1).to({rotation:-11.2864,x:-23.05,y:-14.95},23).to({rotation:40.9565,x:-29.45,y:-17.2},24).wait(1).to({rotation:2.9977,x:-27.9,y:-17.15},10).to({rotation:2.9977},34).to({regY:3.4,scaleX:0.9999,scaleY:0.9999,rotation:5.7285,x:-28.25,y:-16.6},1).to({rotation:80.7296,x:-31.75,y:-18.55},22).to({rotation:5.7285,x:-28.25,y:-16.6},28).wait(1));

	// ll
	this.ll = new lib.alien2();
	this.ll.name = "ll";
	this.ll.setTransform(-16.7,-26.5,1,1,0,0,0,4.2,3.4);

	this.timeline.addTween(cjs.Tween.get(this.ll).wait(71).to({regY:3.3,rotation:-14.9983,x:-18.65,y:-26.6},1).to({regX:4.1,regY:3.4,rotation:29.9984,x:-18.3,y:-27.3},23).to({regX:4.2,regY:3.3,rotation:-14.9983,x:-18.65,y:-26.6},24).wait(1).to({regY:3.2,rotation:0,x:-17.9,y:-19.45},10).wait(34).to({x:-18.65,y:-26.7},1).wait(51));

	// ll1
	this.ll1 = new lib.alien1();
	this.ll1.name = "ll1";
	this.ll1.setTransform(-15.65,-15.6,1,1,0,0,0,2.1,3.6);

	this.timeline.addTween(cjs.Tween.get(this.ll1).wait(71).to({rotation:-14.9983,x:-14.4},1).to({scaleX:0.9999,scaleY:0.9999,rotation:37.1516,x:-19.7,y:-19.85},15).to({regX:2,rotation:44.1059,x:-20.5,y:-21.25},2).to({rotation:64.9663,x:-21.3,y:-19.35},6).to({regX:1.9,rotation:48.3071,x:-19.95,y:-21.55},5).to({regX:2.1,scaleX:1,scaleY:1,rotation:-14.9983,x:-14.4,y:-15.6},19).wait(1).to({rotation:0,x:-16.7,y:-16.35},10).wait(34).to({x:-17,y:-15.6},1).wait(51));

	// shadow
	this.instance = new lib.shadow();
	this.instance.setTransform(-15.2,2,0.7884,0.308,0,0,0,55.2,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(216));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-155.9,-169.3,201.3,188.4);


(lib.Character14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":167,"win":205};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_166 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_204 = function() {
		this.gotoAndPlay('lose');
	}
	this.frame_264 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(95).call(this.frame_166).wait(38).call(this.frame_204).wait(60).call(this.frame_264).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-170.5,-215.75);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(71).to({x:-138},1).to({x:-179.6},47).to({x:-168.1},24).to({x:-138},23).to({x:-109.4},1).wait(37).to({x:-224.85},1).wait(60));

	// mummy1
	this.instance = new lib.mummy1();
	this.instance.setTransform(-59.85,-134.4,1,1,0,0,0,6.5,7.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-14.9983,x:-46.85,y:-134.65},31).to({rotation:0,x:-59.85,y:-134.4},40).to({x:-46.85,y:-132.45},1).to({regY:7.8,rotation:20.2248,x:-60.3,y:-132.55},47).to({regX:6.4,rotation:27.6654,x:-60.4,y:-132.6},24).to({regX:6.5,regY:7.9,rotation:0,x:-46.85,y:-132.45},23).to({rotation:59.9996,x:-28.3,y:-137.9},1).to({rotation:69.6335,x:-23.9,y:-135.45},17).to({rotation:59.9996,x:-28.3,y:-137.9},20).to({regX:6.7,regY:8,scaleX:0.9999,scaleY:0.9999,rotation:198.3246,x:-76.85,y:-131.05},1).to({regX:6.8,regY:7.9,rotation:174.5544,x:-63.55,y:-134.6},30).to({regX:6.7,regY:8,rotation:198.3246,x:-76.85,y:-131.05},29).wait(1));

	// mummy6
	this.instance_1 = new lib.mummy6();
	this.instance_1.setTransform(-44.05,-151.25,1,1,0,0,0,33.9,74.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:6.2125,x:-30.5},31).to({rotation:0,x:-44.05},40).to({rotation:14.9983,x:-21,y:-151.3},1).to({regX:33.8,rotation:-18.4831,x:-44.35,y:-151.95},47).to({rotation:-3.4836,x:-44.3},24).to({regX:33.9,rotation:14.9983,x:-21,y:-151.3},23).to({rotation:90,x:-13.45,y:-146.55},1).to({rotation:94.2116,x:-7.85,y:-139.3},17).to({rotation:90,x:-13.45,y:-146.55},20).to({regX:33.8,rotation:-13.6836,x:-62.05,y:-151.65},1).to({regX:33.9,rotation:-8.2174,x:-44.05,y:-151.2},30).to({regX:33.8,rotation:-13.6836,x:-62.05,y:-151.65},29).wait(1));

	// mummy3
	this.instance_2 = new lib.mummy3();
	this.instance_2.setTransform(-65.15,-20,1,1,0,0,0,12.8,1.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:14.9983,x:-96.6,y:-26.7},31).to({rotation:0,x:-65.15,y:-20},40).to({rotation:29.9992,x:-92.55,y:-30.2},1).to({regX:12.7,regY:1.6,rotation:-4.0129,x:-76,y:-30.9},11).to({regY:1.5,scaleX:0.9999,scaleY:0.9999,rotation:-10.8718,x:-59.75,y:-26.2},6).to({regX:12.8,regY:1.7,scaleX:1,scaleY:1,rotation:0,x:-40.7,y:-20.4},7).to({regX:12.7,rotation:2.3858,x:-76.85,y:-21.85},16).to({regX:12.8,rotation:29.9992,x:-92.55,y:-30.2},7).to({regX:12.7,regY:1.6,rotation:-4.0129,x:-76,y:-30.9},11).to({regY:1.5,scaleX:0.9999,scaleY:0.9999,rotation:-10.8718,x:-59.75,y:-26.2},6).to({regX:12.8,regY:1.7,scaleX:1,scaleY:1,rotation:0,x:-40.7,y:-20.4},7).to({regX:12.7,rotation:2.3858,x:-76.85,y:-21.85},16).to({regX:12.8,rotation:29.9992,x:-92.55,y:-30.2},7).to({rotation:0,x:-65.15,y:-20},1).wait(98));

	// mummy5
	this.instance_3 = new lib.mummy5();
	this.instance_3.setTransform(-44.05,-86.9,1,1,0,0,0,35.9,67.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({rotation:10.2201,x:-42},31).to({rotation:0,x:-44.05},40).to({regY:67,rotation:14.9983,x:-44,y:-86.95},1).to({regX:35.8,rotation:0,x:-43.05},47).wait(24).to({regX:35.9,rotation:14.9983,x:-44},23).to({regX:35.8,regY:67.1,rotation:29.9992,x:-39.6,y:-85.8},1).to({rotation:35.7065,y:-83.75},17).to({rotation:29.9992,y:-85.8},20).to({regY:67,rotation:-13.6836,x:-46.85,y:-89.25},1).to({regX:35.9,regY:67.1,rotation:0,x:-44.05,y:-86.9},30).to({regX:35.8,regY:67,rotation:-13.6836,x:-46.85,y:-89.25},29).wait(1));

	// mummy4
	this.instance_4 = new lib.mummy4();
	this.instance_4.setTransform(-58.75,-83.6,1,1,0,0,0,14.3,14.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:14.9983,x:-58.85},31).to({rotation:0,x:-58.75},40).to({regX:14.2,rotation:14.9983,x:-58.9,y:-83.65},1).to({rotation:8.1232,x:-50.05,y:-88.25},11).to({regY:14.7,rotation:0,x:-38.35,y:-82.95},13).to({regY:14.8,rotation:14.9983,x:-58.9,y:-83.65},23).to({rotation:8.1232,x:-50.05,y:-88.25},11).to({regY:14.7,rotation:0,x:-38.35,y:-82.95},13).to({regY:14.8,rotation:14.9983,x:-58.9,y:-83.65},23).to({rotation:7.7628,x:-56.35,y:-86.15},1).wait(37).to({regX:14.3,rotation:0,x:-58.75,y:-83.6},1).wait(60));

	// mummy2
	this.instance_5 = new lib.mummy2();
	this.instance_5.setTransform(-61.75,-47.25,1,1,0,0,0,10,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({rotation:45,x:-70.9,y:-47.2},31).to({rotation:0,x:-61.75,y:-47.25},40).to({regX:9.9,rotation:45,x:-71.05},1).to({regX:9.8,scaleX:0.9999,scaleY:0.9999,rotation:35.6057,x:-56.3,y:-53},11).to({rotation:19.1727,x:-47.85,y:-50.35},6).to({regX:9.9,scaleX:1,scaleY:1,rotation:0,x:-37.9,y:-47.05},7).to({regX:9.8,scaleX:0.9999,scaleY:0.9999,rotation:21.3559,x:-64,y:-45.75},16).to({regX:9.9,scaleX:1,scaleY:1,rotation:45,x:-71.05,y:-47.25},7).to({regX:9.8,scaleX:0.9999,scaleY:0.9999,rotation:35.6057,x:-56.3,y:-53},11).to({rotation:19.1727,x:-47.85,y:-50.35},6).to({regX:9.9,scaleX:1,scaleY:1,rotation:0,x:-37.9,y:-47.05},7).to({regX:9.8,scaleX:0.9999,scaleY:0.9999,rotation:21.3559,x:-64,y:-45.75},16).to({regX:9.9,scaleX:1,scaleY:1,rotation:45,x:-71.05,y:-47.25},7).to({regX:10,rotation:0,x:-61.75},1).wait(98));

	// mummy4
	this.instance_6 = new lib.mummy4();
	this.instance_6.setTransform(-38,-80.8,1,1,0,0,0,14.3,17.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(72).to({rotation:14.9983,x:-59.4,y:-81.3},24).to({regX:14.2,rotation:8.4768,x:-50.15,y:-86.3},10).to({regX:14.3,rotation:0,x:-38,y:-80.8},13).to({rotation:14.9983,x:-59.4,y:-81.3},24).to({regX:14.2,rotation:8.4768,x:-50.15,y:-86.3},10).to({regX:14.3,rotation:0,x:-38,y:-80.8},13).wait(38).to({rotation:-46.2019,x:-41.2,y:-81.2},1).to({regX:14.2,regY:17.1,scaleX:0.9999,scaleY:0.9999,rotation:-20.9881,x:-38.85,y:-79.45},30).to({regX:14.3,regY:17.2,scaleX:1,scaleY:1,rotation:-46.2019,x:-41.2,y:-81.2},29).wait(1));

	// mummy3
	this.instance_7 = new lib.mummy3();
	this.instance_7.setTransform(-39,-19.1,1,1,0,0,0,14.1,2.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(72).to({regX:14,rotation:1.7908,x:-77,y:-21.25},17).to({rotation:29.9992,x:-92.55,y:-28.15},7).to({regX:14.1,rotation:-4.7811,x:-69.25,y:-29.1},10).to({scaleX:0.9999,scaleY:0.9999,rotation:-8.5328,x:-59.6,y:-29.4},3).to({regX:14,regY:2.5,scaleX:1,scaleY:1,rotation:-12.2853,x:-54.05,y:-24.95},3).to({regX:14.1,regY:2.6,rotation:0,x:-39,y:-19.1},7).to({regX:14,rotation:1.7908,x:-77,y:-21.25},17).to({rotation:29.9992,x:-92.55,y:-28.15},7).to({regX:14.1,rotation:-4.7811,x:-69.25,y:-29.1},10).to({scaleX:0.9999,scaleY:0.9999,rotation:-8.5328,x:-59.6,y:-29.4},3).to({regX:14,regY:2.5,scaleX:1,scaleY:1,rotation:-12.2853,x:-54.05,y:-24.95},3).to({regX:14.1,regY:2.6,rotation:0,x:-39,y:-19.1},7).wait(38).to({regX:14,rotation:-40.5332,x:1.2,y:-34.45},1).to({regY:2.5,scaleX:0.9999,scaleY:0.9999,rotation:-6.3739,x:-20.95,y:-18.95},14).to({regX:13.9,scaleX:1,scaleY:1,rotation:0.5237,x:-46.4,y:-20.2},16).to({rotation:-20.7102,x:-21.85,y:-20.5},15).to({regX:13.8,scaleX:0.9999,scaleY:0.9999,rotation:-27.789,x:-12.55,y:-23.6},5).to({regX:14,regY:2.6,scaleX:1,scaleY:1,rotation:-40.5332,x:1.2,y:-34.45},9).wait(1));

	// mummy2
	this.instance_8 = new lib.mummy2();
	this.instance_8.setTransform(-36.9,-44.85,1,1,0,0,0,10,6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(72).to({regX:9.9,rotation:25.6493,x:-63.65,y:-45.05},17).to({regX:9.8,rotation:42.5165,x:-72.8,y:-46.45},7).to({scaleX:0.9999,scaleY:0.9999,rotation:24.0305,x:-57.25,y:-52.6},10).to({rotation:18.4842,x:-50.2,y:-53.15},3).to({regX:10,scaleX:1,scaleY:1,rotation:0,x:-36.9,y:-44.85},10).to({regX:9.9,rotation:25.6493,x:-63.65,y:-45.05},17).to({regX:9.8,rotation:42.5165,x:-72.8,y:-46.45},7).to({scaleX:0.9999,scaleY:0.9999,rotation:24.0305,x:-57.25,y:-52.6},10).to({rotation:18.4842,x:-50.2,y:-53.15},3).to({regX:10,scaleX:1,scaleY:1,rotation:0,x:-36.9,y:-44.85},10).wait(38).to({rotation:-45,x:-20.05,y:-56.85},1).to({regX:9.9,rotation:29.9992,x:-30.7,y:-46.05},30).to({regX:10,rotation:-45,x:-20.05,y:-56.85},29).wait(1));

	// mummy1
	this.instance_9 = new lib.mummy1();
	this.instance_9.setTransform(-40.35,-142.8,1,1,0,0,0,-2.8,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({rotation:-14.9983,x:-32.8,y:-138.1},31).to({rotation:0,x:-40.35,y:-142.8},40).to({regY:7.7,rotation:-14.9983,x:-27.25,y:-140.1},1).to({rotation:11.2311,x:-51.8,y:-137.9},47).to({regX:-2.9,rotation:3.5309,x:-51.85},24).to({regX:-2.8,rotation:-14.9983,x:-27.25,y:-140.1},23).to({regX:-2.9,regY:7.8,rotation:46.4752,x:-23.45,y:-143.8},1).to({rotation:51.2109,x:-23.4,y:-142.9},17).to({rotation:46.4752,x:-23.45,y:-143.8},20).to({regX:-2.8,rotation:0,skewX:140.8269,skewY:-39.1731,x:-53.65,y:-138.9},1).to({regY:7.9,skewX:165.7458,skewY:-14.2542,x:-39,y:-136.9},30).to({regY:7.8,skewX:140.8269,skewY:-39.1731,x:-53.65,y:-138.9},29).wait(1));

	// Layer_1
	this.instance_10 = new lib.shadow();
	this.instance_10.setTransform(-44.15,2.6,1.4584,0.5886,0,0,0,55.3,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regX:55.2,regY:55.4,x:-44.25},31).to({regX:55.3,regY:55.3,x:-44.15},40).wait(194));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-225,-235.5,295.3,270.8);


(lib.Character13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":140,"loseloop":146,"win":174,"winloop":182};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_139 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_173 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_209 = function() {
		this.gotoAndPlay('winloop');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(68).call(this.frame_139).wait(34).call(this.frame_173).wait(36).call(this.frame_209).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-175.45,-204.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(71).to({x:-159.9},1).wait(33).to({x:-185.75},17).to({x:-159.9},17).wait(35).to({x:-194.55},8).to({x:-181.9},13).to({x:-194.55},14).wait(1));

	// rarm
	this.rarm = new lib.frank1();
	this.rarm.name = "rarm";
	this.rarm.setTransform(-66.15,-136.35,1,1,0,0,0,7.6,10.8);

	this.timeline.addTween(cjs.Tween.get(this.rarm).to({regX:7.5,rotation:45,x:-66.25,y:-136.4},34).to({regX:7.6,rotation:0,x:-66.15,y:-136.35},37).to({regX:7.5,rotation:-6.2054,x:-55.15,y:-135.5},1).to({regY:10.7,rotation:-11.4361,x:-51.9,y:-134},10).to({regY:10.6,scaleX:0.9999,scaleY:0.9999,rotation:-13.1155,x:-53.4,y:-134.8},10).to({regY:10.8,scaleX:1,scaleY:1,rotation:-6.2054,x:-55.15,y:-135.5},13).to({rotation:13.016,x:-72.85,y:-141.9},17).to({rotation:-6.2054,x:-55.15,y:-135.5},17).to({rotation:-6.2054},1).to({rotation:60.0235,x:-62.2,y:-136.7},6).to({scaleX:0.9999,scaleY:0.9999,rotation:48.984,x:-61,y:-136.6},14).to({scaleX:1,scaleY:1,rotation:60.0235,x:-62.2,y:-136.7},13).to({rotation:-6.2054,x:-55.15,y:-135.5},1).to({regX:7.7,rotation:-99.2085,x:-78.05,y:-139.8},8).to({regX:7.5,regY:10.7,rotation:-52.7071,x:-66.6,y:-137.65},13).to({regX:7.7,regY:10.8,rotation:-99.2085,x:-78.05,y:-139.8},14).wait(1));

	// head
	this.head = new lib.frank7();
	this.head.name = "head";
	this.head.setTransform(-44.5,-151.15,1,1,0,0,0,44,82);

	this.timeline.addTween(cjs.Tween.get(this.head).to({rotation:-9.4676,x:-40,y:-150.65},34).to({rotation:0,x:-44.5,y:-151.15},37).to({regX:43.9,regY:81.9,rotation:-9.4316,x:-20.5,y:-147.05},1).to({rotation:-2.9634,x:-20.45},20).to({rotation:-9.4316,x:-20.5},13).to({x:-46.2,y:-152.4},17).to({x:-20.5,y:-147.05},17).wait(1).to({rotation:35.5678,x:-37.65,y:-133.55},6).to({scaleX:0.9999,scaleY:0.9999,rotation:28.0671,x:-34.75,y:-135.85},14).to({scaleX:1,scaleY:1,rotation:35.5678,x:-37.65,y:-133.55},13).to({rotation:-9.4316,x:-28.7,y:-145.85},1).to({regX:44,scaleX:0.9999,scaleY:0.9999,rotation:-24.4312,x:-42.2,y:-145.9},8).to({regX:43.9,scaleX:1,scaleY:1,rotation:-16.931,x:-35.55,y:-145.85},13).to({regX:44,scaleX:0.9999,scaleY:0.9999,rotation:-24.4312,x:-42.2,y:-145.9},14).wait(1));

	// body
	this.body = new lib.frank6();
	this.body.name = "body";
	this.body.setTransform(-47.1,-93.5,1,1,0,0,0,33.8,61.9);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(71).to({regX:33.7,rotation:10.7064,x:-43,y:-95},1).wait(33).to({regX:33.6,regY:62,rotation:-4.2924,x:-47.05,y:-98.5},17).to({regX:33.7,regY:61.9,rotation:10.7064,x:-43,y:-95},17).wait(1).to({regX:33.6,rotation:1.4689,x:-43.5,y:-94.15},6).to({rotation:3.0081,x:-43.4,y:-94.35},14).to({rotation:1.4689,x:-43.5,y:-94.15},13).wait(1).to({rotation:-13.5299,x:-47.2},8).to({rotation:-6.0288,x:-45.35,y:-94.2},13).to({rotation:-13.5299,x:-47.2,y:-94.15},14).wait(1));

	// rshoe
	this.rshoe = new lib.frank3();
	this.rshoe.name = "rshoe";
	this.rshoe.setTransform(-66.7,-14,1,1,0,0,0,12.2,9.1);

	this.timeline.addTween(cjs.Tween.get(this.rshoe).wait(71).to({regY:9.2,rotation:37.9569,x:-100.45,y:-27.75},1).to({regY:9.1,rotation:-14.9983,x:-24.6,y:-15.45},27).to({regX:12.1,rotation:2.2493,x:-35.15,y:-14.55},4).to({regX:12.2,rotation:0,x:-38.7,y:-14},2).to({x:-45.6},4).to({x:-58},7).to({x:-69.3},6).to({regY:9.2,rotation:37.9569,x:-100.45,y:-27.75},17).wait(1).to({rotation:1.7244,x:-62.9,y:-14.6},6).to({scaleX:0.9999,scaleY:0.9999,rotation:7.7634,x:-69.15,y:-16.85},14).to({scaleX:1,scaleY:1,rotation:1.7244,x:-62.9,y:-14.6},13).to({rotation:1.7244},1).to({regY:9.1,rotation:9.205,x:-63.25,y:-16.25},8).to({regY:9.2,scaleX:0.9999,scaleY:0.9999,rotation:5.4642,x:-63.15,y:-15.45},13).to({regY:9.1,scaleX:1,scaleY:1,rotation:9.205,x:-63.25,y:-16.25},14).wait(1));

	// rleg
	this.rleg = new lib.frank5();
	this.rleg.name = "rleg";
	this.rleg.setTransform(-59.7,-91,1,1,0,0,0,14.3,8.8);

	this.timeline.addTween(cjs.Tween.get(this.rleg).wait(71).to({rotation:14.9983,x:-57.7},1).to({regX:14.2,scaleX:0.9999,scaleY:0.9999,rotation:-30.0009,y:-91.1},27).to({regX:14.3,scaleX:1,scaleY:1,rotation:14.9983,y:-91},40).wait(1).to({regX:14.2,rotation:0,x:-57.8},6).to({rotation:2.4986,x:-57.85,y:-91.05},14).to({rotation:0,x:-57.8,y:-91},13).wait(1).to({rotation:-9.9645},8).to({rotation:-4.9818,y:-91.05},13).to({rotation:-9.9645,y:-91},14).wait(1));

	// rleg1
	this.rleg1 = new lib.frank2();
	this.rleg1.name = "rleg1";
	this.rleg1.setTransform(-62.7,-48.15,1,1,0,0,0,10,4.1);

	this.timeline.addTween(cjs.Tween.get(this.rleg1).wait(71).to({regX:9.8,scaleX:0.9999,scaleY:0.9999,rotation:50.2226,x:-71.9,y:-49.05},1).to({regY:4,rotation:-26.4978,x:-37.35,y:-51.2},27).to({regY:4.1,rotation:50.2226,x:-71.9,y:-49.05},40).wait(1).to({regY:4,rotation:-2.9969,x:-59.95,y:-53.45},6).to({rotation:5.8713,x:-62,y:-52.75},14).to({rotation:-2.9969,x:-59.95,y:-53.45},13).wait(1).to({rotation:12.0019,x:-51.55,y:-53.5},8).to({scaleX:0.9998,scaleY:0.9998,rotation:4.4999,x:-55.85},13).to({scaleX:0.9999,scaleY:0.9999,rotation:12.0019,x:-51.55},14).wait(1));

	// lshoe
	this.lshoe = new lib.frank3();
	this.lshoe.name = "lshoe";
	this.lshoe.setTransform(-44.55,-13.5,1,1,0,0,0,9.5,9.6);

	this.timeline.addTween(cjs.Tween.get(this.lshoe).wait(71).to({x:-22.3,y:-15.1},1).to({regX:9.4,rotation:5.63,x:-55.5,y:-16.4},12).to({regX:9.3,rotation:46.4183,x:-94.9,y:-31.25},15).to({regY:9.7,scaleX:0.9999,scaleY:0.9999,rotation:40.6855,x:-71.55,y:-34},20).to({regX:9.5,regY:9.6,scaleX:1,scaleY:1,rotation:0,x:-22.3,y:-15.1},20).wait(1).to({x:-38.7},6).to({x:-35.95},14).to({x:-38.7},13).wait(1).to({rotation:6.2054,x:-38.3,y:-16.65},8).to({regX:9.4,rotation:3.1026,x:-38.55,y:-15.9},13).to({regX:9.5,rotation:6.2054,x:-38.3,y:-16.65},14).wait(1));

	// lleg
	this.lleg = new lib.frank4();
	this.lleg.name = "lleg";
	this.lleg.setTransform(-38.95,-83.4,1,1,0,0,0,14.3,16);

	this.timeline.addTween(cjs.Tween.get(this.lleg).wait(71).to({rotation:-44.9994,y:-79.05},1).to({regX:14.2,regY:15.8,scaleX:0.9999,scaleY:0.9999,rotation:34.444,x:-39.05,y:-79.2},27).to({regX:14.3,regY:16,scaleX:1,scaleY:1,rotation:-44.9994,x:-38.95,y:-79.05},40).wait(1).to({regX:14.2,rotation:-14.999,x:-39,y:-83},6).to({regY:15.8,scaleX:0.9999,scaleY:0.9999,rotation:-19.9992,x:-39.1,y:-82.55},14).to({regY:16,scaleX:1,scaleY:1,rotation:-14.999,x:-39,y:-83},13).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-29.9987,x:-38.95,y:-83.05},8).to({regY:15.9,rotation:-22.4996,x:-39.1,y:-83.15},13).to({regY:16,rotation:-29.9987,x:-38.95,y:-83.05},14).wait(1));

	// lleg1
	this.lleg1 = new lib.frank2();
	this.lleg1.name = "lleg1";
	this.lleg1.setTransform(-37.85,-46.15,1,1,0,0,0,10,6.1);

	this.timeline.addTween(cjs.Tween.get(this.lleg1).wait(71).to({x:-16,y:-52.25},1).to({regX:9.9,rotation:53.7388,x:-63.45,y:-47.85},27).to({regX:9.8,scaleX:0.9999,scaleY:0.9999,rotation:63.3638,x:-39.8,y:-45.4},20).to({regX:10,scaleX:1,scaleY:1,rotation:0,x:-16,y:-52.25},20).wait(1).to({x:-33,y:-48.85},6).to({x:-30.15,y:-49.4},14).to({x:-33,y:-48.85},13).wait(1).to({regX:9.9,rotation:14.9983,x:-25,y:-48.9},8).to({regX:10,regY:6,rotation:7.4982,x:-29,y:-48.95},13).to({regX:9.9,regY:6.1,rotation:14.9983,x:-25,y:-48.9},14).wait(1));

	// larm
	this.larm = new lib.frank1();
	this.larm.name = "larm";
	this.larm.setTransform(-21.5,-142,1,1,0,0,0,4.7,10);

	this.timeline.addTween(cjs.Tween.get(this.larm).to({rotation:50.7292,y:-141.95},34).to({rotation:0,y:-142},37).to({regY:9.9,rotation:-14.9983,x:-6.7,y:-137.25},1).to({regY:9.8,rotation:-9.0073,x:-6.65,y:-137.35},10).to({regX:4.6,rotation:-4.9013,y:-137.4},10).to({regX:4.7,regY:9.9,rotation:-14.9983,x:-6.7,y:-137.25},13).to({rotation:9.2019,x:-40.05,y:-149.2},17).to({rotation:-14.9983,x:-6.7,y:-137.25},17).wait(1).to({rotation:55.693,x:-21.3,y:-137.3},6).to({regX:4.6,scaleX:0.9999,scaleY:0.9999,rotation:43.9106,x:-18.85,y:-137.4},14).to({regX:4.7,scaleX:1,scaleY:1,rotation:55.693,x:-21.3,y:-137.3},13).to({rotation:-14.9983,x:-6.7,y:-137.25},1).to({rotation:-80.2149,x:-30.45,y:-150.55},8).to({scaleX:0.9999,scaleY:0.9999,rotation:-47.6067,x:-18.6,y:-143.9},13).to({scaleX:1,scaleY:1,rotation:-80.2149,x:-30.45,y:-150.55},14).wait(1));

	// shadow
	this.instance = new lib.shadow();
	this.instance.setTransform(-41.55,0.6,1.2785,0.4986,0,0,0,55.2,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(210));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-194.7,-241.3,271.7,269.5);


(lib.Character12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":133,"win":191};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_190 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_254 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(71).call(this.frame_190).wait(64).call(this.frame_254).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-157.3,-189);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(129).to({y:-116.2},4).wait(57).to({x:-169.8,y:-216.4},1).wait(64));

	// head
	this.head = new lib.skelton6();
	this.head.name = "head";
	this.head.setTransform(-30.65,-129.6,1,1,0,0,0,34.2,72.5);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:34.1,regY:72.4,rotation:12.9297,x:-20.55,y:-127.3},32).to({regX:34.2,regY:72.5,rotation:0,x:-30.65,y:-129.6},39).to({y:-124.8},1).to({regX:34.1,regY:72.4,rotation:-8.2061,x:-30.7,y:-124.9},22).to({regX:34.2,regY:72.5,rotation:0,x:-30.65,y:-124.8},25).wait(4).to({regX:34.1,regY:72.4,rotation:-14.9983,x:-30.85,y:2.05},10).to({y:-1.1},5).to({y:1.6},5).wait(47).to({regX:34.2,regY:72.5,rotation:-8.6876,x:-44.05,y:-124.8},1).to({regX:34.1,rotation:6.311,x:-44.15},31).to({regX:34.2,rotation:-8.6876,x:-44.05},32).wait(1));

	// rshoe
	this.rshoe = new lib.skelton5();
	this.rshoe.name = "rshoe";
	this.rshoe.setTransform(-49.05,-2.3,1,1,0,0,0,6.5,4.9);

	this.timeline.addTween(cjs.Tween.get(this.rshoe).wait(71).to({rotation:29.9992,x:-87.95,y:-13.85},1).to({regY:4.8,rotation:17.8021,x:-69.25,y:-14.85},11).to({scaleX:0.9999,scaleY:0.9999,rotation:11.996,x:-60.75,y:-9},2).to({rotation:-14.6186,x:-41.6,y:-1.85},4).to({rotation:-29.9978,x:-19.25,y:-5.8},5).to({regY:4.9,rotation:-1.1524,x:-27.6,y:-5.1},3).to({regY:4.8,rotation:2.1785,x:-50.8,y:-3.3},8).to({regY:4.9,scaleX:1,scaleY:1,rotation:29.9992,x:-87.95,y:-13.85},14).wait(1).to({rotation:0,x:-88,y:-5.2},13).wait(57).to({x:-53.6,y:-3.25},1).wait(64));

	// la
	this.la = new lib.skelton4();
	this.la.name = "la";
	this.la.setTransform(-7.5,-125.45,1,1,0,0,0,5.9,4.9);

	this.timeline.addTween(cjs.Tween.get(this.la).to({regY:4.8,rotation:-9.0497,x:2.2,y:-120.75},32).to({regY:4.9,rotation:0,x:-7.5,y:-125.45},39).to({y:-120.65},1).to({regY:4.8,rotation:-22.4507,y:-120.75},22).to({regY:4.9,rotation:0,y:-120.65},25).wait(1).to({x:-45.25,y:-26.5},13).wait(24).to({rotation:-6.7104,x:-45.3,y:-26.55},6).to({rotation:0,x:-45.25,y:-26.5},5).to({rotation:-6.7104,x:-45.3,y:-26.55},6).to({rotation:0,x:-45.25,y:-26.5},6).wait(10).to({regX:6,regY:4.8,rotation:-68.7084,x:-14.9,y:-126.75},1).to({regX:5.9,scaleX:0.9999,scaleY:0.9999,rotation:-48.7145,y:-126.7},31).to({regX:6,scaleX:1,scaleY:1,rotation:-68.7084,y:-126.75},32).wait(1));

	// ra
	this.ra = new lib.skelton4();
	this.ra.name = "ra";
	this.ra.setTransform(-62.15,-118,1,1,0,0,0,4.5,4.2);

	this.timeline.addTween(cjs.Tween.get(this.ra).to({regY:4,rotation:-5.5042,x:-52.9,y:-119.05},32).to({regY:4.2,rotation:0,x:-62.15,y:-118},39).to({y:-113.2},1).to({regY:4.1,rotation:-10.953,y:-113.25},22).to({regY:4.2,rotation:0,y:-113.2},25).wait(1).to({x:-77.55,y:-20.95},13).wait(57).to({scaleX:0.9999,scaleY:0.9999,skewX:59.4027,skewY:-120.5973,x:-72.75,y:-112.15},1).to({skewX:39.6556,skewY:-140.3444,x:-72.7},31).to({skewX:59.4027,skewY:-120.5973,x:-72.75},32).wait(1));

	// rl
	this.rl = new lib.skelton1();
	this.rl.name = "rl";
	this.rl.setTransform(-47.75,-63.25,1,1,0,0,0,6.9,6.5);

	this.timeline.addTween(cjs.Tween.get(this.rl).to({regX:6.8,rotation:5.9487,x:-44.4,y:-62.95},32).to({regX:6.9,rotation:0,x:-47.75,y:-63.25},39).to({regX:6.8,rotation:29.9992,x:-47.85,y:-58.45},1).to({scaleX:0.9999,scaleY:0.9999,rotation:-14.9984,x:-47.9,y:-58.5},11).to({rotation:-29.9978,x:-47.8,y:-58.4},11).to({scaleX:1,scaleY:1,rotation:29.9992,x:-47.85,y:-58.45},25).wait(1).to({rotation:89.9991,x:-39.8,y:-3.3},13).wait(57).to({rotation:0,x:-50.35,y:-58.25},1).wait(64));

	// rl1
	this.rl1 = new lib.skelton3();
	this.rl1.name = "rl1";
	this.rl1.setTransform(-49.35,-29.95,1,1,0,0,0,5.3,5);

	this.timeline.addTween(cjs.Tween.get(this.rl1).wait(71).to({rotation:59.9996,x:-63.65,y:-30.1},1).to({regX:5.2,scaleX:0.9999,scaleY:0.9999,rotation:59.9979,x:-42.85,y:-30.05},11).to({regX:5.3,scaleX:1,scaleY:1,rotation:-30.0004,x:-32.45,y:-30.1},11).to({rotation:59.9996,x:-63.65},25).wait(1).to({rotation:89.9991,x:-52,y:-6.4},13).wait(57).to({regX:5.2,rotation:0,x:-51,y:-30.5},1).wait(64));

	// body
	this.body = new lib.skelton2();
	this.body.name = "body";
	this.body.setTransform(-40.85,-69.75,1,1,0,0,0,29.9,66.8);

	this.timeline.addTween(cjs.Tween.get(this.body).to({rotation:5.9487,x:-36.75,y:-68.65},32).to({rotation:0,x:-40.85,y:-69.75},39).to({y:-64.95},1).wait(48).to({rotation:-105.0002,x:-12.45,y:-15.1},13).wait(57).to({regX:29.8,rotation:-10.7206,x:-40.9,y:-64.9},1).to({rotation:-10.7206},31).wait(33));

	// ll
	this.ll = new lib.skelton1();
	this.ll.name = "ll";
	this.ll.setTransform(-25.25,-68.05,1,1,0,0,0,6.9,6.4);

	this.timeline.addTween(cjs.Tween.get(this.ll).to({regY:6.3,rotation:5.9487,x:-21.45,y:-65.5},32).to({regY:6.4,rotation:0,x:-25.25,y:-68.05},39).to({regY:6.3,rotation:-22.2131,x:-29.65,y:-65.35},1).to({scaleX:0.9999,scaleY:0.9999,rotation:37.7873,y:-65.2},22).to({scaleX:1,scaleY:1,rotation:-22.2131,y:-65.35},25).to({rotation:-22.2131},1).to({regX:6.8,rotation:-82.2133,x:-39.65,y:-4.25},13).wait(57).to({rotation:-7.2126,x:-29.75,y:-65.35},1).to({rotation:-7.2126},31).wait(33));

	// lshoe
	this.lshoe = new lib.skelton5();
	this.lshoe.name = "lshoe";
	this.lshoe.setTransform(-25.7,-4,1,1,0,0,0,6.2,4.9);

	this.timeline.addTween(cjs.Tween.get(this.lshoe).to({regY:4.8,rotation:5.2117,x:-25.75,y:-4.1},32).to({regY:4.9,rotation:0,x:-25.7,y:-4},39).to({regY:4.8,rotation:-14.9983,x:-10.35,y:-5.3},1).to({rotation:0.4127,x:-23.45,y:-5.85},3).to({regX:6.1,scaleX:0.9999,scaleY:0.9999,rotation:0.3016,x:-40.3,y:-6.35},5).to({regX:6,rotation:0.2343,x:-50.1,y:-6.95},3).to({regX:6.1,scaleX:1,scaleY:1,rotation:75.001,x:-75.9,y:-38.8},11).to({regX:6,scaleX:0.9999,scaleY:0.9999,rotation:-6.5966,x:-51.8,y:-15.05},9).to({regX:6.2,scaleX:1,scaleY:1,rotation:-14.9983,x:-10.35,y:-5.3},16).wait(1).to({rotation:0},13).wait(57).to({x:-25.95,y:-4.95},1).wait(64));

	// ll1
	this.ll1 = new lib.skelton3();
	this.ll1.name = "ll1";
	this.ll1.setTransform(-25.3,-33.45,1,1,0,0,0,5.9,4.9);

	this.timeline.addTween(cjs.Tween.get(this.ll1).wait(71).to({regY:4.8,rotation:-14.9983,x:-17.3,y:-35.2},1).to({regX:5.8,scaleX:0.9999,scaleY:0.9999,rotation:33.2429,x:-33.55,y:-33.8},11).to({regX:5.7,regY:4.7,rotation:81.4876,x:-46.9,y:-41.05},11).to({regX:5.9,regY:4.8,scaleX:1,scaleY:1,rotation:-14.9983,x:-17.3,y:-35.2},25).wait(1).to({regY:4.7,rotation:-89.9983,x:-28.4,y:-4.2},13).wait(57).to({regX:5.8,regY:4.8,rotation:0,x:-24.1,y:-35.15},1).wait(64));

	// Layer_1
	this.instance = new lib.shadow();
	this.instance.setTransform(-34.45,-4.5,1.3908,0.5416,0,0,0,55.2,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-29.25,y:1.1},32).wait(223));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-170,-216.6,256.5,249.2);


(lib.Character11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":129,"win":168,"winloop":179};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_167 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_229 = function() {
		this.gotoAndPlay('winloop');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(48).call(this.frame_167).wait(62).call(this.frame_229).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-170.65,-157.95);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(120).to({x:-157.15},9).wait(38).to({x:-168.65},1).to({x:-199.85,y:-158.15},11).to({x:-183.45},24).to({x:-199.85},26).wait(1));

	// rarm
	this.rarm = new lib.witch5();
	this.rarm.name = "rarm";
	this.rarm.setTransform(-54.8,-103.55,1,1,0,0,0,32,4.7);

	this.timeline.addTween(cjs.Tween.get(this.rarm).to({regY:4.6,rotation:-14.9983,x:-54.85,y:-103.6},47).to({regY:4.7,rotation:0,x:-54.8,y:-103.55},24).to({regX:31.9,regY:4.6,rotation:25.2391,x:-48.7,y:-103.7},1).to({regY:4.5,rotation:-13.2063,x:-60.95,y:-102.95},22).to({regY:4.6,rotation:25.2391,x:-48.7,y:-103.7},25).wait(1).to({regY:4.5,rotation:-39.7042,x:-48.75,y:-103.75},9).to({regY:4.4,scaleX:0.9999,scaleY:0.9999,rotation:-15.4602,y:-103.85},18).to({regY:4.5,scaleX:1,scaleY:1,rotation:-39.7042,y:-103.75},20).to({regY:4.6,rotation:25.2391,x:-48.7,y:-103.7},1).to({regY:4.5,rotation:-19.7602,x:-67.65,y:-103.75},11).to({rotation:-19.7602,x:-58.2,y:-92.55},24).to({x:-67.65,y:-103.75},26).wait(1));

	// head
	this.head = new lib.witch6();
	this.head.name = "head";
	this.head.setTransform(-34.35,-123.35,1,1,0,0,0,55.3,97.6);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:55.2,regY:97.5,rotation:5.983,x:-34.4,y:-123.45},33).to({regX:55.3,regY:97.6,rotation:0,x:-34.35,y:-123.35},38).wait(1).to({regX:55.2,regY:97.7,rotation:10.7066,x:-47.05,y:-122.5},22).to({regX:55.3,regY:97.6,rotation:0,x:-34.35,y:-123.35},25).wait(1).to({regX:55.4,regY:97.5,rotation:48.4944,x:-35,y:-115.2},9).to({rotation:48.4951,x:-35.1},18).to({rotation:48.4944,x:-35},20).to({regX:55.3,regY:97.6,rotation:0,x:-34.35,y:-123.35},1).to({rotation:-18.7391,x:-53.4,y:-124.8},11).to({regX:55.2,regY:97.5,rotation:-3.7393,x:-41.3,y:-110.2},24).to({regX:55.3,regY:97.6,rotation:-18.7391,x:-53.4,y:-124.8},26).wait(1));

	// body
	this.body = new lib.witch4();
	this.body.name = "body";
	this.body.setTransform(-48.1,-26.95,1,1,0,0,0,42.1,107.5);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(71).to({regX:42,rotation:4.4992,x:-48.25,y:-27},1).to({rotation:-3.9592,x:-49.45,y:-26.95},22).to({rotation:4.4992,x:-48.25,y:-27},25).wait(49).to({rotation:-10.4992,x:-48.2,y:-31},11).to({rotation:-2.7533,x:-48.25,y:-15.75},24).to({rotation:-10.4992,x:-48.2,y:-31},26).wait(1));

	// rshoe
	this.rshoe = new lib.witch2();
	this.rshoe.name = "rshoe";
	this.rshoe.setTransform(-71,-13.65,1,1,0,0,0,10.5,1.1);

	this.timeline.addTween(cjs.Tween.get(this.rshoe).wait(71).to({regY:1,rotation:14.9983,y:-20.15},1).to({regX:10.4,rotation:-14.9985,x:-28.5,y:-15.7},4).to({regX:10.3,regY:0.8,scaleX:0.9999,scaleY:0.9999,rotation:6.6652,x:-38.1,y:-17.25},2).to({regX:10.5,regY:1,scaleX:1,scaleY:1,rotation:14.9983,x:-71,y:-20.15},3).wait(2).to({regX:10.4,rotation:-14.9985,x:-28.5,y:-15.7},10).to({regX:10.3,regY:0.8,scaleX:0.9999,scaleY:0.9999,rotation:6.6652,x:-38.1,y:-17.25},2).to({regX:10.5,regY:1,scaleX:1,scaleY:1,rotation:14.9983,x:-71,y:-20.15},3).wait(2).to({regX:10.4,rotation:-14.9985,x:-28.5,y:-15.7},13).to({regX:10.3,regY:0.8,scaleX:0.9999,scaleY:0.9999,rotation:6.6652,x:-38.1,y:-17.25},2).to({regX:10.5,regY:1,scaleX:1,scaleY:1,rotation:14.9983,x:-71,y:-20.15},3).wait(2).to({regX:10.4,rotation:2.2142,x:-63.15,y:-15.75},9).wait(38).to({regX:10.5,rotation:14.9983,x:-71,y:-20.15},1).to({regX:10.4,regY:0.9,rotation:29.9969,x:-58.95,y:-19.7},11).to({regY:0.8,rotation:11.5327,x:-67.6,y:-12.7},24).to({regY:0.9,rotation:29.9969,x:-58.95,y:-19.7},26).wait(1));

	// lshoe
	this.lshoe = new lib.witch2();
	this.lshoe.name = "lshoe";
	this.lshoe.setTransform(-32.65,-16.2,1,1,0,0,0,12.1,0.6);

	this.timeline.addTween(cjs.Tween.get(this.lshoe).wait(71).to({x:-33.45},1).to({rotation:14.9983,x:-76.05},4).to({regX:12,regY:0.5,rotation:26.6636,x:-68.7,y:-25.25},2).to({regX:12.2,rotation:-14.9983,x:-32.95,y:-17.2},3).to({regX:12.1,regY:0.6,rotation:0,x:-33.45,y:-16.2},2).to({rotation:14.9983,x:-76.05},10).to({regX:12,regY:0.5,rotation:26.6636,x:-68.7,y:-25.25},2).to({regX:12.2,rotation:-14.9983,x:-32.95,y:-17.2},3).to({regX:12.1,regY:0.6,rotation:0,x:-33.45,y:-16.2},2).to({rotation:14.9983,x:-76.05},13).to({regX:12,regY:0.5,rotation:26.6636,x:-68.7,y:-25.25},2).to({regX:12.2,rotation:-14.9983,x:-32.95,y:-17.2},3).to({rotation:-7.4985,x:-33.25,y:-16.7},1).wait(1).to({regX:12.1,scaleX:0.9999,scaleY:0.9999,rotation:-0.0367,x:-38.15,y:-16.3},9).to({rotation:-0.0367},18).wait(20).to({regX:12.2,scaleX:1,scaleY:1,rotation:-7.4985,x:-33.25,y:-16.7},1).to({scaleX:0.9999,scaleY:0.9999,rotation:22.5002,x:-29.75,y:-21.9},11).to({regX:12.1,rotation:7.5005,x:-36.2,y:-15.9},24).to({regX:12.2,rotation:22.5002,x:-29.75,y:-21.9},26).wait(1));

	// larm
	this.larm = new lib.witch3();
	this.larm.name = "larm";
	this.larm.setTransform(-33.1,-99.8,1,1,0,0,0,9.7,65.6);

	this.timeline.addTween(cjs.Tween.get(this.larm).to({regX:9.6,regY:65.5,rotation:19.9939,x:-33.15,y:-99.9},23).to({rotation:-9.4751,x:-33.2},24).to({regX:9.7,regY:65.6,rotation:0,x:-33.1,y:-99.8},24).to({regX:9.6,regY:65.5,rotation:21.7483,y:-99.9},1).to({regX:9.7,rotation:-8.2503,x:-33,y:-99.95},22).to({regX:9.6,rotation:21.7483,x:-33.1,y:-99.9},25).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:95.4131,x:-33.05},9).to({regX:9.5,rotation:60.6905,x:-33.2,y:-100},18).to({regX:9.6,rotation:95.4131,x:-33.05,y:-99.9},20).to({scaleX:1,scaleY:1,rotation:21.7483,x:-33.1},1).to({rotation:-17.4755,x:-39.8,y:-100.95},11).to({rotation:19.5188,x:-39.75,y:-90.15},24).to({rotation:-17.4755,x:-39.8,y:-100.95},26).wait(1));

	// shadow
	this.instance = new lib.shadow();
	this.instance.setTransform(-44.15,-2.5,1.6501,0.7025,0,0,0,55.2,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(230));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-230.4,263.8,266.8);


(lib.Character10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":134,"win":155};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_154 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_209 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(35).call(this.frame_154).wait(55).call(this.frame_209).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-191.55,-184);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(120).to({x:-193.8,y:-138.15},14).wait(20).to({x:-191.55,y:-184},1).to({x:-206.5},26).to({x:-191.55},28).wait(1));

	// ra
	this.ra = new lib.wolf1();
	this.ra.name = "ra";
	this.ra.setTransform(-65,-94.5,1,1,0,0,0,13.5,13.6);

	this.timeline.addTween(cjs.Tween.get(this.ra).to({x:-39.95,y:-104.95},33).to({x:-65,y:-94.5},38).wait(1).to({regX:13.4,rotation:6.9817,x:-67.1,y:-89.7},23).to({regX:13.5,rotation:0,x:-65,y:-94.5},24).wait(1).to({regX:13.3,rotation:-22.9812,x:-104.85,y:-19.7},14).to({regY:13.5,scaleX:0.9999,scaleY:0.9999,rotation:-16.2778,x:-104.9,y:-19.8},10).to({regY:13.6,scaleX:1,scaleY:1,rotation:-22.9812,x:-104.85,y:-19.7},10).to({regX:13.4,rotation:11.4699,x:-65.05,y:-89.7},1).to({regX:13.3,scaleX:0.9999,scaleY:0.9999,rotation:41.4689,x:-77.7,y:-110.3},26).to({regX:13.4,scaleX:1,scaleY:1,rotation:11.4699,x:-65.05,y:-89.7},28).wait(1));

	// head
	this.head = new lib.wolf5();
	this.head.name = "head";
	this.head.setTransform(-61.95,-134.3,1,1,0,0,0,48.6,84.5);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:48.5,rotation:-1.8197,x:-32.4,y:-137.15},33).to({regX:48.6,rotation:0,x:-61.95,y:-134.3},38).wait(1).to({x:-62.75,y:-126.05},23).to({x:-61.95,y:-134.3},24).wait(1).to({regX:48.5,regY:84.6,rotation:70.4829,x:-74.55,y:-30.25},14).to({regY:84.7,rotation:62.2838,x:-74.6,y:-30.15},10).to({regY:84.6,rotation:70.4829,x:-74.55,y:-30.25},10).to({regX:48.6,regY:84.5,rotation:0,x:-63.45,y:-126.8},1).to({regX:48.5,rotation:-38.7045,x:-78.55,y:-146.35},26).to({regX:48.6,rotation:0,x:-63.45,y:-126.8},28).wait(1));

	// rl1
	this.rl1 = new lib.wolf3();
	this.rl1.name = "rl1";
	this.rl1.setTransform(-118.8,-41.2,1,1,16.0367,0,0,7.5,4.8);

	this.timeline.addTween(cjs.Tween.get(this.rl1).to({rotation:6.9447,x:-75.95,y:-34.25},33).to({rotation:16.0367,x:-118.8,y:-41.2},38).wait(1).to({rotation:-20.9208,x:-106.5,y:-26.95},5).to({regY:4.7,scaleX:0.9999,scaleY:0.9999,rotation:-32.4593,x:-89.7,y:-20.45},6).to({regY:4.8,scaleX:1,scaleY:1,rotation:12.7384,x:-60.75,y:-41.55},12).to({regX:7.4,regY:4.7,scaleX:0.9999,scaleY:0.9999,rotation:-4.8877,x:-92.95,y:-20.55},8).to({regX:7.3,scaleX:0.8642,rotation:-2.0097,x:-106.1,y:-22.75},6).to({regX:7.5,regY:4.8,scaleX:1,scaleY:1,rotation:16.0367,x:-118.8,y:-41.2},10).wait(1).to({regX:7.4,regY:4.7,scaleX:0.9999,scaleY:0.9999,rotation:-18.9816,x:-169.55,y:-6.65},14).to({rotation:-18.9816},20).to({regX:7.5,regY:4.8,scaleX:1,scaleY:1,rotation:16.0367,x:-118.8,y:-41.2},1).to({regX:7.4,scaleX:0.9999,scaleY:0.9999,rotation:20.5129,x:-114.35,y:-45.1},26).to({regX:7.5,scaleX:1,scaleY:1,rotation:16.0367,x:-118.8,y:-41.2},28).wait(1));

	// rl
	this.rl = new lib.wolf2();
	this.rl.name = "rl";
	this.rl.setTransform(-79.8,-60.15,1,1,14.9985,0,0,40.1,11.6);

	this.timeline.addTween(cjs.Tween.get(this.rl).to({regY:11.5,rotation:0,x:-45.75,y:-62.45},33).to({regY:11.6,rotation:14.9985,x:-79.8,y:-60.15},38).wait(1).to({regX:40.2,regY:11.5,rotation:-113.0549,x:-94.9,y:-65.5},23).to({regY:11.3,scaleX:0.9999,scaleY:0.9999,rotation:-47.6223,x:-90.1,y:-64},8).to({regX:40.1,regY:11.6,scaleX:1,scaleY:1,rotation:14.9985,x:-79.8,y:-60.15},16).wait(1).to({regX:40,regY:11.5,scaleX:0.9999,scaleY:0.9999,rotation:15.9793,x:-134.65,y:-23},14).wait(20).to({regY:11.6,scaleX:1,scaleY:1,rotation:29.9973,x:-79.85,y:-49.25},1).to({regY:11.5,scaleX:0.9999,scaleY:0.9999,rotation:-0.0017,x:-81.25,y:-72.35},26).to({regY:11.6,scaleX:1,scaleY:1,rotation:29.9973,x:-79.85,y:-49.25},28).wait(1));

	// body
	this.body = new lib.wolf4();
	this.body.name = "body";
	this.body.setTransform(-79.85,-60.2,1,1,20.9796,0,0,50.9,85.2);

	this.timeline.addTween(cjs.Tween.get(this.body).to({regX:51,regY:85.1,rotation:19.5,x:-45.4,y:-69.1},33).to({regX:50.9,regY:85.2,rotation:20.9796,x:-79.85,y:-60.2},38).wait(1).to({regX:50.8,regY:85.1,rotation:39.4608,x:-104.2,y:-61.75},23).to({regX:50.9,regY:85.2,rotation:20.9796,x:-79.85,y:-60.2},24).wait(1).to({rotation:91.4629,x:-150.3,y:-22.2},14).wait(20).to({rotation:20.9796,x:-79.85,y:-49.3},1).to({rotation:5.9805,x:-82.35,y:-80.75},26).to({rotation:20.9796,x:-79.85,y:-49.3},28).wait(1));

	// ll1
	this.ll1 = new lib.wolf3();
	this.ll1.name = "ll1";
	this.ll1.setTransform(-57.6,-45.15,1,1,12.2276,0,0,7.8,3.6);

	this.timeline.addTween(cjs.Tween.get(this.ll1).to({rotation:7.2081,x:-57.55},33).to({rotation:12.2276,x:-57.6},38).wait(1).to({regX:7.7,regY:3.5,rotation:14.9983,x:-130.65,y:-48},23).to({scaleX:0.9999,scaleY:0.9999,rotation:-18.6387,x:-106.3,y:-38.45},8).to({regX:7.8,regY:3.6,scaleX:1,scaleY:1,rotation:12.2276,x:-57.6,y:-45.15},16).to({rotation:12.2276},1).to({regX:7.7,rotation:-32.771,x:-142.2,y:-12.8},14).wait(20).to({rotation:27.2266,x:-71.55,y:-56},1).to({rotation:32.2015,x:-72.35,y:-59.25},26).to({rotation:27.2266,x:-71.55,y:-56},28).wait(1));

	// la
	this.la = new lib.wolf1();
	this.la.name = "la";
	this.la.setTransform(-57.1,-98.75,1,1,-12.7223,0,0,23.2,28.6);

	this.timeline.addTween(cjs.Tween.get(this.la).to({regX:23.4,regY:28.7,scaleX:0.9999,scaleY:0.9999,rotation:15.4007,x:-25.9,y:-110.2},33).to({regX:23.2,regY:28.6,scaleX:1,scaleY:1,rotation:-12.7223,x:-57.1,y:-98.75},38).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-12.7226,x:-45.55,y:-94.65},23).to({scaleX:1,scaleY:1,rotation:-12.7223,x:-57.1,y:-98.75},24).wait(1).to({regX:23.1,regY:28.7,scaleX:0.9999,scaleY:0.9999,rotation:5.5662,x:-106.35,y:-13.7},14).to({rotation:5.5662},20).to({regX:23.2,scaleX:1,scaleY:1,rotation:2.2765,x:-59.45,y:-96.45},1).to({regX:23.1,scaleX:0.9999,scaleY:0.9999,rotation:32.2747,x:-68.7,y:-105.15},26).to({regX:23.2,scaleX:1,scaleY:1,rotation:2.2765,x:-59.45,y:-96.45},28).wait(1));

	// ll
	this.ll = new lib.wolf2();
	this.ll.name = "ll";
	this.ll.setTransform(-68.85,-72.05,1,1,-78.9826,0,0,32.7,19);

	this.timeline.addTween(cjs.Tween.get(this.ll).to({regX:32.6,rotation:-24.2341,x:-44.85,y:-71.45},33).to({regX:32.7,rotation:-78.9826,x:-68.85,y:-72.05},38).wait(1).to({regX:32.6,scaleX:0.9999,scaleY:0.9999,rotation:-28.1129,x:-82.35,y:-79.35},13).to({regY:18.9,rotation:11.016,x:-102.45,y:-61.85},10).to({regX:32.7,regY:19,scaleX:1,scaleY:1,rotation:-78.9826,x:-68.85,y:-72.05},24).to({rotation:-78.9826},1).to({regX:32.6,regY:18.9,scaleX:0.9999,scaleY:0.9999,rotation:-18.9824,x:-123.75,y:-39.8},14).wait(20).to({regX:32.7,rotation:-48.9822,x:-68.9,y:-72.7},1).to({regX:32.8,scaleX:0.9998,scaleY:0.9998,rotation:-60.6488,x:-73.3,y:-85.85},21).to({regX:32.7,scaleX:0.9999,scaleY:0.9999,rotation:-63.982,x:-77.1,y:-89.35},5).to({regX:32.6,scaleX:0.9998,scaleY:0.9998,rotation:-57.983,x:-72.5,y:-85.9},5).to({regX:32.7,scaleX:0.9999,scaleY:0.9999,rotation:-33.982,x:-68.9,y:-72.2},23).wait(1));

	// shadow
	this.instance = new lib.shadow();
	this.instance.setTransform(-51.3,0.9,1.8924,0.5678,0,0,0,55.2,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(210));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-206.7,-250.4,262.5,284.4);


(lib.Character9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":126,"win":138,"winloop":144};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_137 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_168 = function() {
		this.gotoAndPlay('winloop');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(18).call(this.frame_137).wait(31).call(this.frame_168).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-151.7,-164.15);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(120).to({x:-164.45,y:-137.05},6).wait(11).to({x:-151.7,y:-164.15},1).to({x:-172},6).wait(25));

	// clown7
	this.instance = new lib.clown7();
	this.instance.setTransform(-42.15,-90.5,1,1,0,0,0,25.2,152.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-33.3,y:-92.9},13).to({x:-29.15,y:-90.5},16).to({x:-32.95,y:-86.9},20).to({x:-42.15,y:-90.5},22).to({regX:25.1,rotation:-9.2214,x:-61.95,y:-90.45},1).to({regX:25,regY:152.6,rotation:-3.4862,x:-50.95,y:-90.2},20).to({regX:25.1,regY:152.7,rotation:-9.2214,x:-61.95,y:-90.45},27).wait(1).to({x:-52.75,y:-55.65},6).to({y:-51.05},5).to({y:-55.65},6).to({x:-61.95,y:-90.45},1).to({regY:152.6,rotation:-9.2198,x:-74.3,y:-91.1},2).to({regY:152.7,rotation:1.5232,x:-99.05,y:-85.8},4).to({rotation:-9.2214,y:-92.25},11).to({rotation:1.5232,y:-85.8},13).wait(1));

	// clown1
	this.instance_1 = new lib.clown1();
	this.instance_1.setTransform(-49.3,-106.3,1,1,0,0,0,4.6,3.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:4.5,rotation:-1.0142,x:-42.1,y:-102.95},29).to({regX:4.6,rotation:0,x:-49.3,y:-106.3},42).to({rotation:45},1).to({regX:4.5,regY:3.7,scaleX:0.9999,scaleY:0.9999,rotation:0,x:-49.25,y:-106.5},20).to({regX:4.6,regY:3.8,scaleX:1,scaleY:1,rotation:45,x:-49.3,y:-106.3},27).wait(1).to({regY:3.7,scaleX:0.9999,scaleY:0.9999,rotation:-48.9282,x:-71.05,y:-60.35},6).to({regX:4.5,regY:3.6,rotation:-43.9835,x:-71.15},5).to({regX:4.6,regY:3.7,rotation:-48.9282,x:-71.05},6).to({regY:3.8,scaleX:1,scaleY:1,rotation:45,x:-49.3,y:-106.3},1).to({rotation:84.2383,x:-57.35,y:-98.7},6).to({y:-106.25},11).to({y:-98.7},13).wait(1));

	// head
	this.head = new lib.clown6();
	this.head.name = "head";
	this.head.setTransform(-14.55,-112.6,1,1,0,0,0,23.4,74.8);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:23.2,regY:74.7,rotation:-2.7743,x:-6.85,y:-104.05},29).to({regX:23.4,regY:74.8,rotation:0,x:-14.55,y:-112.6},42).to({regY:74.7,rotation:-8.9716,x:-14.6,y:-112.65},1).to({rotation:-8.9719,x:-5.65,y:-105.8},20).to({rotation:-8.9716,x:-14.6,y:-112.65},27).wait(1).to({rotation:21.0275,x:-46.95,y:-62.55},6).to({rotation:21.0275,y:-67.7},5).to({y:-62.55},6).to({rotation:-8.9716,x:-14.6,y:-112.65},1).to({regX:23.5,rotation:-10.0125,x:-32,y:-116.25},6).to({regX:23.4,rotation:-30.2096,x:-27.2,y:-117.1},11).to({regX:23.5,rotation:-10.0125,x:-32,y:-116.25},13).wait(1));

	// clown5
	this.instance_2 = new lib.clown5();
	this.instance_2.setTransform(-53.5,-15.45,1,1,0,0,0,19.4,16.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(71).to({rotation:14.9983,x:-74.3,y:-18.2},1).to({scaleX:0.9999,scaleY:0.9999,rotation:30.6751,x:-77.45,y:-21.75},5).to({rotation:16.4879,x:-63.75,y:-19.3},6).to({scaleX:1,scaleY:1,rotation:-20.4417,x:-32.45,y:-19.5},9).to({regX:19.3,regY:16.4,scaleX:0.9999,scaleY:0.9999,rotation:3.7439,x:-43.4,y:-16.75},7).to({regX:19.4,regY:16.6,scaleX:1,scaleY:1,rotation:14.9983,x:-74.3,y:-18.2},20).wait(1).to({regX:19.3,scaleX:0.9999,scaleY:0.9999,rotation:-63.7364,x:-34.5,y:0.45},6).wait(11).to({regX:19.4,scaleX:1,scaleY:1,rotation:14.9983,x:-74.3,y:-18.2},1).to({rotation:0,x:-49.1,y:-14.65},6).wait(25));

	// clown4
	this.instance_3 = new lib.clown4();
	this.instance_3.setTransform(-44.5,-68.75,1,1,0,0,0,26.2,88.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:26.1,rotation:8.7097,x:-43,y:-65.1},29).to({regX:26.2,rotation:0,x:-44.5,y:-68.75},42).wait(1).to({rotation:3.4817,x:-44.55},20).to({rotation:0,x:-44.5},27).wait(1).to({x:-66.35,y:-18},6).wait(11).to({x:-44.5,y:-68.75},1).to({regX:26.1,rotation:-14.9983,x:-44.65,y:-61.35},6).to({x:-44.6,y:-68.7},11).to({x:-44.65,y:-61.35},13).wait(1));

	// clown3
	this.instance_4 = new lib.clown3();
	this.instance_4.setTransform(-56.9,-64.7,1,1,0,0,0,10.8,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(71).to({regX:10.7,rotation:29.9992,x:-57},1).to({rotation:-5.1995,x:-55,y:-66.05},20).to({rotation:-5.0645,x:-53.85,y:-65.75},7).to({rotation:29.9992,x:-57,y:-64.7},20).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-59.9974,x:-86.05,y:-12.45},6).wait(11).to({scaleX:1,scaleY:1,rotation:29.9992,x:-57,y:-64.7},1).to({rotation:-14.999,x:-51.8,y:-63.25},6).to({rotation:14.9985,x:-46.95,y:-64.7},11).to({rotation:-14.999,x:-51.8,y:-63.25},13).wait(1));

	// clown2
	this.instance_5 = new lib.clown2();
	this.instance_5.setTransform(-50.2,-36.8,1,1,0,0,0,10.7,6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(71).to({rotation:21.9857,x:-61.3,y:-40.2},1).to({regX:10.6,scaleX:0.9999,scaleY:0.9999,rotation:35.6219,x:-60.05,y:-39.1},5).to({regY:6.1,rotation:18.9852,x:-54.3,y:-37.6},6).to({regX:10.7,regY:6,scaleX:1,scaleY:1,rotation:-38.0142,x:-43.05,y:-40.4},9).to({scaleX:0.9999,scaleY:0.9999,rotation:-7.4599,x:-43.35},7).to({scaleX:1,scaleY:1,rotation:21.9857,x:-61.3,y:-40.2},20).wait(1).to({rotation:-90.7571,x:-57.9,y:-6.3},6).to({rotation:-90.7571},11).to({rotation:21.9857,x:-61.3,y:-40.2},1).to({rotation:11.0424,x:-39.75,y:-40.05},6).to({rotation:-3.9566,x:-46,y:-40.55},11).to({rotation:11.0424,x:-39.75,y:-40.05},13).wait(1));

	// clown3
	this.instance_6 = new lib.clown3();
	this.instance_6.setTransform(-35.3,-65.15,1,1,0,0,0,10.2,5.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(71).to({regY:5.8,rotation:-22.9421,y:-65.2},1).to({rotation:37.0572},20).to({rotation:-22.9421},27).to({rotation:-22.9421},1).to({rotation:-37.9408,x:-64.7,y:-39.55},6).wait(11).to({rotation:-22.9421,x:-35.3,y:-65.2},1).to({rotation:-31.7163,x:-23.45,y:-58.35},6).to({rotation:-1.7182,x:-26.1,y:-65.2},11).to({rotation:-31.7163,x:-23.45,y:-58.35},13).wait(1));

	// clown5
	this.instance_7 = new lib.clown5();
	this.instance_7.setTransform(-29.3,-20,1,1,0,0,0,19.4,14.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(71).to({regY:14.8,rotation:-14.9983,x:-10.05,y:-22.45},1).to({rotation:3.8806,x:-22.85,y:-22.85},5).to({regX:19.3,scaleX:0.9999,scaleY:0.9999,rotation:4.6584,x:-40.8,y:-25.15},7).to({regX:19.4,scaleX:1,scaleY:1,rotation:37.6881,x:-61.1,y:-29.35},8).to({scaleX:0.9999,scaleY:0.9999,rotation:25.3677,x:-46.9,y:-29.1},14).to({scaleX:1,scaleY:1,rotation:-14.9983,x:-10.05,y:-22.45},13).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-59.9983,x:-26.15,y:-9.6},6).wait(11).to({scaleX:1,scaleY:1,rotation:-14.9983,x:-10.05,y:-22.45},1).to({rotation:0,x:-14.9,y:-19.55},6).wait(25));

	// clown2
	this.instance_8 = new lib.clown2();
	this.instance_8.setTransform(-27.45,-38.95,1,1,0,0,0,10.5,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(71).to({regX:10.6,rotation:-29.9996,x:-17.85,y:-44.7},1).to({rotation:39.1899,x:-43.35,y:-43.5},20).to({regX:10.5,scaleX:0.9999,scaleY:0.9999,rotation:48.3113,x:-29.65,y:-40.65},14).to({regX:10.6,scaleX:1,scaleY:1,rotation:-29.9996,x:-17.85,y:-44.7},13).wait(1).to({rotation:-75.001,x:-40.4,y:-24.3},6).wait(11).to({rotation:-29.9996,x:-17.85,y:-44.7},1).to({regX:10.5,rotation:14.9982,x:-5.7,y:-40.65},6).to({regX:10.6,rotation:-15.0007,x:-17.2,y:-44.05},11).to({regX:10.5,rotation:14.9982,x:-5.7,y:-40.65},13).wait(1));

	// clown1
	this.instance_9 = new lib.clown1();
	this.instance_9.setTransform(-12.2,-115.3,1,1,0,0,0,1.4,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regY:5.5,rotation:-2.2842,x:10.35,y:-106.35},29).to({regY:5.6,rotation:0,x:-12.2,y:-115.3},42).wait(1).to({regX:1.3,regY:5.7,scaleX:0.9999,scaleY:0.9999,rotation:108.7994,y:-115.4},20).to({regX:1.4,regY:5.6,scaleX:1,scaleY:1,rotation:0,y:-115.3},27).wait(1).to({x:-58,y:-98.55},6).wait(11).to({x:-12.2,y:-115.3},1).to({regY:5.5,rotation:-14.999,x:-23.5,y:-118},6).to({rotation:-45,y:-117.95},11).to({rotation:-14.999,y:-118},13).wait(1));

	// Layer_1
	this.instance_10 = new lib.shadow();
	this.instance_10.setTransform(-28.4,-0.75,1.2785,0.5883,0,0,0,55.2,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(120).to({regY:55.1,scaleX:1.5984,x:-44.65,y:0.5},6).wait(11).to({regY:55.2,scaleX:1.2785,x:-28.4,y:-0.75},1).to({regY:55.1,scaleX:1.6708,x:-28.3,y:-0.8},6).to({regY:55.2,scaleX:1.2785,x:-28.4,y:-0.75},11).to({regY:55.1,scaleX:1.6708,x:-28.3,y:-0.8},13).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-172.2,-245.2,254.39999999999998,278.4);


(lib.Character8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"win":170};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_169 = function() {
		this.gotoAndPlay('lose');
	}
	this.frame_224 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(50).call(this.frame_169).wait(55).call(this.frame_224).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-182.25,-207.95);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(119).to({x:-155.85},1).wait(49).to({x:-195.1},1).wait(55));

	// rarm
	this.rarm = new lib.death4();
	this.rarm.name = "rarm";
	this.rarm.setTransform(-67.25,-100.8,1,1,0,0,0,41.2,60.5);

	this.timeline.addTween(cjs.Tween.get(this.rarm).to({regX:41.1,rotation:8.2113,x:-67.3},40).to({regX:41.2,rotation:0,x:-67.25},31).to({rotation:3.2277,x:-51.8,y:-93.6},1).to({regX:41.1,rotation:17.6265,x:-66.35,y:-102.75},22).to({regY:60.4,rotation:3.9173,x:-55.8,y:-103.9},13).to({regX:41.2,regY:60.5,rotation:3.2277,x:-51.8,y:-93.6},12).to({regX:41.1,rotation:18.2268,x:-51.9,y:-104.9},1).to({y:-109.45},24).to({y:-104.9},25).to({regX:41.2,rotation:116.0114,x:-55.15,y:-91.25},1).to({regX:41.1,regY:60.4,rotation:71.0143,y:-91.3},28).to({regX:41.2,regY:60.5,rotation:116.0114,y:-91.25},26).wait(1));

	// head
	this.head = new lib.death3();
	this.head.name = "head";
	this.head.setTransform(-37.35,-125.45,1,1,0,0,0,55,91.3);

	this.timeline.addTween(cjs.Tween.get(this.head).wait(23).to({regY:91.2,rotation:9.2214,x:-37.3,y:-125.55},7).wait(17).to({regY:91.3,rotation:0,x:-37.35,y:-125.45},24).wait(1).to({rotation:10.6968},22).to({rotation:0},25).to({regX:54.9,rotation:41.6771,x:-37.4},1).to({rotation:48.1508,x:-37.35},24).to({rotation:41.6771,x:-37.4},25).to({regY:91.2,rotation:-14.9983,x:-37.45,y:-125.55},1).to({rotation:0},28).to({rotation:-14.9983},26).wait(1));

	// body
	this.body = new lib.death2();
	this.body.name = "body";
	this.body.setTransform(-59.55,-76.7,1,1,0,0,0,64.8,80.1);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(225));

	// larm
	this.larm = new lib.death1();
	this.larm.name = "larm";
	this.larm.setTransform(-35.25,-113.25,1,1,71.4688,0,0,6.2,9.1);

	this.timeline.addTween(cjs.Tween.get(this.larm).to({rotation:0,x:-35.3},23).wait(24).to({rotation:71.4688,x:-35.25},24).to({scaleX:0.9999,scaleY:0.9999,rotation:-3.5301,x:-35.2,y:-113.3},1).to({regX:6.1,rotation:11.4689,x:-35.25,y:-113.35},22).to({regX:6.2,rotation:-3.5301,x:-35.2,y:-113.3},25).to({rotation:71.4699,y:-113.25},1).wait(49).to({regY:9,rotation:-48.5288,x:-25.55,y:-121.4},1).to({rotation:-18.529,x:-25.5,y:-121.35},28).to({rotation:-48.5288,x:-25.55,y:-121.4},26).wait(1));

	// Layer_6
	this.instance = new lib.shadow();
	this.instance.setTransform(-10.15,10.7,0.4287,0.1364,0,0,0,55.1,55);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:55,regY:55.3,scaleX:0.3638,scaleY:0.1158,x:-18.05},23).to({regX:54.9,regY:55.5,scaleX:0.3145,scaleY:0.1,x:-23.65},17).to({regX:55.1,regY:55,scaleX:0.4287,scaleY:0.1364,x:-10.15},31).to({x:-1.8,y:9.7},1).to({x:-37.2},22).to({regX:54.9,regY:55.4,scaleX:0.5608,scaleY:0.1762,x:-5.3,y:9.75},13).to({regX:55.1,regY:55,scaleX:0.4287,scaleY:0.1364,x:-1.8,y:9.7},12).to({regX:55,regY:55.1,scaleX:0.3738,scaleY:0.119,x:-26.5,y:10.7},1).to({regY:55.2,scaleX:0.4467,scaleY:0.1421},24).to({regY:55.1,scaleX:0.3738,scaleY:0.119},25).to({regY:55,scaleX:0.8018,scaleY:0.1364,x:-143.6,y:7.45,alpha:0.2305},1).to({regX:54.9,scaleX:0.5583,x:-124.3,y:7.5,alpha:0.6289},28).to({regX:55,scaleX:0.8018,x:-143.6,y:7.45,alpha:0.2305},26).wait(1));

	// Layer_6
	this.instance_1 = new lib.shadow();
	this.instance_1.setTransform(-55.4,0.05,1.7103,0.5442,0,0,0,55.1,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(225));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-195.3,-231.9,248.9,262.1);


(lib.Character7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"win":168};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_167 = function() {
		this.gotoAndPlay('lose');
	}
	this.frame_214 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(48).call(this.frame_167).wait(47).call(this.frame_214).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-181.75,-194.75);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(119).to({x:-104.7,y:-179.95},1).wait(47).to({x:-152.4,y:-207.35},1).wait(47));

	// raarm
	this.raarm = new lib.demon3();
	this.raarm.name = "raarm";
	this.raarm.setTransform(-34.4,-73.05,1,1,0,0,0,6.4,8.5);

	this.timeline.addTween(cjs.Tween.get(this.raarm).to({regX:6.3,rotation:-6.9676,x:-34.45,y:-73},32).to({regX:6.4,rotation:0,x:-34.4,y:-73.05},39).to({regY:8.4,rotation:-9.9714,x:-32.7,y:-73.2},1).to({regX:6.3,rotation:-18.4665,x:-32.8,y:-76.7},22).to({regX:6.4,rotation:-9.9714,x:-32.7,y:-73.2},25).to({regX:6.3,regY:8.5,rotation:19.7439,x:-30.15,y:-62.3},1).to({regX:6.2,regY:8.4,rotation:13.3002,x:-30.3,y:-62.5},21).to({regX:6.3,regY:8.5,rotation:19.7439,x:-30.15,y:-62.3},26).to({regX:6.4,regY:8.6,rotation:0,skewX:67.177,skewY:-112.823,x:-35.75,y:-73.85},1).to({regX:6.5,regY:8.5,skewX:58.189,skewY:-121.811,x:-35.65,y:-73.95},24).to({regX:6.4,regY:8.6,skewX:67.177,skewY:-112.823,x:-35.75,y:-73.85},22).wait(1));

	// head
	this.head = new lib.demon7();
	this.head.name = "head";
	this.head.setTransform(-20.05,-99.9,1,1,0,0,0,35,89.1);

	this.timeline.addTween(cjs.Tween.get(this.head).to({rotation:3.7051,x:-20,y:-99.95},32).to({rotation:0,x:-20.05,y:-99.9},39).to({regY:89,rotation:10.4636,x:-21.1,y:-100.05},1).to({rotation:-1.4803,y:-98.65},22).to({rotation:10.4636,y:-100.05},25).to({rotation:46.4826,x:-15.25,y:-72},1).to({regX:34.9,rotation:52.679,x:-17.1,y:-77.25},21).to({regX:35,rotation:46.4826,x:-15.25,y:-72},26).to({rotation:-10.985,x:-20.1,y:-100},1).to({regX:34.9,rotation:-5.0362,x:-20.2},24).to({regX:35,rotation:-10.985,x:-20.1},22).wait(1));

	// body
	this.body = new lib.demon4();
	this.body.name = "body";
	this.body.setTransform(-23.75,-82.2,1,1,0,0,0,23.9,33.8);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(72).to({rotation:14.9983,x:-19.9},22).to({rotation:0,x:-23.75},25).to({rotation:14.9985,x:-22.45,y:-66.45},1).to({rotation:14.999},21).to({rotation:14.9985},26).to({rotation:0,x:-23.75,y:-82.2},1).wait(47));

	// larm
	this.larm = new lib.demon3();
	this.larm.name = "larm";
	this.larm.setTransform(-23.45,-73.45,1,1,-13.1982,0,0,9.8,15.3);

	this.timeline.addTween(cjs.Tween.get(this.larm).to({rotation:-21.6861,x:-23.5},32).to({rotation:-13.1982,x:-23.45},39).to({rotation:-20.9044,x:-23.5},1).to({regY:15.2,rotation:-33.6219,x:-23.6,y:-73.55},22).to({regY:15.3,rotation:-20.9044,x:-23.5,y:-73.45},25).to({rotation:12.2887,x:-24.1,y:-57.25},1).to({rotation:12.2878,y:-57.3},21).to({rotation:12.2887,y:-57.25},26).to({regX:9.9,rotation:0,skewX:158.1856,skewY:-21.8144,x:-14.2,y:-74.15},1).to({regX:9.8,regY:15.4,scaleX:0.9999,scaleY:0.9999,skewX:166.9257,skewY:-13.0743,x:-14.3,y:-74.2},34).to({regX:9.9,regY:15.3,scaleX:1,scaleY:1,skewX:158.1856,skewY:-21.8144,x:-14.2,y:-74.15},12).wait(1));

	// rshoe
	this.rshoe = new lib.demon6();
	this.rshoe.name = "rshoe";
	this.rshoe.setTransform(-31.6,-9.9,1,1,0,0,0,9.2,2.8);

	this.timeline.addTween(cjs.Tween.get(this.rshoe).wait(71).to({rotation:-14.9983,x:-39.8,y:-19.55},1).to({regY:2.7,scaleX:0.9999,scaleY:0.9999,rotation:-28.2451,x:-16.3,y:-20.1},15).to({regY:2.6,scaleX:1,scaleY:1,rotation:0,x:-13.9,y:-13.55},7).to({regY:2.5,rotation:-1.2783,x:-39.1,y:-12.45},15).to({regY:2.8,rotation:-14.9983,x:-39.8,y:-19.55},10).to({rotation:0,x:-31.6,y:-9.9},1).wait(95));

	// rleg1
	this.rleg1 = new lib.demon5();
	this.rleg1.name = "rleg1";
	this.rleg1.setTransform(-46.95,-29.55,1,1,-14.9983,0,0,4,1);

	this.timeline.addTween(cjs.Tween.get(this.rleg1).wait(71).to({x:-55.8,y:-38.7},1).to({regY:0.8,scaleX:0.9999,scaleY:0.9999,rotation:-29.9767,x:-36.9,y:-34.5},15).to({regY:0.9,scaleX:1,scaleY:1,rotation:0,x:-24.95,y:-36.15},7).to({regY:0.8,scaleX:0.9999,scaleY:0.9999,rotation:13.2355,x:-44.1,y:-35.85},15).to({regY:1,scaleX:1,scaleY:1,rotation:-14.9983,x:-55.8,y:-38.7},10).to({rotation:-14.9983,x:-46.95,y:-29.55},1).wait(95));

	// lshoe
	this.lshoe = new lib.demon6();
	this.lshoe.name = "lshoe";
	this.lshoe.setTransform(-15,-13.85,1,1,0,0,0,8.7,2.1);

	this.timeline.addTween(cjs.Tween.get(this.lshoe).to({x:-10.35,y:-16.6},32).to({x:-15,y:-13.85},39).wait(1).to({regY:2,rotation:-1.2871,x:-34.8,y:-13.65},15).to({regY:2.1,rotation:-14.9983,x:-40.6,y:-20.25},7).to({rotation:-20.9985,x:-20.7,y:-19.95},15).to({rotation:0,x:-15,y:-13.85},10).wait(96));

	// rleg
	this.rleg = new lib.demon2();
	this.rleg.name = "rleg";
	this.rleg.setTransform(-35.75,-48.95,1,1,-14.9985,0,0,20.6,6.4);

	this.timeline.addTween(cjs.Tween.get(this.rleg).wait(71).to({rotation:15.0007,x:-35.8,y:-48.9},1).to({regY:6.2,rotation:-29.9966,x:-19.55,y:-55.15},22).to({regY:6.4,rotation:15.0007,x:-35.8,y:-48.9},25).to({rotation:-14.9985,x:-35.75,y:-48.95},1).wait(95));

	// lleg1
	this.lleg1 = new lib.demon5();
	this.lleg1.name = "lleg1";
	this.lleg1.setTransform(-23.75,-34.85,1,1,0,0,0,5.4,2.5);

	this.timeline.addTween(cjs.Tween.get(this.lleg1).to({rotation:-14.9983},32).to({rotation:0},39).wait(1).to({rotation:-1.7375,x:-44.3,y:-34.15},15).to({rotation:-14.9983,x:-54.6,y:-37.85},7).to({regX:5.3,regY:2.4,rotation:-20.9985,x:-36.2,y:-36.15},15).to({regX:5.4,regY:2.5,rotation:0,x:-23.75,y:-34.85},10).wait(96));

	// lleg
	this.lleg = new lib.demon2();
	this.lleg.name = "lleg";
	this.lleg.setTransform(-20.05,-47.9,1,1,-24.7357,0,0,14.8,13.2);

	this.timeline.addTween(cjs.Tween.get(this.lleg).wait(72).to({regY:13.1,scaleX:0.9999,scaleY:0.9999,rotation:-4.5653,x:-35.95,y:-45.2},15).to({regY:13.2,scaleX:1,scaleY:1,rotation:13.9506,x:-43.5,y:-43.7},7).to({rotation:-24.7357,x:-20.05,y:-47.9},25).wait(96));

	// tail
	this.tail = new lib.demon1();
	this.tail.name = "tail";
	this.tail.setTransform(-35.7,-49,1,1,-2.7042,0,0,37.9,167.6);

	this.timeline.addTween(cjs.Tween.get(this.tail).to({regX:37.8,rotation:-10.4228,x:-35.75,y:-48.95},14).to({regX:37.9,rotation:-2.7042,x:-35.7,y:-49},18).to({regX:37.8,rotation:-10.4228,x:-35.75,y:-48.95},21).to({regX:37.9,rotation:-2.7042,x:-35.7,y:-49},18).to({regX:37.8,rotation:-16.1894},1).to({rotation:-8.4695,y:-48.95},22).to({rotation:-16.1894,y:-49},25).to({regX:37.9,rotation:39.5075,x:-35.65,y:-48.95},1).to({rotation:43.2261,x:-35.75},21).to({rotation:39.5075,x:-35.65},26).to({rotation:5.0414,x:-35.7},1).to({rotation:-1.1874,x:-35.65,y:-49},15).to({rotation:5.0414,x:-35.7,y:-48.95},31).wait(1));

	// Layer_1
	this.instance = new lib.shadow();
	this.instance.setTransform(-18.3,1.3,1.2193,0.4702,0,0,0,55.2,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:55.1,regY:55.2,x:-18.4,y:1.35},32).to({regX:55.2,regY:55.3,x:-18.3,y:1.3},39).wait(144));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-181.9,-220.6,272.1,248.1);


(lib.Character6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":139,"win":176};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_175 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_224 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(56).call(this.frame_175).wait(49).call(this.frame_224).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-179.9,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(129).to({x:-181.8,y:-154.45},10).wait(36).to({x:-179.9,y:-198.5},1).to({x:-202.3},21).to({x:-179.9},27).wait(1));

	// head
	this.head = new lib.pumpkin6();
	this.head.name = "head";
	this.head.setTransform(-42.9,-142.6,1,1,0,0,0,50.2,88.4);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:50.1,rotation:-10.0134,x:-34.85,y:-142.05},15).to({regY:88.3,rotation:14.4196,x:-37.5,y:-142.3},18).to({regX:50.2,regY:88.4,rotation:0,x:-42.9,y:-142.6},38).to({x:-29.35,y:-141.55},1).to({regX:50.1,rotation:8.7054,x:-35.1,y:-141.5},24).to({regX:50.2,rotation:0,x:-29.35,y:-141.55},23).wait(1).to({rotation:-9.2372,y:-88.3},9).to({regX:50.1,regY:88.5,rotation:14.9985,x:-51.4,y:-79.1},5).to({regY:88.4,rotation:7.2074,x:-43.5,y:-48.9},5).to({scaleX:0.9999,scaleY:0.9999,rotation:10.3915,x:-43.6,y:-48.95},17).to({scaleX:1,scaleY:1,rotation:7.2074,x:-43.5,y:-48.9},19).to({regX:50.2,rotation:0,x:-42.9,y:-142.6},1).to({rotation:-10.9708,x:-57.3},21).to({rotation:0,x:-42.9},27).wait(1));

	// ra
	this.ra = new lib.pumpkin5();
	this.ra.name = "ra";
	this.ra.setTransform(-54.05,-124.7,1,1,0,0,0,18.1,9.2);

	this.timeline.addTween(cjs.Tween.get(this.ra).to({regX:18,regY:9.1,scaleX:1.1605,scaleY:1.2223,rotation:-17.2544,x:-41.1,y:-124.2},33).wait(15).to({regX:18.1,regY:9.2,scaleX:1,scaleY:1,rotation:0,x:-54.05,y:-124.7},23).to({rotation:-11.4521,x:-39.6,y:-124.25},1).to({regY:9.1,rotation:-1.2468,x:-46.15,y:-124.3},24).to({regY:9.2,rotation:-11.4521,x:-39.6,y:-124.25},23).wait(1).to({regX:18.2,regY:9.3,scaleX:0.1444,scaleY:0.1444,rotation:-11.4488,x:-40.8,y:-98.2},9).to({regX:18.3,regY:9.1,rotation:-26.4487,x:-54.45,y:-96.45},5).to({regX:18.2,regY:8.6,rotation:-19.2409,x:-53.05,y:-97.85},5).wait(36).to({regX:18.1,regY:9.2,scaleX:1,scaleY:1,rotation:0,x:-54.05,y:-124.7},1).to({regX:18.2,regY:9.1,rotation:-29.9992,x:-65.65,y:-124.8},21).to({regX:18.1,regY:9.2,rotation:0,x:-54.05,y:-124.7},27).wait(1));

	// rl
	this.rl = new lib.pumpkin4();
	this.rl.name = "rl";
	this.rl.setTransform(-56.6,-46.25,1,1,0,0,0,22.2,-6.4);

	this.timeline.addTween(cjs.Tween.get(this.rl).wait(33).to({rotation:9.1877,x:-56.65,y:-46.2},15).to({rotation:0,x:-56.6,y:-46.25},23).to({rotation:35.7142,x:-56.65},1).to({rotation:-35.7672,x:-57.65,y:-45.9},24).to({rotation:35.7142,x:-56.65,y:-46.25},23).wait(1).to({regX:23.4,regY:-5.8,scaleX:0.0336,scaleY:0.0336,rotation:35.7192,x:-56.75,y:-15.5},9).to({regY:-5.7,rotation:20.7084,x:-48.45,y:-12.4},5).to({regX:21.9,regY:-6.5,rotation:27.9162,x:-57.65,y:-13.7},5).wait(36).to({regX:22.2,regY:-6.4,scaleX:1,scaleY:1,rotation:0,x:-56.6,y:-46.25},1).wait(49));

	// body
	this.body = new lib.pumpkin3();
	this.body.name = "body";
	this.body.setTransform(-51.8,-50.15,1,1,0,0,0,35.6,100.8);

	this.timeline.addTween(cjs.Tween.get(this.body).to({rotation:4.9852,x:-51.7,y:-50.7},33).wait(15).to({rotation:0,x:-51.8,y:-50.15},23).to({rotation:9.4525},1).to({rotation:5.2056},24).to({rotation:9.4525},23).wait(1).to({y:-19.5},9).to({regY:100.7,rotation:-5.5463,x:-44.7,y:-17.65},5).to({rotation:1.6614,x:-53.25,y:-18.4},5).to({rotation:1.6614},36).to({regY:100.8,rotation:0,x:-51.8,y:-50.15},1).to({regY:100.7,rotation:-9.731,x:-51.85,y:-50.25},21).to({regY:100.8,rotation:0,x:-51.8,y:-50.15},27).wait(1));

	// la
	this.la = new lib.pumpkin2();
	this.la.name = "la";
	this.la.setTransform(-39.15,-132.2);

	this.timeline.addTween(cjs.Tween.get(this.la).to({regY:-0.1,scaleX:1.1518,scaleY:1.1502,rotation:-20.4546,x:-31.7,y:-130.7},33).wait(15).to({regY:0,scaleX:1,scaleY:1,rotation:0,x:-39.15,y:-132.2},23).to({rotation:-14.9983,x:-27.95},1).to({rotation:0,x:-27.9},24).to({rotation:-14.9983,x:-27.95},23).wait(1).to({scaleX:0.0941,scaleY:0.0941,rotation:-14.9919,x:-29.15,y:-106.15},9).to({regX:0.2,regY:-0.5,rotation:-29.9915,x:-45.25,y:-107.15},5).to({regX:0.4,regY:-1,rotation:-22.78,x:-42.6,y:-107.3},5).wait(36).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:0,x:-39.15,y:-132.2},1).to({rotation:-35.9952,x:-54.25,y:-139.55},21).to({rotation:0,x:-39.15,y:-132.2},27).wait(1));

	// ll
	this.ll = new lib.pumpkin1();
	this.ll.name = "ll";
	this.ll.setTransform(-37.3,-43.8,1,1,-7.4612,0,0,11.2,2.4);

	this.timeline.addTween(cjs.Tween.get(this.ll).wait(71).to({rotation:-17.1661,x:-37.25,y:-35.9},1).to({regX:11.1,regY:2.3,rotation:19.3114,x:-63.85,y:-56.55},24).to({regX:11.2,regY:2.4,rotation:-17.1661,x:-37.25,y:-35.9},23).wait(1).to({regX:11.1,regY:2.3,scaleX:0.1819,scaleY:0.1819,rotation:-17.1671,x:-48.35,y:-9.9},9).wait(5).to({regY:2.2,rotation:-9.9579,x:-57.85,y:-11.15},5).wait(36).to({regX:11.2,regY:2.4,scaleX:1,scaleY:1,rotation:-7.4612,x:-37.3,y:-43.8},1).wait(49));

	// Layer_1
	this.instance = new lib.shadow();
	this.instance.setTransform(-39.9,-5.95,1.5714,0.7035,0,0,0,55.2,55.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:55,scaleY:0.7034,y:-6},33).wait(15).to({regY:55.1,scaleY:0.7035,y:-5.95},23).wait(154));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-241.8,268.7,275);


(lib.Character5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"loseloop":139,"win":170};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_169 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_214 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(50).call(this.frame_169).wait(45).call(this.frame_214).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-160.45,-208);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(71).to({x:-147.6},1).wait(48).to({x:-147.45,y:-168},19).wait(30).to({x:-180.85,y:-192.4},1).wait(45));

	// knight6
	this.instance = new lib.knight6();
	this.instance.setTransform(-75.15,-133.45,1,1,0,0,0,18.8,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:23.6944},31).to({rotation:0},40).to({regX:18.7,rotation:28.4851,x:-60.5,y:-139.8},1).to({rotation:-4.0101,x:-74.75,y:-130.9},24).to({rotation:28.4851,x:-60.5,y:-139.8},23).wait(1).to({regX:18.6,rotation:-9.7481,x:-63.75,y:-84.5},19).to({rotation:-9.7481},30).to({regX:18.7,rotation:-7.7267,x:-91.65,y:-126.05},1).to({rotation:11.9629,x:-78.55,y:-132.85},22).to({rotation:-7.7267,x:-91.65,y:-126.05},22).wait(1));

	// knight5
	this.instance_1 = new lib.knight5();
	this.instance_1.setTransform(-33.1,-125.4,1,1,0,0,0,31.4,95.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-14.9983,y:-123.65},31).to({rotation:0,y:-125.4},40).to({rotation:11.7093,x:-23.85,y:-125.8},1).to({rotation:0,x:-27.85,y:-125.4},24).to({rotation:11.7093,x:-23.85,y:-125.8},23).wait(1).to({regX:31.2,rotation:15.6951,x:-44.45,y:-61.7},19).to({y:-57.1},12).to({y:-61.7},5).to({y:-59.6},5).to({y:-61.7},8).to({regX:31.4,regY:95,rotation:-14.9985,x:-47.85,y:-124.4},1).to({rotation:-2.5249,x:-41.9,y:-128.15},22).to({rotation:-14.9985,x:-47.85,y:-124.4},22).wait(1));

	// body
	this.instance_2 = new lib.knight4();
	this.instance_2.setTransform(-39.45,-98.9,1,1,0,0,0,40,44.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(71).to({rotation:12.7253,x:-34.45},1).to({regX:39.9,regY:44,rotation:-0.9513,x:-40.95,y:-98},24).to({regX:40,regY:44.1,rotation:12.7253,x:-34.45,y:-98.9},23).wait(1).to({x:-38,y:-51.6},19).wait(30).to({rotation:-14.9983,x:-44.25,y:-98.9},1).to({regY:44,rotation:-1.559,x:-43.85,y:-98.2},22).to({regY:44.1,rotation:-14.9983,x:-44.25,y:-98.9},22).wait(1));

	// knight7
	this.instance_3 = new lib.knight7();
	this.instance_3.setTransform(-0.6,-126.2,1,1,5.2108,0,0,-3.8,81.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({rotation:-24.7881,x:-0.55},31).to({rotation:5.2108,x:-0.6},40).to({regY:81.7,rotation:24.9042,x:5.7,y:-116.35},1).to({regY:81.5,scaleX:0.9999,scaleY:0.9999,rotation:84.9037,x:-4.85,y:-128.45},24).to({regY:81.7,scaleX:1,scaleY:1,rotation:24.9042,x:5.7,y:-116.35},23).to({rotation:24.9042},1).to({regX:-3.7,scaleX:0.9999,scaleY:0.9999,rotation:9.9046,x:6.4,y:-70.65},19).to({rotation:15.6211},17).to({rotation:9.9046},13).to({regX:-3.8,scaleX:1,scaleY:1,rotation:-35.9868,x:-13.45,y:-135.3},1).to({regX:-3.9,scaleX:0.9999,scaleY:0.9999,rotation:-5.9869,x:-4.5,y:-126.65},22).to({regX:-3.8,scaleX:1,scaleY:1,rotation:-35.9868,x:-13.45,y:-135.3},22).wait(1));

	// knight3
	this.instance_4 = new lib.knight3();
	this.instance_4.setTransform(-51.65,-16,1,1,0,0,0,20.7,15.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(71).to({regX:20.6,regY:15.1,rotation:38.983,x:-72.4,y:-30.7},1).to({scaleX:0.9999,scaleY:0.9999,rotation:0.8752,x:-49.95,y:-25.55},11).to({regX:20.5,rotation:-12.2215,x:-37.75,y:-23.15},6).to({regX:20.6,scaleX:1,scaleY:1,rotation:-0.5316,x:-23.3,y:-19.35},7).to({regX:20.5,scaleX:0.9999,scaleY:0.9999,rotation:0.0393,x:-56.9,y:-19.55},14).to({regX:20.6,scaleX:1,scaleY:1,rotation:38.983,x:-72.4,y:-30.7},9).wait(1).to({rotation:2.0218,x:-55.2,y:-21.85},19).to({rotation:2.0218},30).to({regX:20.7,regY:15.2,rotation:0,x:-51.65,y:-16},1).wait(45));

	// knight2
	this.instance_5 = new lib.knight2();
	this.instance_5.setTransform(-52.1,-54.5,1,1,20.9815,0,0,10.9,9.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(71).to({regX:10.8,regY:9.5,rotation:42.4806,x:-52.15,y:-59.05},1).to({scaleX:0.9999,scaleY:0.9999,rotation:20.3923,x:-42.4,y:-64.85},11).to({scaleX:1,scaleY:1,rotation:-5.7134,x:-30.75,y:-56.7},13).to({scaleX:0.9999,scaleY:0.9999,rotation:23.6195,x:-50.75,y:-58.2},14).to({scaleX:1,scaleY:1,rotation:42.4806,x:-52.15,y:-59.05},9).wait(1).to({rotation:-47.5194,y:-37.35},19).wait(30).to({regX:10.9,regY:9.6,rotation:20.9815,x:-52.1,y:-54.5},1).to({rotation:20.9815},22).wait(23));

	// knight1
	this.instance_6 = new lib.knight1();
	this.instance_6.setTransform(-49.85,-35.1,1,1,-9.0497,0,0,12.8,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(71).to({regY:7.9,scaleX:0.9999,scaleY:0.9999,rotation:59.1793,x:-57,y:-35.6},1).to({regX:12.7,rotation:20.212,x:-39.4,y:-39.7},11).to({regY:7.8,rotation:6.8853,x:-18.3,y:-34.35},13).to({regX:12.6,regY:7.7,rotation:15.464,x:-48.25,y:-35.4},14).to({regX:12.8,regY:7.9,rotation:59.1793,x:-57,y:-35.6},9).wait(1).to({rotation:-0.8202,x:-54.85,y:-35.7},19).to({rotation:-0.8202},30).to({regY:7.8,scaleX:1,scaleY:1,rotation:-9.0497,x:-49.85,y:-35.1},1).wait(45));

	// knight3
	this.instance_7 = new lib.knight3();
	this.instance_7.setTransform(-29.05,-20.4,1,1,0,0,0,19.2,15.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(71).to({x:-24.75,y:-20.5},1).to({regY:15.1,rotation:0.7545,x:-63.4,y:-22},17).to({regY:15.2,rotation:39.4783,x:-72.9,y:-30.85},7).to({regX:19.1,rotation:-14.5505,x:-43.65,y:-31},14).to({regX:19.2,rotation:0,x:-24.75,y:-20.5},9).wait(50).to({regY:15.1,rotation:5.9575,x:-18.7,y:-24.25},1).to({regY:15.2,rotation:0,x:-18.1,y:-20.4},22).to({regY:15.1,rotation:5.9575,x:-18.7,y:-24.25},22).wait(1));

	// knight2
	this.instance_8 = new lib.knight2();
	this.instance_8.setTransform(-28.95,-57.2,1,1,14.9983,0,0,13.6,10);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(71).to({rotation:-8.4782,y:-56.9},1).to({regX:13.5,regY:9.9,scaleX:0.9999,scaleY:0.9999,rotation:36.6289,x:-48.95,y:-58.2},17).to({regX:13.4,regY:10,scaleX:1,scaleY:1,rotation:43.9706,x:-50.95,y:-56.95},7).to({rotation:12.0445,x:-39.35,y:-66.35},14).to({regX:13.6,rotation:-8.4782,x:-28.95,y:-56.9},9).to({rotation:-8.4782},1).wait(49).to({rotation:-9.195,y:-57.15},1).to({regX:13.5,regY:9.9,rotation:-5.9314,x:-29.1,y:-57.25},22).to({regX:13.6,regY:10,rotation:-9.195,x:-28.95,y:-57.15},22).wait(1));

	// knight1
	this.instance_9 = new lib.knight1();
	this.instance_9.setTransform(-27.1,-36.85,1,1,-14.9983,0,0,11.8,10);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(71).to({regY:9.8,rotation:4.9513,x:-18,y:-37.05},1).to({regY:9.9,scaleX:0.9999,scaleY:0.9999,rotation:22.302,x:-52.15,y:-34.95},17).to({regX:11.7,regY:9.8,rotation:56.945,x:-60.3,y:-35.45},7).to({regX:11.6,rotation:10.2961,x:-35.55,y:-43.2},14).to({regX:11.8,scaleX:1,scaleY:1,rotation:4.9513,x:-18,y:-37.05},9).wait(50).to({regY:10,rotation:-14.9983,x:-17,y:-36.85},1).to({regY:9.9,rotation:-22.7116,x:-18.4,y:-36.9},22).to({regY:10,rotation:-14.9983,x:-17,y:-36.85},22).wait(1));

	// Layer_1
	this.instance_10 = new lib.shadow();
	this.instance_10.setTransform(-32.15,-0.8,1.4867,0.7785,0,0,0,55.2,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(215));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-181,-239.6,279.3,282);


(lib.Character4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":128,"win":167};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_127 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_166 = function() {
		this.gotoAndPlay('lose');
	}
	this.frame_214 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(56).call(this.frame_127).wait(39).call(this.frame_166).wait(48).call(this.frame_214).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-164.45,-224.95);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(14).to({x:-187.95},13).wait(18).to({x:-164.45},13).wait(13).to({x:-187.65},1).wait(55).to({x:-118.1,y:-168.65},1).wait(38).to({x:-207.05,y:-194.75},1).to({x:-139.85},24).to({x:-207.05},23).wait(1));

	// monster3
	this.instance = new lib.monster3();
	this.instance.setTransform(-37.95,-88.5,1,1,-59.9992,0,0,12.2,11.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({x:-63.65,y:-81.3},3).to({regX:12.1,regY:11.2,scaleX:0.9999,scaleY:0.9999,rotation:-5.0544,x:-69.05,y:-83.7},6).to({regY:11.1,scaleX:0.9998,scaleY:0.9998,rotation:-14.3537,x:-79.1,y:-75.75},4).wait(18).to({regY:11.2,scaleX:0.9999,scaleY:0.9999,rotation:-5.0544,x:-69.05,y:-83.7},6).to({regX:12.2,regY:11.3,scaleX:1,scaleY:1,rotation:-59.9992,x:-63.65,y:-81.3},4).to({x:-37.95,y:-88.5},3).wait(13).to({regX:12.1,regY:11.1,scaleX:0.9998,scaleY:0.9998,rotation:-14.3537,x:-79.1,y:-75.75},1).to({regY:11.2,scaleX:0.9999,scaleY:0.9999,rotation:-5.0544,x:-69.05,y:-83.7},12).to({regX:12.2,regY:11.3,scaleX:1,scaleY:1,rotation:-59.9992,x:-63.65,y:-81.3},11).to({x:-37.95,y:-88.5},9).to({regX:12.1,regY:11.2,scaleX:0.9999,scaleY:0.9999,rotation:-23.8048,x:-60.15,y:-78.5},5).to({regX:12.2,regY:11.1,rotation:-31.0546,x:-82,y:-68.2},6).to({regY:11,scaleX:0.9998,scaleY:0.9998,rotation:-27.283,x:-81.45,y:-70.05},6).to({regX:12.1,regY:11.1,rotation:-14.3537,x:-79.1,y:-75.75},6).to({regX:12.2,regY:11.3,scaleX:1,scaleY:1,rotation:-104.9982,x:-35,y:-45.15},1).to({rotation:-114.1918,y:-45.2},19).to({rotation:-104.9982,y:-45.15},19).to({regX:12.1,regY:11.2,rotation:-74.9985,x:-54.7,y:-93.8},1).to({regX:12.2,scaleX:0.9999,scaleY:0.9999,rotation:-53.0112,x:-43.8},24).to({regX:12.1,scaleX:1,scaleY:1,rotation:-74.9985,x:-54.7},23).wait(1));

	// monster4
	this.instance_1 = new lib.monster4();
	this.instance_1.setTransform(-0.05,-94.7,1,1,-36.2773,0,0,35.1,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({rotation:-75.5146,x:-28.3,y:-88.95},3).to({regY:4.1,scaleX:0.9999,scaleY:0.9999,rotation:-47.5072,x:-25.65,y:-71.5},3).to({regX:35,rotation:-34.5001,x:-40.2,y:-59.4},3).to({regY:4,rotation:-26.9553,x:-46.45,y:-54.35},4).wait(18).to({regY:4.1,rotation:-34.5001,x:-40.2,y:-59.4},6).to({regX:35.1,regY:4.2,scaleX:1,scaleY:1,rotation:-75.5146,x:-28.3,y:-88.95},4).to({rotation:-36.2773,x:-0.05,y:-94.7},3).wait(13).to({regX:35,regY:4,scaleX:0.9998,scaleY:0.9998,rotation:-17.4854,x:-46.4,y:-54.35},1).to({regY:4.1,scaleX:0.9999,scaleY:0.9999,rotation:-34.5001,x:-40.2,y:-59.4},12).to({regX:35.1,regY:4.2,scaleX:1,scaleY:1,rotation:-75.5146,x:-28.3,y:-88.95},11).to({rotation:-36.2773,x:-0.05,y:-94.7},9).to({regX:35,scaleX:0.9999,scaleY:0.9999,rotation:-11.3242,x:-25.8,y:-61.95},5).to({regX:35.1,regY:4,rotation:-67.3348,x:-50.6,y:-62.1},6).to({rotation:-56.0798,x:-49.6,y:-60.4},6).to({regX:35,scaleX:0.9998,scaleY:0.9998,rotation:-17.4854,x:-46.4,y:-54.35},6).to({regX:35.1,regY:4.2,scaleX:0.9999,scaleY:0.9999,rotation:-111.2767,x:-14.35,y:-73.2},1).to({rotation:-96.2762,x:-19.4,y:-77.8},19).to({rotation:-111.2767,x:-14.35,y:-73.2},19).to({rotation:-66.2776,x:-21.05,y:-112.3},1).to({rotation:-14.2892,x:-5.7,y:-98.3},24).to({rotation:-66.2776,x:-21.05,y:-112.3},23).wait(1));

	// monster5
	this.instance_2 = new lib.monster5();
	this.instance_2.setTransform(-3.45,-67.6,1,1,45,0,0,2.9,2.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({x:-15.5,y:-66.3},3).to({regX:2.7,regY:2.6,scaleX:0.9999,scaleY:0.9999,rotation:7.5007,x:-23.4,y:-43.25},3).to({regX:2.8,regY:2.7,rotation:44.9988,x:-45.25,y:-31.75},3).to({rotation:29.9996,x:-55.6,y:-27.35},4).wait(18).to({rotation:44.9988,x:-45.25,y:-31.75},6).to({regX:2.9,regY:2.8,scaleX:1,scaleY:1,rotation:45,x:-15.5,y:-66.3},4).to({x:-3.45,y:-67.6},3).wait(13).to({regX:2.8,regY:2.7,scaleX:0.9999,scaleY:0.9999,rotation:29.9996,x:-61.65,y:-27.35},1).to({rotation:44.9988,x:-45.25,y:-31.75},12).to({regX:2.9,regY:2.8,scaleX:1,scaleY:1,rotation:45,x:-15.5,y:-66.3},11).to({regX:2.8,rotation:75.001,x:-4.2,y:-69.15},9).to({regY:2.7,scaleX:0.9999,scaleY:0.9999,rotation:58.9463,x:-41.15,y:-36.2},5).wait(6).to({regY:2.8,rotation:52.4103,x:-45.9,y:-34.2},6).to({regY:2.7,rotation:29.9996,x:-61.65,y:-27.35},6).to({regX:2.9,regY:2.8,scaleX:1,scaleY:1,rotation:-66.2932,x:10.45,y:-63.15},1).to({rotation:-73.7736,x:3.8,y:-59.65},19).to({rotation:-66.2932,x:10.45,y:-63.15},19).to({rotation:45,x:-13.25,y:-85.55},1).to({regX:2.8,regY:2.9,scaleX:0.9999,scaleY:0.9999,rotation:141.9885,x:-22.05,y:-75.55},24).to({regX:2.9,regY:2.8,scaleX:1,scaleY:1,rotation:45,x:-13.25,y:-85.55},23).wait(1));

	// monster3
	this.instance_3 = new lib.monster3();
	this.instance_3.setTransform(-63.85,-53.25,1,1,0,0,0,11.6,11.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(14).to({regX:11.5,regY:11.6,rotation:-3.5089,x:-98.35,y:-55.15},3).to({regX:11.4,scaleX:0.9999,scaleY:0.9999,rotation:42.4755,x:-114.05,y:-64.75},6).to({regX:11.3,regY:11.5,rotation:27.4765,x:-124.5,y:-65.2},4).to({rotation:17.5012,x:-124.45,y:-65.15},8).to({rotation:27.4765,x:-124.5,y:-65.2},10).to({regX:11.4,regY:11.6,rotation:42.4755,x:-114.05,y:-64.75},6).to({regX:11.5,scaleX:1,scaleY:1,rotation:-3.5089,x:-98.35,y:-55.15},4).to({regX:11.6,regY:11.7,rotation:0,x:-63.85,y:-53.25},3).wait(13).to({regX:11.3,regY:11.5,scaleX:0.9999,scaleY:0.9999,rotation:27.4765,x:-124.5,y:-65.2},1).to({regX:11.4,regY:11.6,rotation:42.4755,x:-114.05,y:-64.75},12).to({regX:11.5,scaleX:1,scaleY:1,rotation:-3.5089,x:-98.35,y:-55.15},11).to({regX:11.6,regY:11.7,rotation:0,x:-63.85,y:-53.25},9).to({regX:11.5,regY:11.6,rotation:-19.1892,x:-85.5,y:-49.75},5).to({regX:11.6,regY:11.7,rotation:-29.9992,x:-121.85,y:-53.2},6).to({regX:11.5,scaleX:0.9999,scaleY:0.9999,rotation:57.9783,x:-122.55,y:-55.9},6).to({regX:11.3,regY:11.5,rotation:27.4765,x:-124.5,y:-65.2},6).to({regX:11.5,regY:11.7,scaleX:1,scaleY:1,rotation:-68.2098,x:-60.9,y:-9.8},1).wait(38).to({regX:11.6,rotation:0,x:-63.85,y:-53.25},1).wait(48));

	// monster4
	this.instance_4 = new lib.monster4();
	this.instance_4.setTransform(-37.35,-25.85,1,1,0,0,0,33.9,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(14).to({rotation:34.2061,x:-71.5,y:-28.05},3).to({regX:33.8,regY:5.7,rotation:54.604,x:-115.05,y:-27.35},6).wait(4).to({scaleX:0.9999,scaleY:0.9999,rotation:59.3102,x:-107.55,y:-28.15},8).to({scaleX:1,scaleY:1,rotation:54.604,x:-115.05,y:-27.35},10).wait(6).to({regX:33.9,regY:5.6,rotation:34.2061,x:-71.5,y:-28.05},4).to({rotation:0,x:-37.35,y:-25.85},3).wait(13).to({regX:33.8,regY:5.7,rotation:54.604,x:-115.05,y:-27.35},1).wait(12).to({regX:33.9,regY:5.6,rotation:34.2061,x:-71.5,y:-28.05},11).to({rotation:0,x:-37.35,y:-25.85},9).to({regY:5.5,scaleX:0.9999,scaleY:0.9999,rotation:-42.723,x:-53.45,y:-33.35},5).to({regX:33.8,regY:5.7,scaleX:1,scaleY:1,rotation:7.2532,x:-88.95,y:-42.05},6).to({regX:33.7,scaleX:0.9999,scaleY:0.9999,rotation:62.9446,x:-132.1,y:-22.3},6).to({regX:33.8,scaleX:1,scaleY:1,rotation:54.604,x:-115.05,y:-27.35},6).to({regX:33.9,regY:5.6,rotation:0,x:-28.4,y:-19.65},1).wait(38).to({x:-37.35,y:-25.85},1).wait(48));

	// monster5
	this.instance_5 = new lib.monster5();
	this.instance_5.setTransform(-55.05,-7.2,1,1,0,0,0,4.4,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(14).to({regX:4.3,rotation:4.2073,x:-96.3,y:-21.65},3).to({regX:4.2,rotation:38.9928,x:-139.05,y:-28.25},6).wait(4).to({x:-131.95,y:-32.15},8).to({x:-139.05,y:-28.25},10).wait(6).to({regX:4.3,rotation:4.2073,x:-96.3,y:-21.65},4).to({regX:4.4,rotation:0,x:-55.05,y:-7.2},3).wait(13).to({regX:4.2,rotation:38.9928,x:-139.05,y:-28.25},1).wait(12).to({regX:4.3,rotation:4.2073,x:-96.3,y:-21.65},11).to({regX:4.4,rotation:0,x:-55.05,y:-7.2},9).wait(5).to({regX:4.3,rotation:-14.9983,x:-107.85,y:-24.6},6).to({regX:4.2,scaleX:0.9999,scaleY:0.9999,rotation:36.4109,x:-157.95,y:-25.5},6).to({scaleX:1,scaleY:1,rotation:38.9928,x:-139.05,y:-28.25},6).to({regX:4.4,rotation:0,x:-43.3,y:1},1).wait(38).to({x:-55.05,y:-7.2},1).wait(48));

	// monster2
	this.instance_6 = new lib.monster2();
	this.instance_6.setTransform(-32.35,-118.85,1,1,0,0,0,39.6,110.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regY:110.2,rotation:3.7182,y:-119},7).to({regY:110.3,rotation:0,y:-118.85},7).to({regY:110.2,rotation:9.7469,x:-47.95,y:-112.2},3).to({rotation:-1.176,x:-48.5,y:-105.3},6).to({rotation:-1.176,x:-57.35,y:-99.2},4).to({regX:39.5,scaleX:0.9999,scaleY:0.9999,rotation:10.5407,x:-54.45,y:-99.25},8).to({regX:39.6,scaleX:1,scaleY:1,rotation:-1.176,x:-57.35,y:-99.2},10).to({rotation:-1.176,x:-48.5,y:-105.3},6).to({rotation:9.7469,x:-47.95,y:-112.2},4).to({regY:110.3,rotation:0,x:-32.35,y:-118.85},3).to({rotation:-2.7226,x:-32.95},6).to({rotation:0,x:-32.35},7).to({regY:110.2,rotation:-1.176,x:-57.35,y:-99.2},1).to({x:-48.5,y:-105.3},12).to({rotation:9.7469,x:-47.95,y:-112.2},11).to({regY:110.3,rotation:0,x:-32.35,y:-118.85},9).to({x:-45.7,y:-102.85},5).to({rotation:13.944,x:-57.95,y:-87.15},6).to({regY:110.2,scaleX:0.9999,scaleY:0.9999,rotation:10.5301,x:-57.9,y:-90},6).to({scaleX:1,scaleY:1,rotation:-1.176,x:-57.35,y:-99.2},6).to({rotation:45,x:-29.2,y:-75.6},1).to({rotation:51.9739,x:-29.25,y:-74.75},19).to({rotation:45,x:-29.2,y:-75.6},19).to({rotation:-14.7515,x:-59.7,y:-121.2},1).to({rotation:17.7183,x:-35.5,y:-120.25},24).to({rotation:-14.7515,x:-59.7,y:-121.2},23).wait(1));

	// monster1
	this.instance_7 = new lib.monster1();
	this.instance_7.setTransform(-55.9,-60.15,1,1,14.999,0,0,3.8,57.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(14).to({scaleX:0.9999,scaleY:0.9999,rotation:34.2061,x:-88.45,y:-58.85},3).to({regX:3.7,scaleX:0.9998,scaleY:0.9998,rotation:55.547,x:-102.75,y:-71.9},6).to({regX:3.6,regY:58,rotation:63.0353,x:-115.15,y:-71.95},4).wait(18).to({regX:3.7,regY:57.9,rotation:55.547,x:-102.75,y:-71.9},6).to({regX:3.8,scaleX:0.9999,scaleY:0.9999,rotation:34.2061,x:-88.45,y:-58.85},4).to({scaleX:1,scaleY:1,rotation:14.999,x:-55.9,y:-60.15},3).to({rotation:14.999},13).to({regX:3.6,regY:58,scaleX:0.9998,scaleY:0.9998,rotation:63.0353,x:-115.15,y:-71.95},1).to({regX:3.7,regY:57.9,rotation:55.547,x:-102.75,y:-71.9},12).to({regX:3.8,scaleX:0.9999,scaleY:0.9999,rotation:34.2061,x:-88.45,y:-58.85},11).to({scaleX:1,scaleY:1,rotation:14.999,x:-55.9,y:-60.15},9).to({regX:3.6,scaleX:0.9999,scaleY:0.9999,rotation:29.7269,x:-81.65,y:-54.45},5).to({regX:3.7,rotation:58.9422,x:-114.5,y:-60.1},6).to({regX:3.6,rotation:59.866,x:-114.7,y:-62.9},6).to({regY:58,scaleX:0.9998,scaleY:0.9998,rotation:63.0353,x:-115.15,y:-71.95},6).to({regX:3.8,regY:57.9,scaleX:1,scaleY:1,rotation:14.999,x:-52.85,y:-16.75},1).to({rotation:14.999},38).to({scaleX:0.9999,scaleY:0.9999,rotation:-10.4935,x:-55.8,y:-60.1},1).to({regX:3.7,rotation:11.4941,x:-57.6,y:-62.9},24).to({regX:3.8,rotation:-10.4935,x:-55.8,y:-60.1},23).wait(1));

	// monster3
	this.instance_8 = new lib.monster3();
	this.instance_8.setTransform(-31.1,-102.6,1,1,-59.9992,0,0,10.5,12.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(14).to({regY:12.5,scaleX:0.9999,scaleY:0.9999,rotation:-45,x:-47.25},3).to({rotation:-4.2105,x:-53.45,y:-90.75},6).to({rotation:-19.2089,x:-63,y:-82.45},4).to({regY:12.3,scaleX:0.9998,scaleY:0.9998,rotation:-34.2076,x:-63.05,y:-82.65},8).to({regY:12.5,scaleX:0.9999,scaleY:0.9999,rotation:-19.2089,x:-63,y:-82.45},10).to({rotation:-4.2105,x:-53.45,y:-90.75},6).to({rotation:-45,x:-47.25,y:-102.6},4).to({regY:12.6,scaleX:1,scaleY:1,rotation:-59.9992,x:-31.1},3).wait(13).to({regY:12.5,scaleX:0.9999,scaleY:0.9999,rotation:-19.2089,x:-63,y:-82.45},1).to({rotation:-4.2105,x:-53.45,y:-90.75},12).to({rotation:-45,x:-47.25,y:-102.6},11).to({regY:12.6,scaleX:1,scaleY:1,rotation:-59.9992,x:-31.1},9).to({regX:10.6,regY:12.5,scaleX:0.9999,scaleY:0.9999,rotation:-15.5279,x:-43.45,y:-88.15},5).to({regX:10.5,regY:12.6,rotation:-31.0542,x:-67.1,y:-73.4},6).to({rotation:-28.3782,x:-66.2,y:-75.45},6).to({regY:12.5,rotation:-19.2089,x:-63,y:-82.45},6).to({regY:12.6,scaleX:1,scaleY:1,rotation:-59.9992,x:-28.05,y:-59.2},1).wait(38).to({regY:12.5,rotation:-74.9985,x:-47.8,y:-108},1).to({scaleX:0.9999,scaleY:0.9999,rotation:-53.0112,x:-32.1,y:-104.35},24).to({scaleX:1,scaleY:1,rotation:-74.9985,x:-47.8,y:-108},23).wait(1));

	// monster4
	this.instance_9 = new lib.monster4();
	this.instance_9.setTransform(6.55,-110.9,1,1,-36.2773,0,0,35.1,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(14).to({scaleX:0.9999,scaleY:0.9999,rotation:-66.2776,x:-10.4,y:-102.6},3).to({regY:4.1,rotation:-57.8573,x:-25.3,y:-67.6},6).to({regY:4,rotation:-42.8579,x:-27.7,y:-67.65},4).to({scaleX:0.9998,scaleY:0.9998,rotation:-72.8565,x:-27.65,y:-77.9},8).to({scaleX:0.9999,scaleY:0.9999,rotation:-42.8579,x:-27.7,y:-67.65},10).to({regY:4.1,rotation:-57.8573,x:-25.3,y:-67.6},6).to({regY:4.2,rotation:-66.2776,x:-10.4,y:-102.6},4).to({scaleX:1,scaleY:1,rotation:-36.2773,x:6.55,y:-110.9},3).wait(13).to({regX:35,regY:4,scaleX:0.9999,scaleY:0.9999,rotation:-34.1295,x:-27.8,y:-67.65},1).to({regX:35.1,regY:4.1,rotation:-57.8573,x:-25.3,y:-67.6},12).to({regY:4.2,rotation:-66.2776,x:-10.4,y:-102.6},11).to({scaleX:1,scaleY:1,rotation:-36.2773,x:6.55,y:-110.9},9).to({regY:4,scaleX:0.9999,scaleY:0.9999,rotation:-29.7826,x:-11.25,y:-69.65},5).to({regX:35.2,regY:4.2,rotation:-67.3348,x:-29.15,y:-65.55},6).to({regY:4.1,rotation:-59.8382,x:-28.9,y:-66.1},6).to({regX:35,regY:4,rotation:-34.1295,x:-27.8,y:-67.65},6).to({regX:35.1,regY:4.2,rotation:-118.0182,x:-3.3,y:-67.5},1).to({rotation:-118.0182},38).to({rotation:-111.2767,x:-12.75,y:-128.65},1).to({rotation:-29.2899,x:8.05,y:-110.45},24).to({rotation:-111.2767,x:-12.75,y:-128.65},23).wait(1));

	// monster3
	this.instance_10 = new lib.monster3();
	this.instance_10.setTransform(-47.85,-61.45,1,1,0,0,0,11.6,13.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(14).to({regX:11.7,rotation:-23.9852,x:-77.85,y:-63.45},3).to({regX:11.5,regY:13.7,scaleX:0.9999,scaleY:0.9999,rotation:-13.2033,x:-87,y:-64.05},6).to({regX:11.4,regY:13.8,rotation:61.7968,x:-87.05},4).to({rotation:61.7968},18).to({regX:11.5,regY:13.7,rotation:-13.2033,x:-87},6).to({regX:11.7,regY:13.8,scaleX:1,scaleY:1,rotation:-23.9852,x:-77.85,y:-63.45},4).to({regX:11.6,rotation:0,x:-47.85,y:-61.45},3).wait(13).to({regX:11.4,scaleX:0.9999,scaleY:0.9999,rotation:61.7968,x:-87.05,y:-64.05},1).to({regX:11.5,regY:13.7,rotation:-13.2033,x:-87},12).to({regX:11.7,regY:13.8,scaleX:1,scaleY:1,rotation:-23.9852,x:-77.85,y:-63.45},11).to({regX:11.6,rotation:0,x:-47.85,y:-61.45},9).to({x:-68.75,y:-63},5).to({rotation:-29.9992,x:-116.4,y:-56.7},6).to({scaleX:0.9999,scaleY:0.9999,rotation:50.7302,x:-109.95,y:-58.35},6).to({regX:11.4,rotation:61.7968,x:-87.05,y:-64.05},6).to({regX:11.6,scaleX:1,scaleY:1,rotation:-65.4599,x:-44.85,y:-17.95},1).wait(38).to({rotation:0,x:-47.85,y:-61.45},1).wait(48));

	// monster4
	this.instance_11 = new lib.monster4();
	this.instance_11.setTransform(-21.05,-36.15,1,1,0,0,0,34.2,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(14).to({regX:34.3,regY:5.5,rotation:-52.9773,x:-39.95,y:-48.45},3).to({scaleX:0.9999,scaleY:0.9999,rotation:-75.7038,x:-53.2,y:-45.9},6).to({regX:34.2,rotation:44.2964,x:-94.25,y:-30.85},4).to({rotation:44.2964},18).to({regX:34.3,rotation:-75.7038,x:-53.2,y:-45.9},6).to({scaleX:1,scaleY:1,rotation:-52.9773,x:-39.95,y:-48.45},4).to({regX:34.2,regY:5.6,rotation:0,x:-21.05,y:-36.15},3).wait(13).to({regY:5.5,scaleX:0.9999,scaleY:0.9999,rotation:44.2964,x:-94.25,y:-30.85},1).to({regX:34.3,rotation:-75.7038,x:-53.2,y:-45.9},12).to({scaleX:1,scaleY:1,rotation:-52.9773,x:-39.95,y:-48.45},11).to({regX:34.2,regY:5.6,rotation:0,x:-21.05,y:-36.15},9).to({regX:34.3,regY:5.5,rotation:-50.9704,x:-41.8,y:-44.1},5).to({regX:34.2,regY:5.6,rotation:0,x:-74.35,y:-49.6},6).to({regY:5.5,scaleX:0.9999,scaleY:0.9999,rotation:62.4887,x:-111.25,y:-26.7},6).to({rotation:44.2964,x:-94.25,y:-30.85},6).to({regY:5.6,scaleX:1,scaleY:1,rotation:0,x:-13.5,y:-28.55},1).wait(38).to({x:-21.05,y:-36.15},1).wait(48));

	// monster5
	this.instance_12 = new lib.monster5();
	this.instance_12.setTransform(-39.15,-19.4,1,1,0,0,0,4.3,1.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(14).to({rotation:5.4567,x:-37.2,y:-23.15},3).to({rotation:10.6186,x:-37.75,y:-22.05},6).to({regX:4.2,regY:1.6,scaleX:0.9999,scaleY:0.9999,rotation:-5.0069,x:-85.45,y:-16.55},2).to({regY:1.7,scaleX:1,scaleY:1,rotation:25.6176,x:-117.25,y:-29.45},2).to({rotation:25.6176},18).to({regX:4.1,regY:1.6,scaleX:0.9999,scaleY:0.9999,rotation:3.1187,x:-87.15,y:-17.2},3).to({regX:4.3,regY:1.7,scaleX:1,scaleY:1,rotation:10.6186,x:-37.75,y:-22.05},3).to({rotation:5.4567,x:-37.2,y:-23.15},4).to({rotation:0,x:-39.15,y:-19.4},3).wait(13).to({regX:4.2,rotation:25.6176,x:-117.25,y:-29.45},1).to({regX:4.1,regY:1.6,scaleX:0.9999,scaleY:0.9999,rotation:3.1187,x:-87.15,y:-17.2},5).to({regX:4.3,regY:1.7,scaleX:1,scaleY:1,rotation:10.6186,x:-37.75,y:-22.05},7).to({rotation:5.4567,x:-37.2,y:-23.15},11).to({rotation:0,x:-39.15,y:-19.4},9).wait(5).to({rotation:-23.2026,x:-93.6,y:-33},6).to({regY:1.6,scaleX:0.9999,scaleY:0.9999,rotation:47.8222,x:-134.8,y:-36.95},6).to({regX:4.2,regY:1.7,scaleX:1,scaleY:1,rotation:25.6176,x:-117.25,y:-29.45},6).to({regX:4.3,rotation:0,x:-36.1,y:-9.45},1).wait(38).to({x:-39.15,y:-19.4},1).wait(48));

	// monster5
	this.instance_13 = new lib.monster5();
	this.instance_13.setTransform(3.15,-83.8,1,1,45,0,0,2.9,2.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(14).to({x:-0.75,y:-78.65},3).to({regX:2.8,regY:2.7,scaleX:0.9999,scaleY:0.9999,rotation:55.6925,x:-19.5,y:-40.8},6).to({regY:2.8,rotation:44.4979,x:-27.8,y:-38},4).to({regX:2.6,scaleX:0.9998,scaleY:0.9998,x:-17.8,y:-50.05},8).to({regX:2.8,scaleX:0.9999,scaleY:0.9999,x:-27.8,y:-38},10).to({regY:2.7,rotation:55.6925,x:-19.5,y:-40.8},6).to({regX:2.9,regY:2.8,scaleX:1,scaleY:1,rotation:45,x:-0.75,y:-78.65},4).to({x:3.15,y:-83.8},3).to({rotation:30.0008,y:-83.85},6).to({rotation:45,y:-83.8},7).to({regX:2.8,scaleX:0.9999,scaleY:0.9999,rotation:44.4979,x:-33.5,y:-37.1},1).to({regY:2.7,rotation:55.6925,x:-19.5,y:-40.8},12).to({regX:2.9,regY:2.8,scaleX:1,scaleY:1,rotation:45,x:-0.75,y:-78.65},11).to({regX:2.8,regY:2.7,scaleX:0.9999,scaleY:0.9999,rotation:73.4784,x:3.15,y:-84},9).to({regY:2.6,rotation:58.9463,x:-18.75,y:-40.65},5).wait(6).to({regX:2.7,rotation:55.683,x:-22.1,y:-40.05},6).to({regX:2.8,regY:2.8,rotation:44.4979,x:-33.5,y:-37.1},6).to({regX:2.9,scaleX:1,scaleY:1,rotation:-29.9993,x:14.3,y:-70.85},1).to({rotation:-14.999,x:14.25},19).to({rotation:-29.9993,x:14.3},19).to({rotation:45,x:12.9,y:-112.95},1).to({regX:2.8,regY:2.7,scaleX:0.9999,scaleY:0.9999,rotation:132.9371,x:-0.55,y:-86.65},24).to({regX:2.9,regY:2.8,scaleX:1,scaleY:1,rotation:45,x:12.9,y:-112.95},23).wait(1));

	// Layer_1
	this.instance_14 = new lib.shadow();
	this.instance_14.setTransform(-39.6,-0.35,1.4231,0.5054,0,0,0,55.3,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(14).to({regX:55.2,scaleX:1.6503,x:-52.2},3).to({scaleX:1.997,x:-71.45},6).wait(28).to({scaleX:1.6503,x:-52.2},4).to({regX:55.3,scaleX:1.4231,x:-39.6},3).wait(13).to({regX:55.2,scaleX:1.997,x:-71.45},1).to({regX:55.1,scaleX:1.3136,x:-42.55},32).wait(5).to({regY:55.1,scaleX:2.0904,x:-82.65,y:-0.4},12).to({regX:55.2,regY:55.3,scaleX:1.997,x:-71.45,y:-0.35},6).to({regX:55.3,scaleX:1.4231,x:-39.6},1).wait(87));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-207.2,-246.6,308.7,274.3);


(lib.Character3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"win":168};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_167 = function() {
		this.gotoAndPlay('lose');
	}
	this.frame_214 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(48).call(this.frame_167).wait(47).call(this.frame_214).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-168.6,-224.95);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(71).to({x:-144.05},1).wait(47).to({x:-118.45},1).wait(47).to({x:-151.25},1).wait(47));

	// nurse5
	this.instance = new lib.nurse5();
	this.instance.setTransform(-13.65,-123.75,1,1,0,0,0,55.5,85.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-14.9983,x:-31.65,y:-127.6},31).to({regX:55.4,rotation:-9.2907,x:-31.7,y:-127.65},4).to({regX:55.5,rotation:-14.9983,x:-31.65,y:-127.6},3).to({regX:55.4,rotation:-9.2907,x:-31.7,y:-127.65},3).to({regX:55.5,rotation:-14.9983,x:-31.65,y:-127.6},3).to({rotation:0,x:-13.65,y:-123.75},27).to({rotation:7.7451,x:-0.55},1).to({regY:85.6,rotation:-5.4357,x:-13.05,y:-125.45},23).to({regY:85.7,rotation:7.7451,x:-0.55,y:-123.75},24).to({regX:55.4,regY:85.6,rotation:37.9196,x:-13.65,y:-123.9},1).to({regY:85.5,rotation:44.1252,y:-124.05},23).to({regY:85.6,rotation:37.9196,y:-123.9},24).to({regX:55.5,regY:85.7,rotation:-10.9389,x:-18.05,y:-124.95},1).to({regY:85.5,rotation:-4.5441,x:-17.3,y:-123.45},3).to({regY:85.7,rotation:-10.9389,x:-18.05,y:-124.95},3).to({regY:85.5,rotation:-4.5441,x:-17.3,y:-123.45},3).to({regY:85.7,rotation:-10.9389,x:-18.05,y:-124.95},3).to({regX:55.6,rotation:0.0271,x:-17.95},11).to({regX:55.5,rotation:-10.9389,x:-18.05},23).wait(1));

	// nurse3
	this.instance_1 = new lib.nurse3();
	this.instance_1.setTransform(-35,-104.6,1,1,0,0,0,31.4,8.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:8.3,rotation:-39.2409,x:-44,y:-104.5},31).wait(13).to({regY:8.2,rotation:0,x:-35,y:-104.6},27).to({rotation:-29.9992,x:-25.25,y:-105.25},1).to({rotation:0,x:-35,y:-104.6},23).to({rotation:-29.9992,x:-25.25,y:-105.25},24).to({regX:31.3,rotation:28.968,x:-35,y:-104.7},1).to({regX:31.2,rotation:8.9824,x:-35.15},23).to({regX:31.3,rotation:28.968,x:-35},24).to({regX:31.4,rotation:-45.0223,x:-34.95,y:-104.6},1).to({rotation:-15.0232,x:-34.85,y:-104.7},23).to({rotation:-45.0223,x:-34.95,y:-104.6},23).wait(1));

	// nurse2
	this.instance_2 = new lib.nurse2();
	this.instance_2.setTransform(-28.15,-45.85,1,1,0,0,0,19.8,85.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:-8.4586},31).wait(13).to({rotation:0},27).to({regX:19.7,rotation:11.9905,x:-28.3},1).to({rotation:1.7838,x:-29.85},23).to({rotation:11.9905,x:-28.3},24).to({regX:19.8,rotation:0,x:-28.15},1).wait(95));

	// rightShoe
	this.rightShoe = new lib.shoecopy2();
	this.rightShoe.name = "rightShoe";
	this.rightShoe.setTransform(-43,-9.7,1,1,51.1575,0,0,-8.4,2.2);

	this.timeline.addTween(cjs.Tween.get(this.rightShoe).wait(71).to({rotation:96.1565,x:-58.05,y:-22.65},1).to({regX:-8.6,scaleX:0.9999,scaleY:0.9999,rotation:50.021,x:-21.3,y:-12.25},23).to({regX:-8.7,regY:2.3,rotation:46.5051,x:-52.15,y:-10},17).to({regX:-8.4,regY:2.2,scaleX:1,scaleY:1,rotation:96.1565,x:-58.05,y:-22.65},7).to({rotation:51.1575,x:-43,y:-9.7},1).wait(95));

	// leftLegUpper
	this.leftLegUpper = new lib.Tween19copy3();
	this.leftLegUpper.name = "leftLegUpper";
	this.leftLegUpper.setTransform(-40.05,-62.05,1,1,-1.0317,0,0,-1.6,-16.2);

	this.timeline.addTween(cjs.Tween.get(this.leftLegUpper).wait(71).to({regX:-1.7,rotation:30.1905,x:-27.65,y:-58.4},1).to({rotation:-5.2629,x:-21,y:-61.6},23).to({regX:-1.8,regY:-16.3,scaleX:0.9999,scaleY:0.9999,rotation:19.8463,x:-30.9,y:-56.8},17).to({regX:-1.7,regY:-16.2,scaleX:1,scaleY:1,rotation:30.1905,x:-27.65,y:-58.4},7).to({regX:-1.6,rotation:-1.0317,x:-40.05,y:-62.05},1).to({rotation:-1.0317},47).wait(48));

	// rightLegLower
	this.rightLegLower = new lib.lowerLegcopy2();
	this.rightLegLower.name = "rightLegLower";
	this.rightLegLower.setTransform(-41.4,-32.8,1,1,37.0315,0,0,-4.3,-3.1);

	this.timeline.addTween(cjs.Tween.get(this.rightLegLower).to({regX:-4.2,scaleX:0.9999,scaleY:0.9999,rotation:37.0322,x:-41.35,y:-32.7},31).wait(13).to({regX:-4.3,scaleX:1,scaleY:1,rotation:37.0315,x:-41.4,y:-32.8},27).to({regX:-4.4,regY:-3,scaleY:0.9999,rotation:90.5334,x:-38.6,y:-34.3},1).to({scaleX:0.9999,rotation:37.8337,x:-18.7,y:-37.4},23).to({regX:-4.5,regY:-3.1,rotation:56.194,x:-42.15,y:-30.6},17).to({regX:-4.4,regY:-3,scaleX:1,rotation:90.5334,x:-38.6,y:-34.3},7).to({regX:-4.3,regY:-3.1,scaleY:1,rotation:37.0315,x:-41.4,y:-32.8},1).wait(95));

	// rightShoe
	this.rightShoe_1 = new lib.shoecopy2();
	this.rightShoe_1.name = "rightShoe_1";
	this.rightShoe_1.setTransform(-21.85,-12.15,1,1,51.1575,0,0,-8.8,2.7);

	this.timeline.addTween(cjs.Tween.get(this.rightShoe_1).wait(72).to({scaleX:0.9999,scaleY:0.9999,rotation:44.945,x:-56.9,y:-9.3},17).to({regY:2.8,scaleX:1,scaleY:1,rotation:96.1565,x:-58.3,y:-22.3},6).to({scaleX:0.9999,scaleY:0.9999,rotation:37.3127,x:-27.8,y:-15},17).to({regY:2.7,scaleX:1,scaleY:1,rotation:51.1575,x:-21.85,y:-12.15},7).wait(96));

	// leftLegUpper
	this.leftLegUpper_1 = new lib.Tween19copy3();
	this.leftLegUpper_1.name = "leftLegUpper_1";
	this.leftLegUpper_1.setTransform(-19.45,-61.95,1,1,-1.0317,0,0,-1.6,-16.2);

	this.timeline.addTween(cjs.Tween.get(this.leftLegUpper_1).wait(72).to({regX:-1.7,regY:-16.1,scaleX:0.9999,scaleY:0.9999,rotation:23.8527,x:-32.6,y:-54.8},17).to({regY:-16.2,scaleX:1,scaleY:1,rotation:28.9532,x:-28.1,y:-58.6},6).to({regX:-1.6,rotation:-1.0317,x:-19.45,y:-61.95},24).to({rotation:-1.0317},1).wait(95));

	// rightLegLower
	this.rightLegLower_1 = new lib.lowerLegcopy2();
	this.rightLegLower_1.name = "rightLegLower_1";
	this.rightLegLower_1.setTransform(-19.5,-26.75,1,1,37.0315,0,0,1.6,4.9);

	this.timeline.addTween(cjs.Tween.get(this.rightLegLower_1).to({regX:1.7,scaleX:0.9999,scaleY:0.9999,rotation:37.0322,y:-26.65},31).wait(13).to({regX:1.6,scaleX:1,scaleY:1,rotation:37.0315,y:-26.75},27).wait(1).to({regX:1.4,scaleX:0.9999,scaleY:0.9999,rotation:58.5825,x:-49.6,y:-20.05},17).to({regX:1.5,scaleX:1,scaleY:1,rotation:92.2248,x:-46.55,y:-27.95},6).to({regX:1.4,scaleX:0.9999,scaleY:0.9999,rotation:28.918,x:-27.45,y:-27.1},17).to({regX:1.6,scaleX:1,scaleY:1,rotation:37.0315,x:-19.5,y:-26.75},7).wait(96));

	// nurse1
	this.instance_3 = new lib.nurse1();
	this.instance_3.setTransform(-7.75,-106.2,1,1,0,0,0,12.6,12.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({rotation:-50.7318,x:-13.95,y:-114.75},31).to({scaleX:0.9999,scaleY:0.9999,rotation:-35.7332,x:-13.9},13).to({scaleX:1,scaleY:1,rotation:0,x:-7.75,y:-106.2},27).to({x:19.85,y:-104.6},1).to({rotation:59.9992,x:-8.75,y:-108.85},23).to({rotation:0,x:19.85,y:-104.6},24).to({rotation:83.2454,x:-7.65,y:-106.15},1).to({regX:12.5,rotation:75.001,x:-7.7,y:-106.3},23).to({regX:12.6,rotation:83.2454,x:-7.65,y:-106.15},24).to({regX:12.7,rotation:-43.2743,x:-7.3,y:-127.6},1).to({rotation:-5.556,x:-7.2,y:-117.1},23).to({rotation:-43.2743,x:-7.3,y:-127.6},23).wait(1));

	// Layer_1
	this.instance_4 = new lib.shadow();
	this.instance_4.setTransform(-24.6,-0.05,1.2739,0.3129,0,0,0,55.3,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:55.2,regY:55.5,x:-24.7},31).wait(13).to({regX:55.3,regY:55.3,x:-24.6},27).wait(144));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-168.8,-227.2,247,244.5);


(lib.Character2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":125,"loseloop":147,"win":180};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_124 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_179 = function() {
		this.gotoAndPlay('loseloop');
	}
	this.frame_219 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(53).call(this.frame_124).wait(55).call(this.frame_179).wait(40).call(this.frame_219).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-164.45,-224.95);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(141).to({y:-182.15},6).wait(32).to({y:-224.95},1).wait(40));

	// crazy6
	this.instance = new lib.crazy6();
	this.instance.setTransform(-26.45,-136.25,1,1,0,0,0,48.1,88.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:88.8,rotation:5.2426,x:-29.75,y:-136.4},15).to({rotation:3.4379,x:-21.05,y:-135.4},16).to({rotation:1.4969,x:-35.45,y:-136.85},19).to({regY:88.9,rotation:0,x:-26.45,y:-136.25},21).wait(1).to({regY:88.8,rotation:14.9983,x:-13.15,y:-136.35},26).to({regY:88.9,rotation:0,x:-26.45,y:-136.25},26).wait(1).to({regY:88.8,rotation:9.7676,x:-31.3,y:-135.1},4).to({regY:88.9,rotation:0,x:-31.15,y:-85.4},12).to({y:-88.65},3).to({y:-85.4},3).to({regY:88.8,rotation:4.9756,y:-85.55},15).to({regY:88.9,rotation:0,y:-85.4},17).to({regY:88.8,rotation:-7.9445,x:-31.25,y:-136.35},1).to({rotation:-0.2247,x:-31.2},20).to({rotation:-7.9445,x:-31.25},19).wait(1));

	// rightArm
	this.rightArm = new lib.crazy4();
	this.rightArm.name = "rightArm";
	this.rightArm.setTransform(-9.25,-132.75,1,1,0,-63.9882,116.0118,-31.2,-14);

	this.timeline.addTween(cjs.Tween.get(this.rightArm).to({regY:-14.1,scaleX:0.9999,scaleY:0.9999,skewX:-69.9595,skewY:110.0405,x:-13.3,y:-130.75},15).to({regY:-14,skewX:-60.5497,skewY:119.4503,x:-4.1},16).to({regY:-14.1,skewX:-73.7039,skewY:106.2961,x:-18.7,y:-132.25},19).to({regY:-14,scaleX:1,scaleY:1,skewX:-63.9882,skewY:116.0118,x:-9.25,y:-132.75},21).wait(1).to({regY:-14.1,scaleX:0.9999,scaleY:0.9999,skewX:-57.3115,skewY:122.6885,x:-5.55,y:-129.3},12).to({regY:-14,skewX:-59.2616,skewY:120.7384,x:-1.2,y:-128.3},14).to({scaleX:1,scaleY:1,skewX:-63.9882,skewY:116.0118,x:-9.25,y:-132.75},26).wait(1).to({regY:-13.9,scaleX:0.9999,scaleY:0.9999,skewX:-69.2192,skewY:110.7808,x:-13.85,y:-133.05},4).to({regY:-14,scaleX:1,scaleY:1,skewX:-63.9882,skewY:116.0118,x:-13.95,y:-81.9},12).to({y:-85.15},3).to({y:-81.9},3).to({skewX:-59.7527,skewY:120.2473,x:-14,y:-79.45},15).to({skewX:-63.9882,skewY:116.0118,x:-13.95,y:-81.9},17).to({scaleX:0.9999,scaleY:0.9999,rotation:-11.0109,skewX:0,skewY:0,x:-20.2,y:-128.25},1).to({rotation:1.4411,x:-20.25,y:-128.3},20).to({rotation:-11.0109,x:-20.2,y:-128.25},19).wait(1));

	// rightArm
	this.rightArm_1 = new lib.crazy4();
	this.rightArm_1.name = "rightArm_1";
	this.rightArm_1.setTransform(-59,-131.35,1,1,63.9882,0,0,-31.2,-14);

	this.timeline.addTween(cjs.Tween.get(this.rightArm_1).to({regX:-31.3,scaleX:0.9999,scaleY:0.9999,rotation:56.5001,x:-63.65,y:-130.15},15).to({regX:-31.2,regY:-13.9,scaleX:1,scaleY:1,rotation:67.4261,x:-53.95,y:-132.3},16).to({regX:-31.3,regY:-14,scaleX:0.9999,scaleY:0.9999,rotation:52.7555,x:-68.85,y:-128.35},19).to({regX:-31.2,scaleX:1,scaleY:1,rotation:63.9882,x:-59,y:-131.35},21).wait(1).to({rotation:70.9698,x:-52,y:-130.9},26).to({regX:-31.3,scaleX:0.9999,scaleY:0.9999,rotation:61.7643,x:-55.55,y:-133.7},12).to({regX:-31.2,scaleX:1,scaleY:1,rotation:63.9882,x:-59,y:-131.35},14).wait(1).to({regY:-13.9,scaleX:0.9999,scaleY:0.9999,rotation:58.7579,x:-63.4,y:-127.05},4).to({regY:-14,scaleX:1,scaleY:1,rotation:63.9882,x:-63.7,y:-80.5},12).to({y:-83.75},3).to({y:-80.5},3).to({regX:-31.3,scaleX:0.9999,scaleY:0.9999,rotation:58.5317,x:-64.15,y:-81.9},15).to({regX:-31.2,scaleX:1,scaleY:1,rotation:63.9882,x:-63.7,y:-80.5},17).to({rotation:0,skewX:-9.7935,skewY:170.2065,x:-50.6,y:-127.7},1).to({regY:-14.1,scaleX:0.9999,scaleY:0.9999,skewX:-24.7927,skewY:155.2073,x:-50.65,y:-127.85},20).to({regY:-14,scaleX:1,scaleY:1,skewX:-9.7935,skewY:170.2065,x:-50.6,y:-127.7},19).wait(1));

	// body
	this.body = new lib.crazy3();
	this.body.name = "body";
	this.body.setTransform(-34.4,-66,1,1,0,0,0,-0.3,38.6);

	this.timeline.addTween(cjs.Tween.get(this.body).to({regY:38.5,rotation:-2.2378,x:-35,y:-65.9},15).to({regX:-0.4,regY:38.6,rotation:3.4379,x:-33.3,y:-65.65},16).to({regX:-0.3,rotation:-5.983,x:-36.1,y:-66},19).to({rotation:0,x:-34.4},21).wait(1).to({rotation:9.7407,x:-34.45,y:-64.5},26).to({rotation:0,x:-34.4,y:-66},26).wait(1).to({rotation:-5.231,x:-32.9,y:-64.3},4).to({rotation:0,x:-39.1,y:-15.15},12).to({y:-18.4},3).to({y:-15.15},3).wait(32).to({regY:38.5,rotation:-4.7062,x:-34.4,y:-66.1},1).wait(40));

	// rightShoe
	this.rightShoe = new lib.crazy5();
	this.rightShoe.name = "rightShoe";
	this.rightShoe.setTransform(-54.3,-3.95,1,1,51.1575,0,0,-4,6);

	this.timeline.addTween(cjs.Tween.get(this.rightShoe).wait(71).to({x:-40.7},1).to({x:-48.6},12).to({regX:-4.1,scaleX:0.9999,scaleY:0.9999,rotation:45.4662,x:-41.2,y:-5.55},8).to({regX:-4,scaleX:1,scaleY:1,rotation:51.1575,x:-40.7,y:-3.95},6).to({x:-48.6},12).to({regX:-4.1,scaleX:0.9999,scaleY:0.9999,rotation:45.4662,x:-41.2,y:-5.55},8).to({regX:-4,scaleX:1,scaleY:1,rotation:51.1575,x:-40.7,y:-3.95},6).to({x:-54.3},1).to({rotation:6.1565,x:-12.5,y:-12.45},4).to({rotation:-38.8425,x:12,y:2.4},12).to({y:-0.85},3).to({y:2.4},3).wait(32).to({rotation:51.1575,x:-54.3,y:-3.95},1).wait(40));

	// leftLegUpper
	this.leftLegUpper = new lib.crazy2();
	this.leftLegUpper.name = "leftLegUpper";
	this.leftLegUpper.setTransform(-48.45,-72.15,1,1,-1.0317,0,0,-1.6,-16.2);

	this.timeline.addTween(cjs.Tween.get(this.leftLegUpper).wait(71).to({regY:-16.1,rotation:-10.0036,y:-72.05},1).to({rotation:-0.529,x:-48.4,y:-72.1},12).to({rotation:-10.0036,x:-48.45,y:-72.05},14).to({rotation:-0.529,x:-48.4,y:-72.1},12).to({rotation:-10.0036,x:-48.45,y:-72.05},14).to({regY:-16.2,rotation:-1.0317,y:-72.15},1).to({regX:-1.5,rotation:-46.03,x:-55.55,y:-66.35},4).to({regX:-1.6,regY:-16.1,rotation:-92.2125,x:-64.65,y:-5.75},12).to({y:-9},3).to({y:-5.75},3).wait(32).to({regY:-16.2,rotation:-1.0317,x:-48.45,y:-72.15},1).to({rotation:-1.0317},20).wait(20));

	// rightLegLower
	this.rightLegLower = new lib.crazy1();
	this.rightLegLower.name = "rightLegLower";
	this.rightLegLower.setTransform(-46.95,-43.05,1,1,37.0315,0,0,-7.1,-13.4);

	this.timeline.addTween(cjs.Tween.get(this.rightLegLower).wait(71).to({rotation:27.5833,x:-38.85,y:-44.2},1).to({x:-47.7,y:-44.6},12).to({regX:-7.2,scaleX:0.9999,scaleY:0.9999,rotation:27.5841,x:-40.6,y:-46.25},8).to({regX:-7.1,scaleX:1,scaleY:1,rotation:27.5833,x:-38.85,y:-44.2},6).to({x:-47.7,y:-44.6},12).to({regX:-7.2,scaleX:0.9999,scaleY:0.9999,rotation:27.5841,x:-40.6,y:-46.25},8).to({regX:-7.1,scaleX:1,scaleY:1,rotation:27.5833,x:-38.85,y:-44.2},6).to({rotation:37.0315,x:-46.95,y:-43.05},1).to({regX:-7,rotation:-7.9679,x:-34.45,y:-45.15},4).to({regX:-7.1,rotation:-52.9685,x:-27.1,y:-4.95},12).to({y:-8.2},3).to({y:-4.95},3).wait(32).to({rotation:37.0315,x:-46.95,y:-43.05},1).wait(40));

	// leftLegUpper
	this.leftLegUpper_1 = new lib.crazy2();
	this.leftLegUpper_1.name = "leftLegUpper_1";
	this.leftLegUpper_1.setTransform(-28.25,-73.7,0.9999,0.9999,-7.9987,0,0,-1.5,-16.1);

	this.timeline.addTween(cjs.Tween.get(this.leftLegUpper_1).wait(71).to({regX:-1.7,rotation:10.8754,x:-26.45,y:-73.6},1).to({regX:-1.6,scaleX:1,scaleY:1,rotation:2.2169,x:-28.35,y:-73.65},12).to({regX:-1.7,scaleX:0.9999,scaleY:0.9999,rotation:10.8754,x:-26.45,y:-73.6},14).to({regX:-1.6,scaleX:1,scaleY:1,rotation:2.2169,x:-28.35,y:-73.65},12).to({regX:-1.7,scaleX:0.9999,scaleY:0.9999,rotation:10.8754,x:-26.45,y:-73.6},14).to({regX:-1.5,rotation:-7.9987,x:-28.25,y:-73.7},1).to({regX:-1.6,rotation:-52.9981,x:-36.05,y:-67.25},4).to({regX:-1.5,rotation:-82.9985,x:-35.55,y:-15.05},12).to({y:-18.3},3).to({y:-15.05},3).wait(32).to({regX:-1.6,scaleX:1,scaleY:1,rotation:-32.4455,x:-28.25,y:-73.7},1).to({regX:-1.5,scaleX:0.9999,scaleY:0.9999,rotation:-26.472,x:-25.7,y:-73.25},20).to({regX:-1.6,scaleX:1,scaleY:1,rotation:-32.4455,x:-28.25,y:-73.7},19).wait(1));

	// rightShoe
	this.rightShoe_1 = new lib.crazy5();
	this.rightShoe_1.name = "rightShoe_1";
	this.rightShoe_1.setTransform(-27.1,-8.05,1,1,51.1575,0,0,-3.6,7.9);

	this.timeline.addTween(cjs.Tween.get(this.rightShoe_1).wait(71).to({x:-36.8,y:-9.9},1).to({regX:-3.8,scaleX:0.9999,scaleY:0.9999,rotation:44.9518,x:-33.15,y:-12.2},6).to({regX:-3.6,scaleX:1,scaleY:1,rotation:51.1575,x:-31,y:-9.45},6).to({x:-36.8,y:-9.9},14).to({regX:-3.8,scaleX:0.9999,scaleY:0.9999,rotation:44.9518,x:-33.15,y:-12.2},6).to({regX:-3.6,scaleX:1,scaleY:1,rotation:51.1575,x:-31,y:-9.45},6).to({x:-36.8,y:-9.9},14).to({x:-27.1,y:-8.05},1).to({rotation:6.1565,x:13.95,y:-26.4},4).to({rotation:-38.8425,x:27.85,y:-4.6},12).to({y:-7.85},3).to({y:-4.6},3).wait(32).to({regY:7.8,rotation:21.1582,x:4.95,y:-15.2},1).to({regX:-3.7,regY:7.9,scaleX:0.9999,scaleY:0.9999,rotation:49.1464,x:-11.35,y:-6.4},20).to({regX:-3.6,regY:7.8,scaleX:1,scaleY:1,rotation:21.1582,x:4.95,y:-15.2},19).wait(1));

	// rightLegLower
	this.rightLegLower_1 = new lib.crazy1();
	this.rightLegLower_1.name = "rightLegLower_1";
	this.rightLegLower_1.setTransform(-18.85,-49.55,1,1,37.0315,0,0,-7.1,-13.4);

	this.timeline.addTween(cjs.Tween.get(this.rightLegLower_1).wait(71).to({x:-28.95,y:-52.85},1).to({regX:-7.2,scaleX:0.9999,scaleY:0.9999,rotation:37.0322,x:-25.6,y:-54.6},6).to({regX:-7.1,scaleX:1,scaleY:1,rotation:37.0315,x:-23.1,y:-52.85},6).to({x:-28.95},14).to({regX:-7.2,scaleX:0.9999,scaleY:0.9999,rotation:37.0322,x:-25.6,y:-54.6},6).to({regX:-7.1,scaleX:1,scaleY:1,rotation:37.0315,x:-23.1,y:-52.85},6).to({x:-28.95},14).to({x:-18.85,y:-49.55},1).to({scaleX:0.9999,scaleY:0.9999,rotation:-22.9685,x:-16.45,y:-54.7},4).to({scaleX:1,scaleY:1,rotation:-52.9685,x:-13.65,y:-12.85},12).to({y:-16.1},3).to({y:-12.85},3).wait(32).to({regX:-7.2,regY:-13.3,rotation:2.0778,x:-11.5,y:-53.05},1).to({regY:-13.4,scaleX:0.9999,scaleY:0.9999,rotation:28.5369,x:-9.15,y:-49},20).to({regY:-13.3,scaleX:1,scaleY:1,rotation:2.0778,x:-11.5,y:-53.05},19).wait(1));

	// Layer_1
	this.instance_1 = new lib.shadow();
	this.instance_1.setTransform(-29.2,1.6,1.1618,0.5696,0,0,0,55.3,55.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(220));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-164.6,-235.7,224.8,268.8);


(lib.Character1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"win":192};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_143 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_191 = function() {
		this.gotoAndPlay('lose');
	}
	this.frame_254 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(72).call(this.frame_143).wait(48).call(this.frame_191).wait(63).call(this.frame_254).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-184.2,-214.75);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(144).to({y:-201.95},23).to({y:-214.75},24).wait(1).to({y:-201.95},31).to({y:-214.75},31).wait(1));

	// ghost1
	this.instance = new lib.ghost1();
	this.instance.setTransform(-49.95,-101.35,1,1,0,0,0,8.2,8.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:8.1,regY:8.3,rotation:-2.5257,x:-37.3,y:-84.3},15).to({rotation:-5.2213,x:-23.75,y:-90.8},16).to({regX:8.2,rotation:-2.4803,x:-37.45,y:-86.15},21).to({regY:8.4,rotation:0,x:-49.95,y:-101.35},19).wait(1).to({regX:8.1,regY:8.3,rotation:-2.5257,x:-37.3,y:-84.3},15).to({rotation:-5.2213,x:-23.75,y:-90.8},16).to({regX:8.2,rotation:-2.4803,x:-37.45,y:-86.15},21).to({regY:8.4,rotation:0,x:-49.95,y:-101.35},19).to({rotation:-29.9992,y:-101.4},1).to({y:-78.4},23).to({y:-101.4},24).wait(1).to({regX:8.1,rotation:14.9983,x:-50.55,y:-79},31).to({regX:8.2,rotation:-29.9992,x:-49.95,y:-101.4},31).wait(1));

	// ghost3
	this.instance_1 = new lib.ghost3();
	this.instance_1.setTransform(-30,-119.55,1,1,0,0,0,56.1,86);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-23.65,y:-102.35},15).to({x:-16.85,y:-108.85},16).to({x:-23.75,y:-104.25},21).to({x:-30,y:-119.55},19).wait(1).to({x:-23.65,y:-102.35},15).to({x:-16.85,y:-108.85},16).to({x:-23.75,y:-104.25},21).to({x:-30,y:-119.55},19).to({regX:56,rotation:29.9992,x:-22,y:-98.55},1).to({y:-75.55},23).to({y:-98.55},24).to({rotation:-14.9983,x:-27.1,y:-122.6},1).to({rotation:14.9983,x:-30.55,y:-92.2},31).to({rotation:-14.9983,x:-27.1,y:-122.6},31).wait(1));

	// ghost2
	this.instance_2 = new lib.ghost2();
	this.instance_2.setTransform(-30,-119.55,1,1,0,0,0,82.5,22);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:21.9,rotation:7.2575,x:-29.95,y:-107.65},15).to({regX:82.4,regY:22,rotation:14.9983,x:-30.05,y:-119.55},16).to({regY:21.9,scaleX:0.9999,scaleY:0.9999,rotation:7.1247,x:-30,y:-109.35},21).to({regX:82.5,regY:22,scaleX:1,scaleY:1,rotation:0,y:-119.55},19).wait(1).to({regY:21.9,rotation:7.2575,x:-29.95,y:-107.65},15).to({regX:82.4,regY:22,rotation:14.9983,x:-30.05,y:-119.55},16).to({regY:21.9,scaleX:0.9999,scaleY:0.9999,rotation:7.1247,x:-30,y:-109.35},21).to({regX:82.5,regY:22,scaleX:1,scaleY:1,rotation:0,y:-119.55},19).wait(1).to({y:-96.55},23).to({y:-119.55},24).to({regX:82.4,rotation:-14.9983,x:-30.1,y:-126.55},1).to({regX:82.5,rotation:0,x:-30.5,y:-97.15},31).to({regX:82.4,rotation:-14.9983,x:-30.1,y:-126.55},31).wait(1));

	// ghost1
	this.instance_3 = new lib.ghost1();
	this.instance_3.setTransform(-33.8,-112.65,1,1,0,0,0,13.5,16.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({rotation:-12.0728,x:-22.85,y:-93.7},15).to({regY:16.7,rotation:-24.9512,x:-11.2,y:-98.35},16).to({regX:13.4,regY:16.6,rotation:-11.8525,x:-23.15,y:-95.8},21).to({regX:13.5,regY:16.8,rotation:0,x:-33.8,y:-112.65},19).wait(1).to({rotation:-12.0728,x:-22.85,y:-93.7},15).to({regY:16.7,rotation:-24.9512,x:-11.2,y:-98.35},16).to({regX:13.4,regY:16.6,rotation:-11.8525,x:-23.15,y:-95.8},21).to({regX:13.5,regY:16.8,rotation:0,x:-33.8,y:-112.65},19).to({regY:16.7,rotation:-14.9983,y:-112.75},1).to({y:-89.75},23).to({y:-112.75},24).to({rotation:-45,x:-17.05,y:-122},1).to({regX:13.4,regY:16.8,rotation:14.9983,x:-34.4,y:-90.25},31).to({regX:13.5,regY:16.7,rotation:-45,x:-17.05,y:-122},31).wait(1));

	// Layer_1
	this.instance_4 = new lib.shadow();
	this.instance_4.setTransform(-40.75,-11.6,1.3181,0.4408,0,0,0,55.1,55.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:55.2,regY:55.3,scaleX:1.6085,scaleY:0.538,x:-40.7},15).to({regX:55.1,regY:55.1,scaleX:1.178,scaleY:0.394},16).to({regX:55.2,regY:55.3,scaleX:1.6085,scaleY:0.538},21).to({regX:55.1,regY:55.2,scaleX:1.3181,scaleY:0.4408,x:-40.75},19).wait(1).to({regX:55.2,regY:55.3,scaleX:1.6085,scaleY:0.538,x:-40.7},15).to({regX:55.1,regY:55.1,scaleX:1.178,scaleY:0.394},16).to({regX:55.2,regY:55.3,scaleX:1.6085,scaleY:0.538},21).to({regX:55.1,regY:55.2,scaleX:1.3181,scaleY:0.4408,x:-40.75},19).wait(1).to({regY:55.1,scaleX:1.7131,scaleY:0.5729,x:-40.6,y:-11.65},23).to({regY:55.2,scaleX:1.3181,scaleY:0.4408,x:-40.75,y:-11.6},24).wait(1).to({scaleX:1.8133,x:-40.7},31).to({scaleX:1.3181,x:-40.75},31).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-184.4,-216.9,255.3,237.1);


(lib.Character0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":72,"lose":120,"win":168};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_71 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_119 = function() {
		this.gotoAndPlay('run');
	}
	this.frame_167 = function() {
		this.gotoAndPlay('lose');
	}
	this.frame_214 = function() {
		this.gotoAndPlay('win');
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(48).call(this.frame_119).wait(48).call(this.frame_167).wait(47).call(this.frame_214).wait(1));

	// bubble
	this.no = new lib.bubble1();
	this.no.name = "no";
	this.no.setTransform(-175.05,-214.75);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(71).to({x:-171.5},1).wait(47).to({x:-134.45},1).wait(47).to({x:-207.25},1).wait(47));

	// pirate6
	this.instance = new lib.pirate6();
	this.instance.setTransform(-80.9,-134.9,1,1,45,0,0,9,14.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9998,scaleY:0.9998,rotation:8.8916,x:-73.95,y:-130.4},28).to({scaleX:1,scaleY:1,rotation:45,x:-80.9,y:-134.9},43).to({rotation:18.261,x:-63.95,y:-136.85},1).to({scaleX:0.9999,scaleY:0.9999,rotation:33.2594,x:-71.75,y:-139.15},23).to({scaleX:1,scaleY:1,rotation:18.261,x:-63.95,y:-136.85},24).to({rotation:45,x:-51.3,y:-147.35},1).wait(47).to({rotation:0,skewX:-45,skewY:135,x:-88.85,y:-121.95},1).to({skewX:-19.9668,skewY:160.0332,x:-92.15,y:-127.5},22).to({skewX:-45,skewY:135,x:-88.85,y:-121.95},24).wait(1));

	// pirate7
	this.instance_1 = new lib.pirate7();
	this.instance_1.setTransform(-36.6,-145.85,1,1,0,0,0,47.6,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-18.2063},28).to({rotation:0},43).to({x:-18.45},1).to({x:-34.25,y:-150.85},23).to({x:-18.45,y:-145.85},24).to({regY:85.7,rotation:65.7131,x:-13.65,y:-144.65},1).to({rotation:68.2059,x:-12.95,y:-143.9},22).to({rotation:65.7131,x:-13.65,y:-144.65},25).to({rotation:-14.9983,x:-60.1,y:-155.9},1).to({regX:47.5,rotation:-6.8498,x:-60.3},14).to({rotation:-8.7931,x:-61.05,y:-161.5},8).to({regY:85.5,scaleX:0.9999,scaleY:0.9999,rotation:-5.4148,x:-60.3,y:-156.15},11).to({regX:47.6,regY:85.7,scaleX:1,scaleY:1,rotation:-14.9983,x:-60.1,y:-155.9},13).wait(1));

	// pirate5
	this.instance_2 = new lib.pirate5();
	this.instance_2.setTransform(-40.15,-85.65,1,1,0,0,0,34.1,69.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(71).to({regY:69.4,rotation:14.9983,x:-40.1,y:-85.75},1).to({rotation:8.5242,x:-40.15},23).to({rotation:14.9983,x:-40.1},24).to({regY:69.5,rotation:25.7428,x:-36.55,y:-85.65},1).to({regX:34,regY:69.4,rotation:25.7432,x:-36.6,y:-85.75},22).to({regX:34.1,regY:69.5,rotation:25.7428,x:-36.55,y:-85.65},25).to({regY:69.4,rotation:-11.4968,x:-40.15,y:-85.75},1).to({rotation:-15.2284,x:-40.95,y:-91.3},22).to({rotation:-11.4968,x:-40.15,y:-85.75},24).wait(1));

	// pirate4
	this.instance_3 = new lib.pirate4();
	this.instance_3.setTransform(-53.05,-84.45,1,1,0,0,0,14.3,15.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(71).to({rotation:29.9992,x:-53.1,y:-84.4},1).to({regX:14.2,regY:15,rotation:8.4768,x:-44.95,y:-88.35},11).to({rotation:-14.999,x:-36.05,y:-82.1},12).to({scaleX:0.9999,scaleY:0.9999,rotation:13.4191,x:-48.15,y:-83.9},17).to({regX:14.3,regY:15.1,scaleX:1,scaleY:1,rotation:29.9992,x:-53.1,y:-84.4},7).to({rotation:0,x:-53.05,y:-84.45},1).wait(48).to({regX:14.2,rotation:21.6598,x:-45.8,y:-91.75},22).to({regX:14.3,rotation:0,x:-53.05,y:-84.45},24).wait(1));

	// pirate2
	this.instance_4 = new lib.pirate8();
	this.instance_4.setTransform(-56.05,-46.5,1,1,0,0,0,10,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(71).to({rotation:59.9996,x:-74.15,y:-52.45},1).to({regX:9.9,scaleX:0.9999,scaleY:0.9999,rotation:25.7944,x:-53.5,y:-52.05},11).to({scaleX:1,scaleY:1,rotation:-11.5167,x:-26.8,y:-44.75},12).to({scaleX:0.9999,scaleY:0.9999,rotation:6.3598,x:-38.75,y:-45.25},6).to({regX:9.8,regY:5.4,rotation:15.4381,x:-59.75,y:-45},11).to({regX:10,regY:5.5,scaleX:1,scaleY:1,rotation:59.9996,x:-74.15,y:-52.45},7).to({rotation:0,x:-56.05,y:-46.5},1).wait(48).to({regX:9.9,regY:5.4,scaleX:0.9999,scaleY:0.9999,rotation:21.8806,x:-61.8,y:-55.85},22).to({regX:10,regY:5.5,scaleX:1,scaleY:1,rotation:0,x:-56.05,y:-46.5},24).wait(1));

	// pirate4
	this.instance_5 = new lib.pirate4();
	this.instance_5.setTransform(-25.7,-85.05,1,1,0,0,0,20.9,14.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({rotation:-29.9992},28).to({rotation:0},43).to({rotation:-14.9983,x:-29.85},1).to({rotation:29.9996,x:-43.45,y:-85.15},23).to({rotation:-1.8731,x:-33.8,y:-91.05},17).to({rotation:-14.9983,x:-29.85,y:-85.05},7).to({rotation:0,x:-25.7},1).wait(47).to({rotation:-14.9983},1).to({x:-26.5,y:-90.65},22).to({x:-25.7,y:-85.05},24).wait(1));

	// pirate3
	this.instance_6 = new lib.pirate3();
	this.instance_6.setTransform(-33.2,-19.45,1,1,0,0,0,14.2,3.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regY:3.2,rotation:8.5321,x:-28.45,y:-24.7},28).to({regY:3.4,rotation:0,x:-33.2,y:-19.45},43).to({x:-23.65},1).to({regY:3.3,rotation:4.2293,x:-72.05,y:-22.7},16).to({regY:3.4,rotation:41.2943,x:-93.5,y:-42.3},7).to({regX:14.1,rotation:-2.9538,x:-44,y:-33.1},17).to({regX:14.2,rotation:0,x:-23.65,y:-19.45},7).to({x:-33.2},1).wait(47).to({rotation:2.7226,x:-31.35,y:-21.3},1).wait(47));

	// pirate2
	this.instance_7 = new lib.pirate2();
	this.instance_7.setTransform(-31.2,-44.5,1,1,0,0,0,10,7.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:9.9,rotation:29.9992,x:-16.1},28).to({regX:10,rotation:0,x:-31.2},43).to({regY:7.4,rotation:-14.9983,x:-28.3,y:-44.6},1).to({regX:9.9,scaleX:0.9999,scaleY:0.9999,rotation:26.6284,x:-58.05,y:-48},16).to({scaleX:1,scaleY:1,rotation:55.2233,x:-71,y:-56.15},7).to({regX:9.8,scaleX:0.9999,scaleY:0.9999,rotation:5.4807,x:-40.95,y:-55.4},17).to({regX:10,scaleX:1,scaleY:1,rotation:-14.9983,x:-28.3,y:-44.6},7).to({regY:7.5,rotation:0,x:-31.2,y:-44.5},1).wait(47).to({regX:9.9,regY:7.4,rotation:14.9983,x:-24.05,y:-44.6},1).to({rotation:8.5321,x:-28,y:-44.3},22).to({rotation:14.9983,x:-24.05,y:-44.6},24).wait(1));

	// pirate1
	this.instance_8 = new lib.pirate1();
	this.instance_8.setTransform(-26.05,-142.95,1,1,0,0,0,2.6,9.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({rotation:-55.1935,x:-26,y:-143},13).to({regY:8.9,rotation:-36.3866,x:-21.55,y:-143.1},4).to({regY:8.8,scaleX:0.9999,scaleY:0.9999,rotation:-53.9328,x:-21.95,y:-143.15},4).to({scaleX:0.9998,scaleY:0.9998,rotation:24.4029,x:-23.2,y:-143.2},17).to({regY:9.1,scaleX:1,scaleY:1,rotation:-55.1935,x:-26,y:-143},11).to({regY:8.9,rotation:-36.3866,x:-21.55,y:-143.1},4).to({regY:8.8,scaleX:0.9999,scaleY:0.9999,rotation:-53.9328,x:-21.95,y:-143.15},4).to({regY:9.1,scaleX:1,scaleY:1,rotation:0,x:-26.05,y:-142.95},14).to({rotation:-14.9983,x:-5.8,y:-131.3},1).to({rotation:0,x:-16.5,y:-137.15},23).to({rotation:-14.9983,x:-5.8,y:-131.3},24).to({rotation:65.4759,x:0.7,y:-126.7},1).to({regY:9,rotation:74.7024,x:0.75,y:-126.8},22).to({regY:9.1,rotation:65.4759,x:0.7,y:-126.7},25).to({rotation:0,x:-26.05,y:-142.95},1).to({rotation:-45,x:-26.8,y:-148.6},22).to({rotation:0,x:-26.05,y:-142.95},24).wait(1));

	// Layer_1
	this.instance_9 = new lib.shadow();
	this.instance_9.setTransform(-30.95,0.55,1.393,0.4864,0,0,0,55.1,55.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(215));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-207.4,-253.5,289.8,281);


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
	this.lightbox = new lib.carrace_1();
	this.lightbox.name = "lightbox";
	this.lightbox.setTransform(475.6,265.8,1,1,0,0,0,475.6,270.8);
	this.lightbox.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.lightbox).wait(1));

	// loader_bar
	this.loader = new lib.carrace_13();
	this.loader.name = "loader";
	this.loader.setTransform(471,265,1,1,0,0,0,471,265);
	this.loader.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.loader).wait(1));

	// back_to_timer
	this.back = new lib.carrace_19();
	this.back.name = "back";
	this.back.setTransform(45,22.5,1,1,0,0,0,45,22.5);
	this.back.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.back).wait(1));

	// save_update_etc
	this.list = new lib.carrace_20();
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

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-5,-7,952,543), null);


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

	// dinos
	this.character4 = new lib.Character4();
	this.character4.name = "character4";
	this.character4.setTransform(299.45,-567.75);

	this.character3 = new lib.Character3();
	this.character3.name = "character3";
	this.character3.setTransform(91.9,-569.75);

	this.character2 = new lib.Character2();
	this.character2.name = "character2";
	this.character2.setTransform(-67.9,-567.7);

	this.character1 = new lib.Character1();
	this.character1.name = "character1";
	this.character1.setTransform(-247.35,-569.35);

	this.character0 = new lib.Character0();
	this.character0.name = "character0";
	this.character0.setTransform(-468.1,-566.1);

	this.character16 = new lib.Character16();
	this.character16.name = "character16";
	this.character16.setTransform(433.5,-40.1);

	this.character5 = new lib.Character5();
	this.character5.name = "character5";
	this.character5.setTransform(529.35,-567.6);

	this.character14 = new lib.Character14();
	this.character14.name = "character14";
	this.character14.setTransform(-21.45,-27.2);

	this.character8 = new lib.Character8();
	this.character8.name = "character8";
	this.character8.setTransform(-272.05,-308.5);

	this.character7 = new lib.Character7();
	this.character7.name = "character7";
	this.character7.setTransform(-496.7,-308.25);

	this.character19 = new lib.Character18();
	this.character19.name = "character19";
	this.character19.setTransform(827.2,-67.9);

	this.character6 = new lib.Character6();
	this.character6.name = "character6";
	this.character6.setTransform(757.2,-567.75);

	this.character12 = new lib.Character12();
	this.character12.name = "character12";
	this.character12.setTransform(627.8,-303.8);

	this.character15 = new lib.Character15();
	this.character15.name = "character15";
	this.character15.setTransform(196.95,-48.45);

	this.character10 = new lib.Character10();
	this.character10.name = "character10";
	this.character10.setTransform(430,-248.45);

	this.character17 = new lib.Character17();
	this.character17.name = "character17";
	this.character17.setTransform(681.95,-29.6);

	this.character11 = new lib.Character11();
	this.character11.name = "character11";
	this.character11.setTransform(159.7,-235.7);

	this.character13 = new lib.Character13();
	this.character13.name = "character13";
	this.character13.setTransform(-267.4,-35.2);

	this.character14_1 = new lib.Character19();
	this.character14_1.name = "character14_1";
	this.character14_1.setTransform(-496.05,-44.55);

	this.character9 = new lib.Character9();
	this.character9.name = "character9";
	this.character9.setTransform(-88.95,-300.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.character9},{t:this.character14_1},{t:this.character13},{t:this.character11},{t:this.character17},{t:this.character10},{t:this.character15},{t:this.character12},{t:this.character6},{t:this.character19},{t:this.character7},{t:this.character8},{t:this.character14},{t:this.character5},{t:this.character16},{t:this.character0},{t:this.character1},{t:this.character2},{t:this.character3},{t:this.character4}]}).wait(1));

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

	// grass
	this.grass = new lib.Symbol4();
	this.grass.name = "grass";
	this.grass.setTransform(-21.9,107.55);

	this.timeline.addTween(cjs.Tween.get(this.grass).wait(1));

	// clouds
	this.sky = new lib.Symbol44();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-207.6,-535,2091.6,1071);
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