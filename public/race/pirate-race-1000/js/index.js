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


(lib.wooden_texture = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#6B3218").s().p("AKSBpImFAAQgFAAgEgBQgFgDABgDQgBgDAFgCQAEgCAFAAIGHAAIAEAAQFGAnJNgBQBIgCCFAAIAKgCIABAAIAuAAQAwAAA2gCIAAAAIBvAAQAXAAANACIAAAAIAFACQEEAAAugFQAFAAAvgKQAZgFArgDQgdgEgigHQhSgPgsADQgGAAgEgCQgFgBAAgDQgBgEAEgCQADgBAGAAQAxgDBZAQQBYAPAtABQAGgBAEACQAEACAAAEQAAAAAAAAQAAABAAAAQgBAAAAABQgBAAgBAAIgJAEIgCAAQhfAHgqAIIg5AKQhEAHoBgDIgBAAQgUAAgRACIgBAAIgCAAQiFgBhIACQpQAAlJglgAojBfQg2gQi5gIQh7gFkqgFQlUgFibgEQkdgKi5gPQgFAAgDgCQgDgBAAgDIAAghQAAgBAAAAQAAgBAAAAQABAAAAgBQABAAABgBQADgDAFAAQCqgRBGgKIACAAQAZgCEOAAQCEAADDAJIAJADQAEACgBADQgBACgEABQgFACgFAAQjBgJiDAAQkCgBgfABQhEANikAPIAAAXQC2AOERAJQCbADFUAGQErAEB8AGQDCAIA4ARQAFACACACQABADgDABQgDAEgFAAIgLAAgAGuAwQgFAAgEgCQgFgEABgDQgBgCAFgCQAEgBAFAAIGQAAQAGAAAEABQAEACAAACQAAADgEAEQgEACgGAAgARWAWQgFAAgEgBQgFgCABgDQgBgEAFAAQAEgDAFgBQKeAAHDAGQAFAAAEACQAEABAAAEQAAADgEABQgEACgGAAQnCgFqeAAgAA9AZQgVgGgZgDQgggEhWAAQimAKgpAAQgFAAgEgBQgFgCABgDQgBgEAFAAQAEgDAFgBQAoAACkgIIABAAQBbAAAiACQAgADAaALQAEABABAEQAAAAAAAAQAAABAAAAQgBABAAAAQgBAAgBABQgDAEgGgBQgGAAgEgCgAv7gHQgFgDABgCIAAgQQgBgDAFgBQAEgDAFAAQAqAAFcgKQCxgDDzgDIABAAQAEgCAFAAICaAAIBZAAIBZAAIA3AAIABAAICIAAQQ/ACdrAGQAGABAEADQAEABAAACIAAAKQAAAEgEACQgEABgGAAIgeAAQgFAAgEgBQgFgCABgEQAAAAAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQ9NgGwzgCIkZAAQmZACkGAGIl6AKIAAAJQAAACgEADQgEACgGAAQgFAAgEgCgEgj9gBGIAAAAQgRAAgWgFQgagDghAAQqVAIkEAAQgFAAgEgCQgFgBABgDQgBgCAFgEQAEgBAFABQEEgBKUgJIAAAAQAngCAeAIQATADAOAAQAFAAADABQAGgBAEABQAEAEAAACQAAADgEABQgEACgGAAIgLAAgAaRh0IgEgBQj3ABj+AAQn5gBnigKIkrAAQgFgBgEgBQgFgCABgDQgBgDAFgCQAEgCAFAAIErAAIABAAQHiALH4ABQEFAAD9gBQAGAAAEABQAEACAAADIAAAFQAAACgEABQgEACgGABQgFgBgEgCg");
	this.shape.setTransform(333.4225,14.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wooden_texture, new cjs.Rectangle(0,0,666.9,28.4), null);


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


(lib.top6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E77008").s().p("AF6GKIGahfIBCAfIAAAHIndBsIABgzgAtUDvQAEkcC7jKQCUihDDgkQBwAVBiBEQgQgBgPABIgDAAQheAAhTAYQgaAIgXAJQhqAqhVBTIgXAYIgHAHQg8BBgmBLIgMAZQgqBcgKBqIhmArg");
	this.shape.setTransform(107.75,45.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#82360D").s().p("AF4DpIFdg0IAIAdIltA2IAIgfgArcBLIANgbIJzClIgFAdgApnhiIAXgYII3CUIgNAbgAmRj2QAYgKAZgHIHBB2IgRATIgFAGg");
	this.shape_1.setTransform(111.025,38.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFBB24").s().p("AtTDmQAGlBC4jmQDAjuEOAAQA3AAA0AKQjEAkiUChQi6DLgEEcIgCAJIMMC1QgEgigBgkQgBgcABgcQAChDALg/IAFgdQAShTAkhMIANgbQAfg8Arg2QANgRAOgQIAFgGIARgTQAdgdAfgaIAcgWIARgMIAIAAIgHgBIALgHQAfgUAggPIE9AlIgFAAQiggCh6CfIgHgHIgEgEIAJANQgNARgMASQhKBxgjCJQgaBqgEB5QgECHAaBzIgLAmIg6AOg");
	this.shape_2.setTransform(85.225,56);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFA90E").s().p("ABrG7QgZh0AEiGQADh6AbhoQAiiLBLhwQAMgTANgQIACgDQB5ifCgACIAGAAQAbABAaAFQCLAeBjCmQB4DIgIEYQgBAlgDAkItJDMIAKglgAIFkWQhNAOg9BuIgKAUQgMAXgKAaQgQAngLAqIgIAeQgUBZgDBpIAAAEIAAAzIHdhtIAAgGQAAgSACATQgJhygVhTIgIgcQgLglgNgeQhCiUhigBQgNAAgMACgAutBOIBmgsIKhCcQABAjAEAig");
	this.shape_3.setTransform(116.5971,62.5738);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#C15014").s().p("AFnFzQADhpAUhZIFtg1QASBIAFBUImbBfIAAgEgAsBC6QAKhqAqhbIJ6CmQgLA+gCBEQgBAcABAcgAGhBCQAKgaAMgYIAKgSQA9huBNgOQBIAZA0B0QARAmAMAqIleAzQALgqAQgmgArBglQAmhLA8hBIAHgHIJACXQgjBLgSBUgApBjQQBVhTBpgqIHdB+QgPAQgNARQgqA2geA8gAlRleQBTgYBeAAIF5A0IAHABIgIAAIgQAMIgdAWQgeAZgdAeg");
	this.shape_4.setTransform(109.575,47.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F77809").s().p("AB7DcIhCggQgFhTgRhJIgIgdQgMgpgQgmQg0h0hHgaQALgCANAAQBjABBACUQANAeALAlIAIAbQAWBUAJByQgDgTAAASg");
	this.shape_5.setTransform(180.85,56.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#C15014").s().p("AwdDmQAGlBC4jmQDAjuEOAAQA3AAA0AKQBwAWBhBEQgPgCgQABIgDAAIF6A0IALgHQAfgUAggPIE9AlQAbAAAaAGQCLAeBkClQB3DJgHEYQgCAkgDAlIuDDag");
	this.shape_6.setTransform(105.4221,56);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.top6, new cjs.Rectangle(0,0,210.9,112), null);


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

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCFF33").s().p("Al/A5IpSlhIAEgJIRLEHIAFACINPFYIAAACgAlNARIONC0InMjHIszi+g");
	this.shape.setTransform(97.825,84.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#82360D").s().p("AmiEDIlyjSIMzC+IHMDIgAGrgRIARgSIFZCOIAAAZgAoIkjIAdgXIH/B6IgTAagAk6mjQAXgMAXgHIGrBmIgRAPIgKAJg");
	this.shape_1.setTransform(106.325,59.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E77008").s().p("ALPG4QAThpABhjIAAgZQgCh1gahpQgLgsgOgkQAZACAWALQBqA0gLDNQgHCGg2CTgAs8g/QC0jnCchXQBxhBBigNICkAZQBPAnBGA+IiHgbQgOAAgcgBQhQgHhdAiQgXAHgXAMQghAOgjAUQg4Afg1AoIgdAXQhRBChIBWg");
	this.shape_2.setTransform(111.3267,49.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFBB24").s().p("AEXGOIxMkHIAAgCIgBACQA4ikB5iGQC2jJDwgjIDkAiQhgAOhxBAQidBXi0DmIBpAcII/CKQAshZA3hMIATgZQAqg0AuguIALgKIANgMIAKgJIARgPIALgJQAngfAngWQAzgcAzgMIDsA7QhaAfh+BdQifB0ilFVg");
	this.shape_3.setTransform(82.6,39.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B84514").s().p("AD3DRQAYglAZgiQAjgxAngpIFpCWQgBBigSBqgAGDAeQAigiAlgeQB/hqBdAKQAOAlALArQAbBqABB1gArahJQBIhWBRhCIIKB9Qg4BLgrBZgAokj4QA0goA5ggQAigTAigPIG9BrIgMAMIgLAKQgvAugoA1gAlFl1QBcghBRAGQAcACAOgBICHAcIClAnQgnAVgnAgIgLAJg");
	this.shape_4.setTransform(112.05,53.2288);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFA90E").s().p("AnHB2QCklTCgh2QB+hcBZggIAoAKQAGAGAJgBQATAHAVADIBPATQCkBAAaEIQAaEFg8DJQgPAzgIApgAANi3QgkAegiAjIgRASQgnApgjAyQgZAggYAmIHQDAIAwAUQA2iTAHiFQALjOhqg0QgWgLgZgCIgRgBQhYAAh0Bgg");
	this.shape_5.setTransform(156.518,68.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.top4, new cjs.Rectangle(0,0,202.2,114.6), null);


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

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B84514").s().p("AAAlJQAXAWAUAdQBNBugRCdQgRCbhiBuQgsAwgxAcg");
	this.shape.setTransform(37.0964,49.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9F3710").s().p("Ah3FLQAxgbAsgxQBihtARicQARichNhuQgUgegXgVIAFgjQAlAbAfAsQBQB1gRCkQgRCkhpB0Qg5BAhDAdg");
	this.shape_1.setTransform(38.499,49.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B84514").s().p("ApEEEIASh6IP9DcIgZBrIAAAAIv2jNgAovB6IAUiAIP9DPQgKA+gKBWgAoagSIAViGIQJCyIggCjgAoCiqIAYifIQQCwIgfCigAnolYIASh4IQbCUIgbCSg");
	this.shape_2.setTransform(83.925,59.7501);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#82360D").s().p("AotCEIADgQIP8DiIgCAJgAoXgMIACgNIP+DQIgCAMgAoBifIADgSIQJCzIgDARgAnmlPIADgQIQRCuIgDAPIAAACg");
	this.shape_3.setTransform(83.475,60.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E77008").s().p("AAHmDIByAQIh2LNIh7Aqg");
	this.shape_4.setTransform(26.35,50.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFCC").s().p("AsLGBIC0wFIVjDIIiqRBgAr8F6IVSD+ICmwrI1HjEg");
	this.shape_5.setTransform(78,64.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFA90E").s().p("Ao2hRIADgOIB7gqIgBAGIPwDFIgOBIg");
	this.shape_6.setTransform(70.675,99.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCFF33").s().p("Ar8F5ICxvwIVHDEIimQrgAp9D6IgCAPIRfDcIANhIICTsJIwLiQIhygQg");
	this.shape_7.setTransform(78,64.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFA90E").s().p("AlOIOICdwzQDTABCWCgQCXChAADjQAADkiXChQiXChjTAAQhTAAhJgYgAg+kZIheJVIgMBPIAXACQB9AABihvQBjhuARicQARibhMhvQhIhohygFg");
	this.shape_8.setTransform(172.45,76);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#82360D").s().p("AAjkIIANANIhOH6IgRAKg");
	this.shape_9.setTransform(170.525,78.425);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#B84514").s().p("AgjkqQArAKAjAfIhSIRQgqAXgvAEgAA4j0QAMANALAQQA9BZgNB9QgNB8hQBYQgbAfgdAUg");
	this.shape_10.setTransform(169.7392,77.725);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#E77008").s().p("Ai2F3IAMhPQAvgDArgYIAQgKQAegUAcgfQBPhYANh8QANh9g9hZQgLgQgNgNIgNgMQgigggsgKIAMhKQByAFBHBoQBNBvgRCbQgRCchjBuQhjBvh8AAIgXgCg");
	this.shape_11.setTransform(173.8714,78);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#B84514").s().p("AFpJ3IgBAEI1tkEIC0wFIVjDIIgBAKQDMAFCSCcQCXChAADjQAADkiXChQiXChjUAAQhTAAhIgYgAr8DNIBEANIhDgOgAFJgvIgDARIggCiIgCAMIgFAdIAxj/IgHAjg");
	this.shape_12.setTransform(102.95,65.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_12).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.top1, new cjs.Rectangle(0,0,205.9,131), null);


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
	this.shape.setTransform(8.4775,7.0133,0.9798,1.0108);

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
	this.shape.graphics.f("#660000").s().p("AkMDSIgIgGQgHgFgFgKQgJgOAAgNQgBgMAIgGICOhlIABAAIACgBIAAgBICMhgIAAAEQABAcARAdQARAcAYAOIiMBPIAAAAIgEAEQgEACgFAAIgSAIIgTAZIgMAAIgFgEIgDgDIhaAzIgDACQgDACgEAAQgFAAgHgEgABiAVQgGgCgHgDQgUgKgOgXQgOgXgBgXQAAgMAEgIQADgGAFgDIAOgKIChhvIAAAFQABARAFAQIAGARQAFAKAHAMQAWAjAdARIinBeIgJAGIgEADIgBAAQgFADgGAAIgIgBg");
	this.shape.setTransform(29.8234,27.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("Ah+CaQgYgOgSgdQgSgdgBgcIAAgEQAAgXAOgKIASgKIgFAFQgGAJgBAQIAAAEQABAdASAdQARAdAZANQAQAJANgBQAEAAADgBIgSALIgCABQgFACgGAAQgLAAgOgIgAB2AWIgBgBIAAAAQgegRgWgiQgGgMgFgLIgHgQQgFgRgBgQIAAgFQACgdAQgMIAWgNIgGAGQgIALgBAUIAAAGQACAkAWAkQAWAlAfAPQAUAMARgCQAEgBAEgCIgXAPIgDABQgGADgHAAQgOAAgRgKg");
	this.shape_1.setTransform(48,17.1114);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#66FFFF").s().p("AAJA7QgVgNgRgcQgQgagCgaQgBgUAHgJIACgCQAGgCAHABQAdARAWAlQAUAgADAgIgCAGQgCAEgDAEIgEABIgBAAIgBAAIgCAAQgLAAgNgIg");
	this.shape_2.setTransform(62.0191,9.185);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFF00").s().p("AiBCYQgYgNgSgdQgSgdgBgdIAAgEQABgQAGgJIAFgFIAIgFQANgGAQAHIgPAJQgFAEgCAGIgBAAQgHAIACAPQABAVANAWQAOAVASALQAJAGAIABQALADAIgFIABAAIAEgDIAKgGQgBANgGAIIgFAGIgJAFQgDABgDAAIgDAAQgMAAgPgIgAimAhIgCACIADgDIgBABgAB4ARQgfgQgWgkQgWgkgBgkIAAgGQABgUAHgLIAGgGIALgGQATgJAbAPQAeASAXAkQAWAlABAiQABAegQAOIgLAFQgDACgFABIgFAAQgOAAgSgKgABTiKIgBABIgEADIgCACQgIAKABAUQACAZARAcQARAbAVAOQAPAIAMAAIAAAAIACAAIADgCIAFgBIADgCIACgDQAKgJgCgVQgBgagRgcQgRgbgWgNQgOgJgKAAQgHAAgFADgABJiDIgDACIAFgDIgCABg");
	this.shape_3.setTransform(50.2814,16.0263);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AAlA9IACgFQgDgggUghQgWgkgegRQgHgBgFABIAEgDIABgBQAPgHAVANQAVANARAbQARAbABAaQACAVgKAJIgCADIgDACIgFABQAEgDACgFg");
	this.shape_4.setTransform(62.9674,8.8128);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,69.4,49.1), null);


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


(lib.sea = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#54E4FE").s().p("EBJJAJKIAAAAQ9ThojGgGQjXgGnVgLQnVgKohAlQiTAKiVAMIjqATIl6AfQi6APirAHQhwAFiEADIrDgDQiCgGjxgRQkAgSiwgIQklgOlvgFQq0gIomAaIgHAAQihAIj3AQIkbARIAAgoIBjgFIGGgUICngKIABAAIDOgNQD+gQCjgIQIlgZK1AIQFuAFElAOQCwAIEBASQDxARCBAFQDWAKEFgDQEQgCDMgJICAgGQBvgHB3gJIEhgYIBYgIQEMgWGUgcQGUgcFnAKQDgAGDIALQB4AGBwAJQEPAUVrBgIgCA0IgbgCgEAzxAGHIjMgLIgMgBIgBAAIirgJIhAgDQhzgGjFgNIk1gSIgBAAIhqgGQkWgNk6gEIgBAAQkzgElWAEQlvAEkkAOQixAJj/ASQjxARiCAFQjWAJkDgCQkTgDjLgJQirgGi6gPIl6ggIjqgTQiWgMiTgJIhRgGQkMgRj6gFQjWgEjIAEQnVALieANQhLAHjOANIAAhHQCBgOCUgIIAfgCQH3gcIRAkQEGASENAXIBYAHIEhAZQC7AOCrAHQDLAJESADQEEACDXgJQCBgFDygRQEAgTCvgIQEmgOFtgEQK0gJImAaQCiAID+AQIE1ATIBDADIGEAVICmAIQCOAHByADQHDAPGJg5QA4gSDAgRIHQgqIAABGIpwA4QkBATiJATQhRAMh3AAQhRAAhigFgA0aDHQiCgGjxgRQkAgSiwgIQklgOlvgEQq0gJomAaIgHAAQihAIj3APIgGABIkVARIAAgoIBjgFIGGgUICngKIABAAIDOgNQD+gQCjgIQIlgaK1AJQFuAFElAOQCwAIEBASQDxARCBAGQCqAHDHAAIBqgBQEQgDDMgIICAgGQBvgHB3gJIEhgYIBYgIQEMgWGUgcQGUgbFnAJQDgAGDIALQB4AHFQBOQFQBORKgfIAAAnQv4AaqLhCQqLhCnUgLQnVgKohAlIkpAVIjfATIgKABIl6AfQi6APirAHQjKAJkTACIhuABQjEAAiogHgEA8mAAXQlCgFjzgNIjMgKIgMgBIgBAAIirgJIg/gDIk5gTIk1gSIgBAAIhqgGQkWgNk6gEIgBAAQkzgElWAEQlvAFkkAOQixAIj/ASQjxARiCAFQjWAJkDgCQkTgDjLgIQirgIi6gOIl6ggIjqgTIkpgWIhRgFQkMgRj6gFQjWgEjIAFQnVAKieANQhLAHjOANIAAhHQCBgOCUgIIAfgCQH3gcIRAkQEGASENAXIBYAHIEhAZQC7AOCrAHQDLAJESACQEEADDXgJQCBgFDygRQEAgSCvgJQEmgOFtgEQK0gJImAaQCiAID+AQQDCAMBzAGIBDAEIGEAVQDzANCzAFQIHARH/gYQB8gHBfghQCHgvCsgYIAABGQnpB1k9AAIgaAAgEArVgC2QmShwnKgOQnKgOohAlIkoAWIjqATIl6AfQi6APirAHQjKAJkTACQkDACjXgIQiCgGjxgRQkAgSiwgIQklgOlvgFQq0gIomAaIgHAAQihAIj3AQIgGAAIkVARIAAgoIBjgFIGGgUICngKIABAAIDOgNQD+gQCjgHQIlgaK1AIQFuAFElAOQCwAIEBASQDxARCBAFQCqAIDHAAIBqgBQEQgDDMgIICAgGQBvgHB3gJIEhgYIBYgIQEMgWGUgcQGUgcC8AaQC9AaCuA7QCvA7FZAlQFaAmTohXIAAAoQssBCnvAAQm5AAi9g1gEA6YgFpQi0gGjzgNIjMgLIgMgBIgBAAIirgJIhAgDQhzgGjFgNIk1gTIgBAAIhqgFQkWgNk6gEIgBAAQkzgElWAEQlvAFkkAOQixAIj/ASQjxARiCAFQjWAJkDgCQkTgDjLgIQirgHi6gPIl6ggIjqgTIkpgWQohglnUALQnVAKieANQhLAHjOANIAAhHQCBgOCUgIQEDgQEKACQEKABEQATQEGASENAXIF5AgQB2AJBwAGICAAGQBtAFCCADIDuAEQEEACDXgJQCBgGDygRQEAgSCvgIQEmgOFtgEQK0gJImAaQCiAHD+ARQDCAMBzAGIBDAEIGEAVICmAIQCOAHByADQIHARETABQEUAAC0g7QC1g8B9gSIAABGQiCARjnA5Qi9AwklAAQg/AAhEgCg");
	this.shape.setTransform(471,60.5934);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#40CEFE").s().p("EBJJAJTIAAACMiSuAAAIAAypMCTLAAAIAASOIgCAbIgbgCg");
	this.shape_1.setTransform(471,59.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#298CA3").s().p("AgMABIAAgBIAZABg");
	this.shape_2.setTransform(940.475,119.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sea, new cjs.Rectangle(0,0,942,119.4), null);


(lib.rato19 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AleBXQiSgkAAgzQAAgyCSgkQCRgkDNAAQDOAACSAkQCRAkAAAyQAAAziRAkQiSAkjOAAQjNAAiRgkg");
	this.shape.setTransform(49.7,12.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato19, new cjs.Rectangle(0,0,99.4,24.6), null);


(lib.rato18 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#B84514").s().p("AAAlJQAXAWAUAdQBNBugRCdQgRCbhiBuQgsAwgxAcg");
	this.shape.setTransform(37.0964,49.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9F3710").s().p("Ah3FLQAxgbAsgxQBihtARicQARichNhuQgUgegXgVIAFgjQAlAbAfAsQBQB1gRCkQgRCkhpB0Qg5BAhDAdg");
	this.shape_1.setTransform(38.499,49.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B84514").s().p("ApEEEIASh6IP9DcIgZBrIAAAAIv2jNgAovB6IAUiAIP9DPQgKA+gKBWgAoagSIAViGIQJCyIggCjgAoCiqIAYifIQQCwIgfCigAnolYIASh4IQbCUIgbCSg");
	this.shape_2.setTransform(83.925,59.7501);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#82360D").s().p("AotCEIADgQIP8DiIgCAJgAoXgMIACgNIP+DQIgCAMgAoBifIADgSIQJCzIgDARgAnmlPIADgQIQRCuIgDAPIAAACg");
	this.shape_3.setTransform(83.475,60.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E77008").s().p("AAHmDIByAQIh2LNIh7Aqg");
	this.shape_4.setTransform(26.35,50.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFCC").s().p("AsLGBIC0wFIVjDIIiqRBgAr8F6IVSD+ICmwrI1HjEg");
	this.shape_5.setTransform(78,64.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFA90E").s().p("Ao2hRIADgOIB7gqIgBAGIPwDFIgOBIg");
	this.shape_6.setTransform(70.675,99.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCFF33").s().p("Ar8F5ICxvwIVHDEIimQrgAp9D6IgCAPIRfDcIANhIICTsJIwLiQIhygQg");
	this.shape_7.setTransform(78,64.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFA90E").s().p("AlOIOICdwzQDTABCWCgQCXChAADjQAADkiXChQiXChjTAAQhTAAhJgYgAg+kZIheJVIgMBPIAXACQB9AABihvQBjhuARicQARibhMhvQhIhohygFg");
	this.shape_8.setTransform(172.45,76);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#82360D").s().p("AAjkIIANANIhOH6IgRAKg");
	this.shape_9.setTransform(170.525,78.425);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#B84514").s().p("AgjkqQArAKAjAfIhSIRQgqAXgvAEgAA4j0QAMANALAQQA9BZgNB9QgNB8hQBYQgbAfgdAUg");
	this.shape_10.setTransform(169.7392,77.725);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#E77008").s().p("Ai2F3IAMhPQAvgDArgYIAQgKQAegUAcgfQBPhYANh8QANh9g9hZQgLgQgNgNIgNgMQgigggsgKIAMhKQByAFBHBoQBNBvgRCbQgRCchjBuQhjBvh8AAIgXgCg");
	this.shape_11.setTransform(173.8714,78);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#B84514").s().p("AFpJ3IgBAEI1tkEIC0wFIVjDIIgBAKQDMAFCSCcQCXChAADjQAADkiXChQiXChjUAAQhTAAhIgYgAr8DNIBEANIhDgOgAFJgvIgDARIggCiIgCAMIgFAdIAxj/IgHAjg");
	this.shape_12.setTransform(102.95,65.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_12).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato18, new cjs.Rectangle(0,0,205.9,131), null);


(lib.rato17 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CCFF33").s().p("AnsEoImFtEIACgCIU4DRIAAABIGpNlIgQAGgALDGhIgkhOIgBgBIgTgpIhOilIgNgcIhOikIgPghIhQiqImLhCIgkgGIoQhZIgFgKIgBAFIgCAEIiigbIEYJ+ISRDng");
	this.shape.setTransform(88.225,81.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#82360D").s().p("AoVENQhDBFhUAzIgLgZQBGgtA5g8IATgWQA1g7AphIIAOgbQAfg8AYhCIAkAFQgYBFggA+IITBoIAQAhIoxhuQgpBIg1A7ILdCRIANAcgAHOhsIAXgKIDTGsIgRAcgAoXmRQAUgKAXgIIJ5BvIgcAUg");
	this.shape_1.setTransform(122.35,53.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B84514").s().p("AFzIDIvZjCQBTgyBDhGIL9CXIBOClgAGtgsIgVgyIACgCQA+gzA7gdIDZG+QgrBFg6A7gAm8C0QA0g8AphIIIxBvIBOClgAtMjMIIQBZQgZBDgeA7IgPAbQgpBIg0A8IgUAVQg5A8hFAtgAIqi6QA9gYA5AAQANAAANABQBmALAhBmQAkBxhIChQgPAhgRAggAlQAVQAfg8AZhGIGLBCIBQCpgAo3mUQAugnA3gaIKIBxQgnAfglAmgAmnnmQBNgbBcgCQAigBAgAEIAOACIAGABIACAAIHmBLQg5AWg1Akg");
	this.shape_2.setTransform(115.4111,59.89);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E77008").s().p("AKxGzQA6g7AshFIAQgbQARggAPghQBJihglhxQgghmhngLQANgBANAAQB8AAA2ByQA2BxgwChQgwCih5ByQgXAVgWASgAvMjEICjAcIAHABIDbH0IALAZIh4BVgAqjmJQCCiCDRgFQBggDBUAxIALAHQgggEgiABQhdAChNAbQgWAHgVAKQg3AagtAng");
	this.shape_3.setTransform(111.1544,56.1939);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFA90E").s().p("AAqkcQBch/A8goQA/grAzgfQAzggB2gUQB2gUA4AjQAsAdAoApIAGAHQCgCogaDpQgVC1hKCZQgXAugbAtQh2C8iRA5gAGbllIgXAJQg7Adg/AzIgCACIAVAyIDaG7IAvBeQAWgSAXgVQB5hyAwihQAwihg2hyQg2hyh8AAQgNAAgNACQgMgCgNAAQg6AAg8AZgAtuDrIB4hVIPZDCIAOAWIANAUIABACIAkBNg");
	this.shape_4.setTransform(129.7572,77.0498);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFBB24").s().p("AFrDyI03jRQAYgYAbgUQEajnFcAAQCQAAB/BPQhUgxhgADQjRAEiBCDICWAaIKhB0QAlgmAngeIAcgUQA0gkA6gXQAvgSAygKQAdgFAfgDQCRgMB2A8QAYANAYAPIAGAFQg4gkh1AUQh2AVgzAeQg0Agg/AqQg8AohcCAg");
	this.shape_5.setTransform(97.55,24.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato17, new cjs.Rectangle(0,0,217.6,136.2), null);


(lib.rato16 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CCFF33").s().p("AmkCqIo2pUIACgCIVxEmIABAGIJBIrIgCACgAsWlPIGvHHISRDcIipiiIkZkLInshrIgbgGIl0hQIkBg4IgHgBg");
	this.shape.setTransform(98.7,91.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#82360D").s().p("AqRFQQBXhFAph6IAbAGQggB3hvBQgAGEgFIAVgSIEHEcIgJAegAqflCIAngbIK0CQIgcAeg");
	this.shape_1.setTransform(135.725,56.925);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B84514").s().p("AohFBQBvhQAgh3IHrBqIEZENgAFrBhQA9hLBAg4IETEoQgcBdgtBggAsiAjIF1BRQgpB6hXBFgAH9g0QAZgWAagSQBEgxA4gTQAhAFAaAUQBaBIgtDfQgHAkgJAkgAiehrIABgCIgCACIozh0QBLhIBMg4IK/CTIgOAOQgWAZgWAbQgdAjgZAigAoUl6QAfgVAggSQCahZBeAMIAAAAQASACAQAGIHcBzIArgMIgXARQhOA7hHBJg");
	this.shape_2.setTransform(125.7362,59.8287);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFBB24").s().p("AGjGEI1xkmQAegqAigpQDzkmE8hsQCRgHB/ATQhhAjhxBCQiWBYiSCVICPAWIIyBzIABAAICzAnQAZgjAdgiQAWgbAXgZIANgOIAcgdQBHhKBOg7IAXgRQAxgjBfAHIDbAzQiTBLikCOQiOB+hmDPg");
	this.shape_3.setTransform(97.7,39.3655);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E77008").s().p("AMLHrQAthgAchdIAJgfQAJgkAHgjQAtjghahHQgagVghgEQBUgcA3ArQBaBHgtDgQgiCrhgC4gAvLAWIACgDIEAA4ID1EQIAMAOIhVB1gAsIjOQCRiVCXhXQBxhCBhgkIBXAoIAPAJQAWAQAOAYQhegMiaBaQggASgfAVIgnAbQhMA4hLBHg");
	this.shape_4.setTransform(116.8112,55.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFA90E").s().p("AgxgCQBljPCPh9QCjiQCThLQB8ArBPBGQCCCXgVECQgZE0kJEVgAHulgQg3AThFAxQgZASgaAWIgUASQhBA5g9BLIFHFhIAwA2QBhi4AiiqQAsjghahIQghgagsAAQgcAAgiALgAszD2IBUh1IOUCwICpChg");
	this.shape_5.setTransform(144.6705,79.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato16, new cjs.Rectangle(0,0,226.7,134.6), null);


(lib.rato15 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CCFF33").s().p("Al/A5IpSlhIAEgJIRLEHIAFACINPFYIAAACgAlNARIONC0InMjHIszi+g");
	this.shape.setTransform(97.825,84.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#82360D").s().p("AmiEDIlyjSIMzC+IHMDIgAGrgRIARgSIFZCOIAAAZgAoIkjIAdgXIH/B6IgTAagAk6mjQAXgMAXgHIGrBmIgRAPIgKAJg");
	this.shape_1.setTransform(106.325,59.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E77008").s().p("ALPG4QAThpABhjIAAgZQgCh1gahpQgLgsgOgkQAZACAWALQBqA0gLDNQgHCGg2CTgAs8g/QC0jnCchXQBxhBBigNICkAZQBPAnBGA+IiHgbQgOAAgcgBQhQgHhdAiQgXAHgXAMQghAOgjAUQg4Afg1AoIgdAXQhRBChIBWg");
	this.shape_2.setTransform(111.3267,49.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFBB24").s().p("AEXGOIxMkHIAAgCIgBACQA4ikB5iGQC2jJDwgjIDkAiQhgAOhxBAQidBXi0DmIBpAcII/CKQAshZA3hMIATgZQAqg0AuguIALgKIANgMIAKgJIARgPIALgJQAngfAngWQAzgcAzgMIDsA7QhaAfh+BdQifB0ilFVg");
	this.shape_3.setTransform(82.6,39.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B84514").s().p("AD3DRQAYglAZgiQAjgxAngpIFpCWQgBBigSBqgAGDAeQAigiAlgeQB/hqBdAKQAOAlALArQAbBqABB1gArahJQBIhWBRhCIIKB9Qg4BLgrBZgAokj4QA0goA5ggQAigTAigPIG9BrIgMAMIgLAKQgvAugoA1gAlFl1QBcghBRAGQAcACAOgBICHAcIClAnQgnAVgnAgIgLAJg");
	this.shape_4.setTransform(112.05,53.2288);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFA90E").s().p("AnHB2QCklTCgh2QB+hcBZggIAoAKQAGAGAJgBQATAHAVADIBPATQCkBAAaEIQAaEFg8DJQgPAzgIApgAANi3QgkAegiAjIgRASQgnApgjAyQgZAggYAmIHQDAIAwAUQA2iTAHiFQALjOhqg0QgWgLgZgCIgRgBQhYAAh0Bgg");
	this.shape_5.setTransform(156.518,68.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato15, new cjs.Rectangle(0,0,202.2,114.6), null);


(lib.rato14 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FEF157").s().p("Ah8AcIAAghIADACIAAAAQAUAIAWAFIAvAGIAGAAIApgEQAhgFAbgOIADgBQAcgQAKgVIABgCIAGAAIACAdQgRAYgeASQgrAYg9AAQg5ABgpgVg");
	this.shape.setTransform(17.55,15.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFC0").s().p("AAGA2IADgBQAagRAJgVIAAgCQADgGABgHIAAgFIAAgBQAAgHgCgGQgGgZgfgUIgDgCIgCgBIgMgIQAzAdAIAZIAAABIABABIABATIAAAAQgBAIgDAHIgBADQgKAUgcAQIgDACQgaAPghAFQAhgGAZgQg");
	this.shape_1.setTransform(24.375,9.175);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FEFA51").s().p("AgJAmIAFgDQAXgPAAgUQAAgTgXgPIgFgDQgagPgjgBIAAAAQAkAAAbANIAFADQAbAPABAWIAnAAIAAABIAAAGQgBAHgDAGIAAAAIgngFQgGANgSAKIgFAEQgbAMgkAAQAjgCAagOgABCAXQADgIABgIIAAAAIACAQg");
	this.shape_2.setTransform(22.65,8.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FCEE59","#CC8E17"],[0.533,1],3.8,0.9,0,3.8,0.9,13.3).s().p("AAEA2IgEAAIgDAAQgjgCgagOIgGgDQgXgPAAgUQAAgQAQgMIANgJQAHgEAHgDQAVgHAagCIADAAIABAAIADAAIAAAAQAjABAaAPIAGADQAXAPAAATQAAAUgXAPIgGADQgaAOgjACg");
	this.shape_3.setTransform(15.125,8.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC970D").s().p("AghBIQgdgQgOgWIgBgzQABAJAEAIIABACIAAABQAKAUAcAQIAHAEIAAAhIgHgEgAAHATIAAAAIgBAAIgFgDIAAAAQgbgPgBgVIAAgBIAAgBQABgSAUgOIABgBIAGgEQAKgGALgDIAAAAIAFgCQAUgFAXAAIAAAAQgaABgVAIQgIADgHAEIgLAIQgQANAAARQAAAUAWAOIAFADQAaAOAkACQgkAAgbgNgABNhLIgDAAIADAAIABAAg");
	this.shape_4.setTransform(7.775,10.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EFC01C").s().p("AAGA0IAAAAIgDgBIgGgEQgcgQgKgVIAAAAIgBgCQgEgIgBgKIAAAAIAAgCIAAgBQAAgbAkgZQgfAWAAAfIAAACIAAAAQABAKADAHIABABQAIAVAbAQIACACIAEADIACABIABAAQASAKAXAGQgXgGgTgJg");
	this.shape_5.setTransform(4.775,9.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FDFDC9").s().p("AghACIADgCIAFgDIACgBQARgKAUgGIATAXIABADIgFACIgBAAQgLADgJAGIgHAEg");
	this.shape_6.setTransform(7.1,2.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#FCEE59","#CC8E17"],[0.533,1],-14.1,0,14.1,0).s().p("AgCBGIgwgGQgWgGgTgKIAAAAIgDgBIgEgCIgDgCQgagRgJgUIAAgCQgEgHAAgJIAAgBIAAgCQAAgfAfgWIABgBIAiATIAAABQgUAOgBASIAAABIAAABQABAVAbAPIAAAAIAGADIAAABIABAAQAaAMAjAAIAEAAIAEAAIAAAAQAkAAAbgMIAGgEQASgKAHgMIAmAEIAAADQgJAUgaARIgDACQgaAPghAGIgqAEIgEAAg");
	this.shape_7.setTransform(14.625,10.15);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#FCEE59","#CC8E17"],[0.533,1],-10.3,0,10.4,0).s().p("ABAApQgBgVgbgQIgGgDQgbgMgjAAIgDAAIgBAAIgEAAQgXAAgTAGIgBgDIgTgZQAJgDAKgBIAogEIAEAAIApADQAgAGAaAPIABABIADACQAfASAHAaQABAGAAAGg");
	this.shape_8.setTransform(18.825,4.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato14, new cjs.Rectangle(0,0,30,20.4), null);


(lib.rato12 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#82360D").s().p("AFgDiIAPgcIFhAlIAEAfgArTAwIASgZIJfCUQgHANgGAOgAoeiQQAPgMAQgKIIqCIIgXAYgAk6j8QAhgIAjgFIHBBuQgSAKgRALg");
	this.shape.setTransform(114.025,37.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E77008").s().p("AFCFyIAJgjIHBAaQAFhegKhPIgEgfQgMhLgag/QgYg5gegjQBZAPA3CDQA3CIgHDAgAtnCIQAuioB6iJQAqgvAuglIAcgWQBSg8BegfQAcgKAdgGQBMgSBVAAQAsAAAqAFQAiAOAhAUIAGADIAWAMQgogEgpAAQg1AAgxAHQgjAFghAIQhqAahbA8QgQAKgPAMQg8Asg0A8QgcAegXAiIgSAZQg5BUggBhg");
	this.shape_1.setTransform(108.9196,45.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFA90E").s().p("AEkGJIrjgaQAikxCNjcIAJgPQAlg3AmgrQAOgPAOgNQBuhrB8gBQBngCBPBIIAFAFQA7A3AuBiQBrDlghFIIgDAegABJjjQg+AHg5A2QgVAUgVAaQgeAmgcAyIAAABIgPAcQgUAngRArQgUAygPA2IgJAiIIkAgQAHjAg3iHQg3iFhZgPQgLgCgNAAIgRABg");
	this.shape_2.setTransform(165.4286,60.3235);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B84514").s().p("AFBFKQAPg2AUgyQARgrAUgoIF0AoQAKBQgFBdgAsDCTQAghgA5hVIJkCVQgnBYgPBjgAGYBzIAAAAQAcgzAeglQAVgbAVgTQA6g1A+gHQAVgDAUAEQAeAjAYA5QAaA/AMBMgAqYg7QAXghAcgfQA0g7A8gsIIyCKIAAAAQhJBSgtBegAnWj5QBbg8BqgZIHiB2QgWAOgVAQQgrAhgnAogAjNlcQAxgHA1AAQApAAAoAFQBeAKBXAjQgXgOhygbIFJBAQgrAMgpAUIgSAJIgFADg");
	this.shape_3.setTransform(109.9223,45.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFBB24").s().p("ADyHlIysjuQAHkhC8jTQDPjnEvAAQCUAAB/A3QgpgFgsAAQhUAAhNASQgdAGgcAKQheAfhRA8IgcAVQgvAmgqAvQh5CIgvCpIBuAQIKGCaQAPhiAnhYQAGgOAHgNQAuheBJhTIABAAIAWgYQAngpArggQAVgQAWgPQARgLASgKIAGgDIASgKQAogTArgNQBegcBnAEQCTAGB0BvQhPhIhnACQh8ABhvBrQgOANgNAPQgnArgkA3IgJAPQiNDcgjExg");
	this.shape_4.setTransform(95.5,48.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato12, new cjs.Rectangle(0,0,210.2,101.2), null);


(lib.rato11 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E77008").s().p("AF6GKIGahfIBCAfIAAAHIndBsIABgzgAtUDvQAEkcC7jKQCUihDDgkQBwAVBiBEQgQgBgPABIgDAAQheAAhTAYQgaAIgXAJQhqAqhVBTIgXAYIgHAHQg8BBgmBLIgMAZQgqBcgKBqIhmArg");
	this.shape.setTransform(107.75,45.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#82360D").s().p("AF4DpIFdg0IAIAdIltA2IAIgfgArcBLIANgbIJzClIgFAdgApnhiIAXgYII3CUIgNAbgAmRj2QAYgKAZgHIHBB2IgRATIgFAGg");
	this.shape_1.setTransform(111.025,38.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFBB24").s().p("AtTDmQAGlBC4jmQDAjuEOAAQA3AAA0AKQjEAkiUChQi6DLgEEcIgCAJIMMC1QgEgigBgkQgBgcABgcQAChDALg/IAFgdQAShTAkhMIANgbQAfg8Arg2QANgRAOgQIAFgGIARgTQAdgdAfgaIAcgWIARgMIAIAAIgHgBIALgHQAfgUAggPIE9AlIgFAAQiggCh6CfIgHgHIgEgEIAJANQgNARgMASQhKBxgjCJQgaBqgEB5QgECHAaBzIgLAmIg6AOg");
	this.shape_2.setTransform(85.225,56);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFA90E").s().p("ABrG7QgZh0AEiGQADh6AbhoQAiiLBLhwQAMgTANgQIACgDQB5ifCgACIAGAAQAbABAaAFQCLAeBjCmQB4DIgIEYQgBAlgDAkItJDMIAKglgAIFkWQhNAOg9BuIgKAUQgMAXgKAaQgQAngLAqIgIAeQgUBZgDBpIAAAEIAAAzIHdhtIAAgGQAAgSACATQgJhygVhTIgIgcQgLglgNgeQhCiUhigBQgNAAgMACgAutBOIBmgsIKhCcQABAjAEAig");
	this.shape_3.setTransform(116.5971,62.5738);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#C15014").s().p("AFnFzQADhpAUhZIFtg1QASBIAFBUImbBfIAAgEgAsBC6QAKhqAqhbIJ6CmQgLA+gCBEQgBAcABAcgAGhBCQAKgaAMgYIAKgSQA9huBNgOQBIAZA0B0QARAmAMAqIleAzQALgqAQgmgArBglQAmhLA8hBIAHgHIJACXQgjBLgSBUgApBjQQBVhTBpgqIHdB+QgPAQgNARQgqA2geA8gAlRleQBTgYBeAAIF5A0IAHABIgIAAIgQAMIgdAWQgeAZgdAeg");
	this.shape_4.setTransform(109.575,47.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F77809").s().p("AB7DcIhCggQgFhTgRhJIgIgdQgMgpgQgmQg0h0hHgaQALgCANAAQBjABBACUQANAeALAlIAIAbQAWBUAJByQgDgTAAASg");
	this.shape_5.setTransform(180.85,56.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#C15014").s().p("AwdDmQAGlBC4jmQDAjuEOAAQA3AAA0AKQBwAWBhBEQgPgCgQABIgDAAIF6A0IALgHQAfgUAggPIE9AlQAbAAAaAGQCLAeBkClQB3DJgHEYQgCAkgDAlIuDDag");
	this.shape_6.setTransform(105.4221,56);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato11, new cjs.Rectangle(0,0,210.9,112), null);


(lib.rato10 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#641C0B").s().p("AgBBIQgGgGAAgIIAAgzQgGgDgGgFQgNgNAAgSQAAgSANgNQANgNARAAQAMAAAKAGQgGgCgHAAQgSAAgMANQgNANAAASQAAASANAMQAGAFAFAEIAAAzQAAAIAGAFIACACQgHgBgDgEg");
	this.shape.setTransform(60.55,46.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgNBHQgFgFAAgIIAAgzQgGgDgGgFQgNgNAAgSQAAgSANgNQANgNARAAQASAAANANQANANAAASQAAASgNANQgGAFgGADIAAAzQAAAIgGAFQgFAGgIAAQgHAAgGgGg");
	this.shape_1.setTransform(61.8,46.7991);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E77008").s().p("AhEAxIADAAQArAAAegvQASgaAIgiIAiAJQgHAjgSAaQgeAvgrAAQgUAAgSgKg");
	this.shape_2.setTransform(66.85,57.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFA90E").s().p("AgRBNQgTgMgRgZQgfguABhCIAAgEICoAtQgIAigSAbQgfAvgqAAIgDAAg");
	this.shape_3.setTransform(61.75,54.25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_4.setTransform(200.96,36.5956);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_5.setTransform(200.9568,39.3556);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgJQADgLALgJQAMgJALgBQANgBAGAHQAGAIgBALIgBACQgDAMgLAJQgLAJgMAAIgBABQgLAAgHgIg");
	this.shape_6.setTransform(200.9025,37.4499);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_7.setTransform(197.21,103.5956);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_8.setTransform(197.2068,106.3556);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgMALgJQAMgKALgBQANAAAGAIQAGAHgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_9.setTransform(197.1525,104.4499);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_10.setTransform(130.21,127.5956);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgJQADgLALgJQAMgJALgBQANgBAGAIQAGAHgBALIgBACQgDAMgLAJQgLAJgMAAIgBABQgLAAgHgIg");
	this.shape_11.setTransform(130.1525,128.4499);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_12.setTransform(130.2068,130.3556);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_13.setTransform(197.21,75.0956);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_14.setTransform(197.2068,77.8556);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgLALgKQAMgJALgCQANAAAGAHQAGAIgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_15.setTransform(197.1525,75.9499);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_16.setTransform(134.21,90.5956);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgJQADgLALgJQAMgJALgBQANgBAGAHQAGAIgBALIgBACQgDAMgLAJQgLAJgMAAIgBABQgLAAgHgIg");
	this.shape_17.setTransform(134.1525,91.4499);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_18.setTransform(134.2068,93.3556);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_19.setTransform(162.71,45.0956);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_20.setTransform(162.7068,47.8556);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgMALgJQAMgKALgBQANAAAGAIQAGAHgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_21.setTransform(162.6525,45.9499);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_22.setTransform(133.21,52.5956);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgLALgKQAMgJALgCQANAAAGAHQAGAIgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_23.setTransform(133.1525,53.4499);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_24.setTransform(133.2068,55.3556);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFCC").s().p("AAAAJQgIgCgFgEQgFgCAAgEQABgDAGgBQAGgCAHACQAIABAEADQAFADgBADQAAAFgGABIgGAAIgGAAg");
	this.shape_25.setTransform(110.45,89.55);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJACgJIACgHQADgFAIgEQALgFAOACQAOADAJAJQAIAJgBAJQgCAJgKAGIAAAAIgBABQgIAEgKAAIgHgBg");
	this.shape_26.setTransform(109.7439,90.05);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_27.setTransform(108.6893,91.1167);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgFgDQgFgEAAgDQABgDAGgBQAGgCAHACQAIABAEADQAFADgBAEQAAADgGABIgGABIgGgBg");
	this.shape_28.setTransform(84.45,46.05);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_29.setTransform(82.6893,47.6167);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFDD50").s().p("AgDAZQgPgCgIgKQgJgJACgKIACgFQADgGAIgEQALgFAOACQAOACAJAKQAIAJgBAJQgCAJgKAFIAAABIgBABQgIAEgKAAIgHgBg");
	this.shape_30.setTransform(83.7439,46.55);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFCC").s().p("AAAAJQgIgCgFgEQgFgDABgCQAAgEAGgCQAGgBAHABQAHACAFAEQAFACAAADQgBAFgGABIgGAAIgGAAg");
	this.shape_31.setTransform(14.45,63.55);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_32.setTransform(12.6893,65.1167);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFDD50").s().p("AgDAZQgPgCgIgKQgJgJACgJIACgHQADgFAIgEQALgGAOADQAOACAJAKQAIAJgBAIQgCAKgKAGIAAAAIgBABQgIAEgKAAIgHgBg");
	this.shape_33.setTransform(13.7439,64.05);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgFgDQgFgEABgCQAAgEAGgCQAGgBAHABQAIACAEAEQAFACAAAEQgBADgGABIgGABIgGgBg");
	this.shape_34.setTransform(43.45,35.05);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_35.setTransform(41.6893,36.6167);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJACgKIACgGQADgFAIgEQALgGAOADQAOACAJAKQAIAJgBAIQgCAKgKAFIAAABIgBABQgIAEgKAAIgHgBg");
	this.shape_36.setTransform(42.7439,35.55);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgGgDQgEgEABgDQAAgDAGgBQAGgCAHABQAHACAFADQAFADgBADQgBAEgFABIgGABIgGgBg");
	this.shape_37.setTransform(11.9684,96.1554);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFDD50").s().p("AgDAZQgOgDgJgJQgJgJACgJIACgHQADgFAIgEQALgFANACQAPADAJAJQAIAJgBAJQgCAJgKAGIAAAAIgCABQgHAEgJAAIgIgBg");
	this.shape_38.setTransform(11.2431,96.6276);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#F07A0C").s().p("AgCAXQgOgDgJgJQgJgJACgJQABgKALgFIgDAGQgCALAJAIQAJAJANACQAPADALgFIACgBQgDAFgIAEQgIADgKAAIgHAAg");
	this.shape_39.setTransform(10.1893,97.6891);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFCC").s().p("AAAAJQgIgCgFgDQgFgEAAgDQABgDAGgCQAGgBAHABQAHABAFAEQAFADgBADQAAAEgGABIgIABIgEAAg");
	this.shape_40.setTransform(111.4061,127.6075);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJABgJQABgDACgDQADgGAIgEQALgFANACQAOADAJAJQAJAJgCAJQgBAJgKAFIgCACQgHAEgKAAIgHgBg");
	this.shape_41.setTransform(110.7075,128.075);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#F07A0C").s().p("AgCAXQgOgDgJgJQgJgJACgJQABgKALgFQgDADAAADQgCAKAJAIQAJAJANADQAOACAMgFIACgCQgEAHgHADQgIAEgKAAIgHAAg");
	this.shape_42.setTransform(109.6826,129.1868);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFCC").s().p("AgBAJQgHgCgFgDQgFgEAAgDQABgDAGgBQAFgCAIACQAHABAFADQAFADgBADQAAAEgGABIgIABIgFAAg");
	this.shape_43.setTransform(111.45,53.0825);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFDD50").s().p("AgEAZQgOgCgIgKQgJgJACgKIACgFQADgGAIgEQALgFANACQAPADAJAJQAIAJgCAJQgBAJgKAGIAAAAIgBABQgJAEgKAAIgHgBg");
	this.shape_44.setTransform(110.7328,53.5977);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#F07A0C").s().p("AgCAWQgPgCgJgKQgIgIACgKQABgJAKgFIgCAFQgCALAJAIQAIAKANACQAPADAMgGIABgBQgDAGgIADQgHAEgKAAIgHgBg");
	this.shape_45.setTransform(109.706,54.6641);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgFgEQgFgDABgCQAAgEAGgCQAGgBAHABQAIACAEAEQAFACAAADQgBAFgGAAIgGABIgGgBg");
	this.shape_46.setTransform(11.95,28.55);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJACgJIACgHQADgFAIgEQALgGAOADQAOADAJAJQAIAJgBAIQgCAKgKAGIAAAAIgBABQgIAEgKAAIgHgBg");
	this.shape_47.setTransform(11.2439,29.05);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_48.setTransform(10.1893,30.1167);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFA90E").s().p("AhkhxQBRAKA8A2QAuAqAOAvIjCBKg");
	this.shape_49.setTransform(133.225,129.175);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFDB47").s().p("AAmgEQg7g2hRgKIgBgQQBVAJA9A4QA0AuAJAtIgGANQgNgwgvgpg");
	this.shape_50.setTransform(133.475,124.675);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFA90E").s().p("AhXBtQAHhUAsg8QAyhIBKgBIgPCkIiaA1g");
	this.shape_51.setTransform(196.2,105.125);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFDB47").s().p("AhdBsQAEhUAwhCQAzhIBKAAIAKAAIgBANQhKAAgyBIQgsA9gHBTg");
	this.shape_52.setTransform(195.7,104.5);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFA90E").s().p("AhJAcQgYgfgMgnIDbg6IgIC/QgYAKgbAAQhJAAgzhJg");
	this.shape_53.setTransform(198.7,37.9);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFFCC").s().p("AhxAVIDjg7IgBAUIjcA5QgDgJgDgJg");
	this.shape_54.setTransform(198.45,29.675);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#F9C112").s().p("AgfBAQhChEAAhjIAAgSIC6AzIAJDAIgCAAQhJAAg2g6g");
	this.shape_55.setTransform(109.525,56.6258);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFA90E").s().p("AhhhJIDEgrIAAACQgBBfhBBEQg4A7hLAJg");
	this.shape_56.setTransform(135,56.55);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFCC").s().p("Agmg9Ii7gzIACgSIDJAzIAKDNIgRAFgAAMhPIDOgzQAIANAAAJIjFArIgBC+IAAACIgSACg");
	this.shape_57.setTransform(122.325,55.75);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#F9C112").s().p("Ah3AlQALg3AygqQA/g2BaAAIAVACIAEDjg");
	this.shape_58.setTransform(110.55,129.45);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFDB47").s().p("Ah5BQQAGg/A4guQA/g1BaAAQAOAAAOABIABAPIgWgBQhZAAhAA1QgxApgLA4g");
	this.shape_59.setTransform(109.9,124.825);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#F9C112").s().p("AheAhIgCiBQBHgHA4AoQA6ApAHBCQADAcgGAag");
	this.shape_60.setTransform(13.5724,99.2473);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFDB47").s().p("ABaBoQAHgagDgcQgIhCg6gpQg3gohIAHIAAgMIACAAQBKgIA4AoQA6AqAIBBQAEAkgMAfg");
	this.shape_61.setTransform(13.8266,98.609);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#F9C112").s().p("AhiBoIgOjTIDhA2IAAADQAABBgyAvQgyAuhFAAQgWAAgUgEg");
	this.shape_62.setTransform(11.275,30.675);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFDB47").s().p("AhmBwIgBgIQAUAFAWAAQBFAAAyguQAygvAAhBIAAgDIjhg2IAEgMIDlA1IACAPIAAALQAABBgyAvQgyAuhFAAQgbAAgYgHg");
	this.shape_63.setTransform(11.775,30.6);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#CCFF33").s().p("AtdADIi3gsIKyi8IV3EDItmDIgAtqgnIQPDRIJsiMIxpjMg");
	this.shape_64.setTransform(105.6,23);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#C15014").s().p("AFpGLIGChXIgBCCIgMAHIl1CEgArZEAIgFixIJtCuIADCwgAFpAoIGDhWIgBCpImCBXgArmiOIgFiQIJ1CpIACCWgAlamOIgHiyIPFCuInNBpg");
	this.shape_65.setTransform(106.975,69.85);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFDB47").s().p("AA1lUIvuj4IQNDkINmjIItiDcIAAOhgAuJmuIAUAFIAMLCIgCADg");
	this.shape_66.setTransform(114.725,82.125);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#CCFF33").s().p("AgBAAIADAAIAAABg");
	this.shape_67.setTransform(0.35,19);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFA90E").s().p("AAmJLIgBg3IgBh1IgBgUIgCiwIAAgUIgDiwIAAgYIgCiXIp1ioIg8gQIgUgGIAeLLIjfhJIgqtJIAAgCIgBgDIC8AvIPuD3IAjOhgAjPpjIgChBIRnDMIigAkg");
	this.shape_68.setTransform(92.325,73.275);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#B54001").s().p("AgzFFIARqKIBVgWIgmK3g");
	this.shape_69.setTransform(186.9,81.3);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#A03710").s().p("ArbB7IgBgUIJrCtIAAAUgAFmDeIGChXIAAAUImCBXgArhhJIgBgUIJvCtIAAAUgAFmA5IGChWIAAAOImCBXgArokNIgBgaIJyCwIABAYgAFmiEIGEhYIAAAVImEBXg");
	this.shape_70.setTransform(107.25,85.15);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#B84514").s().p("ArYDPIgDhvIJqCtIABB2gAFlAtIGDhWIgBCVImCBXgArjh4IgGiwIJyCvIADCugAFlkfIGFhjIgBCMImEBYg");
	this.shape_71.setTransform(107.325,87.8);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#82360D").s().p("ALhH6IABiBIAAgVIAAiWIAAgPIABiqIABgUIAAiLIAPgEIgQKKIgFACgArymaIGDhjIAFABIAHCyg");
	this.shape_72.setTransform(107.875,63);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#E77008").s().p("ABeKjIAAuhINijcIhCNHIieBBIAFgEIAmq3IhWAWIgPAEImFBjIAACBIAAATIAACqIAAAOIAACWIAAAUIAAC3IAAA7IjDBQgAtvlSIA9AQIAECQIABAZIAGCvIABAUIAGCyIABATIADBvIhHARgAu/ogIISiHIACABIADBBIgFgBImEBjg");
	this.shape_73.setTransform(114.1,73.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#B84514").s().p("AC5K/IgLgEIAAADIj3hRIABgDIgQgFIgBg3Ipoi0IhIARIgCADIjfhJIAAgFIgHgCIgCiOIACgBIAAAAIgXnPIgDgBIgPjbIADgIIgCgBIACAAIABgCIACAAIAAgBIAGABIKyi8IVvEDIAEgBIAAACIADABIgMDSIgEACIgkHJIACAAIgPCxIhkAiIg6AYIAFgFIgDAAIgFAAIgFgEIg0gSIgFACIADgFIgMAIIl1CFIAAASQAGAMACAMIgGANIgCABIAAACIjDBQg");
	this.shape_74.setTransform(105.05,70.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_74).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato10, new cjs.Rectangle(0,0,210.1,141.5), null);


(lib.rato8 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AAGAdQAIgOAAgNQgBgNgIgFQgIgFgMAIIgJAGQAIgNAMgHQALgHAIAFQAJAFAAAOQABAMgIAOQgGAJgGAHIABgDg");
	this.shape.setTransform(64.2515,75.6708);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AAaADQgGgDgFgCQgHgCgIgBQgOABgLAHQgIAHgCAJIgBgHQAAgMALgJQALgJAOAAQAMAAAIAFIAGAEQALAJAAAMIgBAHQgCgJgIgHg");
	this.shape_1.setTransform(56.3,38.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AAaADQgGgDgGgCQgGgCgIgBQgOAAgLAIQgIAIgCAIIgBgHQAAgMALgJQALgJAOAAQALAAAKAFIAFAEQALAJAAAMIAAAHQgDgIgIgIg");
	this.shape_2.setTransform(39.95,34.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgoBKQgHgFgFgIQgWgZAAgkQAAgjAWgaQAWgZAeAAQAfAAAWAZQAWAaAAAjQAAAWgJATQgEALgJAJQgWAagfAAQgVAAgTgNg");
	this.shape_3.setTransform(7.5,42.9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#050505").s().p("AhgDzQgYgegMgnIgBgCQBMAGBSgkIASgIQBLghAfgTQhSBJgGASQgGATgWAaQgVAZgKAQQgJAPggAAQghAAgYgfgAAbhyQgOgEgFgPQgGgQAFgSQAEgSANgLQANgLANAEQAOAEAGAPQAFAQgEASQgGASgMALQgKAIgKAAIgGgBgAiJjNQgJgFgBgOQgBgNAHgOQAIgNANgGQAMgGAJAGQAKAFABAOQABANgIAOQgIANgMAGQgHADgFAAQgFAAgFgDg");
	this.shape_4.setTransform(44.8441,71.5185);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FDF9FA").s().p("AATCSQgagngjgfIAAgBQgCguAbgvQAagvApgVQApgVAfASQAfARACAuQACAugbAvQgbAvgpAVQgWAMgSAAIgDgBgABlgiQgNAKgEASQgFARAGAQQAFAQAOADQANAEANgLQAMgKAGgSQAEgSgFgPQgGgQgOgEIgGAAQgKAAgKAIgAibgCQAEgoAZghQAYghAkgWQAkgXATALQASALgKAmQgMAmgbAVQgcAVgqAjQgVgNgWgLgAgrhsQgNAFgIAOQgHANABAOQABANAJAGQAKAFAMgGQAMgFAIgOQAIgOgBgNQgBgNgKgGQgEgCgFAAQgGAAgGADg");
	this.shape_5.setTransform(37.1069,55.3509);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFCED1").s().p("AB+EoQgOgNgKgPQASh2gghSQAQgjAfgdQBAg8BKAAQBLAAA0A6QA1A7AABUQAABTg1A7Qg0A7hSADIgIAAQhMAAg4g1gAm9ibQgOgqAOgxQANgzAhgdQAggdAhAJQAgAIAOAqQANApgNAzQgFAQgHAPQhEAMg8AnQgLgNgGgUg");
	this.shape_6.setTransform(79.1625,43.1274);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#999999").s().p("Aj1H1QgRAIgTAAQgrAAgeghQgOgRgIgTQgHgVAAgXQAAgIgHAHIgEAEQg0gegFgLQgpgSgmggQiPh1AYjEQASAMAXAAQAfAAAWgYQAIgKAFgLQAgAeASAfIgCAEIAHAFIgFgJQAdhdBKhKQASgSAUgQQgWgfAAgoQAAg2AvheQAuhdBBgQQBCgPAaBpQAaBpgGA4QCGAJAxA5QAxA5AKANIBAhVQA3hMCAgJQCAgIBJB3QBJB3gIB5QgIB6hUBUQhTBUh3AAQhtAAg+g1QgTAzhgBPQhfBQiWAAQglgBgjgHgAlwF8QAMAnAYAfQAYAeAhAAQAgAAAKgPQAKgPAVgaQAWgaAGgSQAGgTBShIQgfAThLAhIgSAIQhTAkhMgHIABACgADyhIQgeAcgQAkQAfBRgSB2QALAPANANQA8A4BRgDQBRgDA1g8QA0g6AAhUQAAhSg0g7Qg1g7hKAAQhLAAhAA9gAkGgpQgpAVgbAuQgbAwACAuIgBAAIABABQAjAfAbAnQATABAYgMQApgVAbgvQAbgvgCgvQgCgtgfgRQgOgIgQAAQgTAAgXALgAl7hVQgkAWgYAhQgZAggEAoQAWAMAVANQAqgkAcgVQAbgUAMgmQALgmgTgLQgGgEgIAAQgRAAgYAQgAkkmTQggAdgOAyQgNAyANAqQAHATALANQA7gmBFgMQAHgPAEgRQAOgygOgqQgNgpghgJQgHgCgIAAQgZAAgZAXg");
	this.shape_7.setTransform(68.4103,50.8757);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("ABGArQgBgEAAgFQAAgFABgDQADgEADAAQACAAACAEQACADABAFQgBAFgCAEQgCADgCAAQgDAAgDgDgAhQgaQgBgCgBgGQABgEABgEQACgDADAAQADAAACADQACAEAAAEQAAAGgCACQgCAEgDAAQgDAAgCgEg");
	this.shape_8.setTransform(66.75,50.95,1,1,0,0,0,24.2,0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato8, new cjs.Rectangle(0,0,133.8,101.8), null);


(lib.rato7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#808080").s().p("AgOEtQibgtBdgSQBbgTAIAgQAOABAshLQArhMiUhtQiWhuAnhLQAnhLBHgdQBHgdA1A0QA0A0gIA2QgIA3ACDkQACDBhtAAQgUAAgYgHg");
	this.shape.setTransform(14.4255,30.8226);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato7, new cjs.Rectangle(0,0,28.9,61.7), null);


(lib.rato6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CCCCCC").s().p("AglF5QiRhPgth1QhAimBUkzQAThGAVg7QAhgKAkAAQCSAABoCnQBoCnAADrQAAChgwCBQgZAEgaAAQhgAAhig3g");
	this.shape.setTransform(25.5662,69.5623);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#999999").s().p("AA9EQQAAjshnimQhoiniTAAQgkAAghAKQA/ixBKhAQAxgrAiANIB4AoIAyDNQA2DTAPAiQAGANBBAzQBOA7AnApQCPCZh5CEQiQCeiWAXQAwiBAAihg");
	this.shape_1.setTransform(45.0177,56.1637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato6, new cjs.Rectangle(0,0,81.3,112.7), null);


(lib.rato5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#999999").s().p("AjuDwQAogwAfgaQAfgagWAEQgLACgNAFQhUA7gpgKQgYgFANgQIATgPQB5gogIgYQgEgOgzALQg+AMgIgBQgRgCADgLIAGgLQBzgvANAAQAPgBAKgHQALgHAAgEQAAgFglgUQglgVACgQQABgPAegDQAgAMCGBNIEMkBQAjgeAagBQAagDACAoQABAlg2AtIkNDFQgMAKgWApQgWAogWARQgVARhbA3QgxAcgMAAQgLAAATgXg");
	this.shape.setTransform(64.25,4.1,1,1,0,0,0,31.6,-22.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato5, new cjs.Rectangle(0,0,65.4,52.5), null);


(lib.rato4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#999999").s().p("AgOEtQibgtBdgSQBbgTAIAgQAOABAshLQArhMiUhtQiWhuAnhLQAnhLBHgdQBHgdA1A0QA0A0gIA2QgIA3ACDkQACDBhtAAQgUAAgYgHg");
	this.shape.setTransform(14.4255,30.8226);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato4, new cjs.Rectangle(0,0,28.9,61.7), null);


(lib.rato3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#999999").s().p("AlpCTQGrgaEolCQk0FklmAvg");
	this.shape.setTransform(36.2,20.175);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato3, new cjs.Rectangle(0,0,72.4,40.4), null);


(lib.ppirate233 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AghAqQgJgCgGgIQgFgHACgKQACgJAIgFIA6gnQAIgFAKACQAJACAFAIQAFAIgCAJQgCAJgHAFIg7AnQgGAEgHAAIgEgBg");
	this.shape.setTransform(27.55,67.3,1,1,0,0,0,0.1,0.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AgiArQgIgCgGgIQgFgJACgJQABgJAIgFIA7gmQAIgGAJACQAJACAGAIQAFAIgCAJQgCAJgIAFIg6AnQgHAEgIAAIgDAAg");
	this.shape_1.setTransform(24.2,63.5,1,1,0,0,0,0,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AghAqQgJgCgFgIQgGgIACgJQACgJAIgFIA6gnQAIgFAKACQAJACAFAIQAFAIgCAJQgBAJgIAFIg7AnQgGAEgGAAIgFgBg");
	this.shape_2.setTransform(20.85,60.15,1,1,0,0,0,0.1,0.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AiWDmQAVAEAWAAQBAAAAzgdQAcgQAagZQBFhHAAhiQAAhjhFhGQgwgvg7gQQBHAMA3A3QBGBGAABjQAABihGBHQgaAZgcAQQgzAdg/AAQghAAgegIg");
	this.shape_3.setTransform(48.75,40.075);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#BF0000").s().p("AjtDPIAEgDQBwBnCaAAQBsAABYgxIAIAOQhXAxhsAAQiiAAh1hygAiEBmIAIgIQAuAtA6APQg+gKgygqgAhXkmQAygaA7AAQAiAAAcAHQgVgDgVAAQhEAAg2Aig");
	this.shape_4.setTransform(35.7,47.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#46B0B0").s().p("AB1ENQAugaApgpQB0h1ABikQgBhsgxhXQA6BcAAB1QAACkh1B1QgoApgvAagAkABlIgCgCQhGhHAAhhQAAhkBGhGQAVgVAZgPIANgHIAHALQgZAPgVAVQhHBGABBkQgBBiBHBGIACACIgIAIIgMgMg");
	this.shape_5.setTransform(46.9,46.525);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#C5FFFF").s().p("ACrExQAjgWAfggQBohoAAiVQAAiOhghoIARgRIAJAJIABAAQBoBqAACUQAACVhoBoQglAmgqAXIgOAHgAkOD7QhphoAAiVQAAiUBphqQAngmAtgZIAJARQgeATgcAbQhqBqAACUQABCQBjBoIgRARIgMgMg");
	this.shape_6.setTransform(39.9,40.15);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF5C35").s().p("AAAFnQBdgEBNgvIAIAOQhJAlhZAAIgQAAgAgSFnQiMAAhmheIASgRIAGAGIADACQBhBhCIAGIgSAAgADrj9QhihjiJgFIAQgBQCOAABnBfIgSARIgIgHgAi7k8QBLgqBeAAIASABQhbADhKAtIgNAJg");
	this.shape_7.setTransform(40.025,39.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#66FFFF").s().p("AC3FGIAOgHQAqgXAlgmQBphoAAiWQAAiThphqIgBAAIgJgJIATgUIABACQAjAiAYAmQAyBYAABsQAACkh1B1QgpAoguAbgAB4DYQAcgRAagZQBGhGAAhkQAAhihGhGIBLhNQBhBoAACNQAACWhpBoQgfAggjAWgAkVEfQgogpgbguQgyhXAAhtQAAijB1h1QAlgmAqgZIAQAbQgtAZgnAmQhpBqAACTQAACWBpBoIAMAMIgRARIgDADIgDgDgAlQAEQAAiTBphqQAcgbAegTIAwBTIgNAIQgYAPgWAVQhGBGAABjQAABiBGBHIACACIANAMIhEBFQhjhoAAiRg");
	this.shape_8.setTransform(39.475,39.45);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF0000").s().p("AkVEhIAQgRQBmBeCMAAIASAAQiIgGhhhhIgDgCIgGgGIBDhEQAxApA/ALQAeAIAhgBQA+AAA0gcIA4BhQhNAvhdAEIAQAAQBZAABJglIAIAOQhYAxhrAAQibAAhwhngAAojkQgdgIggABQg9AAgxAaIgwhUIANgJQBKgtBbgDIgSgBQheAAhLAqIgQgcQBag2BxAAQCjAAB0BzIgSAUQhnhfiOAAIgQABQCJAFBiBjIAIAHIhLBOQg2g3hJgMg");
	this.shape_9.setTransform(40.125,39.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate233, new cjs.Rectangle(0,0,79.8,79.8), null);


(lib.ppirate232 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape.setTransform(20.75,32.8,1,1,0,0,0,-0.1,0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_1.setTransform(20.95,27.85,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_2.setTransform(20.9,23,1,1,0,0,0,-0.1,0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgXAKQgLgHAAgJQgBAAAAgBQAAAAAAgBQAAgBABAAQAAgBAAAAQADAHAIAEQAKAHAPgBQAOgBAKgIQAHgFACgIIABAEQABAKgKAHQgKAJgPABIgDAAQgMAAgKgGg");
	this.shape_3.setTransform(19.65,16.25,1,1,0,0,0,0.1,0.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAAAEIgEgDQAAAAgBAAQAAgBAAAAQAAAAAAAAQAAgBAAAAIADgDIAEABIADACIABACQAAABgBAAQAAABAAAAQAAAAgBABQAAAAgBAAIgCABIgBgBg");
	this.shape_4.setTransform(23.075,11.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgBAOQgFgBgDgFQgDgEABgFQABgGAFgEQADgDAFAAQAEABADAFQADAFgBAFQgBAGgEADQgEAEgDAAIgBgBg");
	this.shape_5.setTransform(22.3268,11.5531);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgDAWQgIgCgGgHQgFgIACgIQACgJAHgFQAHgGAIACQAJABAFAIQAFAHgCAJQgBAJgHAFQgGAFgHAAIgDgBg");
	this.shape_6.setTransform(22.0844,11.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAAAFIgEgDQAAgBgBAAQAAgBAAAAQAAAAAAAAQAAAAAAgBIADgCIADAAQABAAAAAAQABAAAAABQABAAAAAAQABABAAAAQAAABAAAAQABAAAAAAQAAAAAAABQAAAAAAABQAAAAgBAAQAAABAAAAQgBAAAAABQgBAAAAAAIgDABIAAAAg");
	this.shape_7.setTransform(17.7229,11.05);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgBAOQgGAAgCgGQgDgEABgFQABgGAFgEQADgDAEABQAFAAADAGQADAEgBAGQgBAFgFAEQgDADgDAAIgBgBg");
	this.shape_8.setTransform(16.975,11.15);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgDAWQgJgCgFgHQgFgIACgIQABgJAIgFQAHgGAIACQAIABAGAIQAFAHgCAJQgBAJgIAFQgGAFgGAAIgDgBg");
	this.shape_9.setTransform(16.725,11.575);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF0000").s().p("AgXCuQgRgPAVhNIAEgIQgIAQAFgUQAAgBgLALQgTA5gRAJQgRAIgRgIQgRgIAIgVQAIgVAdgXQANgKAFgKQgfAbgqAAQgrgBgGgkQgFgjAzANQAzANARgZIgYABQgSABgigLQghgLgCgcQAAgbAWgHQAWgIAOAbQAPAaAKAEQALADAGgBIAHgEQgBghgJgwQgHgpA2gXQApgVAoANIAEACIADABQApALAWApQAgAygdAeQgjAjgTAZQgBAAAFAGQAEAGAJAEQAJAEAegNQAdgOANASQANARgQAWQgRAVghgJQgjgKgPgKIgTgOQACAfAyAQQAxAQgfAWQgfAVgegRQgegTgKgnQgCAMAFAPQALAkgFAVQgFAWgOADIgFABQgLAAgOgLg");
	this.shape_10.setTransform(17.6022,18.5209);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate232, new cjs.Rectangle(0,0,35.2,37), null);


(lib.ppirate231 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFCC33").s().p("AifBLIAFgGQASgXATghQBtBFAzBPQgbAsgiAqQgxhdhchPgAgjiyIAYhEQBrAVBAArIgLA9IgCAMQhMgxhqgUg");
	this.shape.setTransform(31.975,24.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333366").s().p("AjoB+IA2gvIARgRQAZgZAXgZQAWgXATgYQBbBOAxBdQgjAngqAlIgDACQgmAggpAZIghATgAgfhhQAQgcAPgjIAZg7IAHgSIATg0QBrAUBLAxQgJAigOAqQgOAqgTAyIgPAjQgOAigTAhQg0hOhshFg");
	this.shape_1.setTransform(23.325,35.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate231, new cjs.Rectangle(0,0,48,64.8), null);


(lib.ppirate230 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("AiPAAIA2gvIASgRQAZgaAWgZQAWgYASgXQBcBOAxBcQgiAogrAkIgDADQgmAggoAZIghATQijgTA2iQg");
	this.shape.setTransform(15.7266,22.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ahlg2IAAgfQABgYAogHQBsBGA0BNQANBKhKAMQgwhdhchOg");
	this.shape_1.setTransform(27.557,11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate230, new cjs.Rectangle(0,0,37.8,38.9), null);


(lib.ppirate229 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#4458B8").s().p("AifDcQgPg7gdg7QAZgZAWgYQAoA3AbAzQAZAwANAuIgDABQgmAggpAaIgIAFQgFgwgNgxgAhyAFIAEgFQATgXASgiQBsBFA0BPQgaAsgkApQgvhchchPgAgph4IAZg6QBsAWBMA0QgOArgTAxQhDhDhtgpgAAJj5IgEAJIAbhMQBsAVBAArIgLA8IgCANQhMgyhqgUg");
	this.shape.setTransform(27.55,31.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E3E9FF").s().p("AjoB+IA2gvIARgRQAdA7APA6QAOAxAEAwIgZAOgAgvB3Qgag0gog3QAWgXATgYQBbBOAxBdQgjAngqAlQgNgtgZgwgAgfhhQAQgcAPgjQBuApBDBDIgPAjQgOAigTAhQg0hOhshFgAAZjbIAHgSIAQgsIADgIQBrAUBLAxQgJAigOAqQhLg1hugWg");
	this.shape_1.setTransform(23.325,35.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate229, new cjs.Rectangle(0,0,48,64.8), null);


(lib.ppirate228 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0066").s().p("AALDFQg6gJgyhJQgRgZgMgZQgKgWADgBQgOgXgEg0QgDg1AigVQAigVALgkQAGghABAAIDcC+IgGAMQgXAxgKAWIgKAYQgiBigyAAIgIgBg");
	this.shape.setTransform(15.2337,19.7813);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate228, new cjs.Rectangle(0,0,30.5,39.6), null);


(lib.ppirate227 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AAyCqQgNAAAAgHQgvgHgrgZQhXgyAhhUQAPgnAhhHQAghHARARQAQARAUA2QAUA1AuBrQAuBrgmAAIgygBg");
	this.shape.setTransform(11.6983,17.1108);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate227, new cjs.Rectangle(0,0,23.4,34.2), null);


(lib.ppirate226 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AiWAAIA3gvIARgRQAZgaAWgZQAWgYATgXQBcBOAwBcQgiAogrAkIgDADQgmAggoAZIghATg");
	this.shape.setTransform(15.05,22.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC33").s().p("Ahkg2IAEgGQATgWASgiQBsBGA0BNQgaAtgjApQgwhdhchOg");
	this.shape_1.setTransform(26.125,11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate226, new cjs.Rectangle(0,0,36.3,38.9), null);


(lib.ppirate225 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#048A8E").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate225, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate224 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#048A8E").s().p("AhXEGIhNoQIFJAGIhFIOg");
	this.shape.setTransform(16.5,26.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate224, new cjs.Rectangle(0,0,33,53.3), null);


(lib.ppirate223 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D14D62").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(20.7922,92.0757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAPHBQgigFgbgJIhKt2ICFANIAZNWIA4AHQAzAQgwAIQgbAFgYAAQgRAAgOgDg");
	this.shape_1.setTransform(12.0636,45.1542);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate223, new cjs.Rectangle(0,0,35.7,96.8), null);


(lib.ppirate222 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#036D70").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate222, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate221 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#036D70").s().p("AAvGnIA2tKIAoABIhANKgAABGmIghtLIBBABIgKNKgAgvGlIhdtMIA5ABIA+NLg");
	this.shape.setTransform(18.9125,42.4375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#048A8E").s().p("ABDGnIAKtKIBEABIg2NKgAAWGmIg9tLIAyABIAiNLgAgbGlIh1tMIAwABIBdNLg");
	this.shape_1.setTransform(14.525,42.3625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate221, new cjs.Rectangle(0,0,33,84.8), null);


(lib.ppirate220 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#009FDB").s().p("AgdANIgPgEIgCgYQATAOAdAAQAfgBAOgLIAAAXQgNABgZADIgSACQgMAAgIgDg");
	this.shape.setTransform(9.0875,57.7087);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00B5FA").s().p("AhhCLQgjgRACgOIAEgOIAKgTIgKh8IAPAEQAOAEAZgDQAZgDANgBIADBpIA4AGIgEgBIAHACQBkAYAbASQApAchtARQg7AFgsABIgDAAQgsAAgigSgAiAhKIgNABIgMgsIgEgOIgIgZQAEABAaABIAAADIBjAAIAAgDIAjgBIgEAZQgIA3ABACQACABgYAAQgOALgfABIgDAAQgcAAgSgOg");
	this.shape_1.setTransform(17.2879,63.6132);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AgeDvIglm1IB7grIAMHgIAAADIhiAAg");
	this.shape_2.setTransform(6.7875,24.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate220, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate218 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate218, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate217 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3333").s().p("AiklhIFJAFIhEK8IjJACg");
	this.shape.setTransform(16.5,35.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate217, new cjs.Rectangle(0,0,33,70.8), null);


(lib.ppirate216 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate216, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate215 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("AgBAeQiOgFA2g3IAAAAICAAEIAzACIAEAGQAXArgZABQAGAFgwAAIgzgBg");
	this.shape.setTransform(16.5057,55.1745);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("ABeEKIgDgFIg0gDIh/gDIhMoJIFJAGIhFIOg");
	this.shape_1.setTransform(16.5,26.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate215, new cjs.Rectangle(0,0,33,58.3), null);


(lib.ppirate214 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#4458B8").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate214, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate213 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("Ag0EGIhMoPIDhADQA+CXg6F5g");
	this.shape.setTransform(12.917,26.6125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E88B00").s().p("AgvEIQA5l5g9iXIBnACIhEIPg");
	this.shape_1.setTransform(27.825,26.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate213, new cjs.Rectangle(0,0,33,53.3), null);


(lib.ppirate212 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#BA004A").s().p("AhXEGIhNoQIFJAGIhFIOg");
	this.shape.setTransform(16.5,26.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate212, new cjs.Rectangle(0,0,33,53.3), null);


(lib.ppirate211 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#BA004A").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate211, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate210 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6600").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(20.7922,87.3757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAPGqQgigGgbgJIhKtFICFgBIAZM0IA4AGQAzARgwAIQgbAEgYAAQgRAAgOgCg");
	this.shape_1.setTransform(12.0636,42.8042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate210, new cjs.Rectangle(0,0,35.7,92.1), null);


(lib.ppirate209 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#993300").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate209, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate208 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#3A9334").s().p("AhNFyIhXr1IFJAFIhBMCg");
	this.shape.setTransform(16.5,38.825);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate208, new cjs.Rectangle(0,0,33,77.7), null);


(lib.ppirate207 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#663300").s().p("AkQAiQCXizByAVQBwAWgwAlQgvAmgIALQATgOBWg0QBWg0BgAhQBgAhhdA5QhdA3gQgMQgRgMmAAZQhkBSgQAAQgRAABPhdg");
	this.shape.setTransform(53.3601,12.7161);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AgSE2Qh/hMglhOQgkhOgVhiQgUhkAviaQAviaBfBJQBeBJAuAvQAEACBDgUQgSCQAmBGIBHCIQAjBCg2giQg2gjg1gFQg1gFAYBCIAAgLQAXA4AUATQAVATASA/IASA9QAPARgqAFIgHABQgsAAh1hGg");
	this.shape_1.setTransform(24.5596,83.6132);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#663300").s().p("AiUEOQhGgKhqg2Qh9hBgchAQgPgjAghKQAghLCKhOQCLhPDcgFQDdgGBoA3QBnA2gRBWQgIArgVA5Qg9gtgYgKQgwgWA2A4QA3A4gNAgQgEAKgLAGQgJAEgEgCIg4gYQg7gag4gVQg1gUg6AIIguAMQDABNAIACQgMAHgZAJQg0ARhTACQhVAChpgjIhegmQgHgIA1BmQAtBkglAAIgEgBg");
	this.shape_2.setTransform(56.5068,38.0154);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#048A8E").s().p("AmyBNIL6kWIBrCZQk3DQn1Aqg");
	this.shape_3.setTransform(65.775,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate207, new cjs.Rectangle(0,0,109.3,121.6), null);


(lib.ppirate206 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#05A1A6").s().p("AhDBOQgcggAAguQAAgtAcggQAcghAnAAQAoAAAcAhQAdAggBAtQABAugdAgQgcAhgoAAQgnAAgcghg");
	this.shape.setTransform(44.4,11.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#036D70").s().p("AjTgHQBPiFE4AQIAgBGQjZAJiKCrQBAikiEAfg");
	this.shape_1.setTransform(21.225,23.5093);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#048A8E").s().p("AjOD6QENjmBBkqIBPgHQgYEdipEeQg2hmimBCg");
	this.shape_2.setTransform(26.225,46.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#048A8E").s().p("AgIBjQi/gZgfgZQgegaAXhDQAXhEAVACQA5AZBfAOQCqAaASgYQABAOA6A4QBGBEgvAbQgZAPhAAAQg6AAhagMg");
	this.shape_3.setTransform(63.4751,14.6314);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate206, new cjs.Rectangle(0,0,88.3,75.1), null);


(lib.ppirate205 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D1777B").s().p("AmtIWIgJgEQArgIAdgWQAogdABiXQAqCxg7AcQgjAQgZAAQgQAAgLgHgAo3HRIgfgIQAagGAzgYQA0gYAYgwQAYgwgPg0QgPg0gRgUQgOgQgDAAQAcACAbAbQAbAbAGAyQAFAygUA0QgUAzgwAWQgoASgiAAIgNgBgAktgNQAjhxBQgVQgqAig7B0QgiBCgMAgQANg5ATg5gAG0nRQhQgrhcggQCsAhA6AnQA6AmAZAwQAFAIASBhQgth+h3g+g");
	this.shape.setTransform(79.85,77.4326);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D14D62").s().p("AnoHMQiEg/gllBQgklADXivQDXivEHAHQEIAHDPCwQDPCvgRDEQgQDDgiBxIABgfQAChNgRhEQgRhEg7hsQg7hthwgaQhwgaiIgWQh8CrhWBrQhVBsgaBmQgZBlAdBBQAeBAhVBaIAUApQhphCiFg/g");
	this.shape_1.setTransform(79.8516,58.8742);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D14D62").s().p("AlHGuQjLgnAIiKIgrgUQiAg8gNg4QgEgRAHgOIAHgKQABACAOAMQAUAQAXAKQBJAeBJgvQBJgwgOi+QgFg9gNhBQgLg3gDABIFph2QiID1BtDiQAUBGDdA9QBNAnhNB0Qi6B2imAAQgrAAgqgIgAF8EwQhNgQgKgBQgJgBADg7QACg8ANAAIDQhUQgBACAmApQAlAqBOhMQBPhNg1CPQg2CPhYAJQghAEgfAAQg1AAgxgKg");
	this.shape_2.setTransform(70.8985,104.9795);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate205, new cjs.Rectangle(0,0,146.2,148.8), null);


(lib.ppirate204 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9933").s().p("AgsAsQgUgVgBgcQABgdAUgVQAGgGAHgEQgMARAAAVQAAAdAVAVQAVAVAcAAQAVAAASgLIgKALQgVAWgdAAQgcAAgWgWg");
	this.shape.setTransform(159.75,31.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("Ag3A4QgXgXAAghQAAggAXgXQAXgWAgAAQAhAAAXAWQAXAXAAAgQAAAhgXAXQgXAWghAAQggAAgXgWg");
	this.shape_1.setTransform(159.775,31.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9933").s().p("AgrAsQgWgVABgcQgBgdAWgVQAFgGAGgEQgLARAAAVQAAAdAVAVQAVAVAcAAQAWAAAQgLIgJALQgVAWgeAAQgcAAgUgWg");
	this.shape_2.setTransform(107.6,70.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("Ag3A4QgXgXAAghQAAggAXgXQAXgXAgABQAhgBAXAXQAXAXAAAgQAAAhgXAXQgXAWghAAQggAAgXgWg");
	this.shape_3.setTransform(107.625,70.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D14D62").s().p("AEvieIAfgHQmnCOj1C9QBKioIzicg");
	this.shape_4.setTransform(73.35,89.225);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9999").s().p("AmHBTIAIgLICLg5IhfgFQAvhAAwgyIC5gKIh3g1QBRhGBQgXICTAoIg8g7QCKgYB9AWQBtATA+geIg/BGQhpB2hhA+IgBhOIgpBnQgqATgnAMIh7AiIAPhVIh3BzIg1AQQgoAMgqAVQhbAshmBWQgsAkgOAAQghAACLjSg");
	this.shape_5.setTransform(63.0836,98.1771);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D14D62").s().p("Al0AJQCShvI4CHIAfAJQm4hRkxAwg");
	this.shape_6.setTransform(71.3,66.321);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF8791").s().p("ABdCXIh7gcIA2hFIigAsIg3gLQgogJgvgDQhlgFiDAZQi9AkE7ijIANgHICVASIhQgyQBJgiBAgVICnBRIhPhoQBpgWBRATIBvBqIgZhRQCFAtBjBRQBWBEBFAEIhaAfQiUA0hzAHIAlhFIhWBGQgugCgpgJg");
	this.shape_7.setTransform(58.1695,63.3472);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFCC00").s().p("AonH9QhDhOARhxQAQhfBHhKQhSh4ATidQADgeAHgbQAkiVB8htQB9htCYgPQAdgEAdABQCeACBtBiQBSg8BigDQBygCBEBOQAmArALA2QirEGkyELQkyEMkbCGQg1gTgmgrgAh7oKQiJANhwBiQhxBjgfCFQgGAZgDAbQgSCOBKBrQhABCgOBXQgQBlA+BGQAhAnAwASQD+h5ETjxQEUjxCajrQgKgxgignQg9hGhnACQhYAChKA2QhihXiOgCIgIAAQgWAAgWACg");
	this.shape_8.setTransform(136.5449,57.19);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333366").s().p("AonH9QhEhOAShxQAPhfBHhKQhSh4AUieQADgdAHgbIABgEQAUhSAwhGQAlg3A2gvQB9htCYgPQAdgEAdABQCeACBtBiQBSg8BhgDQBzgCBEBOQAlArAMA2QirEHkzEKQkxEMkbCGQg1gTgmgrg");
	this.shape_9.setTransform(131.8709,57.065);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate204, new cjs.Rectangle(0,0,197.1,127.5), null);


(lib.ppirate203 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3300").s().p("AhgKqQgHgGgBgHQAAAAAAAAQgBAAAAAAQAAAAAAAAQgBABAAAAIgFABQgZADgUgUIAAAAQgGgBgEgCQgKAFgIgBQgYAFgTgVQgLgJgDgMQgHgCgEgDQgJAGgKACQgaACgRgUQgVgQgEgfQgDgBgCgCIgBAAQgXADgUgQQgWgVgGgZIAAAAIgCgCIgCAAQgYAEgVgOQgYgOgIgaQgGgFABgGQgTgHgRgKQgugbgOgxQgFgTABgQQgGgDgDgEQgmgegGgxIgCgMIgIgUQgbgegEgxQgFgzAZgrQgBgCAEgDQgNgWAAgeQgDgzAfguQAQgVATgQIAAgEQgBgeASgeQANgQASgJIgBgIQgCg1AegtQAbgiAkgOQACgTALgQQASgXAagGIAVACQAGgZAOgXQAfgmAtgHQAdgEAYAMQAGgFAEgJQAfgoAugEQAmgGAhAYQAGgSAMgMQAegnAtgGQArgGAjAgIAOAQQAZgWAhgGQAugGAfAeIAIAHQAXgSAdgFQAsgHAjAeIAQATQADgCAGgBQAqgHAjAdQAPAPAJARQAbACAZAXQAdAaAIAqQAVAAARAPQAVATAEAeQgBAWgFATQAMABALALQAUASAEAfQACAfgRAXQgEAEgCAEIABABQAOAQAEAaQAAAWgHATIABAIIAEADQATASAFAeQAAAfgPAZQgEADgBAGIAEAEQARBFhAgTQgIgHgBgNQgBgHACgIQgTABgOgOQgVgUgCgfQgDgNAEgNQgBAAAAAAQAAAAgBAAQAAAAAAAAQAAABAAAAQgJABgHgLQgEgFgBgGQgLgEgIgHQgOgKgCgRQgYAFgUgTQgMgJgDgLQgIAEgJABQgKABgHgBQgEASgLASQgRAYgZADQgYADgSgNIgKAQQgQAYgbACQgbAFgUgSQgIgGgDgHQgFAAgEADQAAAZgPAVQgQAZgaADQgcADgUgSQgHgDgDgEQgBAAAAAAQgBABAAAAQgBAAAAAAQAAAAgBABQgHALgGANQgdAogqAIQAAAAgBAAQAAAAAAAAQAAAAAAAAQgBAAAAAAQgBAngWAjQgKAQgMAJQgBACABADQAEAfgSAZQgSAZgYAGIgNABIAHAXQATABASANQAVATAEAfQADAfgRAaIgJALQAEATAGAQQADAEAHAEQATASAFAiQAEAfgSAZQgLARgPAIQADAAABADQAUAVAGAfQgBAegOAaQgEAJgHAEIACAKQABAKgGAIQgFAJgJACIgEAAQgIAAgEgEg");
	this.shape.setTransform(69.4,71.2,1,1,0,0,0,-0.4,2.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate203, new cjs.Rectangle(0,0,139.6,137.2), null);


(lib.ppirate202 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AAMBXQgMgDgHgLIgDgGQgLACgMgBQgjgCgPgYQgPgYAOggQAOggAjgVQAjgWAiACQAjACAPAYQAPAYgOAhQgFAJgGAJIAEAFQAHAMgDANQgEANgLAIIgdASQgJAFgJAAIgIgBgAgeAAQgGADgCAHQgCAHAEAGQAEAGAHACQAHABAGgEQAGgDACgHQABgHgEgGQgEgFgGgCIgEAAQgFAAgEACgAAYgiQgGAEgCAHQgCAHAEAGQAEAGAHACQAHABAGgEQAGgDACgHQABgHgEgGQgEgGgGgCIgEAAQgFAAgEACg");
	this.shape.setTransform(76.8125,37.8151);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9933").s().p("AhGBHQgigiAAguQAAgvAighQAIgJALgGQgTAaAAAiQAAAvAiAhQAiAjAtAAQAiAAAcgTQgHAKgJAJQghAigvAAQguAAghgig");
	this.shape_1.setTransform(74.125,39.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AhYBZQglgkAAg1QAAgzAlgmQAkgkA0AAQA1AAAkAkQAlAmAAAzQAAA1glAkQgkAkg1AAQg0AAgkgkg");
	this.shape_2.setTransform(76.15,37.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AhoCxQgKgJgDgNIABgBIgBAAQgOACgLgIQgKgIgDgOQgBgNAIgLQAJgLANgBQANgDAKAJIAFAEIBAhUIhogDIAAAGQAAAOgKAKQgKAJgNAAQgOgBgKgKQgJgKABgNQAAgOAKgIIABgBIgBgBQgJgKAAgNQAAgOALgJQAJgJANAAQAOAAAKAKQAJAKAAAOIgBAGICBADIBMhnIgFgCQgKgJgCgNQgCgOAIgLQAJgLANgBQANgCALAIQALAIABANIABACIABgBQAOgBAKAIQALAIACANQACAOgIAKQgJAMgNACQgOABgLgIIgDgDIg+BRIBoADIgBgGQAAgOAKgJQAKgJANAAQAOABAKAJQAJAKgBAOQAAANgJAIIgCACIABABQAJAJAAAOQAAANgKAJQgKAKgOAAQgOAAgIgLQgKgKABgNIAAgGIiBgEIhOBpIAFACQAKAJACANQADANgIALQgJAMgOABIgFABQgKAAgJgHg");
	this.shape_3.setTransform(77.0039,38.875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9933").s().p("AprFsQG4m6I/j8QBXgnBwgtIADgBIgCACIAYAtIgUAIIgZAJQqmEEn2H6g");
	this.shape_4.setTransform(70.975,84.4);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFCC00").s().p("ApoFWIAEgDIAIAdQG6m+JDj/QBYgnBdgiIACAEIAQAfQhwAthXAnQo/D8m4G6g");
	this.shape_5.setTransform(68.875,80.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#037275").s().p("ApqHgQACADADAAQAEAAAGgFIAWgPQBFgnA/g/QBohnAMhMQANhMAPiRQAOiTAWhKQAVhKAhg+QAhg9ByhFQBwhGB6AnQAzAQAqAlQAmAiAZAtQAQAcAZA5QAYA4ASAgQAnBEAlAOQAkANA6ggQAPgJAJgNIAKARIAKASQhcAihZAnQgQgTgRgeQgSgggYg4QgZg5gQgcQgZgtgmgiQgqglgzgQQh6gnhwBGQhyBFghA9QghA+gVBKQgWBKgOCSQgPCSgNBMQgMBMhoBnQg/A/hFAnIgJAGIgEACg");
	this.shape_6.setTransform(66.6875,57.1523);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#048A8E").s().p("AoCH5IAJgFQBFgnA/g/QBohnAMhMQANhMAPiRQAOiTAWhKQAVhKAhg+QAhg9BxhFQBxhGB6AnQAzAQAqAlQAmAiAZAtQAQAcAZA5QAYA4ASAgQARAeARATQpDD9m6HAg");
	this.shape_7.setTransform(59.0625,63.4773);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#009BD6").s().p("AgIEjQgVgagOhJQgThjAMh4QALhwAvhrQAmhaAKABQgMAOgdBKQgqBtgIB0QgJBzAQBVQAOBVAiBJg");
	this.shape_8.setTransform(19.4332,59.5494);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC00").s().p("Ag7FyQg7g+gXiAQBHAzAcgOQhAgWgRgUQhBgpgPg6QgQg7AugoIA+AvQgkgfgcgoQgziqBmgkQATB1AnAeQgpg8gEhtQADgZAOgoQAOgqA4AHQgTBKAcAqQgbg4AkhJQA7g4AvA1QABBZhCAzQA/geAYhjQAEgCAGgHQAHgHAqAmQApAlgVBSQg9BFhdAAQBMAFBFgnQANAcgRAbQgSAagnAXQh8AagEAvQA6hDA5ASIgHANQgiBJAPA1Qg5ATgeA7QAug0AygFQApAzg4BcIhUAjIBFgGIgKATQhHB4AFATQAAABABAAQAAABAAABQgBAAAAAAQAAABgBAAQgHAAgugwg");
	this.shape_9.setTransform(20.7863,57.0823);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate202, new cjs.Rectangle(0,0,133,126), null);


(lib.ppirate201 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00B5FA").s().p("AgaAVQgFgCgCgEQgCgFACgFQACgFAFgBQAFgCAFABQAFACACAEQACAFgCAFQgCAFgFACIgFABIgFgBgAARADQgFgDgCgEQgCgEACgFQACgFAFgCQAFgCAFACQAFACACAEQACAFgCAFQgCAEgFACQgDABgDAAIgEAAg");
	this.shape.setTransform(85.075,50.0071);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgBA/QgJgEgEgJIgCgFIgQgBQgagFgIgUQgJgTAOgWQAOgWAcgMQAbgMAZAFQAaAGAJATQAIAUgOAVQgEAHgGAGIACAEQAEAJgEAKQgEAKgJAEIgYAKQgFACgFAAQgFAAgDgCgAgYgFQgFACgCAEQgCAFACAFQACAFAFACQAGABAEgCQAFgCACgEQACgGgCgEQgCgEgFgCIgFgBIgFABgAATgYQgFACgCAFQgCAFACAFQACAFAFACQAGABAEgCQAFgCACgEQACgFgCgFQgCgFgFgCIgFgBIgFABg");
	this.shape_1.setTransform(84.8965,50.3581);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhYCFQgLAAgHgIQgHgIAAgLIAAgBIgBAAQgLgBgHgHQgHgIAAgLQABgLAIgIQAIgHALABQAKAAAHAIIADAEICjiVIgEgEQgHgIAAgKQABgMAIgHQAIgHALAAQALABAHAIQAHAHAAALIAAACIABgBQALABAHAIQAHAIAAALQAAALgIAHQgJAIgLgBQgLgBgHgIQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAgBAAAAIijCVIAEADQAGAIAAALQAAALgIAHQgHAHgJAAIgDAAg");
	this.shape_2.setTransform(84.3766,49.4293);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AB9BIQgLgCgGgJQgGgKADgKIABgFIjYgsIgBAFQgCAKgJAGQgJAGgLgCQgLgCgGgKQgGgIADgLQACgKAJgGIABAAIgBgCQgGgJACgKQADgLAJgGQAJgGAKADQALACAGAJQAGAJgCALIgBAEIDYAsIAAgFQADgJAJgGQAIgGALACQALACAGAKQAGAIgCAKQgCALgJAGIgBAAIAAABQAGAJgCALQgCAKgJAGQgHAFgHAAIgGgBg");
	this.shape_3.setTransform(84.4399,49.423);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E7F431").s().p("ApbF0QgZkYBiiRQCHkzFQjIQDKDSAwATQAuASAbhrIAYh3IAfgkQEwCBgPDAQg6iPheg0Qheg0gdgCIg5DgQgbAkhOgdQhOgdiWiZQkpC+hxE9QgjBfgOBqQgbC7BKBsQgdAbgYAAQhAAAgRjMg");
	this.shape_4.setTransform(60.9153,64.7966);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00B5FA").s().p("AoDJSQhKhsAbi7QAOhqAjhfQBxk9Epi+QCWCZBOAdQBOAdAbgkIA5jgQAdACBeA0QBeA0A6CPQAGAKAEAOQARAvAFAiQAEAagEASQAAAEgDAFQgLAmgvgEQhkgHABgDQodCrjTD8QitDPgWAAQgEAAACgJgAowkOQBHimCwheQCxhfCxAfQCQAbA5BJIgYB3QgbBrgugSQgwgTjKjSQlQDIiHEzQgsh5A8iNg");
	this.shape_5.setTransform(65.5445,60.2886);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate201, new cjs.Rectangle(0,0,125.1,122.5), null);


(lib.ppirate200 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#261806").s().p("AjkKwQAAABg1gBQgwgFgGACIAEggQACggAEgDQgpABglAEQhEAIgCACQAKgRAYgaQAVgYgKgNQhUgbgbgCIg5gEIAwgvQAHgJASgBIhygeIBBgwIhtgEIBTg/QgKgBgZgNQglgNABgEQAFgLAJgIQAMgUAHAFIhvh3QAOgNASgLQAggWAEAGIgOg6QgYgRgsgkIASgJQAQgLADABQgDgDgWg+QgbhBACgBIAbgJIAbgKIAEgtQAFgqgCgBIAnAWQgCgBAAgsQgLgwACAAQA5AGACADIgBgoQgGgnADABQAAADAfgPQASgHAIgFQACgEAFgHIAFgfIAHgoQAhAGAJgCQAAABABABQAAAAABAAQAAAAAAgBQABgBAAgBQAFAAAHgFQACgFAAgLQACgjAEACIATAhQAOAeACABQADAGANhKQALhCAEgCQACAJAOAVQAMAbACAAQADAIAQgyQAPgtADAAIBHBRQACABAdhDQAdhHACgBQAEAKAVAUQAOAWAKAFQADACAYggQARgnAKAGIAxA8QABACAlgiQAhgiAEAEQgCADAEAdQgCAcAFABQAAAFAtggQAqgfAEAGQgBABATAjQAOAgAEACQABAFBBgVQA3gWAJAEIAHAfQACAbAGADQgBAEAvgLQApgMAFADQAAADAHAwQAAAtAHAFQABAEAygeQAsgeAFADQgBACAFAfQAAAcADAGQADADAnALQAmAPAGgBIgHAUQgGAQADABQABAGAiASIAiAWQACADgKASQgNAQAHAGQADAIBTAmQgXAGgNAQQgOAPADADQADAGAqAvQAnAygFgDQgKAAgcAFQgkAIgBAEIBrBcIhhgTQgCAGACACQAAABAAABQgBAAAAABQABAAAAABQAAAAABAAIA/B0Ig2gQQgCBCgGA3Qgnh0hpiGQhJAshSgrIAKAxIhFgkIgHBRIg9gtQgzBEhlAIIANg5QgaAihBAhQhDAkgmgRQgpgRgJAMQgMALACAXQgDAMANAuIBABJIgtgDQgBAAAAABQAAAAAAABQAAAAAAABQABAAABAAQAIApANArIAxA/IhBgJIAAADQgJAQAAAWIA/BRIhBgHIAFAPQgBALADAHIBhCfIhlhCQgMAQgPgEQgoCQAIAJg");
	this.shape.setTransform(84.45,77.55,1,1,0,0,0,7,3.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate200, new cjs.Rectangle(0,0,155,147.9), null);


(lib.ppirate199 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#503200").s().p("AlUGOQgygzgOgTQgOgUgfAkQgfAlgUhhQgShgAbiqQAaipCJheQCJhfBTgnQBxgoB9gBQC7gBBsCQQA2BJATBSIAJA6QAEA2gKA4Ig9huIgvA0IhXh0Qg7BXhkAhQAahVgpgkIgDAAQg0C8i9A3QAmhVgQgtIhiCQQgRAuAcBNIg1ADIATCEQgsAjgjAAQgcAAgWgXg");
	this.shape.setTransform(50.8187,42.0657);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate199, new cjs.Rectangle(0,0,101.7,84.2), null);


(lib.ppirate198 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AANBdIgFgFQgLAGgNADQgoAKgZgWQgZgWAFgoQAFgoAfgkQAggkAmgKQAogKAZAWQAZAWgFApQgBANgEAMIAFAEQAMAKABAQQABAQgKAMIgbAeQgKAMgQACIgCAAQgPAAgLgKgAgYAOQgIABgGAGQgFAGAAAIQABAJAGAFQAHAFAHAAQAJgBAFgGQAGgGgBgIQAAgJgHgFQgFgFgIAAIgBAAgAAYgpQgIAAgFAGQgGAHABAIQABAIAGAGQAGAFAIAAQAIgBAGgGQAFgGgBgJQAAgIgGgFQgGgFgIAAIgBAAg");
	this.shape.setTransform(47.2,45.05,1,1,0,0,0,0.8,1.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3333").s().p("AhVBnQgjgrgBg8QABg8AjgrQATgWAYgRIAPAoIgXAUQgVAaAAAkQAAAkAVAZQAWAaAdAAQAdAAAWgaQAVgZAAgkQAAgkgVgaQgQgTgWgFIAAgnQAqAGAeAkQAjArAAA8QAAA8gjArQgkArgyAAQgxAAgkgrg");
	this.shape_1.setTransform(67.5,144.05);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AoVIwQgXg7A0hbQBAhwgFjcIgHinQgChcALgzQAJgvAXgmIgBgBQAJgPAMgNIAbgdQANgMAOgKIABABQAlgYAugMQAzgNBcgCQBugBA5gBQDcgFBthGQBYg4A9AUIAGASIgZAeQglAKgrAaQhtBGjbAFIinACQhdACgyANQgvAMgkAYIgBAAQgOAKgNAMIgcAdQgLANgJAPIAAAAQgWAmgKAvQgKAzACBcIAGCnQAGDchABwQgaAtgHAkIgdAbIgSgGg");
	this.shape_2.setTransform(61.3367,63.5271);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#01090B").s().p("AohIyQg8hABEh4QBAhwgGjcIgGinQgChcAKgzQAKgvAWglIAAgBQAJgPALgNIAcgdQANgMAOgKIABABQAkgZAvgMQAygNBcgCQBvAAA5gCQDbgFBthFQB0hKBEA5QAZAWANAcQg9gVhYA5QhtBFjcAFQg6AChtAAQhcACgzANQguAMglAZIgBgBQgOAKgNAMIgbAdQgMANgJAPIABABQgXAlgJAvQgLAzACBcIAHCnQAFDchABwQg0BbAXA8QgcgMgXgYgAmeHvQBAhvgGjcIgGinQgChcAKg0QAKgvAWglIAAgBQAJgPALgNIAcgdQANgMAOgKIABABQAkgZAvgMQAygMBdgCICngCQDbgFBthGQArgbAlgKQg4BDhrCUQh8A+hgA1QhgA2hFBUQhEBThHBlQhGBlgbCXQibBYg/A8QAHglAagtg");
	this.shape_3.setTransform(57.4008,59.7679);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF3333").s().p("Ag6BBQgZgbAAgmQAAglAZgcQAYgbAiAAQAjAAAZAbQAYAcAAAlQAAAmgYAbQgZAcgjAAQgiAAgYgcg");
	this.shape_4.setTransform(133.925,51.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3333").s().p("AhgAoQghgpg9hBIgpgWIA7gmQB6gyBkCgQAvArBTAPQAggFAUANIhHAwQhCApg2AAQhTAAg2hjg");
	this.shape_5.setTransform(158.55,63.5864);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF3333").s().p("Ag9A9QgwgXhTghIgugCIAlg6QBYhiCgBlQA9ATBSgWQAagTAXAEIgrBJQhBBlhRAAQg0AAg7grg");
	this.shape_6.setTransform(161.9,49.6148);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF3333").s().p("Al8GRQijh5AAjlQAAjjCiiiQCjiiEzAEQE1ADCSDlQnqhgiUGaQiWGbAOAeQACAGgEAAQgRAAiDhgg");
	this.shape_7.setTransform(83.275,81.8166);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate198, new cjs.Rectangle(0,0,185.8,158.7), null);


(lib.ppirate196 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D7A100").s().p("AnCIKQgwg6gLgSQgRgYgUgnQgUgmBMgpQh3AJApgxQApgxgMgNIgTgUQgSgVgmg8Qgmg8AogdQAngdgWggQgXggAvgXQAugXACgTQABgUgMggQgMghAgg1QAfg2BIBfQg7hXA1gRQA2gQAigCQAggCAUg3QAUg4A8gKQA7gLAtgJQAtgKAUgTQATgUB0ANQBzAMAWAqQAUAsAegqQAegpArAdQApAeAHAfQAFAfARAMQARALAqAWQArAVgBAkQgCAkgcBDQBeAdARBEQARBFgoAPQgoAQAzAgQAyAhgtA7IgngSQgPgFgRgOQgigdgDgoQgDg8gFgJQgKgYgzgSQg7gNgOgFQgSgHgKgmQgPg6gIgIQgOgTgoAUQgmAUgkgJQgbgHgfhFQAXBAgKAUQgRAegsAHQgWADgdgFQgcgHgMgBQglgEACAxQABAZAJAeIAKAmQAFAhg6ANQgcAGgeAAIgkgBQgXABAFAzQADAdAYA2QAOAdgaAgIg1AuQgRAQANAuQAPA0gJAdQgGAUgeAkQgvA4goAaQgdATgXAAQgbAAgSgcg");
	this.shape.setTransform(63.3277,55.033);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate196, new cjs.Rectangle(0,0,126.7,110.1), null);


(lib.ppirate195 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3300").s().p("AjfIPQg5gIALgBQjihPhZjmQhjj/DmjgQDnjfDmgaQDngbCgBOQCgBOAqD0QAqDzhdgwQAOhDgdgSQgkhNhkhcIgEgEQAFAIADAIIABADIABACQAXA+hEBZQA0hhggglQgOgOgZgGIgDAQQgaBni/BDIAAAAQCdhagnhGQgqBXhZA0QgtAZg4ARIBQiPQgyBJg1AtQhHA6hSAPIAEgTQgIAKgCAWQgDAQAVBhIAVBeIgEAKQgoAQAHBwQAHBpgyAAIgHAAg");
	this.shape.setTransform(61.4533,52.6906);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate195, new cjs.Rectangle(0,0,122.9,105.4), null);


(lib.ppirate194 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("Ai9CAQgLgDgJgHIgLgSIgEgNQgDgPAHgQQAKgXAYgLQAZgLAXAGQAYAIALAWQAKAWgLAWQgHARgpgDQgKgCACgVQACgVATAFQASAEgFgMQgHgOgOgEQgPgEgOAGQgPAIgGANQgGAOAGANQAGAMAPAGQCgArAnhNQAphMAjhaQAjhaA7AdQA6AfgqBlQgrBjh7A5Qg5Aag3AAQg+AAg6ghg");
	this.shape.setTransform(38.9,52.5,1,1,0,0,0,2.1,1.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhrBzQhVgXAJg0QAKgyBKAVQBLAVBDAMQBEAMA0h6IgCACIABgCQAFgLgGgLQgFgKgMgDQgLgDgMAGQgLAGgFALQgEAMAFAKQAGAKAGgOQAGgOAOAIQAOAJgDAJQgTAbgOgEQgTgFgJgRQgJgRAHgTQAIgSATgKQATgKATAFQAOADAIAJIAHAJIAFARQAAAIgDAJQgPBkheAyQhDAkg9AAQgbAAgZgHg");
	this.shape_1.setTransform(79.2,33.8,1,1,0,0,0,1.4,1.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9966").s().p("AggAyQgOgVAAgdQAAgcAOgVQAOgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgOgVg");
	this.shape_2.setTransform(83.1,31.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_3.setTransform(35.55,46.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#EDA64E").s().p("AAfAQQgMgPgTAAQgRAAgNAPQgHAIgDALQgDgJAAgJQAAgVANgPQANgPARAAQATAAAMAPQANAPAAAVQAAAJgCAJQgDgLgIgIg");
	this.shape_4.setTransform(7.45,42.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_5.setTransform(7.4097,43.2964);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_6.setTransform(36.1,13.6625);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_7.setTransform(66.8,1.175);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CC0000").s().p("AhiAqQgKgEgaggQASAIgIgCQAvALB7g9QB9g+gzBOQgyBNgwAKQgKACgMAAQgpAAg5gZg");
	this.shape_8.setTransform(57.7353,45.9149);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D17E22").s().p("AguAUIAOgOQAKgKASgHQARgIAPgBQAPAAAEAIQADAIgKAJQgLAMgcgBQgbgBgMAEIgJABQAAAAABAAg");
	this.shape_9.setTransform(66.5542,28.3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#01090B").s().p("AiVB2QgTgMgKgZQgLgZAEgWQAEgWAQgHQAQgGATALQATANAJAWQAJAWgagPQgagPAIAvQAGAlgLAAQgDAAgEgDgACQgZQgJgCgKgXQgKgWAEgUQADgUAPgGQAOgGAQALQAQAMADAVQAEAVgWgJQgWgJADAbQADAZgHAAIgBAAg");
	this.shape_10.setTransform(52.2676,18.0528);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate194, new cjs.Rectangle(0,0,96.3,66.8), null);


(lib.ppirate193 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("Ag1EwQgTAAgNghQgOggABguQABgfAGgYQgYgHgXgLQhWgqgbhXQgbhYAwhTQAxhSBfgdQBegdBWApQBWAqAbBYQAbBYgwBSIgMATQAcATAYAjQAaAlAHAjQAHAigQALQgQAMgegTQgegSgaglQgSgcgJgaQgOAKgPAIQAOAXAKAgQANAsgEAiQgEAkgSAGQgTAFgXgbQgXgagNgsQgJgdgBgaIgWADQAFAXgBAcQgBAtgPAgQgNAggUAAIgBAAgAhFgJQAHAGAMADQAbAMAegJQAfgJAQgZQAIgLADgMgAhyhkQgPAEgHAOQgHAOAEAPQAEAKAIAHIADgHQAHgOAPgFQAPgEANAHIAIAFQACgLgDgKQgFgPgNgHQgJgFgJAAQgFAAgGACgAAciQQgOAFgHANQgHAOAEAPQADALAIAGIADgHQAIgOAOgEQAPgFAOAHIAHAFQADgKgEgLQgEgPgOgHQgIgEgJAAQgGAAgGABg");
	this.shape.setTransform(69.4079,54.1539);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4458B8").s().p("AldHvQC7j1j6iIQkSiTB9i/QB9i/D4hRQD2hRDlA1QDmA1hyE6QhoEaEvgYIgHBhIAAACIgEgCIgIABQjGARjrBbQj1BfiiCAIgSAQg");
	this.shape_1.setTransform(67.592,61.0558);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AnnIDQAcgeAVgcQCRjIjfhxQkEiECFjaQCEjcEVhrQEShrEUBNQEUBMh2E4QhkEFDmgzQAmgJAvgRIhCDJIgmACIgEABIAHhhQkvAYBokaQByk6jlg2Qjmg1j2BSQj4BRh9C/Qh9C+ESCUQD6CIi6D1IBJAyIgTARIgVATg");
	this.shape_2.setTransform(68.9024,59.6304);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate193, new cjs.Rectangle(0,0,137.8,119.3), null);


(lib.ppirate192 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF8301").s().p("AgMCgQgZgGgcgOQhRgngMhZQgKhUgEhbIAIAXQAPAoAuAaQA1AeAogVQAogVAtgBQAsgBAkA6QATAegBAhQgCAbgRAbQgjA8gvAJQgVAIgZAAQgTAAgTgEg");
	this.shape.setTransform(84.1304,29.6495);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF8301").s().p("AhcE3QgtgVgNgWQgNgWgBgMIgCgTIAJANQASAaAsAIQArAIAbgxQAagygYhWQgZhVgehAQgehAArhaQArhbBbgGQBBgFAhAxQhNghg9BwQhGCBA9CPQA8CPhAA2QguAogkAAQgOAAgMgGg");
	this.shape_1.setTransform(57.675,51.0629);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("Ah+B5QhXhPhVhaIAeASQA0AdBLgKQBXgLAdg1QAbg1AyglQAygkBbAgQAyARAaAiQAWAdAGAqQALBZgtAtQgeAuhBAZQgiAOgrAIQgcAFgaAAQhcAAhHhAg");
	this.shape_2.setTransform(94.942,19.4045);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF8301").s().p("AjuFKQg9gjgBhYIgBgSQAFAzArAhQArAhAVgcQAVgdACgNQADgNgJgNQgngqgPg9QgPg+ANhRQAOhSBHhaQBHhaCDgjQCEgiBvBAQlhA+AhEFQAfEGhfApQg0AXgpAAQgkAAgbgQg");
	this.shape_3.setTransform(38.875,50.0245);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF8301").s().p("AE5ELQCyiBm8hvQm8hugZAXQgaAXAVhPQAUhPBmgxQBmgxCAApQB/AoClBTQClBSAhBdQAhBegQBLQgNA5g/AAQgTAAgYgFg");
	this.shape_4.setTransform(97.96,27.1889);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9900").s().p("AhXHtQBJBKAngXQBCgmgbg2QgXgshnhBQhphAhEi8QhEi6A+jaQA+jaCIhAQCCg+ByApQA4AIANAmQAMAmhGAuQhGAugHAVQgJgMgjBRQgkBRAsCXQAtCWgtAJQgtAIALAiQALAhAoA6QByCoAJB7QAIB6ibArQgVADgTAAQh/AAgMiMg");
	this.shape_5.setTransform(48.5844,70.0245);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF8301").s().p("AgOGnQhzgfgwg1Qgxg0AAg1QgBg1AggbQATgRAsARQhCBDAtApQAwAsArhAQArhAgChGQgMhcgFhaQgFhcAehPQAdhQBPg5QAogdAjgTQgJCBAuEYQA0E4hQBRQg6A7hMAAQgdAAgegIg");
	this.shape_6.setTransform(34.4369,97.7172);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF9900").s().p("Ah/DlQhcg2ANhgQANhfBOgWIAJgCQgFAEAAAFQgBAXAJAfQALAmAmAMQAnALArgYQAmgVADiJQAAgugDgvQgDgpgCgBQgHgGBmgLIA1gFQgLAvADDCQADC/h4A1Qg8AagzAAQg2AAgugbg");
	this.shape_7.setTransform(20.8386,90.0876);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate192, new cjs.Rectangle(0,0,141.7,140.9), null);


(lib.ppirate191 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AglA/QgGAAgFgFQgDgDAAgGIAAgBIgBAAQgGgBgDgEQgDgCgBgHQAAgEAEgFQAFgEAFAAQAFABAFADIATgSIgcgIQgCAFgDAAQgEADgGgCQgGgCgDgEQgCgEACgGQABgGAGgDIABAAIgBAAQgDgFACgGQACgEAEgEQAGgCAFABQAFACADAEQACAFgCAFIAoAMIAegdQgDgEABgFQAAgEAEgFQAEgDAGAAQAFABAFADQADAEgBAFQAAAAAAABQAAAAAAAAQAAABABAAQAAAAAAAAIABgBQAGABACAEQAFAFgBAEQAAAHgEADQgCAFgHgCQgDABgFgDIgUATIAZAHQACgEAFgCQAFgBAFAAIAHAGQAEAFgDAFQgBAFgGAEIAAAAIABABQADAEgCAGQgBAFgGADQgEADgGgCQgGgBgDgFIgBgHIgngMIgdAcQADADAAAEQgBAFgDAEQgDADgGAAIgBAAg");
	this.shape.setTransform(70.1018,43.7281);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AogGhIgCgCQAAgBAAAAQgBgBAAAAQABgBAAAAQAAgBAAAAQAGgPAHgOQAAAAAAgBQAAAAABAAQAAgBABAAQAAAAABgBQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABABQAAAAABAAQAAAAAAABQAAAAABAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAIgNAdIgCACIgDABIgCgBgAoHFpQgBgBAAAAQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAIAMgbQAAgBABAAQAAgBAAAAQABAAAAgBQAAAAABAAIADAAIADADIAAAEIgLAbIgDADIgCAAIgCAAgAnwEyIgDgDIABgEIAMgcIADgDQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABABQAAAAABAAQAAAAAAABQAAAAABAAQAAABAAAAQAAABAAAAQAAABAAAAQABAAAAABQgBABAAAAIgMAcIgDADIgCAAIgCAAgAnXD6IgDgDQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAABgBIAMgcQAAAAABgBQAAAAAAAAQABgBAAAAQAAAAABAAQAAAAABgBQAAAAABAAQAAAAABAAQAAABABAAIACADQABAAAAABQAAAAAAAAQAAABAAABQAAAAgBABIgMAcIgDACIgCAAIgCAAgAm+DEIgDgEQAAAAAAgBQAAAAAAgBQAAAAAAAAQABgBAAAAIANgcIADgDIAEABQABAAAAAAQAAAAABABQAAAAAAABQAAAAAAABIABAEIgOAbIgDACIgDABIgBAAgAmjCNQgBAAAAgBQAAAAgBAAQAAgBAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAAAAAgBIAOgbQAAAAAAgBQAAAAABgBQAAAAAAAAQABgBAAAAIAEABQABAAAAAAQAAAAABABQAAAAAAABQABAAAAABIAAAEIgOAbIgDACIgCAAIgBAAgAmIBXIgDgDQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAAAAAgBIAOgbQAAAAAAgBQAAAAABgBQAAAAABAAQAAgBABAAIAEABIACADQAAAAAAABQAAAAAAABQAAAAAAABQAAAAAAABIgOAbIgDACIgCAAIgBAAgAltAhQAAgBgBAAQAAAAAAgBQAAAAgBAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAIAPgaIADgCQABAAAAgBQABAAAAAAQAAAAABABQAAAAABAAQAAAAABABQAAAAAAABQABAAAAAAQAAAAAAAAIAAAEIgPAbIgDACIgBAAIgDAAgAlQgUIgCgCQAAgBAAAAQAAgBAAgBQAAAAAAAAQAAgBABAAIAOgbQABAAAAgBQAAAAABAAQAAgBAAAAQABAAAAAAIAEAAQAAAAABABQAAAAABABQAAAAAAABQABAAAAABIgBADIgPAaIgDADIgEgBgAkyhIIgCgDQAAgBAAAAQgBgBAAAAQABgBAAAAQAAgBAAAAIAQgaQAAgBAAAAQABgBAAAAQAAAAABAAQAAgBABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABABIACADIgBAEIgPAaQAAAAgBABQAAAAAAAAQgBABAAAAQgBAAAAAAIgBAAIgDAAgAkTh9QAAAAgBgBQAAAAAAAAQgBAAAAgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAIAPgaIADgCQABgBAAAAQABAAAAAAQABAAAAABQABAAAAAAIADADIgBAEIgQAaIgCACIgBAAIgDgBgAgviWIgEgBIgBgEQAAAAAAgBQABgBAAAAQAAgBAAAAQABAAAAgBQABAAAAAAQAAgBABAAQAAAAABAAQAAAAABAAQANABAPgCQABgBAAAAQABAAAAAAQAAABABAAQAAAAABABIACADQAAAAAAABQAAAAAAAAQAAABgBAAQAAABAAAAQgBABAAAAQAAABgBAAQAAAAAAAAQgBAAAAAAQgOACgMAAIgFAAgAhOidQgPgHgNgLIgCgEQAAAAAAgBQABgBAAAAQAAgBAAAAQAAAAABgBIADgBQABAAABAAQAAAAAAAAQABAAAAAAQABABAAAAQALALAOAGIADADQAAAAAAABQAAAAAAAAQAAABAAAAQAAABAAAAIgDADIgCAAIgCAAgAAGifQgBAAAAgBQAAAAgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAABgBQAAAAAAgBQAAAAABAAQAAgBAAAAQABAAAAAAIAegLQABAAAAAAQABgBAAAAQABAAAAAAQABAAAAABIADACIAAAEIgDADQgOAGgQAFIgCABIgCgBgAj0iwQAAgBgBAAQAAAAAAgBQgBAAAAAAQAAgBAAAAQAAgBAAAAQgBgBAAAAQABgBAAAAQAAAAAAgBIARgaIADgCQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABABIACADIgBAEIgQAZIgEADIgBAAIgCgBgAA/i4QAAAAgBAAQAAgBgBAAQAAAAAAgBQgBAAAAAAQAAgBAAAAQgBAAAAgBQAAAAAAgBQAAAAAAgBIADgDIAXgRQABgBAAAAQABAAAAAAQABAAAAAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAAAABQABAAAAAAQAAABABAAQAAAAAAABQAAAAAAABQAAAAAAABIgCADQgKAKgOAIIgDABIgBAAgAh7jEQAAAAgBAAQAAAAAAgBQgBAAAAAAQAAAAgBgBQgKgMgHgNQAAgBAAAAQAAgBgBAAQAAgBABAAQAAgBAAAAQAAgBAAAAQAAgBABAAQAAAAAAgBQABAAAAAAIAEAAQAAAAABAAQAAAAABAAQAAABABAAQAAABAAAAQAHAMAJAMQAAAAAAABQABAAAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABgBAAQAAABAAAAQAAAAgBABIgDABIgBAAgABqjgIgCgEQAAAAAAgBQAAAAAAgBQAAAAABAAQAAAAAAgBIAEgFIAAgBIALgRQAAAAAAgBQABAAAAAAQAAgBABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAAAAAQABAAAAABQABAAAAABQAAAAABABQAAAAAAABQAAAAAAAAQAAABAAAAQAAABAAAAQAAAAgBABIgLASIgEAGIgEACIgBAAIgCgBgAjTjkIgCgDQAAAAAAgBQgBAAAAgBQABAAAAAAQAAgBAAAAQAIgNAKgMIADgCQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAABQABAAAAAAQABABAAAAQAAAAAAABQAAAAAAABIAAADIgRAZIgEACIgBAAIgCgBgAIcj0IgZgQQAAAAgBAAQAAgBAAAAQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAAAQAAgBAAAAQABgBAAAAQAAgBABAAQAAAAAAAAQABgBAAAAQABAAABAAQAAAAABAAQAAAAABAAQAAAAAAABIAZAQIACADQAAAAABABQAAAAgBABQAAAAAAABQAAAAAAABIgEACIgDgBgAiZj4QAAAAgBAAQAAgBAAAAQAAAAgBgBQAAAAAAgBQgDgIgBgKIgDgMQAAgBAAgBQABAAAAgBQAAAAAAgBQAAAAABAAQAAgBAAAAQABAAAAgBQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAABQAAAAABAAQAAABABAAQAAAAAAABQAAAAABABQAAAAAAABIACALIADARQABABAAAAQAAABAAAAQAAABAAAAQAAABgBAAQAAABAAAAQgBABAAAAQAAAAgBAAQAAAAgBAAIgCABIgCgBgAHpkTIgZgPIgCgCQAAgBAAAAQgBAAAAgBQABAAAAgBQAAAAAAgBQABAAAAgBQAAAAABAAQAAgBAAAAQABAAAAAAIAEAAIAaAPIACADQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAABIgDACIgEgBgACGkTIgDgCIAAgFQAEgOAAgOQAAgBAAAAQABgBAAAAQAAgBAAAAQAAAAABgBQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAIAEACQAAABABAAQAAAAAAABQAAAAAAAAQAAABAAAAQAAAQgEAQIgDAEIgCAAIgCAAgAixkVIgCgEQAAAAAAgBQAAAAAAgBQAAAAABgBQAAAAAAgBIARgYQABgBAAAAQABAAAAAAQAAgBABAAQAAAAABAAQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAABIACADQAAABAAAAQAAAAAAABQAAAAAAABQAAAAgBABIgRAYIgDACIgBAAIgDAAgAG2kvIgagOIgDgDQAAAAAAgBQAAAAAAgBQAAAAAAAAQAAgBABAAQAAgBAAAAQAAgBABAAQAAAAAAgBQABAAAAAAIAEAAIAbAOQABABAAAAQABAAAAABQAAAAABABQAAAAAAABIgBADIgDADIgBAAIgDgBgAGBlKIgbgMIgCgCQAAgBgBAAQAAgBAAgBQAAAAAAAAQABgBAAAAIADgDQAAAAABgBQAAAAAAAAQABAAAAABQABAAAAAAQAOAFAOAHIACADIAAAEIgDACIgCABIgCgBgACFlPQAAAAgBgBQAAAAAAAAQAAgBgBAAQAAgBAAAAQgFgPgIgMIgBgEQAAAAAAgBQAAAAAAgBQABAAAAAAQABgBAAAAQABAAAAAAQABgBAAAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABABQAAAAABAAQAAABAAAAQAKAOAFAQIgBAEIgDADIgEgBgAFMlhIgcgKQgBAAAAAAQAAgBgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBQAAAAgBgBQAAAAABAAQAAgBAAAAQAAgBAAAAQAAgBABAAQAAAAAAgBQABAAAAAAQABAAAAgBQABAAAAAAQABAAAAAAQABABAAAAIAcAKIADACIAAAEIgDADIgCAAIgBAAgAETl0IgcgIQAAAAgBgBQAAAAgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBQgBAAAAgBQAAAAAAAAQAAgBAAAAQABgBAAAAQAAgBABAAQAAgBAAAAQABAAAAAAQABgBAAAAQABAAAAAAQAAAAABAAQAAAAABAAIAcAIQABAAAAABQABAAAAAAQABAAAAABQAAAAABABIAAADQAAABAAAAQgBABAAAAQAAABgBAAQAAAAgBABIgCAAIgCAAgABhmCQgKgIgLgFIABAAIgEgBIgDgDQAAgBgBAAQAAgBAAAAQAAgBAAAAQABAAAAgBIgCgBIgCgEQAAAAAAgBQABAAAAAAQAAgBAAAAQABgBAAAAQABAAAAgBQAAAAABAAQAAgBABAAQAAAAABAAIAdACQABAAAAAAQABAAAAAAQABAAAAABQAAAAABAAQAAABAAAAQABABAAAAQAAABAAAAQAAABAAAAIgBADIgEACIgQgBQAKAFAIAHIACADIgBAEIgDACIgBAAIgDgBgADamDIgdgHQAAAAgBAAQAAAAAAAAQgBAAAAgBQAAAAgBAAQAAgBAAAAQgBgBAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQABAAAAAAQAAgBAAAAQABAAAAAAIAEgCIAeAHIADACIAAAEIgCADIgDABIgBAAgACCmTQgBAAAAAAQgBAAAAAAQAAAAgBgBQAAAAAAAAIgCgEIACgDQABgBAAAAQABAAAAAAQAAgBABAAQAAAAABAAIAeAEQABAAAAAAQABAAAAABQABAAAAAAQAAABABAAIAAAEQAAABAAAAQAAABAAAAQAAAAgBABQAAAAgBAAIgDABIgegEg");
	this.shape_1.setTransform(58.3633,47.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#BA004A").s().p("AkxCjQDdlzFyAPIAUAkQl7gGjaFmg");
	this.shape_2.setTransform(66.875,71.194);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF0066").s().p("AkoC5IgUgrQDallF7AFIAkBCQlSAikIFBg");
	this.shape_3.setTransform(69.4,76.4458);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#6633CC").s().p("AoQENQCcloDqlgQBJAugEBSIgBAIIgBALQgCAJABAJQgFAQAOAXQASAMAKAEQAhALAigMQAkgLATgdQATgcgJgdQgKgcgggLQgPgFgOAAQhUgugIg7QFAg1E0C1QAaENiKDOIgFAEIgkhCIgUgkQlzgPjdF0IAPAgIATAqIkAARQjVgYBui+g");
	this.shape_4.setTransform(56.6042,48.291);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate191, new cjs.Rectangle(0,0,113.3,97.6), null);


(lib.ppirate190 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AlOKRQAKgcgLgcQgLgch5jaQh6jaAvlAQAqkcEEhXQBZhECBglQElgpCMCUQCMCVAFC4Qg0gghhgJIhviwIBUCvQg3gBhDAaIhyinIBKC4QglAQgpAZIiUiWIB4CnIgGAEQg8AmgrAtIh9iaIBeC/Qg1BDgQBQQhEgggqhUQBFCXABBJQABBOAjBmQAjBmB5AcQhzBMiPApQhUAYgfAAQgVAAAFgMg");
	this.shape.setTransform(55.5945,66.8743);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate190, new cjs.Rectangle(0,0,111.2,133.8), null);


(lib.ppirate189 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AA1C0QgIgIgFgNQgEgNABgKQAAgFACgDIgKgdQghAJgggMIgOAcIABAIQABAKgGAMQgGANgJAHQgIAGgGgDQgGgCAAgLQgBgLAHgMQAFgNAJgGIAGgEIAOgcQgfgRgOggIgdAKIgEAHQgIAHgNAFQgNAFgKgCQgLgBgCgGQgDgGAIgIQAIgIANgFQANgEAKABIAIACIAcgKQgKghAMghIgagMQgDABgFAAQgKAAgNgGQgMgFgHgJQgHgJADgGQADgGALABQALgBAMAGQAMAGAHAJIAEAHIAbAMQAQggAigOIgKgaIgHgFQgHgIgFgNQgFgNACgKQABgLAGgDQAGgCAIAIQAIAHAFANQAEANgBALIgCAHIAKAbQAggJAhANIANgaQgBgDAAgFQAAgKAGgNQAFgMAJgHQAJgHAFADQAGACAAAMQABALgGAMQgGAMgJAHIgGAEIgNAaQAfARAOAhIAcgKIAEgGQAIgIANgFQANgEAKABQALABADAHQACAGgIAHQgIAIgNAFQgNAEgKgBIgIgCIgcAKQAKAhgNAhIAbANQADgCAFAAQAKAAANAGQAMAGAHAIQAHAIgDAHQgDAGgLAAQgKAAgNgGQgMgFgHgJIgEgHIgcgNQgRAegfAOIAKAdIAGAFQAIAHAFANQAEANgBALQgBALgHACIgDABQgFAAgFgGgAgcBNQAZAJAZgHIgRgwIgLAAgAASAaIARAwQAXgKANgXIgtgVQgEAEgEACgAhLAiQALAZAXAMIAWgtQgFgEgDgFgAAhgDQAAAFgBAFIAuAWQAJgZgGgZgAhPAVIAvgRQgBgFABgGIgtgWQgKAaAIAYgAAVgaQAFAEADAFIAvgRQgKgYgYgOgAhHgpIAsAVQAFgGAGgDIgRgvQgaALgMAYgAAIghIAVgtQgZgKgYAHIARAvIADAAIAIABg");
	this.shape.setTransform(86.5902,47.2598);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AqcLuQAAAAAAgBQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBABAAQAAAAAAgBQABAAAAAAQAAgBABAAQAAAAABAAIA4gQQABAAAAAAQABgBAAABQABAAAAAAQABAAAAAAQABAAAAABQAAAAABAAQAAABAAAAQABABAAAAQAAABAAAAQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAABQAAAAgBAAQAAABgBAAQAAAAgBAAQgbAJgeAHIgBAAIgDAAgAoqLMQAAgBAAAAQgBAAAAgBQgBAAAAAAQAAgBAAAAQAAgBgBAAQAAgBAAAAQAAgBABAAQAAgBAAAAQAAAAAAgBQABAAAAgBQAAAAABAAQAAgBABAAQAdgKAagLQAAgBABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABABQAAAAAAAAQABABAAAAQAAABAAAAQABABAAAAQAAAAAAABQAAAAAAABQAAAAAAABQgBAAAAABQAAAAAAAAQgBABAAAAQgBAAAAABQgbALgdALIgBAAIgDAAgAm8KbQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAAAAAgBQAAAAAAgBQgBAAABgBQAAAAAAgBQAAAAAAgBQAAAAABAAQAAgBAAAAQABAAAAgBQAagPAYgQQAAAAABAAQAAAAAAAAQABgBAAAAQABAAAAABQABAAAAAAQABAAAAAAQABABAAAAQAAAAAAABQABAAAAABQAAAAAAABQAAAAAAABQABAAgBABQAAAAAAABQAAAAAAAAQgBABAAAAQAAAAgBABQgXAQgbAPIgCAAIgCAAgAlcJaQgBgBAAAAQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAAAAAgBQAAAAgBgBQAAAAAAgBQAAAAABgBQAAAAAAgBQAAAAAAgBQABAAAAAAQAYgVATgSQAAgBABAAQAAAAABgBQAAAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQAAAAABAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAAAAAABQgBAAAAABQgTATgYAUIgEACIAAAAgAkNIGQAAgBgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQABAAAAAAQASgZAIgVIACgFQAAgBABAAQAAgBAAAAQAAgBABAAQAAAAABAAQAAgBABAAQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAABQABAAAAAAQABABAAAAQAAAAAAABQABAAAAABQAAAAAAABQAAAAAAABQAAAAAAABIgCAFQgJAWgTAbQAAAAgBAAQAAABAAAAQgBAAAAAAQgBAAAAABIgBAAIgDgBgAjiGWQAAAAgBAAQAAAAAAAAQgBgBAAAAQgBAAAAgBQAAAAgBgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQADgcgBggQAAAAABgBQAAAAAAgBQAAAAAAgBQABAAAAAAQAAgBABAAQAAAAABgBQAAAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQAAAAABAAQAAABAAAAQAAABAAAAQAAABAAAAQABAhgDAcQAAAAAAABQAAAAgBAAQAAABAAAAQAAABgBAAIgDABIgBAAgAjkEbQAAAAgBAAQAAgBAAAAQAAgBAAAAQgBgBAAAAIgBg9QAAAAABgBQAAAAAAgBQAAAAAAgBQABAAAAAAQAAgBABAAQAAAAABgBQAAAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQAAAAABAAQAAABAAAAQAAABAAAAQAAABAAAAIABA8QAAABAAAAQAAABAAAAQAAABAAAAQAAABgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAQgBABAAAAIgBAAIgDgCgAjlCjQAAgBAAAAQAAgBgBAAQAAgBAAAAQAAAAAAgBIACg8QAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAABQABAAAAAAQAAAAABABQAAAAAAABQABAAAAAAQAAABAAAAQAAABAAAAIgCA8QAAABAAAAQAAABAAAAQgBAAAAABQAAAAgBABQAAAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAAAgBAAgAjdAsQAAgBgBAAQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAAAAAgBQAAAAgBgBQAAAAAAgBIAEg2IAAgGQAAAAAAgBQAAAAAAgBQABAAAAgBQAAAAAAAAQABgBAAAAQABAAAAgBQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAABABAAQAAAAAAABQABAAAAAAQAAABABAAQAAABAAAAQAAABAAAAIAAAGIAAAAIgEA3QAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAIgDACIgBAAgAjWhMQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBQgBAAAAAAQAAgBAAAAQAAgBgBAAQAAgBAAAAIAEg7QAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAABQABAAAAAAQAAAAABABQAAAAAAABQABAAAAAAQAAABAAAAQAAABAAAAIgEA7QAAABAAAAQAAABAAAAQAAABgBAAQAAAAAAABIgDABIgBAAgAjQjCQAAAAgBgBQAAAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAgBQAAAAAAgBQAAAAgBgBQAAAAAAgBIABg6QAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBAAAAQABAAAAgBQABAAAAAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAABAAAAQABAAAAABQAAAAABABQAAAAAAABQAAAAAAABIgBA7QAAAAAAABQAAAAAAABQAAAAAAABQgBAAAAAAIgDACIgBAAgAJnktIgNgFQAAgBgBAAQAAAAAAgBQAAAAAAgBQgBAAAAgBQAAAAAAgBQABAAAAgBQAAAAAAgBQAAAAABAAQABgCAJAFQAKAEAUgEQAVgFACgCQABgBAAAAQABgBAAAAQABAAAAAAQABAAAAABQAAAAABAAQAAABAAAAQABABAAAAQAAABAAAAQAAABAAAAQAAAAAAABQAAAAgBABQAAAAAAABIgCAFQAAADgVADIgQACQgKAAgGgDgAjSk3QAAgBAAAAQAAgBgBAAQAAgBAAAAQAAAAAAgBQAAgXgCgZIgBgKQAAAAAAgBQABAAAAgBQAAAAAAgBQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQAAAAABAAQAAgBABABQAAAAABAAQAAAAABAAQAAAAABABQAAAAAAAAQABABAAAAQAAABAAAAQAAABAAAAIABAKQACAZAAAYQAAABAAAAQAAABAAAAQgBAAAAABQAAAAgBABQAAAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAAAgBAAgAIsk6QgXgJgfgPQAAgBgBAAQAAAAAAgBQgBAAAAgBQAAAAAAAAQAAgBgBAAQAAgBAAAAQAAgBABAAQAAgBAAAAQAAgBABAAQAAAAAAgBQABAAAAAAQAAgBABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABABQAeAPAXAIQAAAAABABQAAAAAAAAQABABAAAAQAAABAAAAQABAAAAABQAAAAAAABQAAAAAAABQAAAAAAABQgBAAAAABQAAAAAAAAQgBABAAAAQgBAAAAABIgCAAIgCAAgAHClwIgygfQgBgBAAAAQAAAAgBgBQAAAAAAAAQAAgBgBAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBAAAAQAAgBABAAQAAAAABgBQAAAAAAAAQABAAAAAAQABgBAAAAQABAAAAABQABAAAAAAQABAAAAAAIAyAfQAAABABAAQAAAAAAABQABAAAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAQgBAAAAABQAAAAgBAAQAAABAAAAQgBAAAAAAIgCAAIgCAAgAjWmuQAAgBgBAAQAAgBAAAAQAAAAAAgBQgBAAAAgBIAAgdIABgfQAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAAAgBQABAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQAAAAABABQAAAAAAAAQABABAAAAQAAABAAAAQAAABAAAAIgBAfIAAAdQAAABAAAAQAAABAAAAQAAAAAAABQgBAAAAABQAAAAgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBgBAAAAQgBAAAAAAgAFemxIgwgiQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAIAwAiQAAAAABABQAAAAAAAAQAAABABAAQAAABAAAAQAAABAAAAQAAABAAAAQAAAAgBABQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAQgBAAAAAAIgBAAIgDgBgAD+n1IgdgWIgVgPQAAgBAAAAQgBAAAAgBQAAAAAAgBQAAAAgBgBQAAAAAAgBQAAAAABgBQAAAAAAgBQAAAAAAAAQABgBAAAAQAAgBABAAQAAAAABAAQAAAAABAAQAAgBABABQAAAAABAAQAAAAABAAQAAAAAAABIAVAPIAdAWQABAAAAAAQABABAAAAQAAAAAAABQAAAAAAABQABAAgBABQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAQAAAAgBAAQAAAAgBABIgBAAIgDgBgAjPokQgBAAAAAAQAAAAgBAAQAAgBgBAAQAAAAAAgBQgBAAAAgBQAAAAAAAAQAAgBgBAAQAAgBAAAAQADghAFgbQABAAAAgBQAAAAAAgBQABAAAAAAQAAgBABAAQAAAAABgBQAAAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAAAQAAABAAAAQABABAAAAQAAABAAAAQAAABAAAAQABABgBAAQgFAbgDAgQAAAAAAAAQAAABAAAAQAAABgBAAQAAAAAAABIgEABIAAAAgACco+IgxglQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAIAxAlQABAAAAAAQABABAAAAQAAAAAAABQAAAAAAABQABAAgBABQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAQAAAAgBAAQAAAAgBABIgBAAIgDgBgAA5qIIghgYIAAAAIgSgNQgBgBAAAAQAAAAgBgBQAAAAAAAAQAAgBgBAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBAAAAQAAgBABAAQAAAAABgBQAAAAAAAAQABAAAAAAQABgBAAAAQABAAAAABQABAAAAAAQABAAAAAAIATAOIAAAAIAhAYQAAAAABAAQAAABAAAAQABAAAAABQAAAAAAABQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAABQAAAAgBAAQAAABAAAAQgBAAAAAAQgBAAAAABIgBAAIgDgBgAi4qaQgBAAAAAAQgBAAAAgBQAAAAgBgBQAAAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAQABgBAAAAIAEgLIAAAAQALgYANgPQABgBAAAAQAAAAABAAQAAgBABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAAAABQABAAAAAAQABABAAAAQAAAAAAABQABAAAAABQAAAAAAABQAAAAAAABQAAAAAAABQAAAAgBAAQAAABAAAAQgNAPgKAWIAAAAIgEAKQAAABAAAAQgBABAAAAQAAAAgBABQAAAAgBAAIgCABIgBgBgAgurOQgmgVgRAAIgCAAQAAAAgBgBQAAAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBgBQAAAAAAgBQAAAAAAAAQgBgBAAAAQAAgBABAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAIACAAQATgBApAXQAAABABAAQAAAAAAABQABAAAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAQgBAAAAABQAAAAgBAAQAAABAAAAQgBAAAAAAIgCAAIgCAAg");
	this.shape_1.setTransform(79.9056,83.8465);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E35B00").s().p("ABzivQA1BBArAqQg5BOiCBGQhHAnhXAfIhHAYIgFADQEqkBAbhfg");
	this.shape_2.setTransform(22.875,141.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6600").s().p("AAEEjIgRgXQi8jxAlikQAlilC8hBQA5gUA1gKQgCDJgXHOQgBBFgtA/Qgrgqg1hBg");
	this.shape_3.setTransform(33.9632,94.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AreMpQg3gQApgUIAFgCIBHgYQBXgfBIgnQCChGA5hPQAthAABhFQAXnOACjJQABhjgEgkQgKiFAWhzQAqjnCdBWQCLBLB3BrQCJB7BKAvQB1BMBTANQAoAHARgIQBEgRASg2QARGuiIguQiUhKhegYQhfgZhcA1QhdA0gkBWQgjBXgJC1QgyDKgzBNQgzBMijBTQidBQh/AHQgkACgfAAQhHAAgpgLg");
	this.shape_4.setTransform(76.6865,82.0017);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate189, new cjs.Rectangle(0,0,153.4,164), null);


(lib.ppirate188 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AhPD8Qhbg3gMiDQgLiCCqhaQCqhaAkghQALAZhmCLIhHBjQgbAaAAAVQAAAyAcAdQAdAcAmgJQAhgHAUgMQAEgDABgGIACAJQATBOhOA6QgoAegsAAQgoAAgtgag");
	this.shape_1.setTransform(91.0457,90.3768);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF8301").s().p("AgzCzQhAgrgjhQQgihQAfhfQAKgiAQgYQAOgVAGABQADAAAfBSQAkBUAfAhQAcAiAoADQAnACASg7QAXAVAUAvQAaA7hLA9Qg3AcgsAAQgkAAgdgTg");
	this.shape_2.setTransform(97.7511,86.7932);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate188, new cjs.Rectangle(0,0,114.6,118.2), null);


(lib.ppirate187 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhYhFQgyi7gchVQArAqBJCUQDIFJAOgCQAPgBg5BOQg5BPgvAKQABAAhrmbg");
	this.shape_1.setTransform(109.031,44.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate187, new cjs.Rectangle(0,0,125.8,107), null);


(lib.ppirate186 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AgYEWQighLAmkGQAMhZAhhUQAdhLAMABQADACBOBQIBSBSQADACgfAJQggAJADABIA4AoQAxAygFA7QgBASAGBPQAGBIgGAlQgLBJhAAAQgoAAg8gdg");
	this.shape_1.setTransform(96.6604,43.3864);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate186, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate185 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#01090B").s().p("Aj/IlQhrhHhKiIQgGACgGAAQgPAAgLgPQgLgQAAgVQAAgKACgIQgngagNgUQgOgYAAghQAAgYAHgTQgGgEgFgFQgYgWAAgfQAAgeAYgXIALgIQgJgFgHgGQgYgWAAgfQAAgeAYgXQANgMARgFQgVgVAAgdQAAgfAYgWQAYgWAiAAIACAAQgEgJAAgLQAAgdAagYQALgKAMgHIAAgJQAAgnAbgcQAbgcAnAAIAJABQADggAQgXQATgcAaAAQASAAAOAMQAOgSAXgNQAigUAhADQASABAMAHQAJgQAOgMQAZgVAaAGQAXAHAMAcQAGgNALgKQAYgWAiAAQAiAAAYAWQAOAMAGAQQAWgTAgAAQAiAAAYAWQAXAVABAdIAEAAQAiAAAkAhQAkAhAFAjQABAJgCAHQCsCCgOC0QiBi7h/giQADAVgDAUQgGA0glAWQgmAWgwgVQgfgOgXgbQgCARgEARQgPA6gpAgQgpAhgpgLQglgKgTgmQh9CUAADPQAADJB0CSIgrAnQhlgigtgdg");
	this.shape.setTransform(58.3275,61.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate185, new cjs.Rectangle(0,0,116.7,122.5), null);


(lib.ppirate184 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#3A9334").s().p("Aj0gfIAQgqIG/BjIAaAwg");
	this.shape.setTransform(61.075,7.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3A9334").s().p("AgxBcQgngZgMgxQgHgXADgXQABgTAIgTQAJgXAQgQQA/gLBbAfIAFAIQANAYADAcQACAYgHAZQgPA4gvAVQgTAIgSAAQgagBgYgQg");
	this.shape_1.setTransform(69.2035,18.1194);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF3300").s().p("ABaECQgyhOgCAAQgBABgHAsQgHAwgPAYQgPAZgig+QgghDgDABQgDABgCAiQgJAjgvATQgvASguiJQgGhnkTgFQCxjHHGhuQEIhiCABHQiRBsAXA7QAcBHABARQACATgiABQgjgEgDABQgDACAMAgQAIAogTAhQgUAhghgPQgdgWgDABQgCABATAyQASA2gHAWQgGAYg3gmQg1gsgEABQgCABgEA0QgFA5gKAbQgDAIgGAAQgQAAgkg1gAh4g/QBeA2BAgEQA/gDAegSQAegRAog+QAng/AFgQIAAgBg");
	this.shape_2.setTransform(51.2,68.7094);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate184, new cjs.Rectangle(0,0,102.4,99.8), null);


(lib.ppirate183 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AgBAiQgNgEgKgNQgKgOgBgNQAAgOAJgHQAJgGANAEIAIAEIACgCQAEgEAGABQAFACADAEIAJALQADAEgBAFQAAAGgFACIgCACIABAJQABAOgJAHQgGAEgHAAIgJgCgAADACQgCACgBADQAAADACACQAAABABAAQAAABABAAQAAAAABABQAAAAABAAQADAAACgCQADgBAAgDQAAgDgBgCIgFgDIgFABgAgLgRQgDABAAADQgBADACACQACADACAAQAEABACgCQACgCAAgDQABgDgCgCQgCgCgCgBIgBAAQgBAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAABg");
	this.shape.setTransform(43.8523,15.225);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgNAtQgNgGgDgRIgBgLIgDgBQgHgDgCgGQgCgGACgGIAHgQQADgGAHgCQAGgDAFACIAEACIAJgHQAOgJANAGQANAFAEASQADARgJARQgIATgPAKQgJAFgHAAQgGAAgFgCgAgHAFQgDACgCADQgBADABADQACAEADABQADABADAAQADgCABgDQACgDgBgEQgCgDgCgCIgDAAIgEAAgAAFgXQgDABgCADQAAAEAAADQACADADABQAEACADgBIAEgFQABgDgBgEQgBgDgDgBIgDgBIgEABg");
	this.shape_1.setTransform(47.8,64.7,1,1,0,0,0,0.4,-0.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgBAiQgNgEgKgNQgKgOgBgNQAAgOAJgHQAJgGANAEIAIAEIACgCQAEgEAGABQAFACADAEIAJALQADAEgBAFQAAAGgFACIgCACIABAJQABAOgJAHQgGAEgHAAIgJgCgAADACQgCACgBADQAAADACACQAAABABAAQAAABABAAQAAAAABABQAAAAABAAQADAAACgCQADgBAAgDQAAgDgBgCIgFgDIgFABgAgLgRQgDABAAADQgBADACACQACADACAAQAEABACgCQACgCAAgDQABgDgCgCQAAAAgBgBQAAAAgBgBQAAAAgBAAQAAgBgBAAIgBAAQgBAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAABg");
	this.shape_2.setTransform(28.1023,64.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgnAwQgOgLABgVQABgUAPgUQAOgTAVgHQATgGANAKQAOAKgBAVQAAAHgCAHIADABQAHAFABAIQAAAIgEAHIgMAQQgGAHgIABQgIABgHgFIgCgCIgMAFQgIACgGAAQgKAAgJgFgAgTAMQgCAEAAAEQABAEADACQADADAFgBQAEAAACgEQADgDAAgEQgCgEgCgDQgEgCgEAAQgFABgCADgAAEgSQgDAEAAAEQABAFAEACQADACAEgBQAEAAADgDQADgEgBgEQgBgEgDgCQgDgDgFAAQgEABgCADg");
	this.shape_3.setTransform(12.8,59.3,1,1,0,0,0,-0.3,0.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AAGAsQgGgCgDgFIgCgDQgFABgGgBQgSgBgHgMQgIgMAIgPQAHgQARgLQARgLARABQARABAIAMQAHAMgHARIgFAIIACADQAEAGgCAGQgCAHgGAEIgOAJQgEACgFAAIgEAAgAgPAAQgCACgBADQgCAEADADQACADADABQAEAAACgCQADgBABgEQABgDgCgDQgCgDgDAAIgCgBIgFABgAAMgQQgDACgBADQgBAEACADQACADADABQAEAAADgCQADgBABgEQAAgDgCgDQgCgDgCgBIgCgBIgFACg");
	this.shape_4.setTransform(40.4,51.2933);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgBAiQgNgEgKgNQgKgOgBgNQAAgOAJgHQAJgGANAEIAIAEIACgCQAEgEAGABQAFACADAEIAJALQADAEgBAFQAAAGgFACIgCACIABAJQABAOgJAHQgGAEgHAAIgJgCgAADACQgCACgBADQAAADACACQAAABABAAQAAABABAAQAAAAABABQAAAAABAAQADAAACgCQADgBAAgDQAAgDgBgCIgFgDIgFABgAgLgRQgDABAAADQgBADACACQACADACAAQAEABACgCQACgCAAgDQABgDgCgCQAAAAgBgBQAAAAgBgBQAAAAgBAAQAAgBgBAAIgBAAQgBAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAABg");
	this.shape_5.setTransform(12.6023,12.225);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AAGAsQgGgCgDgFIgCgDQgFABgGgBQgSgBgHgMQgIgMAHgPQAIgQARgLQARgLARABQARABAIAMQAHAMgHARIgFAIIACADQAEAGgCAGQgCAHgGAEIgOAJQgEACgFAAIgEAAgAgPAAQgCACgBADQgCAEADADQACADADABQAEAAADgCQACgBABgEQABgDgCgDQgCgDgDAAIgCgBIgFABgAAMgQQgDACgBADQgBAEACADQACADADABQAEAAADgCQADgBABgEQAAgDgCgDQgCgDgCgBIgCgBIgFACg");
	this.shape_6.setTransform(15.65,27.2933);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgBAiQgNgEgKgNQgKgOgBgNQAAgOAJgHQAJgGANAEIAIAEIACgCQAEgEAGABQAFACADAEIAJALQADAEgBAFQAAAGgFACIgCACIABAJQABAOgJAHQgGAEgHAAIgJgCgAADACQgCACgBADQAAADACACQAAABABAAQAAABABAAQAAAAABABQAAAAABAAQADAAACgCQADgBAAgDQAAgDgBgCIgFgDIgFABgAgLgRQgDABAAADQgBADACACQACADACAAQAEABACgCQACgCAAgDQABgDgCgCQAAAAgBgBQAAAAgBgBQAAAAgBAAQAAgBgBAAIgBAAQgBAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAABg");
	this.shape_7.setTransform(31.6023,31.725);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgKA7IgXgHQgKgEgEgJQgEgJAEgJIABgDQgGgGgEgHQgOgSAGgTQAHgTAYgHQAYgGAaAKQAbAKAOAUQAOAUgHASQgHATgYAGIgPACIgBAFQgEAIgIAFQgEACgEAAIgIgCgAAPgHQgFADgCAEQgBAEACAFQADAEAEACQAFACAFgCQAEgCABgFQACgFgCgEQgCgEgFgCIgFAAIgEAAgAgagVQgFABgCAGQgBAEACAEQACAFAFABQAEABAFgBQAEgCACgEQABgFgBgFQgDgEgEgCIgFAAIgEABg");
	this.shape_8.setTransform(23.35,43.3,1,1,0,0,0,-0.4,-0.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AAGAyIgTgBQgJgBgGgGQgFgGABgIIAAgEIgMgHQgPgNABgQQABgRATgMQARgKAYACQAYABARAOQAQANgBARQgCAQgRALQgHADgGACIAAAEQgBAJgFAFQgGAEgHAAIgCAAgAANgKQgEADAAAFQAAADADADQADADADABQAFAAADgDQADgDABgCQAAgFgDgDQgDgEgEAAQgEAAgDACgAgZgMQgDADAAAEQgBAEADACQADAEAEAAQAEAAAEgCIADgGQAAgFgCgDQgDgEgFAAQgEAAgDADg");
	this.shape_9.setTransform(46.85,33.05,1,1,0,0,0,-0.3,-0.4);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgdA6IgUgOQgHgGgCgJQgCgJAFgIIADgEIgHgNQgIgXALgRQAMgQAYAAQAYAAAYARQAXAQAJAXQAIAWgMARQgLAQgZAAQgHAAgIgCIgCAEQgFAIgJACIgEAAQgIAAgGgEgAANABQgFAAgDAEQgCAEAAAFQABAFAFADQAEADAFgBQAEgBADgEQADgEgBgEQgBgFgDgDQgEgDgDAAIgDABgAgXgYQgFAAgDAFQgDAEABAFQACAFAEACQAEADAFAAQAEgCADgEQADgEgBgFQgBgEgEgDQgDgDgDAAIgDABg");
	this.shape_10.setTransform(29.55,11.9,1,1,0,0,0,-0.6,-0.3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FA6190").s().p("ABHFRIgjA8IgxhJIglBEIhTg3IgTA5IhKhaIgYA6IgfgmIgLmlQAPgFAOgPQATgUgCglQADgOgGgWQgFgXgNgZQgOgZgTgPIgIgGIB8hUQB3gTBlACIAeABQATAAAXAIQAHADALAJQBlgFAyHFQAZDjAHBNIg/g2IgKA8IgSg3IggBGIgqgyIgjBEg");
	this.shape_11.setTransform(30.85,40.6445);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate183, new cjs.Rectangle(0,0,61.7,81.3), null);


(lib.ppirate182 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9933").s().p("AgsAsQgUgVgBgcQABgdAUgVQAGgGAHgEQgMARAAAVQAAAdAVAVQAVAVAcAAQAVAAASgLIgKALQgVAWgeAAQgbAAgWgWg");
	this.shape.setTransform(45.8,29.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("Ag3A3QgXgWAAghQAAggAXgXQAXgWAggBQAhABAXAWQAXAXAAAgQAAAhgXAWQgXAYghAAQggAAgXgYg");
	this.shape_1.setTransform(45.825,29.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333366").s().p("Aj7FbIgbnFQAPgFAOgPQATgUgCglQACgNgFgXQgGgXgNgZQgNgZgTgPIgIgGIB8hTQB3gTBlABIAdACQAUgBAWAJQAIADALAIQBcAGAZE/QAaE9AMBCQiQBkiXAAQh7AAiAhEg");
	this.shape_2.setTransform(45.075,41.4534);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF8791").s().p("AgrD5IAAl6IBXAAIAAF6gAA9h8IBHgYIgZgYIBMhMIENEKIhLBNIjhjfIB0FNIhSAdgAkKDNIBpkpIjXDUIhLhNIENkLIBLBNIgEAFIA1ASIh9Fmg");
	this.shape_3.setTransform(48.65,91.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF8791").s().p("AiVgGIAahNIERBaIgaBNg");
	this.shape_4.setTransform(83.025,77.825);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF8791").s().p("AiVAHIERhaIAaBNIkRBag");
	this.shape_5.setTransform(14.975,80.325);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D14D62").s().p("AATiSIBIgNIBnFTIi+AZgAjXC0IBmlTIBJANIAPFfgAD0CoIg/inQg9ikgBgBQgEgBAdgOQAfgOgBgBIDIDtQgBgBhAA/Qg/A/gCAAIAAAAgAjwCiIiHhkQgBAABrhsQBshtgCgBIAcAOQgDAFgyCTQgyCZgCAAIAAgBgAmygoIgLgvIBtgoQBugoADAFQACABhmBTQhgBOgDAFIgMgtgAGZgHIi5jFIDeBpQgBABgRAtQgRAvgCAAIAAgBgAG+hjIAAAAIAAAAIAAAAg");
	this.shape_6.setTransform(48.4227,94.55);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F2B05C").s().p("AhZA4QgmgpABg6QAAgVAEgTQBpgQBaACIAeABIAQABQAJAYgBAcQAAA6glApQglAqg1AAQg0AAglgqg");
	this.shape_7.setTransform(42.7,9.8184);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate182, new cjs.Rectangle(0,0,98,116.6), null);


(lib.ppirate181 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AgJBpQhTgLgXgsQgXgsAAg6QAAgVAEgUQBpgPBbACIAdABIAQABIAbBSQASA4goApQgeAgg6AAQgQAAgRgCg");
	this.shape.setTransform(28.2844,10.7274);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AkPBHIAMgrQgKgDgKgJQgMgMAAgRIAAgBIgBgjIJFgVIACASQACAHAAAHQAAASgNAMQgHAHgIADIASAlIg+AAIALgnQgHgDgEgFQgNgMAAgSIAAgEIgpADIABAJQAAARgMANQgGAFgIADIAVApIg/AAIAMgoQgJgDgHgGQgNgNAAgRIABgFIgpADIAAACQAAARgMANQgHAFgIADIAZAwIg+AAIANguQgLgCgKgIQgLgMgBgQIgpADIABAHQAAASgMALQgHAGgHADIAYAuIg/AAIAMgrQgKgDgKgJQgMgLAAgSIAAgDIgpACIABAGQAAARgMAMQgHAGgHADIAXAug");
	this.shape_1.setTransform(31.9,87.4375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AkiEqID5gKIAApjIBFAAIAlJjIDfgNIADAcIpFAVg");
	this.shape_2.setTransform(31.6625,49.9875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#048A8E").s().p("AkVFnIAAAAIgJnBQAPgFAOgPQATgUgCglQADgNgGgXQgFgXgNgZQgOgZgTgPIgIgGIB8hTQB3gTBlABIAeACQATgBAXAJQAHADALAIQBlgEAiEYQAhEWACC5IgBAAIACAOIjfANIgmpjIhFAAIAAJjIj5AKg");
	this.shape_3.setTransform(30.25,39.8695);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate181, new cjs.Rectangle(0,0,61.2,94.6), null);


(lib.ppirate180 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00B5FA").s().p("AksheQAPgFAOgPQASgTAAgiQASAmAYAAQAygBAOAGQATAIgKA2QgMA1AyAQQAvAQAhANIAHEtQhSA+jAADgAAUFJIgJkcQAogZApgdQAsgfgcgwQgagxAQgMQAMgKAwgOQAjgLgEheQgBgWgDgXQA0BnAgEfQAZDoAHBMQglAGgkAAQhpAAhng0gAAxmRIAJAAIACAAIA3ARIADADIAGAAQAJABAJAFIALAIQAHAlABAlQAFBegkALQgwAOgLAKQgRAMAbAxQAbAwgrAfQgnAcgaAVgAhSgOQgzgRAMg2QALg2gTgHQgPgGgxAAQglABgYhbQgLgrgGgtIBVg3IADgBQAEAMBZC8QA4B5AVBOQgegNgngOg");
	this.shape.setTransform(31.65,40.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7F431").s().p("AkYGCQDAgDBRg+IgHktQgggNgvgPQgygRALg1QALg2gTgIQgOgGgyABQgYAAgTgmIAAgEQACgOgFgWQgGgXgNgZIgJgPQgKgPgNgKIgIgGIB8hUIAGAAIhVA3QAGAtALArQAXBbAlgBQAyAAAOAGQAUAHgLA2QgMA2AyARQAoAOAdAOQgUhPg5h5QhYi8gEgMQBxgSBiACIAVABIgyGqQAagUAogdQArgfgbgwQgbgxARgMQALgKAwgOQAkgLgFheQgCglgGglQARAOAPAeQADAXABAWQAEBegkALQgvAOgMAKQgQAMAaAxQAbAwgrAfQgpAdgoAZIAJEcQCKBGCPgYQADAwgEgQIgGgfIADAiIpHAZgABCmhQATAAAVAIQAHADAJAGg");
	this.shape_1.setTransform(30.9567,41.9192);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate180, new cjs.Rectangle(0,0,61.9,83.9), null);


(lib.ppirate179 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AkSFzIAAgBIgDAAIgEhkQC9AOCzgOQBqgIBngSIAHBBIABAPIACATIgBAAIgMABQhfARhgAJQhiAJhgAAQhbAAhbgIgAkZD1IgChjIACgBQC0ANCrgMQBsgIBpgRIAKBiQhoAThoAIQhYAIhZAAQhfAAhegJgAkZB4IgDABIgDhkIAGgBQCrANCjgLQBtgHBqgPIAMBcIAAAEQhrAThqAIQhOAGhQAAQhfAAhfgJgAkZgEIgHABIgChDQAPgFAPgPQAFgFADgHQCTAJCOgIQBqgGBpgPQAJAsAIA1QhsAShrAHQhGAEhIAAQhfAAhegIgAj0h+QACgJgBgMQACgNgGgXQgEgVgMgXQCQAJCLgHQBkgFBigNQANApAMA3QhpARhpAGQg9AEg9AAQhOAAhNgGgAkYj+QgIgJgKgIIgHgGIB8hTQB3gTBlABIAdACQAUgBAWAJQAIADALAIQAtgCAkBcQhhAOhhAFQg1ADg2AAQhfAAhegJg");
	this.shape.setTransform(30.6,37.8574);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3333").s().p("AkaFJIgBgZQC8AQC8gRQBggJBggRIAMgBIAAAZIgJABQhfAQhhAIQhkAJhnAAQhWAAhZgGgAkhDLIAAgZQC2ARC3gQQBogIBpgTIADAZQhoAShpAIQhbAHheAAQhaAAhdgHgAkhBOIgDABIgBgZIAEgBQCuAQCugNQBqgIBqgTIADAZQhoARhsAIQhSAGhUAAQhcAAhdgHgAkhguIgHABIAAgZIAHgBQCmAPClgLQBrgHBrgSIAEAZQhrAQhsAHQhKAFhMAAQhbAAhdgHgAkEipQAGgKACgOQCLAKCKgIQBogGBpgRIAGAZQhpAPhrAGQhCAEhEAAQhMAAhOgFgAkPkmIgDgEQgGgNgIgKQCUANCUgHQBggFBhgOIAIAYQhhANhlAFQg5ADg8AAQhSAAhTgFg");
	this.shape_1.setTransform(31.45,44.5839);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate179, new cjs.Rectangle(0,0,61.2,78.1), null);


(lib.ppirate178 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("AldF1IgEhKQGCB/EvjaIASBNQitCMjkAAQiMAAiig0gAldDDIADhFIABgLIABgXIAAgEIAFhmIAFhmQAPgFAOgPQEZAzDfh+QAUA1ASA1IAlBqQAUA8ARA7Qi1B5jRAAQiBAAiNgugAkNjdQgIgfgggiQgOgQgTgPIgIgGIB8hUQB3gTBlACIAdABQATAAAXAIQAWAJAiArQAUAZAPAcQieBbjGAAQgiAAgjgCg");
	this.shape.setTransform(35.4,42.5258);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E3E9FF").s().p("AlYEaIAEhoQFwB4EkjDIAZBYQjACJjfAAQiEAAiOgugAkoiZQATgUASglQACgOgDgOQDvASC6hrQAMATAHAVIAYA7QifBZi7AAQhNAAhRgOg");
	this.shape_1.setTransform(34.5,44.2492);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate178, new cjs.Rectangle(0,0,70.8,85.1), null);


(lib.ppirate177 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#4458B8").s().p("AldF1IgEhKQGCB/EvjaIASBNQitCMjkAAQiMAAiig0gAldDDIAEhcIABAAQFhBVEJi7QAUA8ARA7Qi1B5jRAAQiBAAiNgugAlTgOIAFhmQAPgFAOgPQEZAzDfh+QAUA1ASA1QitBwjSAAQhdAAhkgVgAkNjdQgIgfgggiQgOgQgTgPIgIgGIB8hUQB3gTBlACIAdABQATAAAXAIQAWAJAiArQAUAZAPAcQieBbjGAAQgiAAgjgCg");
	this.shape.setTransform(35.4,42.5258);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E3E9FF").s().p("AlYEaIAEhoQFwB4EkjDIAZBYQjACJjfAAQiEAAiOgugAlPBWIgBAAIAGh1QFHBHD5iiIAlBrQi3B/jfABQhmAAhugbgAkoiZQATgUASglQACgOgDgOQDvASC6hrQAMATAHAVIAYA7QifBZi7AAQhNAAhRgOg");
	this.shape_1.setTransform(34.5,44.2492);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate177, new cjs.Rectangle(0,0,70.8,85.1), null);


(lib.ppirate176 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E88B00").s().p("AgrDRIgEgqIALhhIA7gjIABAAIgCgCQgHgIgGgIIgCgDIgHgMQgLgTg0gYQhFgggogfQgzgoAAgRQAAgGAEgCIAEgDIAGgFIAMAMQAjAgA3AiIBGAiQBGAkgEAdQgEAbARgBQAQgBARgDQAQgEAcgBIgJAQIgGAIQABAFAAAGIAAABIAAAEIABgCIAWAAQAOAPASAQQASAQgCAPQgCAOAyAiQhAgjghghIgagGIgDgHIgCADQgHAIgQAAQgUAAgEgNIgKgdIgBgDIgEgFIgCAMIgCANQgQgKgYAuQgZAugFA7QgCAcgBAAQgBAAABgegAAvgdQgCgCAGg8QAIgFAPgUQAfgpAThGIACgEIAAgBQATgHAMABQgGAXgJAXQgRAsgaBnQgPA3gOAAQgMAAgLgng");
	this.shape.setTransform(22.425,23.932);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AhxD+QgQgKgEgKQgFgLAQAEQAcAHACgoQACgbgKg3QgHgkAkgbIAHgEIgLBhIAFApQgDA9AGg7QAEg7AZguQAZguAPALIgHAxQgRBkgXArQgPAcgXAAQgOAAgQgLgABoBsQgXgZgIgSIAbAGQAhAhA/AjQgygiACgOQADgOgTgQQgSgRgNgPIAPAAQAlAGAMAoQALAlA+AwQhegJgogrgAABgaQAEgchGglIhGgiQg2gigkggIgMgLIAcgTIAfgVQAWAQAoAaICEBVQACACAFgDQgGA8ACABQAaBXAahmQAahnARgsQAJgYAHgXQALACAGAKQgKAQABAbQACA2gTBEQgMAugSAiQgcABgQADQgQADgRABIgBAAQgPAAADgbg");
	this.shape_1.setTransform(25.2,26.4833);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate176, new cjs.Rectangle(0,0,49,53), null);


(lib.ppirate175 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#6633CC").s().p("AkXETIAAgZQEfAmEhg6IACAZQimAkivAAQh0AAh5gQgAkaCWIgBgZQEfAiEXg1IADAZQi1Aci4AAQhlAAhmgJgAkeAZIAAgZQEeAaEMgsIADAYQiyAcixAAQhlAAhlgJgAj7hkQAGgLADgOQDzAZD1gqIAFAZQihAbidAAQhdAAhbgKgAkSj5QgKgNgMgKIgCgBQD1AsD+g9IALAYQiLAniKAAQhpAAhogWg");
	this.shape.setTransform(30.45,37.959);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AkdEUIgBgZQEfAmEgg6IAFAAIACAYIgEAAQimAkiwAAQhzAAh4gPgAkgCXIgBgZQEfAhEWg1IAEAAIADAZIgFAAQi0Aci4AAQhkAAhmgIgAkjAaIgBgZQEeAZEKgrIAGAAIADAYIgFAAQiyAciwAAQhlAAhkgJgAkDhjIgkABIAAgRQAIgDAIgGIAdgBQD1AaD0gqIAIAAIAFAYIgIAAQiiAbicAAQhdAAhcgJgAkAjzIgKgXQDjAhDpg5IASAAIAHAYIgOABQiLAmiLAAQhbAAhcgQg");
	this.shape_1.setTransform(31.175,42.4432);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0066").s().p("AkWFsIgCg2QEvAnESg8IAEAAIAGA3QiqAvimAAQh+AAh7gbgAkZEdIAAgVQEvAoETg8IACAUIgFAAQivAjiuAAQhxAAhxgOgAkaDvIgBg3QEfAYEXgrIAFAAIAGA2QiuAjitAAQhzAAhygPgAkcCgIAAgVQEgAYEXgrIACAUIgEAAQisAgiuAAQhtAAhugMgAkdByIgBg3QEVAZEWgsIAFAAIAFAoIACAPQirAgiuAAQhuAAhvgNgAkfAiIgBgUQEXAZEWgrIACATIgGAAQipAdixAAQhmAAhogKgAkggKIgCg2IAkgCQD3AaEAgrIAIAAIAIA2QiqAdixAAQhmAAhogKgAj1hbIgdABQAHgFAGgHIAHgJQD3AaEAgrIADAUIgIAAQiZAaiXAAQhcAAhdgJgAj1iIQACgLgBgMQACgNgFgXIgEgPQDnArDmhBIAOAAQAKAjAKAsQiZAaiXAAQhcAAhdgJgAkFjpIgFgKIgKgRQDzAzDzhEIAHAUIgSABQiUAjiQAAQhUAAhUgMgAkskcIgGgFIB8hTQB3gTBlABIAdACQAUgBAWAJQAIADALAIQAngCAgBGQiUAjiPAAQhpAAhngSg");
	this.shape_2.setTransform(30.675,39.0746);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate175, new cjs.Rectangle(0,0,61.4,78.2), null);


(lib.ppirate174 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6600").s().p("AhSBDQglgXgFgaQgQgqAEgsICdgVQAvABAiAZQAkAbAAAkQAAAmgkAaQgkAag3AAQg4AAglgXg");
	this.shape.setTransform(47.1756,9.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AkgFTIgBgrQEtAXERg+IAFAtQioAyjGAAQhmAAhugNgAjqkwIAsgdQB2gTBlABIAeACQATgBAXAJQAGACAHAGIg5Jkg");
	this.shape_1.setTransform(50.525,35.3776);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6600").s().p("AkVFWIgKmWQAPgFAOgPQATgUgCglQACgOgFgWQgGgXgNgZQgNgZgTgPIgIgGIBRg2IEiJGIA6pkIAFAEQBlgFAyHFIAMByIADAYQkSA/ktgXIACAqQFDAnD+hLIADAYQipAzjIAAQhmAAhugOg");
	this.shape_2.setTransform(49.3875,37.5034);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6600").s().p("AA8jIIBYGSIglAFIgEABgAiHDLIBTmNIg7GRIgYgEgAl1B6IgEgCIDhlGIjCFYIgbgQgACijMIDYFIIgWAMg");
	this.shape_3.setTransform(52.9,91.2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AhxELIA6mRIhSGOIgNgCIgXgEQhfgThQgpIDClYIjhFHIgFgDIgUgMQhfg+gehOIF8krIAiAfIAHgOIBEAaIBMACIACAMIA6gWIADAFIArgoIGEExIgMAXIgIANQgeAtg2AnQgSAOgWAMIgKAHIjYlIIDBFUIgGADIgYALQhRAlhgAPIhYmSIAvGXIgmAEQggACgiAAQg7AAg3gHg");
	this.shape_4.setTransform(53.125,85.125);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF6600").s().p("AhxELIgYgDIgNgCIgXgEQhfgThQgpIgcgPIgDgCIgFgDIgUgMQhfg+gehOIF8krIAiAfIAHgOIBEAaIBMACIACAMIA6gWIADAFIArgoIGEExIgMAXIgIANQgeAtg2AnQgSAOgWAMIgKAHIgXAMIgGADIgYALQhRAlhgAPIglAFIgEAAIgmAEQggACgiAAQg7AAg3gHg");
	this.shape_5.setTransform(52.975,88.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate174, new cjs.Rectangle(0,0,106.1,115.5), null);


(lib.ppirate173 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFCC33").s().p("AiMDNIACg9IACgNQBRAnBsAFIgBAEIgOBCQhtgGhFgigAhGiXQAUgvAeguQA7BVBmBCIgEAHQgPAZgOAkQh0g3g+hHg");
	this.shape.setTransform(14.1,42.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333366").s().p("AgQEqQhtgGhRgmQAEgkAIgrQAIgsANg0IAJglQAKgkAOgjQA+BGB0A3QgLAegLAlQgKAcgGAhIgFATIgMA6gAhah5QAcgsAlgqIADgDQAgglAlgeIAfgYICBCUIguA3IgPATQgWAbgTAdQgSAZgQAbQhlhBg8hVg");
	this.shape_1.setTransform(21.1,30.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate173, new cjs.Rectangle(0,0,41.9,66.9), null);


(lib.ppirate172 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#AFCEEB").s().p("Ai8ErQgcgMAKgxIABgNQAFgjAIgrQAIgsANg0IAJglQAJgjAPgkQAUgvAdgtQAdgtAlgpIADgDQAgglAlgeIAfgYICBCUIguA3IgPATQgWAbgTAdQgSAagQAZIgEAHQgPAZgOAkQgLAdgMAlQgJAdgIAhIgDATQg1B1gXgDIgNABQg0AAgsgfg");
	this.shape.setTransform(20.953,32.9513);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate172, new cjs.Rectangle(0,0,41.9,65.9), null);


(lib.ppirate171 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhpgPQgEg5A2gkQA8BUBlBBIgFAYQgEASgXAaQh1g3g+hFg");
	this.shape.setTransform(10.6361,34.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AicAsQAZg4AUgVQAUgVAHgLIAzhOQB9hrBCB2QgGAhgKBwIgvA2IgPATQgWAcgTAcQgSAagQAbQhkhCg9hVg");
	this.shape_1.setTransform(20.75,19.5058);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate171, new cjs.Rectangle(0,0,36.5,45.8), null);


(lib.ppirate170 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#4458B8").s().p("AiyEeIACg9IACgNQBSAnBrAFIABgEIgCALIgNA/QhtgGhGgigAihCGQAHgsANg0QBMA6BxAZQgJAdgIAhQhugHhSgqgAhrhGQATgvAegtQA8BUBlBCIgDAHQgPAYgOAkQh0g3g+hGgAA5iiQgfgsgTgqIADgDQAhglAlgeIAJgHQAJAvAUAwQAYA3AlA3QgWAbgUAdQgugygigwg");
	this.shape.setTransform(17.85,34.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E3E9FF").s().p("AjOEAQAEgkAIgrQBSArBwAGIgFATIgKAwIgBACIAAAFQhtgGhRgmgAitBRIAJglQAKgkAOgjQA+BGB0A3QgLAegLAlQhygahLg6gAhah3QAcgsAlgqQAUArAeArQAhAwAvAyQgSAZgQAbQhlhBg8hVgABWi7QgUgwgKguIAWgSICBCUIguA3IgPATQgkg3gYg3g");
	this.shape_1.setTransform(21.1,29.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate170, new cjs.Rectangle(0,0,41.9,66.9), null);


(lib.ppirate169 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0066").s().p("ABPC7Ijbh4QAKgJAJgKQAUgWgMgQQgNgQgBgvQgCgvAbgkQAbgkBCgLQBAgMAOAUQBUAcgNBtQgNBsgmBeQgFAWgCADg");
	this.shape.setTransform(14.1371,18.8785);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate169, new cjs.Rectangle(0,0,28.3,37.8), null);


(lib.ppirate168 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AAaBRQhRhKglgyQglgyAEgfQACgPAIgGICnAoQBQAdgGByQgEA5gUAzQgjgcgpglg");
	this.shape.setTransform(12.6548,14.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate168, new cjs.Rectangle(0,0,25.3,29.3), null);


(lib.ppirate167 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/FDQghgMgLgXQgMgYgBgkQgBgkAagyQADhIAghgQAghiBWjJQgNCfBMhIQhzEUgLA/QgOA+AHAJIA8A+QAEAIgHAJQgJAIgSgFQgSgFgFgIQgCAPgLAnQgJAfgWAAQgGAAgIgDg");
	this.shape.setTransform(12.096,32.5559);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate167, new cjs.Rectangle(0,0,24.2,65.1), null);


(lib.ppirate166 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFCC33").s().p("AhpgQQAUgvAdgtQA9BVBlBBIgDAGQgQAZgOAkQh0g3g+hGg");
	this.shape.setTransform(10.6,28.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AiVAOQAdgrAlgpIAEgDQAhglAkgfIAegXICBCUIguA2IgPASQgWAcgTAcQgSAbgQAaQhkhCg+hVg");
	this.shape_1.setTransform(19.9,16.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate166, new cjs.Rectangle(0,0,34.9,39.8), null);


(lib.ppirate165 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AiTHBQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQAuirBBiLQB6lvArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIh+DlIAJARQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgVBMIgEABQgGAAgFgGg");
	this.shape.setTransform(25.4378,45.4737);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate165, new cjs.Rectangle(0,0,50.9,91), null);


(lib.ppirate164 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AA1C0QgIgIgFgNQgEgNABgKQAAgFACgDIgKgdQghAJgggMIgOAcIABAIQABAKgGAMQgGANgJAHQgIAGgGgDQgGgCAAgLQgBgLAHgMQAFgNAJgGIAGgEIAOgcQgfgRgOggIgdAKIgEAHQgIAHgNAFQgNAFgKgCQgLgBgCgGQgDgGAIgIQAIgIANgFQANgEAKABIAIACIAcgKQgKghAMghIgagMQgDABgFAAQgKAAgNgGQgMgFgHgJQgHgJADgGQADgGALABQALgBAMAGQAMAGAHAJIAEAHIAbAMQAQggAigOIgKgaIgHgFQgHgIgFgNQgFgNACgKQABgLAGgDQAGgCAIAIQAIAHAFANQAEANgBALIgCAHIAKAbQAggJAhANIANgaQgBgDAAgFQAAgKAGgNQAFgMAJgHQAJgHAFADQAGACAAAMQABALgGAMQgGAMgJAHIgGAEIgNAaQAfARAOAhIAcgKIAEgGQAIgIANgFQANgEAKABQALABADAHQACAGgIAHQgIAIgNAFQgNAEgKgBIgIgCIgcAKQAKAhgNAhIAbANQADgCAFAAQAKAAANAGQAMAGAHAIQAHAIgDAHQgDAGgLAAQgKAAgNgGQgMgFgHgJIgEgHIgcgNQgRAegfAOIAKAdIAGAFQAIAHAFANQAEANgBALQgBALgHACIgDABQgFAAgFgGgAgcBNQAZAJAZgHIgRgwIgLAAgAASAaIARAwQAXgKANgXIgtgVQgEAEgEACgAhLAiQALAZAXAMIAWgtQgFgEgDgFgAAhgDQAAAFgBAFIAuAWQAJgZgGgZgAhPAVIAvgRQgBgFABgGIgtgWQgKAaAIAYgAAVgaQAFAEADAFIAvgRQgKgYgYgOgAhHgpIAsAVQAFgGAGgDIgRgvQgaALgMAYgAAIghIAVgtQgZgKgYAHIARAvIADAAIAIABg");
	this.shape.setTransform(32.6902,49.3598);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AkeAYIgDhrQEkCLEeiPIABBiQiXBNiWAAQiKAAiJhAg");
	this.shape_1.setTransform(31.7625,84.5297);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC33").s().p("AkTFbIgEgDIgFnDQAOgGANgNQASgUgBglQACgOgGgWIgFgSQgFgPgIgPQgNgZgUgPIgHgGIB8hUQB2gTBlACIAeABQATAAAXAIQAIADAKAJQBlgFAyHFQARCUAECLQiRBJiTAAQiNAAiRhEg");
	this.shape_2.setTransform(30.3125,41.5218);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate164, new cjs.Rectangle(0,0,60.8,93.3), null);


(lib.ppirate163 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhRB3QgHgGgBgKIAAgBIgBAAQgKABgHgGQgGgGgBgKQgBgJAHgIQAGgHAKgBQAJAAAHAGIACAEIAbgeIgEgFQgGgLADgNIgrgEIAAAEQgBAKgIAGQgHAGgKgBQgJgBgGgIQgGgHABgKQABgIAHgGIABAAIAAgCQgGgHAAgJQABgJAHgGQAIgGAKAAQAJACAGAGQAGAIgBAKIAAAEIAzAFQAJgOARgJQAWgNAXACIAbgeIgEgDQgHgGgBgJQAAgLAGgGQAGgIAKAAQAKgBAGAGQAIAHAAAJIAAABIABAAQAKgBAHAHQAHAGABAKQABAJgHAHQgGAIgKAAQgKABgHgHIgCgCIgVAXQAFAEADAFQAGAMgEAOIAkADIAAgFQABgJAHgGQAHgGAJABQAKABAHAIQAFAHAAAJQgBAIgHAGIgBABIAAABQAGAHgBAKQgBAJgHAGQgHAGgKAAQgKgBgFgIQgHgIABgJIABgEIgsgEIACACQAEAIgCAJQgDAJgHAEIgUALQgIAFgJgDQgIgCgDgIIgCgEQgIABgHgBIgGgBIgdAiIADACQAHAHABAKQABAJgGAHQgHAHgKAAIgDAAQgHAAgGgFgAgQAFQgEADgCAEQgBAFACADQACAEAFACQAFAAAEgCQAEgCABgEQAAgFgBgEQgCgEgFgBIgDAAIgFABgAATgOQgEACgBAEQgBAFACADQACAEAEACQAGAAADgCQAFgCAAgDQACgEgBgEIgCgBQAAgBgBAAQAAgBAAAAQgBgBAAAAQgBgBAAAAIgDgBIgEgBQgCAAgDACg");
	this.shape.setTransform(42.7954,16.3802);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_1.setTransform(8.9,43.75,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_2.setTransform(9.1,38.8,1,1,0,0,0,-0.1,0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_3.setTransform(9.05,33.95,1,1,0,0,0,-0.1,0.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#781E1D").s().p("Ag6ltIAYgDIBdLdIgYAEg");
	this.shape_4.setTransform(6.125,39.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3300").s().p("AAHBRQjbBmjihlIgejlQDTBnDrhnQCohaEdCKIgyAHIhfAPIC3BhIi0ACICJCiQj4ieirA3g");
	this.shape_5.setTransform(46.85,38.15,1,1,0,0,0,0,19.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate163, new cjs.Rectangle(0,0,93.8,76.4), null);


(lib.ppirate162 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#DB2C00").s().p("AgFAGQAAgFgFgBQgFgDAFgDQADgDAFAAQgFADAFACQAEADAAAEQABAFAFgCIAFgCQAAABAAAAQgBABAAAAQgBAAAAABQgBAAgBAAQgEAAgFACIgCABQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBgBAAgBg");
	this.shape.setTransform(25.5184,86.6036);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3300").s().p("AgFAHQAAgFgFgCQgFgDAFgDQAFgDAGAAQAHAAADAFQADAEAAADQgBAEgEAAQgEAAgFADIgCAAQgBAAAAAAQgBAAAAgBQAAAAgBgBQAAAAAAgBg");
	this.shape_1.setTransform(25.5434,86.5786);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DB2C00").s().p("AgPAHIAKgHQAMgKAIADIABAEIgdAMg");
	this.shape_2.setTransform(27.475,85.6796);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF3300").s().p("AgQAOIANgeQAQADAEAPQgIgDgMAJIgKAJg");
	this.shape_3.setTransform(27.275,84.725);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#DB2C00").s().p("AgNgKIABgCIAMAGQAOAJAAAIIgDACg");
	this.shape_4.setTransform(27.075,87.575);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3300").s().p("AgFgDIgMgGIACgDIAgABQAFAPgNAKQAAgJgOgIg");
	this.shape_5.setTransform(27.5464,87.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF3300").s().p("AgIgNIAcAWIgBAFIgPgEQgRgDgGAHQgEgQAPgLg");
	this.shape_6.setTransform(23.4579,85.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#DB2C00").s().p("AgSABQAFgGASADIAOACIgBADIgjABIgBgDg");
	this.shape_7.setTransform(23.425,86.63);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF3300").s().p("AgRgBIAggRIADADIgJAMQgJAOADAIQgQgDgEgRg");
	this.shape_8.setTransform(23.6,88.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DB2C00").s().p("AgHARQgEgIALgOIAHgMIACACIgMAhIgEgBg");
	this.shape_9.setTransform(24.6948,88.3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgBACIABgDIACADg");
	this.shape_10.setTransform(25.45,86.55,1,1,0,0,0,-3,1.2);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#DB2C00").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape_11.setTransform(20.7922,87.3757);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F5BA6E").s().p("AAPGqQgigGgbgJIhKtFICFgBIAZM0IA4AGQAzARgwAIQgbAEgYAAQgRAAgOgCg");
	this.shape_12.setTransform(12.0636,42.8042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate162, new cjs.Rectangle(0,0,35.7,92.1), null);


(lib.ppirate161 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#DB2C00").s().p("AgOAQQgBgMgMgGQgMgHANgIQAIgFAKgCQgKAIALAGQALAHABALQABANAOgFIANgFQgCAFgIABQgKABgNAGIgGABQgHAAgBgJg");
	this.shape.setTransform(66.9561,28.9964);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3300").s().p("AgOARQgBgNgMgFQgMgHAMgIQANgIAQAAQASAAAHAMQAHAMAAAIQgBAJgKABQgLABgMAFIgGABQgHAAgBgIg");
	this.shape_1.setTransform(67.0078,28.9464);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF3300").s().p("AgpAjIAghMQApAIAKAmQgTgIghAYIgYAVg");
	this.shape_2.setTransform(71.375,24.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#DB2C00").s().p("AgmARIAXgUQAhgYATAJIADAJIhKAfg");
	this.shape_3.setTransform(71.85,26.7291);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF3300").s().p("AgOgJQgPgJgPgGIAEgJIBSADQALAqgfAWQABgUglgXg");
	this.shape_4.setTransform(72.0306,30.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#DB2C00").s().p("AgigaIACgFQAPAGAPAJQAlAXgBAUIgHAFg");
	this.shape_5.setTransform(70.8003,31.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF3300").s().p("AgUgiIBHA6IgEAKQgRgFgSgEQgugIgOASQgKgqAmgbg");
	this.shape_6.setTransform(61.7625,25.725);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#DB2C00").s().p("AgvABQAOgQAuAIQARADASAEIgDAHIhaAEIgCgKg");
	this.shape_7.setTransform(61.7,29.0745);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF3300").s().p("AgsgFIBRgpIAIAGQgMAOgKAPQgZAnAKATQgqgHgKgtg");
	this.shape_8.setTransform(62.2,32.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DB2C00").s().p("AgTArQgKgTAagnQAJgPAMgOIAFAFIggBUIgKgCg");
	this.shape_9.setTransform(64.924,33.225);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgDAEIABgJIAGAKg");
	this.shape_10.setTransform(74.375,25.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#DB2C00").s().p("AgtDuQgUgGgQAXIAAgaIgImeIAVAAIA0GdIAEAbQgPgLgSgGgABrDaIhXmdIAagEICPGTIALAfQg/gqgYA3gAjuDxIAEgYIBRmTIAYABIg3GZIgEAYQgZgSgZALgAmmDCIAKgUIC4lwIAiAFIiXGAIgIAUQgagngrASgAEjCwIiumJIAggLIDbF3IATAgQg1gQgcAtgAoGB/IgpgYIESkzIAQAEIjzFLIgGgEgAHkBSIknlGIAYgKIFBEqIAaAYQgjgCgPAtg");
	this.shape_11.setTransform(67.25,83.75);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF3300").s().p("AALDuIgzmdQArgCAtgHIBWGdQgWAHgaAQQgJAGgMAAQgWAAgggUgAicDqIA2mYIApAAIAHGdQgdAQgYAAQgcAAgVgVgAk+DNICYmAIAoAEIhQGTQgMgBgdAHIgJABQgaAAgkgegADZDWIiPmTQAkgIAjgKICuGJQgVAlgnAAQgTAAgXgJgAnkCNIDzlLIAoAHIi3FwQgPAEgNAAQgrAAgdgwgAG2CkQglgJgFACIjcl3IApgQIEmFGQghBJghAAIgHgBgAogB/IAMgOQhagCgIgmQgIglgGgGIAEgDQDZicCChJIAkAIIkTEzIAqAZIAGADIgMAQQgCgnguAJgADwj0IAXgLIADgCIAJAFQCqBZDFCKIADACQgCACgEAiQgEAjhJAGg");
	this.shape_12.setTransform(64.5,82.7177);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#DB2C00").s().p("AgSD1QgTgGgQAWIgBgaQg+AigpgnIgDAYQgZgSgZALIAEgXQgMgBgdAHQgdAGgqgiIgIAUQgZgngrARIAKgTQg+ATgmg/IgMAQQgCgngvAJIANgOQhagCgIgmQgIglgGgGIAFgDQDYibCChKIAkAIIAQAEIAoAHIAjAEIApAEIAXABIApAAIAVgBQAsgCAsgHIAagFQAkgHAjgLIAggLIAogQIAXgKIAXgLIADgCIAJAFQCqBZDFCKIADACQgCACgEAiQgEAkhJAFIAaAYQgjgBgQAtIgageQglBRgkgJQgkgIgGABIATAgQg2gQgcAuIgOggQgfA3hHgbIALAeQg/gpgZA2IgGgdQgWAHgZAQQgaAQgygeIADAcQgOgMgSgFg");
	this.shape_13.setTransform(64.475,88.1);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AklhuQAPgFAOgPQATgUgCglQACgOgFgWQgGgXgNgZQgNgZgTgPIgIgGIB8hUQB3gTBlACIAdABQAUAAAWAIQAIADALAJQBlgFAyHFQAyHFgZiQIADAiIpHAZg");
	this.shape_14.setTransform(62.9029,41.9195);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate161, new cjs.Rectangle(0,0,129,114.3), null);


(lib.ppirate160 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AkKJnQgygHg+grQhEgvgohAQgvhLgZhVQgZhVAKhJQAJhKAQhTQAKg3AahAQgtgXgZgrQgthPAwhmQAyhnByhCQBzhCBxAJQByAJAtBPQAMAUAGAWQCggNDdCdQBVA8A2A7IAIAJQBOBZAGBUQAKCOggAsQgogojXiEQikhlgqgdQgHAlg5CSQhAClg7BJQhFBXghBJQghBJgHBSQgDAignAAIgOgBg");
	this.shape.setTransform(60.4665,61.5419);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate160, new cjs.Rectangle(0,0,121,123.1), null);


(lib.ppirate159 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AAQBtQgQgEgJgOIgEgHQgOACgOgBQgsgCgTgeQgSgfARgnQARgoAsgbQAsgbAqACQAsACATAfQATAegSAoQgFAMgJAMIAFAGQAJAPgEAQQgEARgOAJIglAXQgKAGgLAAIgKgBgAgmAAQgHAEgCAIQgDAJAFAIQAFAHAJACQAIACAIgFQAHgEADgJQABgIgEgIQgFgGgIgDIgFAAQgGAAgGADgAAegqQgIAFgCAIQgCAJAFAHQAEAIAJACQAJACAHgFQAIgFACgIQACgJgFgHQgFgIgIgCIgEAAQgHAAgFADg");
	this.shape.setTransform(65.1375,22.3546);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3300").s().p("AhOBKIAtifQBUAFAcBMQgngOg7A5QgYAWgUAZg");
	this.shape_1.setTransform(124.075,25.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DB2C00").s().p("AhKArQAUgZAYgVQA7g6AnAOQAEAIADAJIiLBRg");
	this.shape_2.setTransform(125.175,29.8139);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF3300").s().p("AgbgKQgggOgfgJIAFgTIClgOQAgBQg4A1QgEgphPgkg");
	this.shape_3.setTransform(126.0968,37.175);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#DB2C00").s().p("AhKgsIADgLQAfAJAgAOQBPAkAEApQgGAGgHAFg");
	this.shape_4.setTransform(124.175,39.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3300").s().p("AhDhZIDCB7IgFAaQgsgIgugDQh1gHgeAwQgmhlBWhOg");
	this.shape_5.setTransform(33.2571,68.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#DB2C00").s().p("Ah2AJQAdgvB2AHQAuADAsAIIgDAQIjhAkIgJgXg");
	this.shape_6.setTransform(33.6,76.2055);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#DB2C00").s().p("AghBzQggguA1hpQATgpAagmIANAKIg2DcIgJABIgQgBg");
	this.shape_7.setTransform(42.6726,84.6083);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF3300").s().p("AhqAHIC/iAIAWAOQgaAmgUApQg1BoAgAvQhsgFgmhvg");
	this.shape_8.setTransform(35.275,83.85);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF3300").s().p("AjGgQQgxjllZg9QPykaCvIhQkAiCjYC6QjWC8gnDKQgQi0gyjvg");
	this.shape_9.setTransform(59.25,40.3041);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate159, new cjs.Rectangle(0,0,135.3,96.2), null);


(lib.ppirate158 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape.setTransform(8.75,62.75,1,1,0,0,0,-0.1,0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_1.setTransform(8.95,57.8,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_2.setTransform(8.9,52.95,1,1,0,0,0,-0.1,0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF3300").s().p("AhXACIAVg7ICaA4IgVA6g");
	this.shape_3.setTransform(8.8,46.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF3300").s().p("AgYB0QgSgEgFgkQgFgmAKguQAKgwAUggQAUgfARAEQASADAFAlQAGAlgKAvQgLAwgUAgQgRAcgRAAIgDgBg");
	this.shape_4.setTransform(6.8419,57.0202);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#8BA3BA").s().p("AgnDdIAnnSQBECxgvE6g");
	this.shape_5.setTransform(9.4553,24.6375);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#AFCEEB").s().p("AgxD2QAvk6hDiyIAAAAQEKC5jyE0g");
	this.shape_6.setTransform(16.4891,24.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate158, new cjs.Rectangle(0,0,23.5,68.7), null);


(lib.ppirate156 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00A1DE").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate156, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate155 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00A1DE").s().p("AikmeIFJAFIhEM3IiVABg");
	this.shape.setTransform(16.5,41.475);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate155, new cjs.Rectangle(0,0,33,83), null);


(lib.ppirate154 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00B5FA").s().p("AlRGPIAkoNQAPgFAPgPQASgUgBglQACgNgGgXQgFgXgNgZQgNgZgUgPIgHgGIB8hTQB2gTBlABIAeACQATgBAXAJQAIADAKAIQBlgEA4FbQA2FTAKArQivB7jnAAQh+AAiPgkg");
	this.shape.setTransform(33.7625,43.471);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate154, new cjs.Rectangle(0,0,67.6,87), null);


(lib.ppirate153 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AgLALQgGgEAAgHQAAgGAGgFQAFgEAGgBQAHABAFAEQAFAFABAGQgBAHgFAEQgFAFgHABQgGgBgFgFg");
	this.shape.setTransform(24.4,19.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgKANQgGgEAAgHQgBgGAFgGQAEgFAIgBQAGAAAFAEQAGAEABAHQAAAGgFAFQgEAGgIAAIgBABQgGAAgEgEg");
	this.shape_1.setTransform(20.5498,16.9563);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgIAOQgGgDgCgGQgCgGAFgGQAEgGAGgCQAGgBAHADQAFADACAHQACAGgEAFQgEAHgHABIgEAAQgDAAgFgCg");
	this.shape_2.setTransform(35.6917,4.8475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgIAOQgGgDgCgHQgCgFAEgHQAEgFAHgCQAGgCAGADQAGAEACAHQACAGgEAFQgEAGgHACIgEABQgEAAgEgDg");
	this.shape_3.setTransform(27.2129,16.2114);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgIAOQgGgDgCgHQgCgFAFgHQADgFAHgCQAGgCAGADQAGAEACAHQACAGgEAFQgEAGgHACIgEABQgEAAgEgDg");
	this.shape_4.setTransform(29.9397,12.7083);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgIAOQgHgDgBgHQgCgGAEgGQAEgFAHgCQAFgCAHADQAGAEACAHQABAGgDAFQgFAGgGACIgEABQgEAAgEgDg");
	this.shape_5.setTransform(32.552,8.7083);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgIAOQgGgDgCgHQgCgFAEgHQAEgFAHgCQAFgCAHADQAGAEACAHQACAGgEAFQgFAGgGACIgEABQgEAAgEgDg");
	this.shape_6.setTransform(38.0129,1.6614);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgKANQgGgEgBgHQAAgGAEgGQAFgFAHAAQAGgBAGAEQAGAEAAAHQABAGgFAFQgEAGgHABIgBAAQgGAAgFgEg");
	this.shape_7.setTransform(4.9058,6.5425);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgKANQgGgEAAgHQgBgGAEgGQAFgFAHgBQAGAAAFAEQAGAEABAHQABAGgFAFQgFAGgHAAIgBABQgGAAgEgEg");
	this.shape_8.setTransform(16.8182,14.3063);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgKANQgFgEgBgHQgBgGAFgFQAFgGAHAAQAFgBAGAEQAGAEAAAHQABAGgFAFQgFAGgGAAIgCAAQgFAAgFgDg");
	this.shape_9.setTransform(13.0302,11.975);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgKANQgFgEgBgHQgBgGAFgFQAFgGAHAAQAFgBAGAEQAGAEAAAHQABAGgFAFQgFAGgGAAIgCAAQgFAAgFgDg");
	this.shape_10.setTransform(9.2302,9.075);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgKANQgGgEAAgHQgBgGAEgFQAFgGAHAAQAGgBAFAEQAGAEABAHQABAGgFAFQgFAFgHABIgBAAQgFAAgFgDg");
	this.shape_11.setTransform(1.7182,4.3678);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("Ag+A+QgFgCgEgEQgCgGABgFIAAgBIAAAAQgGgCgDgEQgDgFABgGQABgGAGgDQAFgDAGABQAFABADAFIABADIAWgNIgCgDQgBgIAEgGIgZgLIAAADQgDAFgGACQgFADgGgDQgFgCgCgGQgDgFADgGQACgFAGgCIAAAAIAAgBQgCgGACgFQADgFAFgCQAFgDAGADQAFACADAFQACAGgDAGIAAACIAdANQAIgHAMgCQAPgDAOAFIAVgNIgCgCQgDgFABgGQACgGAFgDQAFgDAGABQAGACADAFQADAFgBAGIAAAAIAAAAQAGACADAFQADAFgBAGQgCAGgEADQgGADgGgCQgGgBgDgGIgBgCIgQALIACAGQACAIgFAHIAVAJIAAgDQADgFAFgDQAFgCAGACQAGADACAGQACAFgDAGQgCAFgFACIgBABIAAAAQACAFgCAGQgCAFgFADQgGACgGgDQgFgBgCgGQgDgGADgFIABgDIgZgLIAAACQABAGgDAFQgDAEgFACIgOACQgFABgEgDQgFgDgBgFIAAgCIgJgDIgDgCIgYAPIACABQACAGgBAGQgBAFgGADQgDACgDAAIgFAAgAgPADQgCACABADQABADACACQADABADgBQADAAABgDQACgCgBgDQgBgDgCgBIgFgBIgFADgAAOgEQgDAAgBADQgBABAAADQABADACACQADABACgBQABAAAAgBQABAAABAAQAAAAAAgBQABAAAAgBIACgEIAAgBQAAAAgBAAQAAgBAAAAQAAAAAAgBQgBAAAAAAIgBgCIgEgBIgCABg");
	this.shape_12.setTransform(24.9906,25.2364);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate153, new cjs.Rectangle(0,0,39.8,31.5), null);


(lib.ppirate152 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("ABIBfQgIgFgBgJQgBgJAGgGIACgDIgggYIABADQgBAHgGAHQgGAFgIAAIgUgBQgIgBgGgGQgFgFABgJIAAgEQgGgCgGgEIgDgDIgnAMQAAAAAAABQAAAAAAAAQABABAAAAQAAAAAAABQACAIgEAIQgDAIgJADQgIACgIgFQgIgEgCgHQgDgJAFgHIAAgBIgBgBQgHgEgEgIQgBgIADgIQAFgHAIgCQAJgCAHADQAHADACAIIABAEIAigKIAAgFQABgLAIgIIgfgYIgCADQgFAHgJABQgIACgIgGQgHgFgBgJQgBgIAFgHQAGgHAIgBIABAAIAAgBQgCgJAGgHQAFgGAJgCQAIgBAHAFQAHAFACAJQAAAJgFAHIgCADIAlAcQAOgGAQABQAZABAQAMIAXgHIAQATIgYAIQABAFAAAEQAAAMgJAKIAZATIACgEQAGgHAIgBQAIgBAHAFQAHAGACAIQAAAJgFAGQgFAIgIAAIgBABIAAABQABAIgFAHQgFAHgJABIgDAAQgHAAgFgEgAAVAAQgDADAAAEQAAAFACADQAEACAEABQAEAAADgDIADgFIABgCIgCgFIgCgCQgDgDgEAAQgEAAgDACgAgQAAQgDACgBAEQAAAEADADQADADAFAAQAEABADgDQACgEAAgEQAAgEgCgCQgDgDgEAAQgEAAgDADg");
	this.shape.setTransform(135.85,20.8,1,1,0,0,0,0.6,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgICTQgKgCgGgIIAAAAIgBAAQgIAGgJgBQgJgDgGgIQgGgIACgKQACgJAIgGQAHgFAKACIAEABIAHgnIgFgDQgLgGgFgNIgoATIADADQAEAJgDAKQgEAJgIAEQgJAFgKgEQgJgDgEgJQgEgJADgJIABgBIgCAAQgIgEgFgIQgEgJADgKQAEgIAIgFQAKgEAIADQAKAEAEAJIACADIAvgWQACgQAJgRQAOgXAVgLIAGgoIgEAAQgJgCgFgIQgGgJACgJQABgKAIgGQAIgFAJACQAJABAGAIIABABIAAAAQAIgGAKACQAJACAGAIQAGAIgCAJQgCAKgIAGQgIAFgKgCQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAAAgBIgGAfQAGABAFAEQAMAGAEAOIAhgPIgDgEQgEgJADgJQAEgJAIgEQAJgEAKADQAJADAEAJQAFAJgEAJIAAABIABAAQAIAEAFAIQAEAJgDAJQgDAKgJAEQgJAFgJgEQgKgEgEgJIgBgEIgpAUQAAAAAAAAQABAAAAAAQAAAAABAAQAAABAAAAQAJAFACAIQADAJgFAHIgLAUQgFAJgIACQgJACgIgEIgEgDQgGAFgHADIgFADIgHAsIAEABQAIACAGAIQAGAHgCAKQgBAKgJAFQgGAFgGAAIgEgBgAgFAIQgEABgCAEQgDAEABAFQACAFAEADQAEABADgBQAFgCACgEQADgEgBgEQgCgFgEgCQgDgCgCAAIgDABgAAQgcQgFABgCAEQgDAEACAFQABAEAEADQAEACAFgBQAFgCABgEQADgEgBgEQgBgEgDgCIgCgCIgFAAIgCgBIgBABg");
	this.shape_1.setTransform(55.65,52.75,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhmCVQgIgIgBgMIAAgBIgCAAQgMAAgJgHQgIgIgBgMQgBgMAIgJQAJgJALgBQAMgBAIAIIAEAFIAhglIgFgGQgIgOAEgQIg2gGIABAGQgCAMgJAHQgJAIgNgBQgLgBgIgLQgIgIACgMQABgLAJgHIABgBIAAgCQgIgIABgMQABgMAJgHQAKgIAMABQAMACAHAIQAIAKgCAMIAAAFIBAAGQALgRAVgLQAdgQAcACIAhgmIgEgDQgJgIgBgLQAAgNAIgJQAHgJAMgBQAMAAAJAHQAJAIABAMIAAACIABgBQAMgBAIAIQAKAIAAAMQACAMgIAJQgJAJgMABQgMABgJgJIgDgDIgZAdQAFAFAEAGQAIAPgFASIAsAEIAAgGQACgMAJgHQAIgIAMABQAMACAJAKQAHAIgBAMQgBALgJAHIgBABIAAACQAHAIgBAMQgBAMgJAHQgJAIgMgBQgMAAgHgKQgIgKABgMIABgFIg3gFIACADQAFAKgCALQgDALgKAFIgZAOQgKAGgLgDQgKgDgEgKIgDgFQgJABgJgBIgHgBIglArIAEACQAIAJACAMQABALgIAJQgIAJgMAAIgDABQgKAAgIgHgAgVAGQgFADgBAGQgCAGADAEQACAFAGACQAGABAFgDQAFgDABgFQABgGgCgFQgCgFgGgBIgEAAQgDAAgEABgAAYgSQgFACgCAGQgBAGADAEQACAFAGACQAGAAAFgDQAFgCABgEQACgFgBgEIgCgCQgCgEgDgBIgDgCIgFAAQgDAAgDACg");
	this.shape_2.setTransform(91.2444,23.8543);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00A1DE").s().p("Ag7BCQgYgbAAgnQAAglAYgcQAZgbAiAAQAjAAAYAbQAZAcAAAlQAAAngZAbQgYAbgjAAQgiAAgZgbg");
	this.shape_3.setTransform(51.875,86.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#00B5FA").s().p("AigBiIhHgwQAUgNAgAFQBTgPAvgrQBligB5AyIA7AmIgpAWQg9BBghApQg2BjhTAAQg2AAhCgpg");
	this.shape_4.setTransform(27.25,98.5364);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00B5FA").s().p("AnoGYQhyiFAajqQAZjpDwiSQDviTDrA4QDrA3BLBXQBKBXAjBkQhDgXhRABQnnADihFKQhzDrhaAAQglAAgggmg");
	this.shape_5.setTransform(94.0411,44.5497);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#00AAEB").s().p("AjDADIgrhJQAXgEAaATQBSAWA9gTQCghlBYBiIAlA6IguACQhTAhgwAXQg7Arg0AAQhRAAhBhlg");
	this.shape_6.setTransform(23.9,84.5648);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate152, new cjs.Rectangle(0,0,152.3,112.4), null);


(lib.ppirate151 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AhmCVQgIgIgBgMIAAgBIgCAAQgMAAgJgHQgIgIgBgMQgBgMAIgJQAJgJALgBQAMgBAIAIIAEAFIAhglIgFgGQgIgOAEgQIg2gGIABAGQgCAMgJAHQgJAIgNgBQgLgBgIgLQgIgIACgMQABgLAJgHIABgBIAAgCQgIgIABgMQABgMAJgHQAKgIAMABQAMACAHAIQAIAKgCAMIAAAFIBAAGQALgRAVgLQAdgQAcACIAhgmIgEgDQgJgIgBgLQAAgNAIgJQAHgJAMgBQAMAAAJAHQAJAIABAMIAAACIABgBQAMgBAIAIQAKAIAAAMQACAMgIAJQgJAJgMABQgMABgJgJIgDgDIgZAdQAFAFAEAGQAIAPgFASIAsAEIAAgGQACgMAJgHQAIgIAMABQAMACAJAKQAHAIgBAMQgBALgJAHIgBABIAAACQAHAIgBAMQgBAMgJAHQgJAIgMgBQgMAAgHgKQgIgKABgMIABgFIg3gFIACADQAFAKgCALQgDALgKAFIgZAOQgKAGgLgDQgKgDgEgKIgDgFQgJABgJgBIgHgBIglArIAEACQAIAJACAMQABALgIAJQgIAJgMAAIgDABQgKAAgIgHgAgVAGQgFADgBAGQgCAGADAEQACAFAGACQAGABAFgDQAFgDABgFQABgGgCgFQgCgFgGgBIgEAAQgDAAgEABgAAYgSQgFACgCAGQgBAGADAEQACAFAGACQAGAAAFgDQAFgCABgEQACgFgBgEIgCgCQgCgEgDgBIgDgCIgFAAQgDAAgDACg");
	this.shape.setTransform(42.7946,16.3831,0.8,0.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_1.setTransform(8.9,43.75,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_2.setTransform(9.1,38.8,1,1,0,0,0,-0.1,0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_3.setTransform(9.05,33.95,1,1,0,0,0,-0.1,0.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#781E1D").s().p("Ag6ltIAYgDIBdLdIgYAEg");
	this.shape_4.setTransform(6.125,39.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF0000").s().p("AAHBRQjbBmjihlIgejlQDTBnDrhnQCohaEdCKIgyAHIhfAPIC3BhIi0ACICICiQj3ieirA3g");
	this.shape_5.setTransform(46.85,38.15,1,1,0,0,0,0,19.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate151, new cjs.Rectangle(0,0,93.8,76.4), null);


(lib.ppirate150 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#0099CC").s().p("AhlBaQgPg6gdg6QAagZAWgZQAoA3AaAzQAZAwAMAtIgDACQglAggpAZIgIAFQgEgwgOgxgAg4h8IAFgGQASgXATghQBrBFA1BPQgbArgjAqQgxhchbhPg");
	this.shape.setTransform(21.7,25.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AjMA9IA2gvIARgQQAdA6APA7QAOAxAEAwIgYAOgAgTA2Qgagzgog3QAWgYATgXQBbBOAxBcQgiAogsAkQgNgtgYgwgAgCiiQAOgcAQgjQBuApBDBDIgPAkQgOAigSAhQg1hOhrhGg");
	this.shape_1.setTransform(20.5,22.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate150, new cjs.Rectangle(0,0,41,45.2), null);


(lib.ppirate149 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#993300").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate149, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate148 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#0099CC").s().p("AhAC2IgQhCIgKAuIg0mEIEdAEIhiGXIgBAAIgQhFIgTBtIgJgpIgKgzIgJAyIgDAIIgLg5IgUBdIAAAAIgLgtgAAJDhIAAAAIAAAAIAAAAg");
	this.shape.setTransform(14.325,22.701);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#008CBA").s().p("AgdDBIgKgsIgdAzIgCgIIAAAAIBimXIArABIg6GYIAAAAQgCAHgDAFIgGAKIgOhCIgMBCIAAAAIgFgXg");
	this.shape_1.setTransform(25.875,22.0377);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate148, new cjs.Rectangle(0,0,33,45.4), null);


(lib.ppirate147 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#0099CC").s().p("AiOBBQATgwAegsQA9BUBkBCIgDAHQgPAZgOAjQh1g2g9hHgAAWgaQgegsgTgrIADgCQAgglAlgfIAJgGQAJAvAVAvQAXA3AlA2QgXAcgTAcQgugygigug");
	this.shape.setTransform(17.65,20.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("Ai+CVIAJglQAKgkAOgkQA+BHB1A3QgMAdgKAlQhygZhMg6gAhrg0QAcgsAmgpQATAqAeAsQAhAwAvAwQgSAbgQAaQhkhCg9hUgABFh3QgUgwgKgvIAWgRICCCUIgvA3IgPASQgkg3gYg2g");
	this.shape_1.setTransform(19.075,23.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate147, new cjs.Rectangle(0,0,38.2,46.4), null);


(lib.ppirate146 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6600").s().p("AmfHxQitiWgXhlQgXhlAwipQgqiHA/hkQA+hkBghfQBfhfDygaQDwgaClBoQClBnA2CDQA1CDALBLQAKBKgzhCQg0hCgfgfQgfgfgjgZQgkgZBHBCQBHBCgVAWQgVAVgOgNQh7hdgxgQQhGgWhigNQhmgOBUAVQBOATBGA0QBFAziJgJQiKgJiMgpQACAgBwBIQAzAkhgACQhhAChKhPQg9hCAFAJIA+CDQAzBxABAiQAAAhg+gzQg/g7gEgCQgDgBAlAsQAsBAAWBVQAXBXgkAPQgJADghAEQggAEAPAOQAQAPAIAMQAIAMA+BqQgxAxg8AAQhPAAhihUg");
	this.shape.setTransform(61.962,58.097);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate146, new cjs.Rectangle(0,0,123.9,116.2), null);


(lib.ppirate145 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("ABSC0IgOgLIhihOQhJg7AbhtQAOg4AZguQBVAWAbCrQAJA4AAA8QABAygDAAIAAAAg");
	this.shape.setTransform(13.8867,18.0037);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0099CC").s().p("Ag3A/Qggg6AFgXQAEgZAegMQAfgNAZgTQAZgUAaAVQAZAWAAAfQAAAegZAUQgaAWgdApQgLARgNAAQgRAAgSgig");
	this.shape_1.setTransform(15.1469,40.1545);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#0099CC").s().p("AndCyQL1hoDbh0QAVAaATAgQiiBkowBbQiIgMiegRgAoEgHQAVgfAXgbQBXgMBPgNQFKgzDIg3IAmgLQAUAIAUAKQAhAQAgAUIgDABQjwBWomBNIhwAQIAWgig");
	this.shape_2.setTransform(73.9,31.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF0000").s().p("AjADcQIwhbCihkIAFAIQASAbARAiQATAlAUAsQhIBAkpAAQixAAj/gXgApcCwIgBgCQgLgvAag2QAHgOAKgQQAMgTAQgTQAWgbAfgdIAVgUIAXgSQAdgZAfgUQBCgsBLgZQBugnCAAAQCNAAB5AwIgmALQjIA3lKAzQhQANhXALQgWAcgVAeIgXAjIBxgQQIlhNDwhWIAEgBQAeASAdAXIAiAcQATASAUAYQjbB0r1BnIh2gOg");
	this.shape_3.setTransform(74.826,30.2297);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF0000").s().p("AgqgqQAbgyAjgwQAegqACAEIAEARIAgB6QAXBZhZBIQgrAkgwAWQg3hGBSiYg");
	this.shape_4.setTransform(9.4,55.65,1,1,0,0,0,0.2,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate145, new cjs.Rectangle(0,0,135.8,73.7), null);


(lib.ppirate144 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("AgcASQgFgDgCgFQAAgFACgFQADgEAFgBQAFgBAEACQAFADACADQABAGgDAFQgCAEgFACIgEAAIgGgBgAARAFQgFgDgBgEQgCgFADgFQADgEAFgCQAFgBAEACQAFADACAFQABAFgDAEQgCAFgFABIgEAAQgDAAgDgBg");
	this.shape.setTransform(32.0958,31.3135);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgMA9QgIgFgDgKIAAgEIgRgFQgZgIgFgVQgGgTARgUQARgUAegIQAcgIAYAIQAZAKAGAUQAFAVgRASIgMANIACADQACAKgFAJQgFAJgKACIgZAHIgGABQgFAAgHgDgAgZgKQgFACgCAFQgDADABAFQACAFAEADQAFACAGgBQAFgCACgEQACgFgBgEQgBgFgFgDIgGgBIgEAAgAAUgWQgEABgDAFQgDAFACAFQABAEAFACQAFADAFgCQAFgBACgEQADgEgCgFQgBgFgFgDQgDgCgDAAIgEABg");
	this.shape_1.setTransform(32.0133,31.7727);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhpB3QgMgCgFgKQgGgJABgLIAAAAIAAAAQgLgCgGgJQgGgIACgLQACgLAKgGQAIgHALADQAKABAFAJIADAFIC2h9QAAAAAAgBQgBAAAAgBQAAAAgBgBQAAAAgBAAQgGgKACgKQACgLAJgGQAJgHALADQAKACAGAJQAHAIgCALIAAACIABAAQAKABAGAJQAGAJgCALQgBALgJAGQgJAGgLgCQgMgCgFgJIgCgEIi2B9IADADQAFAJgBALQgCAKgJAGQgHAFgHAAIgFAAg");
	this.shape_2.setTransform(31.4739,30.6512);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("ABwBaQgKgEgEgKQgFgKAEgKIACgFIjPhKIgBAEQgEAKgKAFQgKAEgLgCQgKgEgEgLQgFgKAEgKQAEgKAKgEIAAgBIAAgBQgFgKAEgKQAEgKAKgEQAJgFAKAEQALAEAFAJQAEAKgDAKIgCAFIDPBKIABgEQAEgKAKgFQAJgFALAEQAKAEAFAKQAEAKgEAJQgDALgKAEIgBABIABABQAEAJgDALQgEAKgKAFQgFACgGAAIgKgBg");
	this.shape_3.setTransform(31.5552,30.6377);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF0000").s().p("AAmGiIgHgJQgCgCgXgtQgBgBgTAnIgKAVIgJASIgJgSIgag5QgBgBgIAlIgFAUIgDARIgHgRIgkhdQgBgBgNAyIgKAoIgDALIgJgMIg7hbQgBgBgIA1IgEAdIgEAYQgBgBgFgZIgRhWQgBgBgOAxIgOnxQAPgFAPgPQASgUgBglQACgOgGgWQgFgXgNgZQgNgZgUgPIgHgGIB8hUQB2gTBlACIAeABQATAAAXAIQAIADAKAJQBlgFAyHFQAYDYAHBRIgFAOIAAAAIAAABIgMAjQgEgFghgxQgCgBgEAkIgDAfIgBAGIgDgGIgUgxQgBgBgBAkIAAATIAAAQIgIgOIgbg9QgCgBgOAuIgIAZIgGAUIgKgRIgeg3QgCgBgFAiIgFAbIgBAHIgDgGIgYhCQgCgBgJAwIgEAXIgFAZIgQgYg");
	this.shape_4.setTransform(35.1,42.5,1,1,0,0,0,4.3,-1.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AAjBLIgHgJQgCgCgXguQgBgBgTAoIgKAVIgJASIgJgSIgag5QgBgBgIAlIgFAUIgDARIgHgRIgkhcQgBgCgNAyIgKAnIgDAMIgJgNIg7hZQgBgBgIA0IgEAdIgEAYIgGgaIgRhWQgBgBgOAyIgDAIQgNAqgEAMIAQi3II2AEIAJABQAOAXgCAWQgBAXgFAMQgFALgBAIIgCAbQgFgFgggxQgCAAgEAjIgDAeIgBAHIgDgGIgUgwQgBgBgBAjIAAATIAAAQIgIgPIgbg7QgCgBgOAsIgIAaIgGAUIgKgSIgeg3QgCgBgFAiIgFAcIgBAHIgDgHQgGgOgSgzQgCgCgJAwIgEAYIgFAYIgQgXg");
	this.shape_5.setTransform(31.5325,83.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate144, new cjs.Rectangle(0,0,61.8,93), null);


(lib.ppirate143 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#3A9334").s().p("AglAJQAKg5hkg+IAAAAQB1AEAYA6QAaBcBYAJIgzA7QhSgTgghUg");
	this.shape.setTransform(36.2,30.55,0.8,0.8,0,0,0,0,-0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2C7028").s().p("AgDAZQgXgoheAMIAAAAQBLg5AsAYQA/ArA7glIgCA9QgcANgcAAQghAAghgTg");
	this.shape_1.setTransform(37.7,24.8991);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E6BF74").s().p("AB4DCQgegEgWgZIhFhLQBxACgchfIBNBSQAWAZADAdQACAfgTASQgPAOgVAAIgNgCgAguAqIh6iEQgLgLgGgNQAOAHAPADQAeAFATgSQATgSgCgeQgBgQgHgOQAMAIALALIByB9QAQBehRAAIgUgBg");
	this.shape_2.setTransform(19.4895,21.1144);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#8C7447").s().p("AgOAyQgPgCgNgIQgHgOgBgQQgDgcATgSQAUgSAcAEQAQADAOAIQAGAOABAPQADAegTARQgPAOgVAAIgNgBg");
	this.shape_3.setTransform(5.2003,5.5671);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3A9334").s().p("AgXBHIgsgwQBnAMgShpIAsAwQAcBdhrAAIgGAAg");
	this.shape_4.setTransform(21.6254,22.9909);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#8C7447").s().p("AibgjQBJguAGhLIDoDxQhvABACBHg");
	this.shape_5.setTransform(23.625,15.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate143, new cjs.Rectangle(0,0,49.8,40.7), null);


(lib.ppirate141 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#AFCEEB").s().p("AjkB5IA2gvIARgRQAZgZAXgZQAWgXATgXIAEgHQATgWASgiQAQgcAPgjIAZg6IAHgTIA7grQBRAVAfATQAjAugVAuQgVAvgTAxIgPAkQgOAhgTAhQgaAtgjApQgjAogqAkIgDACQgmAggpAaIghATg");
	this.shape.setTransform(22.907,28.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate141, new cjs.Rectangle(0,0,45.8,57.2), null);


(lib.ppirate140 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#AFCEEB").s().p("Ai8ErQgcgMAKgxIABgNQAFgjAIgrQAIgsANg0IAJglQAJgjAPgkQAUgvAdgtQAdgtAlgpIADgDQAgglAlgeIAfgYICBCUIguA3IgPATQgWAbgTAdQgSAagQAZIgEAHQgPAZgOAkQgLAdgMAlQgJAdgIAhIgDATQg1B1gXgDIgNABQg0AAgsgfg");
	this.shape.setTransform(20.953,32.9513);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate140, new cjs.Rectangle(0,0,41.9,65.9), null);


(lib.ppirate139 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#3A9334").s().p("Ah4AwIAYhpIC9gIIAbBsQhIAXg/AAQg4AAgxgSg");
	this.shape.setTransform(12.05,40.2039);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2E7529").s().p("AhqDOQgkgSADgOIADgNIALgTIgflsIBrAEIAJFVIA3AHIgEgBIAHABQBlAYAbATQAoAbhsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape_1.setTransform(22.4254,56.9757);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AgoCrIgZkuIB6gsIAJFeg");
	this.shape_2.setTransform(10.8125,17.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate139, new cjs.Rectangle(0,0,38.1,79.3), null);


(lib.ppirate138 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AhAEEQhxApAko0IESADQAzHkhfApg");
	this.shape.setTransform(15.0838,26.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E68A00").s().p("ABXEKIgeAAQBfgpgznjIkSgEIAAgEIFJAFQA3IQh1AAIgHgBg");
	this.shape_1.setTransform(18.277,26.6702);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate138, new cjs.Rectangle(0,0,35.7,53.4), null);


(lib.ppirate137 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape.setTransform(31.6,59.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape_1.setTransform(33.1,71.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape_2.setTransform(31.6,46.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF9900").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape_3.setTransform(30.35,34.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape_4.setTransform(30.35,22.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9900").s().p("AgQAMQgIgDgBgGQgBgFAIgFQAHgFALgBQAKgBAIADQAHADABAGQABAFgHAFQgHAFgLABIgEAAQgIAAgGgCgAgEgHQgHABgEADQgFADABADQAAADAFACQAFACAHgBQAFgBAEgDQAEgDAAgCQAAgDgFgCQgEgCgEAAIgCAAg");
	this.shape_5.setTransform(44.65,70.3,1,1,0,0,0,0.1,-0.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF9900").s().p("AgQAMQgIgDgBgGQgBgFAIgFQAHgEALgBQAKgBAIACQAHADABAGQABAFgHAFQgHAFgLABIgEAAQgIAAgGgCgAgEgHQgHABgEADQgFADABADQAAADAFACQAFACAGgBQAGgBAEgDQAEgDAAgCQAAgDgFgCQgEgCgEAAIgCAAg");
	this.shape_6.setTransform(43.25,57.95,1,1,0,0,0,0.1,0);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF9900").s().p("AgQAMQgIgDgBgGQgBgFAIgFQAHgFALgBQAJgBAJADQAHADABAGQABAFgHAFQgHAFgLABIgEAAQgIAAgGgCgAgEgHQgHABgEADQgFADABADQAAADAFACQAFACAGgBQAGgBAEgDQAEgDAAgCQAAgDgFgCQgEgCgEAAIgCAAg");
	this.shape_7.setTransform(41.85,45.55,1,1,0,0,0,0.1,0);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF9900").s().p("AgQALQgIgCgBgGQgBgFAIgFQAHgEALgCQAJgBAJAEQAHACABAHQABADgHAGQgIAEgKABIgEABQgIAAgGgDgAgEgHQgHABgEADQgFADAAADQABADAFACQAFACAGgBQAGgBAEgDQAEgDAAgCQAAgDgFgCQgEgCgEAAIgCAAg");
	this.shape_8.setTransform(40.3551,33.15);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF9900").s().p("AgQAMQgIgDgBgGQgBgFAIgFQAHgFALgBQAJgBAJADQAHADABAGQABAFgHAFQgIAFgKABIgEAAQgIAAgGgCgAgFgHQgGABgEADQgFADAAADQABADAFACQAFACAGgBQAGgBAEgDQAEgDAAgCQAAgDgFgCQgEgCgEAAIgDAAg");
	this.shape_9.setTransform(38.9547,20.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF9900").s().p("AgSAKQgHgEAAgGQAAgFAHgEQAIgEAKAAQALAAAHAEQAIAEAAAFQAAAGgIAEQgHAEgLAAQgKAAgIgEgAgFgFQgFADAAACQAAADAFADQAEACAGAAQAGAAAFgCQAFgDAAgDQAAgCgFgDQgFgCgGAAQgGAAgEACg");
	this.shape_10.setTransform(21.475,72.775);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF9900").s().p("AgSAKQgHgEAAgGQAAgFAHgEQAIgEAKAAQALAAAHAEQAIAEAAAFQAAAGgIAEQgHAEgLAAQgKAAgIgEgAgFgFQgFADAAACQAAADAFADQAEACAGAAQAGAAAFgCQAFgDAAgDQAAgCgFgDQgFgCgGAAQgGAAgEACg");
	this.shape_11.setTransform(21.475,60.275);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF9900").s().p("AgSAKQgHgEAAgGQAAgFAHgEQAIgEAKAAQALAAAHAEQAIAEAAAFQAAAGgIAEQgHAEgLAAQgKAAgIgEgAgFgFQgFADAAACQAAADAFADQAEACAGAAQAGAAAFgCQAFgDAAgDQAAgCgFgDQgFgCgGAAQgGAAgEACg");
	this.shape_12.setTransform(21.475,47.775);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("AgSAKQgHgEAAgGQAAgFAHgEQAIgEAKAAQALAAAHAEQAIAEAAAFQAAAGgIAEQgHAEgLAAQgKAAgIgEgAgFgFQgFADAAACQAAADAFADQAEACAGAAQAGAAAFgCQAFgDAAgDQAAgCgFgDQgFgCgGAAQgGAAgEACg");
	this.shape_13.setTransform(21.475,35.275);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF9900").s().p("AgSAKQgHgEAAgGQAAgFAHgEQAIgEAKAAQALAAAHAEQAIAEAAAFQAAAGgIAEQgHAEgLAAQgKAAgIgEgAgFgFQgFADAAACQAAADAFADQAEACAGAAQAGAAAFgCQAFgDAAgDQAAgCgFgDQgFgCgGAAQgGAAgEACg");
	this.shape_14.setTransform(21.475,22.775);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF9900").s().p("Ah2F2IAEgtIgCq2IAZAEIACK3IgFAugABTFHIhHq2QAMgEAMgIIgBACIABgBIBIK0IALAiIgZAMg");
	this.shape_15.setTransform(33.7625,49.6625);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#3A9334").s().p("AkOF8IgIAAIgOoEQAPgEAPgQQASgUgBgkQACgOgGgWQgFgYgNgZQgNgZgUgOIgHgHIBghBQANAdAYAYQAaAcAxAMIANADIACK1IgFAtgACJFuIhIq0QADgEACAAQALgIALgKQAbgZAEg0IADACQAKAAAKAEIABABQBVAmAtGWQAZDiAGBOIifBHg");
	this.shape_16.setTransform(30.8375,44.45);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#3A9334").s().p("AhpD0IDTgTIgBAZIjQATgAhpBzICwgNIACAZIiwANgAhpgHICwgOIACAYIiwAOgAhpiDICwgNIACAZIiwANgAhpj+ICwgOIACAZIiwAOg");
	this.shape_17.setTransform(33,47.275);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#AFCEEB").s().p("AgPGaIgCq2IgZgEIgMgDQgxgMgbgbQgXgYgNgdIAbgSQB3gTBkABIAeACQATgBAXAJQAHACAIAGQgDA1gcAZQgLAKgKAHQgDABgDAEIAAABIAAgDQgMAJgMAEIBIK2QhBAQgvAAQgkAAgYgKg");
	this.shape_18.setTransform(26.4,41.9853);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#AFCEEB").s().p("AAAAAIgBgDIADgCQAAALgBAAIgBgGg");
	this.shape_19.setTransform(61.7286,80.8592);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate137, new cjs.Rectangle(0,0,61.9,87.7), null);


(lib.ppirate136 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D36010").s().p("AleEHQgNgTgBgYQABgaANgSQANgRASAAQATAAANARQANASAAAaQAAAYgNATQgNASgTAAQgSAAgNgSgAj6BnQgGgFgBgJQABgJAGgFQAGgGAJAAQAJAAAGAGQAGAFABAJQgBAJgGAFQgGAGgJAAQgJAAgGgGgAgOAnQgKgJAAgOQAAgNAKgJQAKgJAPAAQAOAAALAJQAKAJAAANQAAAOgKAJQgLAKgOAAQgPAAgKgKgAl3ADQgKgFAAgIQAAgJAKgFQALgGAPAAQAOAAALAGQALAFAAAJQAAAIgLAFQgLAGgOAAQgPAAgLgGgAD/hRQgGgJAAgNQAAgMAGgJQAGgJAGAAQAIAAAFAJQAGAJgBAMQABANgGAJQgFAJgIAAQgGAAgGgJgAjbhbQgQgLAAgRQAAgQAQgMQASgLAXAAQAYAAAQALQARAMAAAQQAAARgRALQgQAMgYAAQgXAAgSgMgAFgitQgGgIAAgLQAAgMAGgHQAFgJAJAAQAJAAAFAJQAGAHAAAMQAAALgGAIQgFAIgJAAQgJAAgFgIgAALitQgIgIAAgLQAAgMAIgHQAIgJAMAAQANAAAIAJQAJAHgBAMQABALgJAIQgIAIgNAAQgMAAgIgIgACojtQgEgHAAgLQAAgKAEgHQAFgIAHAAQAHAAAFAIQAFAHAAAKQAAALgFAHQgFAHgHABQgHgBgFgHg");
	this.shape.setTransform(54.05,43.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F87821").s().p("AoAGbQgGgJAAgNQAAgMAGgKQAFgIAIgBQAIABAFAIQAGAKAAAMQAAANgGAJQgFAJgIAAQgIAAgFgJgAo1DnQgGgHAAgKQAAgKAGgHQAHgHAKABQAKgBAHAHQAHAHAAAKQAAAKgHAHQgHAHgKAAQgKAAgHgHgAoTgGQgIgJAAgOQAAgNAIgKQAIgJALAAQAMAAAHAJQAIAKAAANQAAAOgIAJQgHAIgMAAQgLAAgIgIgAmIjLQgLgOAAgTQAAgTALgOQAMgNAPAAQAQAAALANQALANAAAUQAAATgLAOQgLANgQAAQgPAAgMgNgAjkj9QgKgMAAgSIABgKQgHAHgKAAQgKAAgHgHQgHgIAAgKQAAgKAHgHQAHgIAKAAQAKAAAHAIQAHAHAAAKIAAABIACgDQAKgNAPAAQAPAAALANQAKANAAASQAAARgKAMQgLANgPAAQgPAAgKgNgAFqkKQgMgXAAghQAAghAMgXQAMgXARABQASgBAMAXQAMAXAAAhQAAAhgMAXQgMAWgSAAQgRAAgMgWgAIakCQgGgIAAgJQAAgKAGgIQAGgHAIAAQAJAAAFAHQAGAIAAAKQAAAJgGAIQgFAIgJgBQgIABgGgIgABHlcQgKgMAAgSQAAgRAKgMQAKgMAOAAQAOAAAKAMQAKAMAAARQAAASgKAMQgKAMgOAAQgOAAgKgMg");
	this.shape_1.setTransform(57.225,42);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D36010").s().p("Al6GdQgPgPAAgVQAAgUAPgQQAQgOAWAAQAWAAAQAOQAPAQAAAUQAAAVgPAPQgQAOgWAAQgWAAgQgOgAneGOQgIgIgBgMQABgLAIgIQAKgHAMgBQANABAJAHQAJAIAAALQAAAMgJAIQgJAIgNAAQgMAAgKgIgApIFDQgGgIAAgLQAAgMAGgIQAGgGAHgBIgBgKQAAgLAEgIIgEABQgGAAgEgHQgFgGAAgJQAAgIAFgHQAEgGAGAAQAFAAAFAGQAEAHAAAIIgBAJQAJgJAOAAIAGAAQADgHAGgGQAMgNASAAQAQAAANANQAMAMAAARQAAARgMAMQgNANgQAAQgHAAgGgCQgCAGgFAGQgLALgOAAIgHgBQgBALgGAHQgHAIgKAAQgJAAgIgIgAnOCtQgRgTgBgaQABgZARgTQASgSAaAAQAZAAARASQAHAHAEAIIAAgBQAAgNAJgKQAJgIAMgBQANABAKAIQAIAKABANQgBAOgIAKQgKAJgNAAQgMAAgJgJIgDgEIABAKQAAAagSATQgRASgZAAQgaAAgSgSgAlvAaQgJgLABgPQgBgRAJgLQAJgLANAAQANAAAIALQAJALAAARQAAAPgJALQgIAMgNAAQgNAAgJgMgAHkgaQgHgIAAgLQAAgMAHgIQAGgGAHgBQgVAAgQgZQgLgRgDgWQgHgCgGgMQgEgIgBgKQgGAEgIAAQgPAAgLgSQgLgTAAgYQAAgaALgSQALgRAPAAQARAAAKARQAMASAAAaIAAAAQAEACAEAGQAFgIAFgFQgBgGAAgHIAAgKQgLgPAAgUQAAgWANgPQAMgQARAAQASAAANAQQAKAMACAQQALAEAJAJQARARAAAXQAEABADAEQADAHAAAIQAAAIgDAGQgEAGgEAAQgEAAgEgGIAAgCIgIAJQgIAJgLAFQAEAPAAASQAAAjgPAYQgNAWgSADQAJAAAHAHQAIAIAAAMQAAALgIAIQgHAIgKAAQgKAAgIgIgAHKmCQgGgHAAgKQAAgKAGgHQAHgGAKAAQAKAAAHAGQAHAHAAAKQAAAKgHAHQgHAHgKAAQgKAAgHgHg");
	this.shape_2.setTransform(74.9,77.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F87821").s().p("AnXEGQgLACgMABQgmAAgcgbQgbgZAAglQAAgkAbgaQAWgUAdgEQgUgVAAgdQAAgfAWgVQAXgXAgABQAggBAXAXQAWAVAAAfQAAAZgPAUQATAgAAAsQAAAugVAgQgUAhgeAAQgQAAgNgKgAGRDEQgKgMAAgQQAAgOAIgLQglAAgagZQgbgaAAgkQAAgaAOgVQgegIgYgUQgQgOgJgQQgOAEgPAAQgtAAghghQgggiAAguQAAguAggiQAhghAtAAQAtAAAgAhQAMAMAIAPQAXgJAcAAQA3AAAmAjQAnAiAAAxQAAAwgnAjIgDADIAMAKQASARAGAWIAEgFQARgRAWAAQAXAAARARQAQARAAAYQAAAZgQASQgKAKgNAEIAAABQAAASgNANQgNAOgTAAQgTAAgNgOQgNgNAAgSIAAgFQgHAHgJAEQAFADAEAEQALAMAAAQQAAAQgLAMQgKAMgPAAQgPAAgLgMgAlmAoQgcgfAAgrQAAgtAcgfQAcggAoABQAogBAcAgQAcAfAAAtQAAArgcAfQgcAggoAAQgoAAgcgggAi3hlQgSgUAAgcQAAgcASgTQARgVAYAAQAZAAARAVQASATAAAdQAAAbgSAUQgRAUgZAAQgYAAgRgUg");
	this.shape_3.setTransform(61.325,28.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F87821").s().p("AmIHMQgUgMgHgYQgIgXAJgWQAFgKAHgIIgPgTQgYgNgJgZQgIgaAMgXQAKgVAVgJIAHgDIAEgJIgVgJQgtgagRgzQgRgzAWgvQAWguAvgQQAfgKAeAHQgWgVgKghQgRgzAVgvQAWgvAvgQQAvgPAuAZQATALAOAQQAFgJAIgHQgPgsASgpQASgpAogNQApgOAnAXQANAHAKAKQAAgcAMgbQAVgvAvgQQAvgPAtAZQAtAaARAzQAEANACAMIAbgCQgCgPABgNQADgcAQgGQAQgFATAWQATAVAMAjIADAKQAVgMAcgJQAogNAgAAQAfABAFANQAEAOgYATQAMAGAEANQAGASgQAUQgLANgOAJQAFAJAEANQAMAkgKAgQgJAfgaAJQgYAHgYgQQgDAQgJAQQgTAigoANQgnANglgQQghgOgLgfQgNAIgPAFIgBAAQAKAMAFAPQAJAdgMAbQgNAbgcAJQgbAJgagPQgJgEgGgGQAHAbgKAZQgLAcgZAIQgaAIgYgPQgSgLgJgRIgHACQAKAdgOAaQgNAcgdAJQgcAJgcgOQgGgCgEgEQgEA/gQAeQgRAeghALQgUAHgTgDQAHAJAEAMQAIAagJAXQgHAWgUAHQgNAEgOgFQADASgHARQgKAVgUAHQgHACgIAAQgNAAgNgHgAlGEWIACAAIgEgEIACAEgAFkkNIADgEIgDAAIAAAEg");
	this.shape_4.setTransform(52.74,52.0611);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D36010").s().p("ADNDrQgWgMgSgaIgCgEIAAgLIgGABIAGAKQgBAagRALQgRAMgYgKQgXgJgRgZQgOgWgBgXIgFADQgaASgcgDQgdgCgPgWQgIgNAAgOIgBgBQgGAIgJAGQgZARgegHQgegIgSgaQgSgbAFgfQAFgeAZgRQAHgEAHgCIgJgBQgxgIgbgoQgagoALgxQALgxAsgdQArgdAxAIQAxAJAbAoQAXAjgEApIAIgBQAHgHAKgGQAfgVAegBQAfgCAMASQAMARgOAcQgGANgJALQAFAFAEAGIAGgFQARgLATADQATADAKAPQAKAPgFATQgEARgRALIgFADQAVALAPAXQATAbgCAdQgBALgDAIQAMALAKAPQASAaACAaQACAZgOAKQgGAEgIAAQgKAAgNgHgAiWgCIAKAAIAAgDQgGABgEACg");
	this.shape_5.setTransform(100.9576,35.4484);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D36010").s().p("AiUEbQgegPAAgUQAAgSAXgNQABgWAZgPQALgGANgEIAAgBQgYALgdAAQgpAAgcgUQgdgUAAgdQAAgcAdgVQAIgFAIgEQgRgbAAgiQAAgtAdggQAcggAoAAQAPAAAPAFQAHgKALgGQgIgPABgSQgBgnAggbQAfgbAsAAQAiAAAZAQQAGgVATgQQAbgWAmAAQAmAAAaAWQAbAWAAAeQAAAfgbAVQgaAWgmAAQgXAAgSgIQgCAkgeAZQgfAbgtAAIgPAAQAFASAAAWQAAArgTAeIgBABQAGAFAEAHQASAcAAAnQAAAggNAZQAZAQABAWQAAAGgCAFQAGAIAAAKQAAAUgfAPQgeAPgrAAQgrAAgggPgAhgA8QAIAIALAEIAGAHIADgEQgFgBgEgCIgMgKIgGgEIgFgCIAEAEg");
	this.shape_6.setTransform(40.75,83.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate136, new cjs.Rectangle(0,0,134,120.4), null);


(lib.ppirate135 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#3A9334").s().p("AgUAbQgGgBgDgEQgDgFABgFQABgFAEgDQAFgDAEAAQAGABADAEQADAFgBAFQAAAFgEADQgFADgEAAIgBAAgAASAAQgGgBgDgEQgDgEABgGQABgFAEgDQAEgDAFABQAGABADAEQADAEgBAGQgBAFgEADQgDACgFAAIgBAAg");
	this.shape.setTransform(83.6,62.5911);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AANBCQgJgCgFgIIgDgEIgRABQgaABgMgSQgMgRAJgYQAJgYAZgSQAZgRAZgBQAaABANARQAMARgKAZIgHAOIADADQAFAJgBAKQgCAKgIAGIgVAPQgHAEgHAAIgFAAgAgXADQgEADgBAFQgBAGADAEQADAEAGABQAFABAFgDQAEgDAAgFQABgGgDgEQgDgEgFgBIgCAAQgEAAgEACgAAPgYQgEAEgBAFQgBAFADAEQADAEAGACQAFAAAFgDQAEgDAAgFQABgFgDgEQgDgFgFgBIgDAAQgDAAgEACg");
	this.shape_1.setTransform(83.2844,62.6411);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhOCPQgJgGgCgLIAAAAIgBAAQgLABgJgGQgIgGgCgKQgCgLAHgJQAGgJALgBQAKgDAIAHIAEADICBizIgFgDQgJgGgBgLQgCgLAGgJQAHgJALgBQAKgCAJAGQAJAGABALIABACIABgBQAKgCAJAHQAJAGACALQACALgHAIQgGAKgLABQgLACgJgGIgDgDIiACzIAEACQAIAHADAKQACALgHAIQgGAJgLACIgEAAQgJAAgGgFg");
	this.shape_2.setTransform(82.8197,62.1972);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AiaAlQgIgHAAgLQAAgLAIgHIAAgBIAAAAQgIgIAAgLQAAgKAIgIQAHgIALAAQALAAAIAIQAHAIABAKIgBAGIDdgBIgBgFQABgKAHgIQAHgHALgBQAMABAHAHQAIAIgBAKQABALgIAHIgBABIABAAQAHAIABALQAAALgIAHQgHAIgMAAQgLAAgHgIQgIgHAAgLIABgFIjdABIABAEQgBALgHAHQgIAJgLAAQgLAAgHgJg");
	this.shape_3.setTransform(82.875,62.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("ApLG7QgkgjgdgsQArAUBAgBQB6gCB5hPIALgGQBxhPAwhqQAUgqAFglQAshhCIggQApAOA1AAQBxgCBxhEIARgMQB6hPAzhvQAWgxACgqIABgIIAJAQIABABQATAiAOAkQgEAmgUAtQgyBvh7BQIgRALQhxBEhxACQg1AAgogOQiJAfgtBjQgEAkgTAqQgwBrhyBOIgLAGQh5BQh6ABIgHABQgsAAgjgMg");
	this.shape_4.setTransform(66.925,45.9037);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#2E7529").s().p("AljDSQgbhYAPhLQAXhyAthFQArhBBFguQBIgvBQgMQBOgMBWAXQBaAXBGA1QAvAiAmAvQhxBEhxACQg1ABgpgOQiIAggsBhQgFAlgTAqQgxBqhxBOQgcg0gPgxg");
	this.shape_5.setTransform(68.6853,44.3413);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#1B4518").s().p("ApvGSIgHgJQgbg4BXgSQB0AUCVhqQAPAwAbA1IgKAHQh6BPh6ABIgGAAQg7AAgpgTgAFTjEQBmgbBhiJQAwhXA0AnQgDAqgWAxQgyBvh6BPIgSAMQgmgvgugig");
	this.shape_6.setTransform(63.7448,42.0988);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#3A9334").s().p("AkGIEQkTgSiBjFQAsAUA/gBQB6gBB6hPIAKgHQBxhPAxhqQATgqAFgkQAshiCIggQApAPA1gBQBxgCBxhEIASgMQB5hPAzhvQAWgxACgqIABgIIAJAQIABABQBtC9hYD2QgqBzhLBjIgSAAIgOAAQijAGinBtQiGBYhHByQgNAUgLAVQhAALhBAAQgaAAgagCg");
	this.shape_7.setTransform(67.9655,52.1857);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate135, new cjs.Rectangle(0,0,134.7,104), null);


(lib.ppirate134 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AAQBNIhFgNQgKgCgFgHQgFgIABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAHgCAKQgBAJgIAGQgGADgHAAIgEAAgAAlAeIhFgNQgKgCgFgIQgFgHABgJQACgJAIgGQAHgFAKACIBFANQAJABAGAIQAFAHgCAJQgBAKgIAFQgGAEgHAAIgEAAgAAugSIhFgNQgJgCgGgHQgFgIACgJQACgKAHgFQAIgGAJACIBFANQAKACAFAIQAGAHgCAKQgCAJgIAGQgGADgHAAIgEAAg");
	this.shape.setTransform(7.3344,7.7406);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate134, new cjs.Rectangle(0,0,14.7,15.5), null);


(lib.ppirate133 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FA6190").s().p("AA0BDQgkgGgmgXQgogYgVgbQgVgcAJgPQAJgQAjAGQANACAOAFIgIAPQgUgFgEAHQgFAIAPAQQAOARAZANQAYAPAVAFQAWAGAFgIQACgFgFgJIAOgLIAHAIQAWAdgJAPQgHAMgUAAIgRgCg");
	this.shape.setTransform(47.2728,34.9117);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00B5FA").s().p("AgNAqQgsgPgagWQgbgWAFgRQAGgRAjgCQANgBAOACIgEAQQgUAAgDAIQgDAIASANQASAMAcAJQAaAJAWAAQAWAAADgIQABgGgHgHIALgNIAJAHQAcAWgGARQgFARgkACIgLAAQgfAAgkgMg");
	this.shape_1.setTransform(46.8493,37.6621);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AlSGDQgqg1CdhoQCdhoBehiIB3k+IgFgSQgCgHADgHQACgHAAgDIgBgNQgDgvAJgHQAIgHAIAEIAGAyIABgBQAOgLASgCIAAgCIAAACIAKgBIAihHQAJgCAFAJQAHAJgSAsIgEALQAFAAAFAEIABAAIAAgEIAmguQAJAAAEAJQAEALgaAoIgHAKIgFAFIACACIBAgbQAHAFgBAKQgCALgrAVIgLAGIgGACIAAAFIAAAAIA7gFQAGAHgFAJQgFAKgvAHQgFABgLAOQgKAPgNAFIgcALQgdClg9CiQkBEsglAUQglAUgzABIgBAAQgyAAgqg0g");
	this.shape_2.setTransform(34.7984,43.9144);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate133, new cjs.Rectangle(0,0,69.6,87.9), null);


(lib.ppirate132 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FA6190").s().p("AA0BDQgkgGgmgXQgogYgVgbQgVgcAJgPQAJgQAjAGQANACAOAFIgIAPQgUgFgEAHQgFAIAPAQQAOARAZANQAYAPAVAFQAWAGAFgIQACgFgFgJIAOgLIAHAIQAWAdgJAPQgHAMgUAAIgRgCg");
	this.shape.setTransform(16.0228,66.9117);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00B5FA").s().p("AgNAqQgsgPgagWQgbgWAFgRQAGgRAjgCQANgBAOACIgEAQQgVAAgCAIQgDAIASANQASAMAcAJQAaAJAWAAQAWAAADgIQABgGgHgHIALgNIAJAHQAcAWgGARQgFARgkACIgLAAQgfAAgkgMg");
	this.shape_1.setTransform(15.5993,69.6561);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AiTHBQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQAuirBBiLQB6lvArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIh+DlIAJARQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgVBMIgEABQgGAAgFgGg");
	this.shape_2.setTransform(25.4378,45.4737);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate132, new cjs.Rectangle(0,0,50.9,91), null);


(lib.ppirate131 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FA6190").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate131, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate130 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FA6190").s().p("AATCEIgTiKIgRCHIgRAAIAgkFIAlEKg");
	this.shape.setTransform(8.625,41.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00B5FA").s().p("ABfHLQgOgKgDgRQgDgQAJgPQAKgOAQgEQARgDAPAKQAOAKADAQQAEARgKAOQgKAPgRADIgIAAQgMAAgLgGgAgmBUIgmkKIggEFIgNgBIgmoeICzASIgaIUg");
	this.shape_1.setTransform(16.0204,46.5471);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate130, new cjs.Rectangle(0,0,32.1,93.1), null);


(lib.ppirate129 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00B5FA").s().p("AgBAsQgFgBgEgDQgKgGgCgMQgCgLAGgKQAEgDAEgDQgRg1gWgzIARgNQAUA1AMA8QAKgCAKAGQAJAFACALQACAMgGAJIgFAHIAcBJIg1ALg");
	this.shape.setTransform(37.325,50.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00B5FA").s().p("AgcCIQiEiwgIhWQgJhWAEAIQAeggAWARQgNAJAPAwQAXBJBLBcQBKBeAEgSIAQhYQANhIAXhDQAWhCgMgYIA5AFQgEAQACA9QABA9gOBLQgPBKgVCCQgJA3gdAAQgoAAhLhng");
	this.shape_1.setTransform(27.5453,23.9767);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#00B5FA").s().p("AhpAuIBJgeQgCgFACgGQABgJAKgIQAJgGAMACQAEABAEADQAqglAlgpIATAKQgoApgyAjQAGAJgBAKQgCALgKAGQgJAIgKgCIgIgCIg4A3g");
	this.shape_2.setTransform(12.975,80.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00B5FA").s().p("AhCBcIA1g8QgEgEgCgFQgDgLAGgKQAFgJALgEQAEgBAGABQAUg1APg1IAWAAQgSA3gcA2QAJAGADAJQADALgFAKQgGAKgKADIgIACIgYBLg");
	this.shape_3.setTransform(18.15,84.325);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#00B5FA").s().p("Aj5gEIACgDIgFgKIH5APIgGAJQhnALhmAAQiTAAiQgWg");
	this.shape_4.setTransform(32.2375,72.0857);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E35883").s().p("AAFCWQgBgBgEghQgCgggCgCQgBgCARAEIAPAEQgBABgJAeQgKAfgCAAIAAAAgADaCTIgQgeIgOgaIAaAYIAfAZQgBgBgMAFQgLAEgDAAIAAgBgAD1CMIAAAAIAAAAgAj0BuQgBgBAPgZQAPgZgBgBIARARQgBgBgVASQgUASgDAAIAAAAgAjYA5IAAABIAAgBgAB/gCQghgMAaAHQAwgTAPg9QAJgjACgTIABgIQAACRggAEIgOABQgMAAgKgDgAgcgWQALgoAIgZQALgkAAAZQgBAagHAhQgGAYgMAJQgGAEgGACQACgBAGgVgAibgDQgUgKgLgaQgLgYAFgvIAGgmQACAOANAsQAUBHAHAKQAGAJgFAAQgEAAgIgDg");
	this.shape_5.setTransform(32.4469,67.5501);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F2B05C").s().p("AhZA4QgmgpABg6QAAgVAEgTQBpgQBaACIAeABIAQABQAJAYgBAcQAAA6glApQglAqg1AAQg0AAglgqg");
	this.shape_6.setTransform(27.1,9.8195);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FA6190").s().p("AAQGrQgrgFgRgIQgxgqgkgBQgjgCgcARQgbARgvgSQgYgJgTgMIAbglIAggpQD0AmD8gbIgDAEIBQA/QgFAggCAAQgIABgiAUQghATgkgVQgkgWgTgDQgSgCgTAFQgOAEgVATQgNAMgdAAIgUgBgAgDFIQACABACAhQAEAgABABQACABAKggQAJgeABgBIgPgEIgOgCQgBAAAAAAQgBAAAAAAQAAAAAAAAQAAAAAAABgADLFrIAQAeQABABANgFQAMgFABABIAAAAIAAAAIgfgZIgagXIAOAagAjlFJQgPAZABABQACABAVgSQAVgTABABIgRgRIAAAAIAAAAQABABgPAZgAj9ERQgyhbgEkvQAPgFAPgPQASgUgBglQACgOgGgWQgFgXgNgZQgNgZgUgPIgHgGIB8hUIAYgEQgFATAAAWQAAA7AlApQAmAqA1AAQA0AAAlgqQAlgpAAg7QAAgcgIgYQAMACAWgBQAWAAAJAMQgJAzAjA1QAnA6AOAOQAOAOgJgRQAZAhAWCoQAiD6gtBNgACADyQAPAGAVgDQAggEAAiSIgBAIQgCATgJAkQgPA8gwAUIgLgDQgDAAAVAHgAgICeQgIAZgLAnQgGAVgCACQAGgDAGgEQAMgIAGgZQAHghABgZQAAgLgCAAQgCAAgHAWgAi/CGQgFAvALAYQALAbAUAJQAVAKgKgQQgHgKgUhHQgNgsgCgOIgGAmg");
	this.shape_7.setTransform(32.3375,43.0435);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate129, new cjs.Rectangle(0,0,64.7,96.1), null);


(lib.ppirate128 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E0A333").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCNgOBHQgHgXgKgZQg5hYhmhxIgGgGQAGAKAEAKIABACIABACQAZBIhFBbQA0hlgigtQgOgRgZgJIgDARQgbBxjCA0IABgBQCghRgphTQgqBchbAwQgtAWg5ANIBQiWQgyBLg3AtQhHA4hSAIIADgUQgIAJgCAZQgCARAWBvQAKA3AMA0IgEAKQgpAOAJB+QAHBxgtAAQgGAAgGgCg");
	this.shape.setTransform(124.85,60.85,1,1,0,0,0,1.8,3.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0A333").s().p("AiQKgQBfhUAghNQAfhNADgVQgVAfgtAtQhlBlhsgcQB3gkA/ifIAAgCQhXAskJgeQCQg0AxhtIARgnIgWAGQiIAdkBjzQEkCbDWiUQDUiVCglpQCflpAcFgQAdFfCrB3QAVEhjaEIQjaEIg9glQAjhBgHhMQhBAciyBQQhYAogWAAQgXAAAwgsg");
	this.shape_1.setTransform(63.3675,131.5184);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate128, new cjs.Rectangle(0,0,183.9,203.1), null);


(lib.ppirate127 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#009BD6").s().p("AC+AGQhLgrhvgfQhwghh1AEQhPABgRAHQADgKBhgFQB1gIBsAcQB1AeBXA0QBAAlARAdIAhAqQg5g6hLgqg");
	this.shape.setTransform(44.8,36.4099);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FA6190").s().p("AA2CiQAWgtBBgZQhCAIgmAvQgrghhRAHIgPACQACg7BTggQgugMhCBrQgjAdgfAIQgfAGgVgVQA7gzAWhKQggBYhWAiQhUgJgVgzQgVg1AJgDIAMgHQBlALAygvQhHArhTgeQghg/BJglQBRgIArAsQgegphMgIQANg2ArABQAsABAXAFQBmAqAqA7QgPgwhog6QBGhTCNBqQAcAoARAtIgXhLQA2gdAyAjQAxAiARBLQAMAWAABEQAWgWgXhTQBwBAAmBNQAlBNgPgLQgPgLiKAaIgVADIAdg+Ig+BCQgdAGgYAAQg9AAgZgpg");
	this.shape_1.setTransform(42.3793,30.2936);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FA6190").s().p("Aj1A2QBahMBngrQBvguBlgLQBKgJAfANIAzAOQhQgLhWALQhWAKhrAqQhtAphcBJQg+AxgJAPQgEgJBKg/g");
	this.shape_2.setTransform(41.7148,63.053);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00B5FA").s().p("AkoDyQgwgeAFgIQAFgIABgFQBXgzALhFQgeBOhWAZQhAgeAlhJQA7g4A9AKQgwgPhCAoQgXgzAkgZQAjgZAWgKQBrgdBFAWQgpgch2AQQAGhtCxgBQAvAQAoAZIhAguQAbg3A7gCQA9gDA5AyQAYALApA2QAFgehGg2QCBgPBNAmQBMAngTABQgTAAheBnIgPAQIgPhDIgJBaQhHBPg9gYQgKgwAlg7QgwAtgBA8Qg3AAg8A3IgLAKQgigxAwhKQgtASAMB9QgLAsgUAYQgVAYgdgDQAQhOgahHQAaBZgwBPQgrAagjAAQgXAAgTgLg");
	this.shape_3.setTransform(39.2512,66.1581);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#DB557E").s().p("Ao2DmQHqrEJBBkQBSA8gTBUQoghrnlLcQhAhAglhhg");
	this.shape_4.setTransform(115.9335,39.1249);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate127, new cjs.Rectangle(0,0,172.7,91.5), null);


(lib.ppirate126 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AjvCfIA2gvIASgRQAZgZAWgYQAWgYATgXIAFgGQASgXATgiQAPgbARgkIAYg6IAHgSIAOgoIABgEIAGgRIADgJIASgyQBsAVBAArIgLA8IgCANQgJAigOApQgOArgUAxIgOAjQgOAigTAiQgbAsgjApQgiAogqAlIgDABQgmAggpAaIghATg");
	this.shape.setTransform(23.975,32.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate126, new cjs.Rectangle(0,0,48,64.8), null);


(lib.ppirate125 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0129").s().p("AhyAlQgkgSADgOIADgMIALgTIgCgVQAyAiAkgoIABAIIA3AHIgEgBIAHABQBlAYAbASQAoAbhsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,73.8757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D40122").s().p("AgoARIgEgwIBYAAIABApQgUAWgYAAQgTAAgWgPg");
	this.shape_1.setTransform(9.55,67.4506);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AhFkVIB7gsIAQKCIhZAAg");
	this.shape_2.setTransform(6.9875,32.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate125, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate124 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AjVEuIACg+IACgMQAEgkAIgrQAIgsANgzIAJgmQAKgjAOgjQAUgwAegtQAcgsAmgqIADgCQAgglAlgfIAegXQCvg/gtDTIgvA2IgPATQgWAcgTAcQgSAagQAaIgDAHQgPAZgOAjQgMAegLAlQgJAdgHAgIgFATIgZB8QhugFhGgig");
	this.shape.setTransform(21.3944,34.1596);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate124, new cjs.Rectangle(0,0,42.8,68.3), null);


(lib.ppirate123 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFCC00").s().p("AgEAmIgIAAIg7AAIg4gBIg6gDIhDgEIgagCIgKgBIgChAIAMABIAaACIBDAEIA6ACIA4ABIA7ABIAIAAIAuAAIA3gBIA1gCIAugCIAvgDIAogDIAIA+IgwAFIgvADIguACIg1ACIg3ABIguAAg");
	this.shape.setTransform(61.875,73.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("ABLDfIgDgWIg2mjIA4gBICCGcIAHAWQg/AGgzACQgMgCgKACgAjSDUIAFgUIBvmaIA6AAIgMGjIAAAUQgHgBgEABIiXgJgAE8C0Ii+mQIAugCIFIFtIANAPQipA0gOAAgAluDEQgYgFh6ghIAOgRIEhlrIA7ADIitGMIgHASQgBACgMAAIgXgBg");
	this.shape_1.setTransform(63.4625,98.2625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0129").s().p("AgODZIgggBIAMmiIAJAAIAtgBIA2GjIhEABIgUAAgABMjLIA0gCIC+GQIgeAEQgoAFgqAEgAj+DKIhDgJICtmNIA4ABIhuGaIg0gFgACvjPIAvgDIA4gGIFjFNQhAAXhDASgAp4BwIFLlEIACgBIAaADIBCAEIkhFqQhGgThCgZg");
	this.shape_2.setTransform(63.25,96.725);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF9900").s().p("AgBgEIADAEIAAACIgBADQgBAAgBgJg");
	this.shape_3.setTransform(91.3755,80.9113);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D40122").s().p("AkXGgIgOoRQAPgFAOgPQATgUgCglQADgOgGgWQgFgXgNgZQgOgZgTgPIgIgGIBSg3IA5EdIC4BSIAAAAIAFAIIknGggAEyF+IgFgZIACAVIkQlyIAVgWIB4hvIg+kdQAGADAJAHQBlgFAyHFQAhEtAAAlgABUmfIA+EdIh1BtgAiYhpIg5kaIAWgPIC7Fsg");
	this.shape_4.setTransform(60.6,42.225);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFCC00").s().p("AA2DOIADgWIB2htIg/kdIABgCQAKACAMAEIADABIA+EdIh4BuIgVAXgAiOBzIg5kcIASgNIA5EaICYBDIAPAeg");
	this.shape_5.setTransform(57.775,21.6625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AAFACIgEgHIAAAAIgOgdIi8ltIADgCQB2gTBlACIAeABQAJAAALACIgBADIg3GKIgDAVIAFAIIERFyIABANIpFAZg");
	this.shape_6.setTransform(61.975,41.9195);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgRB9Ig8AUIgqgZIhGAPIgcgbIhMAJIgNgcIhRAEIAFgdIhSgBIAVgcIhRgHIAkgaIhLgLIIpiJII+CbIhOAKIAcAbIhRAEIANAdIhSgCIgEAdIhPgHIgUAcIhKgNIgjAbIhBgSIgyAYg");
	this.shape_7.setTransform(62,111.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate123, new cjs.Rectangle(0,0,126.6,126.5), null);


(lib.ppirate122 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F29025").s().p("Ag2EiQgQgIgOgNQgbgbgBgmIACAAIgCgDIAAADQgLADgMAAQgVAAgSgHQgQgIgOgNQgcgcAAgoQAAgWAJgSQAGgPANgOIAFgEQgYgLgUgUQgognAAg4QAAg6AogoQAogoA5AAIABAAIABAAIADgFQAGgJAIgJIAFgFQATgQAZgFQAJgCAKAAQAKAAAKACQAggVAoAAQA5AAAoAoQApApAAA5QAAAMgCALQAJgCAKAAQAfAAAYARIANALQAbAbABAmIAAAEQAAAYgKASIgGAKQAEAMAAAOIAAADQAAAYgKAUQgHAMgLAMIgNALQgLAHgNAFQAHARABASIAAAEQAAAYgKATQgHANgLAMIgNAKQgPALgRAFQgLACgMAAQgVAAgSgIIgOgIQgGAJgIAJIgNALQgYARgeAAQgVAAgSgHgAgnBvIAAgEIgBAAg");
	this.shape_1.setTransform(103.325,58.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate122, new cjs.Rectangle(0,0,131.8,107), null);


(lib.ppirate121 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F29025").s().p("Ag2EhQgQgGgOgOQgbgbgBglIACgBIgCgDIAAAEQgLACgMAAQgVAAgSgIQgQgGgOgOQgcgdAAgnQAAgWAJgSQAGgQANgMIAFgFQgYgLgUgUQgognAAg5QAAg4AogpQAogoA5AAIABAAIABAAIADgGQAGgIAIgJIAFgEQATgSAZgEQAJgCAKAAQAKAAAKACQAggVAoAAQA5AAAoAoQApAoAAA5QAAAMgCAMQAJgCAKAAQAfAAAYASIANAKQAbAbABAmIAAAEQAAAXgKATIgGAKQAEAMAAANIAAAEQAAAYgKAUQgHANgLALIgNAKQgLAJgNAEQAHARABATIAAADQAAAYgKAUQgHAMgLAMIgNALQgPAKgRAFQgLACgMAAQgVAAgSgHIgOgJQgGAKgIAIIgNAKQgYASgeAAQgVAAgSgIgAgnBvIAAgEIgBAAg");
	this.shape.setTransform(28.425,115.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FC8F2A").s().p("AjvI7Qjngeh5lUQh6lSDcj1QDdj1EMAOQEMAOC7BxQC8BygDDHQgEDFgeAbQgHgXgKgYQg5hZhmhxIgFgGQAGAKAEAKIABACIAAACQAZBIhFBcQA0hmgigtQgNgRgagJIgDARQgaBxjDA1IACgBQCghSgqhTQgqBchaAwQguAXg5AMIBQiWQgxBLg4AtQhGA4hTAIIAEgUQgIAJgDAZQgCARAWBvQALA3ALA0IgEAKQgpAOAQCLQAQCKgiAWQgJAGgKAAQgbAAgfgsg");
	this.shape_1.setTransform(67.8,62.85,1,1,0,0,0,2,1.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate121, new cjs.Rectangle(0,0,129.4,144.8), null);


(lib.ppirate120 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0129").s().p("AggAbQgHgDgCgGQgDgGADgGQACgGAGgCQAGgCAGACQAHACACAFQADAGgDAHQgCAGgGACIgHACIgFgBgAAWADQgHgDgCgFQgDgGADgGQACgGAGgDQAGgCAGACQAHADACAGQADAGgDAGQgCAFgGACQgDACgEAAIgFgBg");
	this.shape.setTransform(71.575,39.7569);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AgBBPQgMgEgFgMIgCgGQgKAAgLgCQgggGgKgZQgLgYASgbQARgbAjgPQAigQAgAHQAgAHALAYQAKAYgSAbQgFAJgHAIIACAEQAFAMgFAMQgEAMgMAFIgdANQgHACgGAAQgGAAgEgCgAgegGQgGADgDAFQgCAGACAGQADAGAGADQAHACAGgDQAGgCACgGQACgHgCgGQgDgFgGgCIgGgBIgGABgAAYgeQgGADgDAGQgCAGACAGQADAGAGADQAHABAGgCQAGgCACgGQACgGgCgGQgDgGgGgDIgGgBIgGABg");
	this.shape_1.setTransform(71.3465,40.1856);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AhuCmQgOAAgIgKQgKgKABgOIAAgBIgBAAQgOgBgKgJQgIgLAAgNQABgNALgKQAJgJANABQAOAAAJAKIADAFIDMi7IgFgEQgJgKAAgNQABgOALgKQAJgJAOABQAOAAAJAKQAJAKgBAOIAAACIACgBQANAAAJAKQAJALgBANQABAOgLAIQgKAKgOgBQgNAAgJgKIgDgEIjMC6IAEAEQAJAKAAAOQAAANgKAKQgJAIgMAAIgDAAg");
	this.shape_2.setTransform(70.6999,39.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("ACcBaQgOgCgHgMQgHgMADgNIABgGIkOg3IgBAGQgDAMgLAIQgLAIgOgDQgNgDgIgMQgHgKADgNQACgNAMgIIABAAIgBgCQgHgLACgNQADgNAMgIQALgHANADQAOACAHAMQAIALgDANIgCAGIEPA3IAAgGQADgMAMgHQAKgIAOADQANADAIALQAHALgDANQgCANgLAHIgCABIABABQAHAMgCANQgDANgLAHQgJAGgJAAIgHgBg");
	this.shape_3.setTransform(70.7771,39.0231);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AnACuIAsgLQAXgnA0guQB0hiC+hOQC8hPCZgLQA9gEApAIIAYgMIAFgDIgQA/IgNAHQgpgIg9AEQiZALi8BPQi+BNh0BjQgoAkgXAfg");
	this.shape_4.setTransform(77.2875,71.4625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF0129").s().p("ApjHWQAvgbAZgsQAHgNADgNQAKghgOggQgTgrg3gOQgagFgZAAIgGABQAKiVBPiSQCKkJELhnQgOAPgLATQgLASgFAUQgGAaAHAbQACALAFALQAYA5BBAYQA/AWBAgWQA/gXAcg1QAIgQAEgQQAJglgPgkQgJgagSgTQgVgWgggNQgSgIgOgEQAegGAggBQC5gLCpBbQBmA3BIBRQgJAJgGAPIgEALQgHAZAIAbIABADQANAgAeAOQAaAKAagHQgRAdgSAbQgkA3grAxQgHADAGgDIgYAMQgogIg+AEQiZAMi9BOQi9BPhzBjQg1AugWAmIgtALQgTAIg1APQhPAUg4AGQgZADgUAAIgSAAg");
	this.shape_5.setTransform(66.55,47.0427);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#C2011F").s().p("AjECoQhRhFAAhjQAAhiBRhGQBShFByAAQB0AABRBFQBRBGAABiQAABjhRBFQhRBGh0AAQhyAAhShGg");
	this.shape_6.setTransform(68.775,34.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate120, new cjs.Rectangle(0,0,133.1,94.1), null);


(lib.ppirate119 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#098771").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate119, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate118 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AiLGnQgIgHAKgvIACgLQgFAAgGgCIgBAAIABADIgeA1QgJABgFgJQgGgJATgsQADgFACgGIAEgGIgCgCIg6AmQgJgEAAgKQAAgLAmgcIALgIIAFgDIAAgFIgBAAIg5AQQgHgGADgKQADgLAtgPQAGgCAHgQQAIgQAMgHIAFgDIAUgNQAUhJAXhEIA1h1QB6lvArgRQARgHAeAKQAgAMAWAZQAhAlgMBDIAAABQgQAogaAxIh+DhIh+DlIAJARQACAHgBAGIAAABIAAALIADAMQAMAugIAIQgGAIgJgCIgPgwIgBABQgLANgSAFIAAACIAAgCIgKADIgVBMIgFAAQgFAAgFgFg");
	this.shape.setTransform(24.6931,42.8487);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate118, new cjs.Rectangle(0,0,49.4,85.7), null);


(lib.ppirate117 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#098771").s().p("AjBESQAwh1AxhpQB6luArgSQARgHAeAKQAgAMAWAaQAhAlgMBDQgQApgaAwIh+DiIhjDQg");
	this.shape.setTransform(19.3995,33.5809);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate117, new cjs.Rectangle(0,0,38.8,67.2), null);


(lib.ppirate116 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFF00").s().p("AABARQgEgEgEgJQgEgHAAgIQgBgGAEgCQADgCAFAFQAEAFAEAIQAEAIAAAIQABAGgDABIgCABQgDAAgEgEg");
	this.shape.setTransform(47.183,40.2363);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFF00").s().p("AgEAWQgEgBgBgHQAAgHACgIQADgJADgGQADgGAEABQAEABAAAIQABAGgCAJQgDAJgEAFQgCAFgDAAIgBAAg");
	this.shape_1.setTransform(42.2393,40.5755);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFF00").s().p("AgFAYQgEgKgBgNQgBgNACgJQADgKAFAAQAEgBADAJQAFAJABAOQABAMgDAKQgCAKgFAAIgBAAQgDAAgEgIg");
	this.shape_2.setTransform(44.8476,41.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgIAIQgDgDAAgFQAAgEADgDQAEgDAEgBQAFABADADQAEADAAAEQAAAFgEADQgDADgFABQgEgBgEgDg");
	this.shape_3.setTransform(44.25,36.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgIAIQgCgDAAgFQAAgEACgEQAEgDAEAAQAFAAADADQADAEAAAEQAAAFgDADQgDAEgFAAQgEAAgEgEg");
	this.shape_4.setTransform(43.25,23.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgHAIQgEgDAAgFQAAgEAEgDQADgDAEAAQAFAAADADQADADABAEQgBAFgDADQgDAEgFgBQgEABgDgEg");
	this.shape_5.setTransform(49.5,16);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgIAIQgCgDAAgFQAAgEACgDQAEgEAEAAQAFAAADAEQADADAAAEQAAAFgDADQgDADgFABQgEgBgEgDg");
	this.shape_6.setTransform(45.5,19.75);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgIAIQgDgDAAgFQAAgEADgEQAEgCAEAAQAFAAADACQAEAEAAAEQAAAFgEADQgDAEgFgBQgEABgEgEg");
	this.shape_7.setTransform(39.75,20.5);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgHAIQgEgDAAgFQAAgEAEgEQADgCAEAAQAFAAADACQADAEABAEQgBAFgDADQgDADgFAAQgEAAgDgDg");
	this.shape_8.setTransform(33.75,20.25);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AgIAIQgDgDAAgFQAAgEADgEQAEgCAEAAQAFAAADACQAEAEAAAEQAAAFgEADQgDAEgFgBQgEABgEgEg");
	this.shape_9.setTransform(28.5,17);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgQA3QgIgFgCgKIAAgEQgIgCgIgEQgVgKgEgTQgDgTARgSQASgRAcgEQAbgFAWAKQAXAKADAUQAEAUgSAQIgMAKIAAAEQACAKgFAHQgGAIgKACIgXAEIgDABQgHAAgGgFgAgXgMQgFABgDAEQgCAEABAEQABAFADACQAEADAFAAQAFgBADgEQADgEgBgEQgBgFgEgDQgDgCgEAAIgCAAgAAVgUQgFABgDAEQgDAEABAFQABAFAEACQAEADAFgBQAFgBACgDQAEgEgBgFQgBgFgFgCQgDgDgEAAIgBAAg");
	this.shape_10.setTransform(42.95,29.9,1,1,0,0,0,0.2,0);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFF00").s().p("AgsA4QgIgGgBgLQAAgKAHgIQAHgIALgBQALAAAIAGQAJAHAAALQAAAKgHAIQgHAHgLABIgCAAQgKAAgHgGgAARA0QgIgGgBgLQAAgKAHgIQAHgIALAAQALgBAJAHQAIAHAAAKQABALgHAHQgIAIgLAAIgBAAQgKAAgIgGgAhkAqQgIgHgBgKQAAgLAHgIQAHgGALgBQALAAAIAFQAJAHAAALQABAKgIAIQgHAIgLAAIgBAAQgKAAgIgGgABHAgQgIgHgBgKQAAgLAHgHQAHgHALgBQALgBAJAHQAIAGAAAKQABALgHAHQgIAIgLABIgCAAQgKAAgHgGgAiHgDQgIgGgBgLQAAgKAHgIQAHgIALAAQALgBAIAHQAIAHABAKQABALgIAHQgHAHgLABIgBAAQgLAAgHgGgABlgRQgIgGgBgLQgBgKAIgIQAHgIALgBQALAAAIAGQAIAHAAALQABAKgHAIQgHAIgLAAIgDAAQgJAAgHgGg");
	this.shape_11.setTransform(39.0046,16.6799);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFF00").s().p("AAcBeQgOgHAEgRQAJgYAGgUQAGgVgKACQgYAFgOgGQgVgHAEgHQAOgXABgHQAEgUgVgDQghgCgUgHQgagJAGgQIAKgPIBCACIBBADQBWBGgeBQQgPAoghAaQABgGgVgLg");
	this.shape_12.setTransform(10.3408,30.5214);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#098771").s().p("AkeFWIADACQAOAFAMgDQAOgDAMgKIAMgKIAVgPQAbgMAaARIANAJIAXANQAcAJAYgUIAMgKIAWgOQAagMAaARIAMAJIAGADIASAKQAdAJAXgUIAMgKIAVgPQAbgMAaASIAKAHIACABIAYANQAHADAHAAQAVABARgOIAFgFIACAYIhpAEQgVgKgWAKIgDACIiCAGQgTgJgVAKIgBAAIiGAGQgUgHgUAJIAAAAIhYAEgAkbDFIgHgEIgBgpIAIAFQAOAEAMgCQAOgDAMgLIAMgJIAVgQQAbgMAaASIANAIIAXAOQAcAJAYgVIAMgJIAWgPQAagMAaASIAMAIIAGAEIASAKQAdAJAXgUIAMgKIAVgQQAbgMAaASIAKAHIACABIAYAOQAHACAHABQARAAAOgJIACAMIACAZQgNALgQABQgKAAgKgDIgIgFIgFgDIgLgGIgMgIQgagSgbAMIgVAQIgMAKQgXAUgdgJIgSgKIgGgEIgMgIQgagSgaAMIgWAPIgMAJQgYAVgcgJIgXgOIgNgIQgagSgbAMIgVAQIgMAJQgLAJgLAEQgHABgGAAQgIAAgJgCgAkbgHIgNgHIgBgpIAOAIQAOAEAMgCQAOgDAMgLIAMgJIAVgQQAbgMAaASIANAIIAXAOQAcAJAYgVIAMgJIAWgPQAagMAaASIAMAIIAGAEIASAKQAdAJAXgUIAMgKIAVgQQAbgMAaASIAKAHIACABIAYAOQAHACAHABIAKgBIAAAFIAEAiIgIACQgKAAgKgDIgIgFIgFgDIgLgGIgMgIQgagSgbAMIgVAQIgMAKQgXAUgdgJIgSgKIgGgEIgMgIQgagSgaAMIgWAPIgMAJQgYAVgcgJIgXgOIgNgIQgagSgbAMIgVAQIgMAJQgLAJgLAEQgHABgGAAQgIAAgJgCgAj9j/QACgNgGgXQAOgCAMgLIAMgJIAVgQQAbgMAaASIANAIIAXAOQAcAJAYgVIAMgJIAWgPQAagMAaASIAMAIIAGAEIASAKQAdAJAXgUIAMgKIAVgQQAbgMAaASIAHAFIAAAQIAHAAIAJAhIgLgGIgMgIQgagSgbAMIgVAQIgMAKQgXAUgdgJIgSgKIgGgEIgMgIQgagSgaAMIgWAPIgMAJQgYAVgcgJIgXgOIgNgIQgagSgbAMIgVAQIgMAJQgLAJgLAEIAAgEg");
	this.shape_13.setTransform(44.8875,58.435);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#0BAD91").s().p("AkUGeIgDgCIgEiVIAHAEQAPAFAOgEQAMgEALgJIALgJIAWgQQAbgMAZASIANAIIAYAOQAcAJAYgVIALgJIAXgPQAagMAZASIANAIIAGAEIASAKQAcAJAXgUIAMgKIAWgQQAbgMAZASIANAIIALAGIAFADIAIAFQAKADAKAAQAPgBAOgLQAKBgADAoQAEA4gJgzIgCgKIABAKIgEAFQgSAOgUgBQgHAAgHgDIgYgNIgCgBIgLgHQgZgSgbAMIgWAPIgMAKQgXAUgcgJIgSgKIgGgDIgNgJQgZgRgaAMIgXAOIgLAKQgYAUgcgJIgYgNIgNgJQgZgRgbAMIgWAPIgLAKQgNAKgNADIgJABQgIAAgJgDgAkUDjIgIgFIgFinIANAHQAPAFAOgEQAMgEALgJIALgJIAWgQQAbgMAZASIANAIIAYAOQAcAJAYgVIALgJIAXgPQAagMAZASIANAIIAGAEIASAKQAcAJAXgUIAMgKIAWgQQAbgLAZARIANAIIALAGIAFADIAIAFQAKADAKAAIAIgCIABAFIABAMIAPCNQgOAJgRAAQgHgBgHgCIgYgOIgCgBIgLgHQgZgSgbAMIgWAQIgMAKQgXAUgcgJIgSgKIgGgEIgNgIQgZgSgaAMIgXAPIgLAJQgYAVgcgJIgYgOIgNgIQgZgSgbAMIgWAQIgLAJQgNALgNADIgJAAQgIAAgJgCgAkUAWIgOgIIgDh6QAPgFAOgPQASgTgBgiQAMgEALgJIALgJIAWgQQAbgMAZASIANAIIAYAOQAcAJAYgVIALgJIAXgPQAagMAZASIANAIIAGAEIASAKQAcAJAXgUIAMgKIAWgQQAbgMAZASIANAIIALAGIAAAAIAHAiIABAGQAKAwAJA5IAGAoIADAeIgJABQgHgBgHgCIgYgOIgCgBIgLgHQgZgSgbAMIgWAQIgMAKQgXATgcgJIgSgJIgGgEIgNgIQgZgSgaAMIgXAPIgLAIQgYAVgcgJIgYgNIgNgIQgZgSgbAMIgWAPIgLAJQgNALgNADIgJABQgIAAgJgDgAj6jdQgGgXgNgZQgNgZgTgPIgIgGIB8hTQB3gTBlABIAdACQAUgBAWAJQAIADALAIQA1gCAmB6IAAAKIgHgFQgZgSgbAMIgWAQIgMAKQgXAUgcgJIgSgKIgGgEIgNgIQgZgSgaAMIgXAPIgLAJQgYAVgcgJIgYgOIgNgIQgZgSgbAMIgWAQIgLAJQgMALgOACg");
	this.shape_14.setTransform(44.2034,51.4392);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFF00").s().p("AALCUQgLgHg2hbIgvhQIAHg9IAGgqIAMgQQAOgNAMATQAGALABAbQABAPAWACQAeADANAJQAPAKgMAPQgNARAAARQABARAPAGIAnAQQATAMgSAMQgYAPgFAIQgFAKAQAJQAcAQAOAOQAUAVgYAHQgdAJgRAAIgEAAQgQAAgMgHg");
	this.shape_15.setTransform(65.9545,15.5665);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate116, new cjs.Rectangle(0,0,76.2,93.6), null);


(lib.ppirate115 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#663300").s().p("Ai3BbIgGgIQhPhmAdiGQAfiJCFg2QCEg1CFA5QBLAhAWB4QAPBYgOCIQgjFCojAMQDGivhXhpg");
	this.shape.setTransform(25.35,125.5,1,1,0,0,0,-4.1,0.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFF00").s().p("Ag4DBQg2gQgWhEQgUhCAXhQQAYhQA2gtQA1guA3AQQA2APAWBFQAUBDgXBQQgZBQg2AtQgoAhgmAAQgPAAgOgEg");
	this.shape_1.setTransform(56.4767,98.9784);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#663300").s().p("AkIJTQjOg4h5lTQh6lSDcj1QDdj1EMAOQEMAOC7BxQC8BygDDGQgEDGgeAbQgHgXgKgZQg5hZhmhwIgFgGQAGAKAEAKIABACIAAACQAZBIhFBcQA0hmgigtQgNgRgagJIgDARQgaBxjDA1IACgBQCghSgqhTQgqBchaAwQguAXg5AMIBQiWQgxBLg4AtQhGA4hTAIIAEgUQgIAJgDAZQgCARAWBvQALA3ALA0IgEAKQgpAOAQCKQAQCLgiAVQgNAJgTAAQgdAAgpgVg");
	this.shape_2.setTransform(112.05,81.3,1,1,0,0,0,2,1.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFF00").s().p("Ag4B6QhNgkgjg8Qglg9AZgyQAYg0BGgKQBGgKBKAkQBMAkAkA8QAkA8gYAzQgYAyhGAMQgOACgPAAQg4AAg7gcg");
	this.shape_3.setTransform(155.288,35.6572);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#663300").s().p("AjTD1QhuhTg2hHQhJhhAbhNQAxiICCg+QCCg8B4BIQB2BFAWCAQABAFAAAFQARCFEHgYQj/EGjHAAQhkAAhWhAg");
	this.shape_4.setTransform(191.55,29.1,1,1,0,0,0,-1.1,-1.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate115, new cjs.Rectangle(0,0,235.6,162.1), null);


(lib.ppirate114 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("Ah4DiIgihIIgVAJIAIhqIBFBKIgpARIgBAAIABACIAKAJQAdAWAcgIQAdgIALgiQANgigMgnIg0iXIhgBiQgDAEgGAAQgGABgEgFQgEgDAAgFQAAgGAEgEIBXhaIgCAAQgLgDgJgFQgXgMgIgYIgBgEQgEgLABgLQAAgPAJgPIABgDQAFgIAHgGQAKgKARgFIADgBQAZgGAXANIADACQAWANAHAZQAHAZgLAWIgCAFIgBABIBwggQAFgBAFADQAFADABAFQACAFgCAFQgDAFgFABIiKAoQBZCgAbANQAdAOAcgIQAdgIALgiQAIgTgBgUIgkAQIgQhiIBgA+IgfAPIANAeQAMArgCAoQgBAmgpAUIglAcQgRAhgKAFQgFADgKgEQgNgGgMAAQgHABgrAJQgsAIgfAAQgkAAgIgNgAhyjVQgJACgGAGQgHAFgEAIQgFAIAAAJQgCAIADAJQAFASAQAKQAIAEAJABQAIABAJgDQASgFAJgQQAJgRgFgRQgFgSgQgJQgLgGgLAAQgGAAgHACg");
	this.shape.setTransform(77.9,43.45,1,1,0,0,0,-0.8,-0.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0BAD91").s().p("AsiJGIgQjzQAfAZAuALQBZAVBXgsQBXgrAkhTQAXgzAJgsIggg8QgGgOgJgMIgUgXIgdgiQh2iSA4iTQA4iUC4hZQC5haCTA0QCUA1A5DFIADAJQABAZALAYIAFAKQAOAdAWAUQAiAhA2AMQBYAVBXgsQBXgrArg5QAqg5gkhbIAAgIICbDpQhECUjFCsQjhALicAyQiKAshyBRQiZBqhzCpQieAhh+AAQheAAhNgSg");
	this.shape_1.setTransform(83,60.04);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#098771").s().p("AqaGaQgugLgfgZIgLgtQAfhWGDhNQgIAsgXAzQgkBThYArQg7Aeg7AAQgcAAgdgHgAGsiFQg2gMgighQEXkgB4A9IAAABQAkBbgrA5QgqA5hXArQg8Aeg7AAQgcAAgcgHg");
	this.shape_2.setTransform(75.5329,56.533);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate114, new cjs.Rectangle(0,0,164.9,120.1), null);


(lib.ppirate113 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate113, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate112 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#8A6262").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate112, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate111 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhXEGIhNoQIFJAGIhFIOg");
	this.shape.setTransform(16.5,26.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate111, new cjs.Rectangle(0,0,33,53.3), null);


(lib.ppirate110 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#336633").s().p("AjMA9IA2gvIARgQQAagZAWgZQAWgYATgXIAFgHQASgWATgiQAOgcAQgjQBuApBDBDIgPAkQgOAigSAhQgbAsgjApQgiAogsAkIgDACQglAggpAaIggATg");
	this.shape.setTransform(20.5,22.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate110, new cjs.Rectangle(0,0,41,45.2), null);


(lib.ppirate109 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#336633").s().p("Ai+CVIAJglQAJgkAPgkQAUguAdguQAdgsAlgpIADgDQAhglAkgfIAfgXQCNAHgMCNIguA3IgPASQgWAbgTAcQgSAbgQAaIgEAHQgPAZgOAkQgLAdgLAlQhygZhLg6g");
	this.shape.setTransform(19.1219,23.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate109, new cjs.Rectangle(0,0,38.3,46.4), null);


(lib.ppirate108 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAKDVIgSgJIAUgGIADgVIAKASIAWgDIgOAQIAKATIgTgIIgQAPgACgDLIgQAKIAGgSIgPgMIAUAAIAHgSIAFASIAUACIgQAKIAFATgAA8BhIgQALIAGgTIgPgMIATAAIAIgSIAGATIATABIgQALIAFAUgABxAXIgRAGIAKgPIgKgOIARAFIAKgNIAAAQIARAGIgRAGIAAARgAgqgQIgSAAIAOgMIgFgSIAPAKIAPgKIgFASIAPALIgSAAIgGARgAh0hCIgYgGIAWgKIgCgZIARASIAXgJIgMAWIARATIgZgFIgNAVgAB5hQIgWgIIAWgHIACgXIANATIAWgFIgOASIANAUIgXgJIgOASgAiAiPIgQAHIAIgPIgLgOIARADIAKgOIABARIARAEIgPAIIABASgAjHiWIgQAEIAJgNIgJgPIAQAFIAKgOIABASIAQAFIgQAGIAAARgAC7ifIgRgBIAOgLIgFgPIAPAJIANgJIgEAQIANALIgRAAIgGAPgACIjIIgQAHIAJgQIgMgNIARADIAJgPIADARIAQAFIgPAHIACASg");
	this.shape.setTransform(22.1,26.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("ADDEaQhmhVAChWIAAgSQgPAIgTAAIgIAAIAAAKQABBWhlBVIgqAbQAwiQAEgdQACgVAwgiQgMgNAAgQQAAgHACgGIgngWQhlg8g/hQQhAhQAwgkQAwgjAgAEQAgADBTCgIA5BxQAMgFANAAIADAAIAKh0QAOipAIABIANgZQB4ABACAiQADAsg2B6QgtBngYAbQAKANAAAQQAAAJgDAJQBBApADAZQAEAdAwCQIgrgbg");
	this.shape_1.setTransform(24.32,30.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#336633").s().p("AklhuQAPgFAOgPQATgUgCglQACgOgFgWQgGgXgNgZQgNgZgTgPIgIgGIB8hUQB3gTBlACIAdABQAUAAAWAIQAIADALAJQBlgFAyHFQAyHFgZiQIADAiIpHAZg");
	this.shape_2.setTransform(30.9529,45.0695);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate108, new cjs.Rectangle(0,0,61.9,87), null);


(lib.ppirate107 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate107, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate106 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3300").s().p("AiaJzQgUgYAAgiQgBgJACgIIgEAAQgGAKgJAJQgUATgcAAQgcAAgUgTQgUgSAAgaQAAgOAGgLIgGgFQgCALgKAIQgMALgSAAQgRAAgMgLQgMgKABgOQgBgOAMgLIADgCQgOgFgLgLQgXgVgCgeIgKAAQgYAAgQgLQgOgLgBgOIgKAAQgkAAgagdQgagdAAgqQAAgeANgXQABgMALgIIgMgKQgggjAAgyQAAghANgaQgIgEgJgJQgQgRAAgYQAAgZAQgSQARgSAYAAQAUAAAQAOQgOgXgFgbIgGAAQgUAAgNgLQgNgLAAgQQAAgPANgLQANgLAUAAIALABQADgKAFgKQgTgRAAgZQAAgZATgSQATgRAbAAQALAAAKADIABgFQgQgMAAgSQABgSARgNQAQgLAVgBIgBgMQAAgdALgVQALgUAPAAQAQAAALAUQAJAQACAUQAGgEAIgBQgEgNAAgOQAAgrAigeQAigeAvAAQAmAAAeAUIAMgIQgCgFABgHQgBgaAbgTQAbgTAmAAQAbAAAUAJIAIgLQAcglAoAAQAoAAAcAlQAPATAHAWQAMABALAFQAMgGAOAAQARAAAMAHQATgZAaAAQAeAAAUAhQAHALAFAMIAEgGQAUgXAcAAQAdAAAUAXQALANAEAPQALgJANAAQAVAAAQAXQAQAYAAAhQgBAOgCAMQAIAEAHAGQAHgFAJAAQAOAAALALQAJALABAQQgBAQgJALIgBAAIAGAIQAUAYAAAjQAAANgDAMQAIADAGAHQAOAPAAAUQAAAVgOAPQgOAOgUAAQgUAAgOgOQgJgJgCgMQgbgBgTgYQgIgLgFgNQgJgBgHgCIAAAFQgBAUgSANQgTAOgZAAQgaAAgTgOQgRgMgBgSIgHACQgHAOgLALQgaAbgmAAQgbAAgVgOIgMAFIAIAHQARAPAAAWQAAAVgRAPQgQAQgWAAQgYAAgQgQQgOgNgCgSIgFADQAJAPAAAUQAAAVgKAPQgJAQgOAAQgNAAgKgQQgGgKgCgMQgRAQgOATIAOAEQAbAJAAAOQAAAOgbAJQgXAHgcABIgKAXIALAFQAwAVAAAfQAAAfgwAVQgXALgcAFIAAACQAbADAUARQAYAUAAAeQAAAdgYAUQgXAVgiAAIgEAAQAABCAJBKQAEAOABARIAAAHIADAYQAMAFAKAMQAWAZAAAiQAAAigWAYQgUAZgeAAQgdAAgWgZgAmsFAIAFABIgDgEIgCADgAmTkuIAAACIACAAIAAgCIABgBIgDABg");
	this.shape.setTransform(62.9,65.175);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate106, new cjs.Rectangle(0,0,125.8,130.4), null);


(lib.ppirate105 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9966").s().p("AggAyQgOgVAAgdQAAgcAOgVQAOgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgOgVg");
	this.shape.setTransform(83.1,31.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_1.setTransform(35.55,46.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EDA64E").s().p("AAfAQQgMgPgTAAQgRAAgNAPQgHAIgDALQgDgJAAgJQAAgVANgPQANgPARAAQATAAAMAPQANAPAAAVQAAAJgCAJQgDgLgIgIg");
	this.shape_2.setTransform(7.45,42.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_3.setTransform(7.4097,43.2964);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_4.setTransform(36.1,13.6625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_5.setTransform(66.8,1.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CC0000").s().p("AhiAqQgKgEgaggQASAIgIgCQAvALB7g9QB9g+gzBOQgyBNgwAKQgKACgMAAQgpAAg5gZg");
	this.shape_6.setTransform(57.7353,45.9149);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D17E22").s().p("AguAUIAOgOQAKgKASgHQARgIAPgBQAPAAAEAIQADAIgKAJQgLAMgcgBQgbgBgMAEIgJABQAAAAABAAg");
	this.shape_7.setTransform(66.5542,28.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AiVB2QgTgMgKgZQgLgZAEgWQAEgWAQgHQAQgGATALQATANAJAWQAJAWgagPQgagPAIAvQAGAlgLAAQgDAAgEgDgACQgZQgJgCgKgXQgKgWAEgUQADgUAPgGQAOgGAQALQAQAMADAVQAEAVgWgJQgWgJADAbQADAZgHAAIgBAAg");
	this.shape_8.setTransform(52.2676,18.0528);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate105, new cjs.Rectangle(0,0,87.8,53.4), null);


(lib.ppirate104 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("Ai5KJIgeAOIAOgfIgWgZIAiAFIAQgeIAFAiIAiAHIgeAQIAEAigAmPIeIgeAOIAOgfIgXgYIAiAEIAQgeIAGAiIAiAGIgeAQIAEAigAiyG1IgaAJIAOgXIgQgWIAaAGIAPgWIADAbIAbAIIgaAKIABAcgAkUCQIgxgBIAngeIgOguIAoAbIAogbIgOAvIAnAeIgyAAIgQAugAmTByIgZACIASgSIgKgYIAWAMIAUgRIgFAaIAXANIgaAEIgGAZgAmDgeIgdgIIAbgMIgCgdIAUAWIAcgLIgOAaIATAXIgdgHIgQAZgAjThiIgugCIAkgcIgMgsIAmAaIAlgaIgNAsIAlAcIguACIgPArgAl1jfIgdgHIAbgNIgBgeIAUAWIAbgLIgPAaIAUAYIgegGIgPAZgAgPk+Ig3gFIAugeIgNg2IAqAiIAwgcIgUA0IAqAkIg3gCIgVAygAjLljIg4AJIAmgqIgZgzIAzAXIApgoIgGA5IAyAaIg4ALIgJA5gAEdnVIgZAKIANgYIgRgVIAbAGIAQgWIABAbIAbAHIgZALIABAbgAgDoiIgoAPIAWglIgagjIAqAKIAZgjIACArIAqANIgoAQIABAsgACdpcIgngJIAlgSIgEgpIAdAeIAmgQIgUAkIAbAfIgpgHIgVAjgAGFpkIgagOIAcgFIAGgcIANAZIAdgEIgUAVIANAaIgagMIgVATg");
	this.shape.setTransform(48.65,77.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#284F28").s().p("AgUBCQgwhSgPhOIBzB7IgKiSQA8BWACB9IhdAYg");
	this.shape_1.setTransform(24.65,103.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#336633").s().p("AhGBCQgdgbAAgnQAAglAdgcQAdgbApAAQApAAAdAbQAeAcAAAlQAAAngeAbQgdAbgpAAQgpAAgdgbg");
	this.shape_2.setTransform(35.05,123.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#284F28").s().p("AgHgoIg6CHQgPhoA3hxIBfAXIgPAzQAGBfgWBLg");
	this.shape_3.setTransform(32.8904,138.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#284F28").s().p("AAVglIiKAyQBChSB2gmIAzBVIgwAYQhABGhGAkg");
	this.shape_4.setTransform(18.3,129.1875);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgJQAIgIAKAAQALAAAIAIQAIAJAAALQAAAMgIAIQgIAJgLgBQgKABgIgJg");
	this.shape_5.setTransform(65.275,54.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgIQAIgJAKABQALgBAIAJQAIAIAAALQAAAMgIAIQgIAJgLgBQgKABgIgJg");
	this.shape_6.setTransform(105.675,29.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgIQAIgJAKAAQALAAAIAJQAIAIAAALQAAAMgIAIQgIAJgLgBQgKABgIgJg");
	this.shape_7.setTransform(78.525,48.25);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgIQAIgJAKABQALgBAIAJQAIAIAAALQAAAMgIAIQgIAIgLAAQgKAAgIgIg");
	this.shape_8.setTransform(39.225,97.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgIQAIgJAKABQALgBAIAJQAIAIAAALQAAAMgIAIQgIAIgLAAQgKAAgIgIg");
	this.shape_9.setTransform(61.325,57.95);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgJQAIgHAKgBQALABAIAHQAIAJAAALQAAAMgIAIQgIAJgLAAQgKAAgIgJg");
	this.shape_10.setTransform(80.625,42.6);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgJQAIgHAKgBQALABAIAHQAIAJAAALQAAAMgIAIQgIAJgLAAQgKAAgIgJg");
	this.shape_11.setTransform(92.025,33.7);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_12.setTransform(111.125,34.475);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_13.setTransform(46.875,85.175);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_14.setTransform(64.725,62.675);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_15.setTransform(100.075,36.575);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_16.setTransform(87.575,45.875);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_17.setTransform(92.575,39.775);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_18.setTransform(41.475,102.625);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_19.setTransform(51.475,70.825);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FF3300").s().p("AgSAUQgIgIAAgMQAAgLAIgJQAIgHAKAAQALAAAIAHQAIAJAAALQAAAMgIAIQgIAJgLAAQgKAAgIgJg");
	this.shape_20.setTransform(115.975,27.6);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FF3300").s().p("AgoAoQgQgQAAgYQAAgWAQgRQARgRAXAAQAXAAARARQARARAAAWQAAAYgRAQQgRARgXAAQgXAAgRgRg");
	this.shape_21.setTransform(71.125,51.175);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#336633").s().p("AhLCDQgihGAUhSQAUhSA+gvQAYgSAagJQASATAOAcQAjBGgUBRQgUBTg/AvQgZATgYAIQgUgUgNgbg");
	this.shape_22.setTransform(32.6049,143.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#336633").s().p("AhaB5QgggCgYgJQgDgcAIgeQAThKBEgzQBDgyBNADQAfACAaALQACAagIAeQgSBLhEAzQg9AuhHAAIgNAAg");
	this.shape_23.setTransform(14.7532,130.7821);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#284F28").s().p("AhKBBQgfgaAAgnQAAgmAfgbQAfgbArAAQAsAAAfAbQAeAbABAmQgBAngeAaQgfAcgsAAQgrAAgfgcg");
	this.shape_24.setTransform(32.4,119.05);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#284F28").s().p("AiYAxICkgpIiFg+QBygqCUCIIAMAVQhDgmhUAjQgdAHgeAAQgwAAgvgQg");
	this.shape_25.setTransform(103.825,21.1553);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#336633").s().p("ApECoQgTkzCajSQCbjTEeg+QEdg/C9CaQC9Cah+BHQr+DigWLRQkxilgUk0g");
	this.shape_26.setTransform(60.8464,64.1205);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate104, new cjs.Rectangle(0,0,119.2,160.8), null);


(lib.ppirate103 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AhcAXQgGgGAAgJQAAgJAGgGQAHgHAIAAQAKAAAFAHQAHAGAAAJQAAAJgHAGQgFAHgKAAQgIAAgHgHgAA+AJQgGgHAAgIQAAgKAGgHQAHgGAJAAQAIAAAGAGQAHAHAAAKQAAAIgHAHQgGAGgIAAQgJAAgHgGg");
	this.shape.setTransform(32.5,23.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("Aj7AkQgFgKAMgQQAOgOAYgNQAYgMAUgCQAVgCAFAKQAFAJgOAPQgMAQgYAMQgYANgVABIgIABQgNAAgEgIgADNAHQgUgFgNgLQgOgKABgKQAAgKAOgDQAOgDAUAGQAUAGANAJQANAMAAAKQAAAIgPADIgKACQgKAAgNgEg");
	this.shape_1.setTransform(25.6036,5.3731);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#33CCFF").s().p("ABzDjIgGgOQghhNgJiBQgJiMAaiUQAgAGAXAHQgLBFABAwIgwAeIBUARQAIA3gFBLQgEBNgNBEIgGBvQgPgZgPgegAgeCVQABgRgRgvQgQgwghhnIBGgwIg8gaQgWgrgdgnQgQgVgRgRIAMgIIA3gIQARASAQAVQBqCMAADFQAABggZBSg");
	this.shape_2.setTransform(28.2352,28.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CC0000").s().p("Akmh3QAPgFAPgPQASgUgBglQACgNgGgXQgFgXgNgZQgNgZgUgPIgHgGIBwhLQARARAQAVQAdAnAWArIA8AaIhGAvQAhBpAQAvQARAwgBAPIArCCQgbBXg3BIIhMBWQgRANgnAOIgzACgAEjFjQhXhagmgxQgZgggYgrIAHhwQAMhDAFhMQAEhMgIg4IhUgRIAwgdQgBgwALhGIAFACIAIACQAiALAKAMQBFBNAmFdQASChAIBVIABAHQACAUAGArIgFABQgHAAgHgFg");
	this.shape_3.setTransform(31.025,42.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AjnGVIBMhWQA3hIAbhYQAZhSAAhfQAAjGhriMQgQgVgRgSQBXgKBOABIAcABQAUAAAWAIIAHADIALAIIgHgCIgFgBQgXgHgfgHQgaCUAJCNQAICBAhBNIAGAOQAPAeAPAZQAYArAZAhQAlAxBYBZQkpAVioAHQABAAAAAAQABgBAAAAQAAAAAAAAQgBAAAAABg");
	this.shape_4.setTransform(36.8625,40.5321);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate103, new cjs.Rectangle(0,0,62.1,83.9), null);


(lib.ppirate102 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate102, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate101 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6633").s().p("AhHBCQg3hNgIhLQAehbA3gBQAJBNAmBBIB5DTIAQAEQiWgjg4hOg");
	this.shape.setTransform(49.55,82.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#261806").s().p("AjjLGQgQgFAugUQBQgkABirQAAgygGhTQgjBbhcAtQgpAUgPgFQgQgFAtgVQBRgkABiqQAAhCgLh4QgOiRgIjOQgIjOCsiHQCqiHBuA3QAugaAbAlQARAZADAqIAAAFIABAMIAAAFIgBAOIgBALQgEAsgQArIAGADQAJgFAEgcQgOFYhHAzQhaBBgbBWQgMAlgDA6QgCAjgBBUQgGC2hCChQgFhQgGg3QgKhpgVCMQgVCQh7A8QghAQgRAAIgHgBg");
	this.shape_1.setTransform(31.0423,141.3437);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#261806").s().p("AErDNQgviIhIgoQhIgniJg2QiKg2AEgaQhDgdhzAhQh0AgBHiQQBGiQCmAGQClAFCPBBQCPBAA7CdQA6CcADA4QAFBkgpBjQgUAxgWAfQAGgzguiIg");
	this.shape_2.setTransform(131.0614,39.138);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#261806").s().p("AiqGyQjbjPARkBQARkBCHhkQCHhkCZgJQCZgICZDAQkBgGgiHgQgYFPhxAAQgyAAhCg/g");
	this.shape_3.setTransform(81.5149,58.6694);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate101, new cjs.Rectangle(0,0,172.9,212.5), null);


(lib.ppirate100 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#33CCFF").s().p("Ag2A2QAWgSASgbQgdAAgfAHQgbgaAfgOQAjAMAgAEQAPgbALgkQAdgQAFAmQgXAVgRAWQAgACAcgHQAXARgbAWQgfgPgkgDQgTAfgHAiQgHACgGAAQgVAAAAgXg");
	this.shape.setTransform(75.9433,29.1318);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2AA9D4").s().p("AgNBDQgXgHgQgWIAAgBQgQgWABgXQACgZARgMIAWgPQASgMAVAGQAYAHAQAXIAAAAQAQAWgCAXQAAAZgTAMIgUAPQgMAIgNAAQgHAAgJgCg");
	this.shape_1.setTransform(34.1,80.8865);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#33CCFF").s().p("AgxBAIBIiYIAbAKIgdCnQgmgpggAQg");
	this.shape_2.setTransform(31.05,90.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#33CCFF").s().p("AhTAAICahBIANAZIiDBqQgCg4gigKg");
	this.shape_3.setTransform(26.825,88.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#33CCFF").s().p("An2DaQFPnjKYAKIAGBGQo6AGl2Gzg");
	this.shape_4.setTransform(80.2,57.5889);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#CC0000").s().p("ArpFxQglhOCsjPQCbj3EwieQE5iEEaArQEHADAmBNQAqBijHB7QjTBVlYAyQkRDvjiB3QhrAmhEAAQhQAAgYg1g");
	this.shape_5.setTransform(75.2555,42.1432);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate100, new cjs.Rectangle(0,0,150.5,99.3), null);


(lib.ppirate99 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#2AA9D4").s().p("AANBOIABgfIgZgCIgBAfIg2gIIADgiIgWgFIgEAeQgRgGgRgHIAih/QBaAwBpgPIASB+IghADIAAAAIgEghIgTAAIgBAiIgDAAQgeAAgVgEg");
	this.shape.setTransform(12.375,59.2631);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CCFF").s().p("ABYDbIgIgDQgYgIgngRIgmgTQhLgjgwgNIgDAAIAAgBQgXgYATgjQATglAHgmQAHgngCgpIgCgrQgEg6gHgdIAAAAIC1AQQgPCIgGCBIBlBeQAeAUADAZIgKAHQgUAQgXAAQgKAAgKgDg");
	this.shape_1.setTransform(17.1753,77.314);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("Ah8EMQgChSgDgeQgLh6ADicQAdhMAagjQAagiAbgJQAagJAnAEQAoAEAhAkQAhAlgEAxQg2DdgcDZIAAABg");
	this.shape_2.setTransform(16.3099,28.3407);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate99, new cjs.Rectangle(0,0,33.3,99.5), null);


(lib.ppirate98 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AhoEJQgggLgWgaQg/hEBSiFQBSiDAvg0QAvg0ABgcIACgYICSgKQgBAMgMAyQgTBSgHASQiiFngqARQgHADgKAAQgNAAgRgGg");
	this.shape.setTransform(18.6359,41.8688);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CCFF").s().p("AghhOIB6AyIggBhIiRAKg");
	this.shape_1.setTransform(31.6,7.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate98, new cjs.Rectangle(0,0,40.5,69), null);


(lib.ppirate97 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape.setTransform(19.6,84.05,1,1,0,0,0,-0.1,0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_1.setTransform(19.8,79.1,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_2.setTransform(19.75,74.25,1,1,0,0,0,-0.1,0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF9900").s().p("AAfCFQgFgCgBgFIgBgBIgBAAQgFACgEgCQgDgCgDgFQgCgEACgFQADgFAEgCQAFgBAEABIAKgWIgaADQAAAEgDACQgCAEgFABQgFAAgFgDQgDgDAAgFQgBgGAEgEIAAAAIAAgBQgFgDAAgFQAAgFACgEQAEgEAFgBQAGAAACADQADADAAAEIAngDIAPgjQgDgCgBgFQgCgEACgFQACgEAFgCQAFAAAEAAQAFACABAFQAAAAAAABQABAAAAAAQAAAAAAAAQAAAAAAAAIABAAQAFgCAEACQAFADABAEQACAFgCAEQgBAFgFABQgDACgFgBIgKAXIAYgCQAAgFADgDQAEgDAEgBIAIACQAGAEgBAEQABAGgEAEIAAABIABABQAEACAAAFQABAFgEAEQgCAFgFAAQgGABgEgEIgEgFIglAEIgPAiQADACABACQACAFgCAFQgCAEgFACIgFABIgFgBgAgZAUQgLgDgHgJIgDgFIgUADQgeAAgPgTQgPgUALgdQAKgdAdgUQAdgVAggBQAdAAAPAUQAOAUgLAdQgDAKgFAIQABACACACQAHAKgCALQgCANgKAHIgXAQQgHAGgIAAIgHgBgAhFg0QgEADgCAHQAAAGADAEQADAFAHACQAGABAFgDQAFgEABgGQABgHgEgFQgDgFgGAAIgEgBQgEAAgEADgAgXhVQgEAEgCAGQgBAGADAFQAEAFAHABQAGABAEgDQAGgDAAgHQABgGgDgFQgDgFgHgBIgDAAQgEAAgEACg");
	this.shape_3.setTransform(25.7619,24.4625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000B0F").s().p("AAmECQgNgJgJgSIgGgMIABgFIgHgMQgSgfgRgDIgjgGQgTgDgvAMQgvANhdA2IgjAWIgyiXQg+i8ABgJICjhRQCvhRA5gGQAigEAagBQAggBAQADQAoAKgVAqQgbA0gRBFIAAABIBDAGQAtgCAdgbQAcgbArgLQAqgLAXgEQgrAegjAqQgQATgfAPQgXAKgCASQgDAWAQgFQAIgCAIgGIguA2IgGARQACAPAygRQAxgSCbAPQisAvixB4IAAACQgFAtgQAAQgGAAgGgEg");
	this.shape_4.setTransform(41.9492,26.2402);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#781E1D").s().p("Ag6ltIAYgDIBdLdIgYAEg");
	this.shape_5.setTransform(15.325,77.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate97, new cjs.Rectangle(0,0,83.9,114.2), null);


(lib.ppirate96 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6600").s().p("AAHDYQiHgMgqgzQgpg0gdgsQgcgtgDg3QgCg4BehjIChgRQAwgFBEAXQAYAaAZAoQAZAogPAwQgjA1ADAgQACAaCRgKQh5Cfh/AAIgRgBg");
	this.shape_1.setTransform(108.9468,83.7918);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate96, new cjs.Rectangle(0,0,136.2,107), null);


(lib.ppirate95 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate95, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate94 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate94, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate93 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate93, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate92 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D49D67").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate92, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate91 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape.setTransform(56.7391,53.4833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate91, new cjs.Rectangle(0,0,113.5,107), null);


(lib.ppirate90 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("Ah9BxIgOgEQirgriMiqQCACJDfA8QDWA6D9jPIgtAoQAsggAiggIAVgXIABgBIAbgXIgIARQghBAhSBAQiaBuiqAAQg+AAhCgPg");
	this.shape.setTransform(45.05,12.8093);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate90, new cjs.Rectangle(0,0,90.1,25.6), null);


(lib.ppirate89 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6600").s().p("AkCBuQCQgQgCgaQgEgggsguQgXgsARgsQARgsATgeQBAgjAwgDIChgOQBvBRAHA4QAHA3gTAwQgUAxgfA6QggA6iEAlQgaAHgaAAQhuAAh+hzg");
	this.shape.setTransform(25.9175,129.735);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6600").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCMgOBIQgdhghNhmQhhhGg/gYQhAgYg7ACQg7ADgogHQiNBvgtA3QgtA3gNAXQgNAYgGANQgGAMgCAZQgCARAWBvQAKA3AMA0IgEAKQgpAOAJB/QAHBwgtAAQgGAAgGgCg");
	this.shape_1.setTransform(67.1325,58.5792);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6600").s().p("AgMD0QgMgJgLgRQgJgPgMALQgMAKg4gGQg4gGAphrQAohqhViDQhYhvgBgMQABACBFBAQBWBRBHAsQBGArBJBOQBIBPBpAlIgCAxQgBAMACAEIgegJQgxgOgkAZQgWAPgNgKQgHgFgJgVQgIgSgHgBQgLgCgUAbQgWAfgYAAQgOAAgNgMg");
	this.shape_2.setTransform(86.475,25.6028);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate89, new cjs.Rectangle(0,0,127.9,152.2), null);


(lib.ppirate88 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6600").s().p("Al9GoIgWCoQgNgLgMgXQgaguAAg4QAAg5gnA+QgUAfgTArIgBkEQAOhhhhDgIBQkmIhrAtQADgXAHgXQAPguASgDQATgCgkgdIgpgbIBOgYQg8hQgHiBIB+B5QhKh7A4hKIAZBWQACg8AuhhQAthjBqhFQBqhFgQAvQgQAugYAqQDzkBEsCgIh+BGQD4gwCkCtIiAAIIB4BeQB0BfgPgEQhMgeh7ADQgFAKBlBWQrDgog0BcQg0BbCmFGQh1h/gRCbIgPCdIgMBug");
	this.shape.setTransform(65.8664,64.1399);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate88, new cjs.Rectangle(0,0,131.8,128.3), null);


(lib.ppirate87 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#261806").s().p("AjQLHIAAAAIAAAAgAkCKcQADADg1ABQgpABgHACQACgFAEgbQADgdADgDIhGAMQg+AMgDAEQAMgVAXgYQAWgYgMgNQhFgVgZgCQgsgEgGABQAZgYAVgZQAKgLAMAAIhfggIA9gxIhdgIIBNhAIgdgOQgegPgDAAIAMgTQANgTAEADIhzhkIAegXQAfgXAEADQACADgihRQgkhQADACIAQg8QARg7ADAEQADAEBBidQA3iFAvgPIACgRQAEgjADADIARAdQAPAZADADQADADALhDQALhDAEACIAOAaQALAWADACQADAEAPgtQAPguADACIBIBHQADADAZhGQAahHADACIAZAaIAZAYQADAEAWgjQAWgkADADIAyAyQACADAhgjQAhgjADADQADADAAAaQABAZADADQADADAogfQAoggACADIASAgQAPAdADADQACADA6gYQA6gZADAEQADADAEAaQAEAZADACQADAEAogOQAogOADADQADADAEAsQAEArADADQADAEAsggQArgfADACQADADABAdQAAAdADADQADADAlAIQAlAIACACQADAEgHAPQgGAOADADQADADAdAPQAdAPADADQADADgKATQgLASAEADQAGAGBKAfQgUAJgNAPQgOAPADADIAqAuQAmAqgGAAQgHgBgeAJQgeAJgFAFIBlBOIhegKIABAIIAAADIA8BrIg0gLQgBA+gLA0Qgehqhlh3QhAAyhPgkIAHAuIhAgdIgIBOIg3gmQgxBGheAQIAPg6QgaAig9AkQg7AlgjgOQgjgOgKAMQgIAKgDAYQgBALAIAtIA1BFIgoAAIAAADIAQBQIAqA4Ig9gDIABADQgHAOgDAYIA2BGIg7AAQADAHAAAHIABAQIBVCNIheg1QgIARgQgDQgpCNAGAGg");
	this.shape.setTransform(73.85,73.4,1,1,0,0,0,3,2.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate87, new cjs.Rectangle(0,0,141.8,142.2), null);


(lib.ppirate86 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FC8F2A").s().p("AiBB8QgvhYgCg/QAKAHBCAeQBMAiABADQAJg3AMgYQALgXACgaQACgbAQAyQAQAyACAEQACAEBBhOQBChPABADQACADgLBYQgKBWADAEQAAABhuAoQhGAahjA+QgEgOgJgSg");
	this.shape.setTransform(39.9154,15.5445);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FC8F2A").s().p("Ag/CcIhbgcQAMAABIgNQBRgRACACIgxhjQgyhiAFACQAEACA6A3IA8A3QADACAJhlQAIhmACACQAEACAqBOQAqBNAEACQABAAhCBfQhDBhAHAOIAAAAQgFAAhYgbg");
	this.shape_1.setTransform(15.5257,29.9373);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FC8F2A").s().p("AjRIzQkzgfhXk8QhXk7DnjrQDmjrDogEQDpgDCrBtQCrBtAlDEQAOBNgCBDIgoBjQg/ifg2g1QhYA1hPglIAHAvIg/geIgIBTIg2gpQgxBJhcAQIAOg8QgZAkg8AnQg7AngjgPQgigPgLANQgHAKgDAaQgCASAWB0QAKA7AMA2Ig0CRQAFAJgLA0IgEAIIgNgEIgEALIAEgLg");
	this.shape_2.setTransform(66.3702,66.2946);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate86, new cjs.Rectangle(0,0,129.1,123.7), null);


(lib.ppirate85 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#381B1D").s().p("Ai7JtQgFgEgBgGIgEABIgFAAQgbABgTgUIgBAAIgKgDQgJADgLAAQgbABgTgTQgKgJgFgLIgKgGQgKAEgMABQgcABgTgUQgTgSAAgcIgFgDIgBAAQgbABgTgTQgUgTAAgdIAAAAIgBgCIgBAAQgcABgTgTQgUgTAAgdIACgKQgPgIgMgMQggggAAgvQAAgRAEgOIgIgIQggggAAgvIABgLIgGgTQgcgfAAgsQAAguAggjIAEgDQgLgWAAgbQAAgvAggjQASgTAVgJIAAgEQAAgcATgWQAOgOASgFIgBgHQAAgvAggjQAcgeAmgFQAFgSAMgNQAUgVAbgBQALAAALADQAHgXARgTQAhgiAtgCQAegBAYANIALgOQAhgjAugBQAogCAfAZQAHgOALgNQAhgiAsgCQAugCAgAgQAIAIAGAJQAagTAigBQAtgCAgAfIAHAIQAYgPAdgBQAugCAgAgQAJAIAGAKIAJgBQAugCAgAhQAOAOAIARQAdAGAXAWQAdAcADApQAWABAQARQAUATAAAcQAAAUgKARQANAEAKALQAUATAAAdQAAAdgUAUIgFAGIAAACQAOARAAAYQAAAUgJAQIAAAIIADADQAUATAAAcQAAAcgUAVIgGAHQAJAJAAAOQAAAOgJAKQgEAEgEADIAAAAQAIAIAAAKQAAAKgIAHQgGAHgKAAQgGABgFgDIgFAKIgCgDIABgLQgGgHAAgKQAAgJAHgIIAAgBIgHgGQgKgJAAgOQAAgHADgFQgTgDgOgOQgTgUAAgbQAAgNAEgLIgEAAQgIAAgHgKQgDgFgBgGQgKgEgJgHQgMgLgCgPQgaAAgSgSQgJgJgFgKQgIACgJAAQgKAAgIgBQgEARgOAPQgTAUgbABQgYABgSgOQgEAIgHAHQgTAUgbABQgcACgTgUQgGgGgEgHIgJACQgDAZgRASQgTAVgbABQgcABgTgTIgIgKIgFACQgHALgKALQggAigsACIgCAAQgEAlgbAcQgLANgOAJIAAAFQAAAcgUAVQgTAVgbABIgMAAIAEAWQAUADAPAPQAUATAAAcQAAAdgUAVIgLAJIAHAgIAJAIQAUAUAAAcQAAAdgUAUQgNAPgQAFIAEAEQAUATAAAdQAAAcgUAVQgGAHgHAEIABAIQAAAKgHAHQgGAHgKABIgBAAQgJAAgGgHg");
	this.shape.setTransform(70.575,62.7459);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate85, new cjs.Rectangle(0,0,141.2,125.5), null);


(lib.ppirate84 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#56350D").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCNgOBHQgfhphkh4QhAAzhQgkIAHAtIg/gcIgJBOIg3gnQgxBHhdAOIAOg5QgZAjg8AkQg9AlgigOQgjgPgLANQgIAJgCAZQgCARAWBvQAKA3AMA0IgEAKQgpAOAJB/QAHBwgtAAQgGAAgGgCg");
	this.shape.setTransform(62.55,60.85,1,1,0,0,0,1.8,3.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate84, new cjs.Rectangle(0,0,121.6,114.4), null);


(lib.ppirate83 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AigEhQgegegkgsIgqAyIAAgfIAhgoQAgiLDAhlIABgBIABAAIEDkqIATAAQgzBcjQDZQBEBZAPBQQARBagfA7QghA9hKADIgGAAQhHAAg3g5g");
	this.shape.setTransform(41.4,34.5801);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AghAyQgNgVAAgdQAAgcANgVQAPgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgPgVg");
	this.shape_1.setTransform(83.1,63.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_2.setTransform(35.55,78.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EDA64E").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgJAAgJQAAgVANgPQANgPARAAQASAAAOAPQAMAPAAAVQAAAJgCAJQgEgLgGgIg");
	this.shape_3.setTransform(7.45,74.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_4.setTransform(7.4097,75.2964);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgzAZIABgFQAQgVAdgPQAcgOAaACIADAKQgXABgdANQgdALgPAWg");
	this.shape_5.setTransform(36.1,45.6625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgCABQgfACgVAJIgDgKQAYgNAfAAQAgAAAYANIADADIgEAHQgYgMgfABg");
	this.shape_6.setTransform(66.8,33.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CC0000").s().p("Ag0A5QglgBgWgQQgVgQAAgXQAAgWAPgNQAOgMgDAuQgDAuCJhDQCKhEgsA9QgsA7gvAOQgqANgiAAIgHgBg");
	this.shape_7.setTransform(59.3319,81.408);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D17E22").s().p("AguAUIAOgOQAKgKASgHQARgIAPgBQAPAAAEAIQADAIgKAJQgLAMgcgBQgbgBgMAEIgJABQAAAAABAAg");
	this.shape_8.setTransform(66.5542,60.3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_9.setTransform(53.0419,50.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate83, new cjs.Rectangle(0,0,87.8,87.2), null);


(lib.ppirate82 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9966").s().p("AghAyQgNgVAAgdQAAgcANgVQAPgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgPgVg");
	this.shape.setTransform(83.1,31.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_1.setTransform(35.55,46.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B38457").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_2.setTransform(7.45,42.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D49D67").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_3.setTransform(7.4097,43.2964);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#651E1A").s().p("AgzAZIABgFQAPgVAegPQAcgOAaACIADAKQgWABgeANQgdALgPAWg");
	this.shape_4.setTransform(35.85,13.6625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgBABQghACgUAJIgCgKQAWgNAhAAQAgAAAXANIADADIgEAHQgXgMgfABg");
	this.shape_5.setTransform(66.55,1.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B38457").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_6.setTransform(66.3042,28.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CC0000").s().p("Ag0A5QglgBgWgQQgVgQAAgXQAAgWAPgNQAOgMgDAuQgDAuCJhDQCKhEgsA9QgsA7gvAOQgqANgiAAIgHgBg");
	this.shape_7.setTransform(59.0819,49.408);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(52.7919,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate82, new cjs.Rectangle(0,0,87.8,55.2), null);


(lib.ppirate81 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9966").s().p("AghAyQgNgVAAgdQAAgcANgVQAPgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgPgVg");
	this.shape.setTransform(83.1,31.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_1.setTransform(35.55,46.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EDA64E").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_2.setTransform(7.45,42.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_3.setTransform(7.4097,43.2964);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#651E1A").s().p("AgzAZIABgFQAQgVAdgPQAcgOAaACIADAKQgXABgdANQgdALgPAWg");
	this.shape_4.setTransform(36.1,13.6625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgCABQgfACgVAJIgDgKQAYgNAfAAQAgAAAYANIADADIgEAHQgYgMgfABg");
	this.shape_5.setTransform(66.8,1.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D17E22").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_6.setTransform(66.5542,28.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CC0000").s().p("Ag0A5QglgBgWgQQgVgQAAgXQAAgWAPgNQAOgMgDAuQgDAuCJhDQCKhEgsA9QgsA7gvAOQgqANgiAAIgHgBg");
	this.shape_7.setTransform(59.3319,49.408);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate81, new cjs.Rectangle(0,0,87.8,55.2), null);


(lib.ppirate80 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9966").s().p("AghAyQgNgVAAgdQAAgcANgVQAPgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgPgVg");
	this.shape.setTransform(83.1,31.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_1.setTransform(35.55,46.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EDA64E").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_2.setTransform(7.45,42.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_3.setTransform(7.4097,43.2964);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#651E1A").s().p("AgzAZIABgFQAQgVAdgPQAcgOAaACIADAKQgXABgdANQgdALgPAWg");
	this.shape_4.setTransform(36.1,13.6625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgCABQgfACgVAJIgDgKQAYgNAfAAQAgAAAYANIADADIgEAHQgYgMgfABg");
	this.shape_5.setTransform(66.8,1.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D17E22").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_6.setTransform(66.5542,28.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CC0000").s().p("Ag0A5QglgBgWgQQgVgQAAgXQAAgWAPgNQAOgMgDAuQgDAuCJhDQCKhEgsA9QgsA7gvAOQgqANgiAAIgHgBg");
	this.shape_7.setTransform(59.3319,49.408);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate80, new cjs.Rectangle(0,0,87.8,55.2), null);


(lib.ppirate79 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6600").s().p("AgfDIQgFgEgngqIgqgvQgDgDgWAjQgXAjgCgDIgngyIgogyQgCgCgXAfQgWAggDgEQgCgCgPg2QgPg3gDgCQD5BSCmhvQCohxAXhIIA5ArQgFABgbAcQgdAfgDgDQgDgDAVAyQAVAxgDgDQgCgCgpACQgoADgDgDQgDgCADAsQACAtgCgDQgDgCg6gTQg6gSgDgDQgDgCAAA8QgBA7gDgDIg1gjQgyghgDgEQgDgCgEBAQgEA8gDAAIAAAAg");
	this.shape.setTransform(60.925,67.3591);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AghAyQgNgVAAgdQAAgcANgVQAPgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgPgVg");
	this.shape_1.setTransform(83.1,31.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_2.setTransform(35.55,46.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EDA64E").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_3.setTransform(7.45,42.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_4.setTransform(7.4097,43.2964);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgzAZIABgFQAQgVAdgPQAcgOAaACIADAKQgXABgdANQgdALgPAWg");
	this.shape_5.setTransform(36.1,13.6625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgCABQgfACgVAJIgDgKQAYgNAfAAQAgAAAYANIADADIgEAHQgYgMgfABg");
	this.shape_6.setTransform(66.8,1.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D17E22").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_7.setTransform(66.5542,28.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CC0000").s().p("Ag0A5QglgBgWgQQgVgQAAgXQAAgWAPgNQAOgMgDAuQgDAuCJhDQCKhEgsA9QgsA7gvAOQgqANgiAAIgHgBg");
	this.shape_8.setTransform(59.3319,49.408);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_9.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate79, new cjs.Rectangle(0,0,94.2,87.4), null);


(lib.ppirate78 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9966").s().p("AghAyQgNgVAAgdQAAgcANgVQAPgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgPgVg");
	this.shape.setTransform(83.1,31.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_1.setTransform(35.55,46.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EDA64E").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_2.setTransform(7.45,42.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_3.setTransform(7.4097,43.2964);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#651E1A").s().p("AgzAZIABgFQAQgVAdgPQAcgOAaACIADAKQgXABgdANQgdALgPAWg");
	this.shape_4.setTransform(36.1,13.6625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgCABQgfACgVAJIgDgKQAYgNAfAAQAgAAAYANIADADIgEAHQgYgMgfABg");
	this.shape_5.setTransform(66.8,1.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D17E22").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_6.setTransform(66.5542,28.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CC0000").s().p("Ag0A5QglgBgWgQQgVgQAAgXQAAgWAPgNQAOgMgDAuQgDAuCJhDQCKhEgsA9QgsA7gvAOQgqANgiAAIgHgBg");
	this.shape_7.setTransform(59.3319,49.408);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate78, new cjs.Rectangle(0,0,87.8,55.2), null);


(lib.ppirate77 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AgVBGQgcgIgOgbQgMgaAJgdQAJgdAZgOQAagOAbAIQAcAJAOAaQAOAbgJAcQgJAegbANQgQAJgQAAQgLAAgKgDg");
	this.shape.setTransform(27.4377,108.7965);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AgGCUQgEgEAAgFIgBgBIgBgBQgFAAgEgDQgDgDgCgGQAAgFAEgEQAEgFAFAAQAFAAAFADIAQgUIgbgGQgBAFgEABQgDADgHgBQgFgCgEgEQgCgEABgGQABgGAFgDIABAAIgBgBQgDgEABgGQACgFADgEQAGgCAFAAQAGACACAEQADAEgBAFIAoAJIAcggQgDgEAAgFQAAgEADgFQAEgEAGAAQAFAAAFADQADADAAAFQAAABAAAAQAAABAAAAQAAAAABABQAAAAAAAAIABgBQAGAAADAEQAFAEgBAFQABAGgEADQgCAGgGgBQgEABgEgDIgTAVIAaAFQACgFAEgCQAFgCAFAAIAIAGQAEAFgCAFQgBAFgFAEIgBABIABABQAEADgBAGQgBAGgGADQgEAEgFgCQgGAAgEgGIgCgGIgogIIgbAeQADADAAADQAAAGgDAEQgEAEgGAAIgCABQgDAAgEgEgAgdALQgLgHgEgLIgCgGIgWgDQgfgKgJgaQgJgaAUgaQAVgcAkgMQAmgMAgAJQAgAKAJAaQAIAagUAaQgHAKgIAHQAAACACADQAEANgGALQgGANgNACIgeALQgFACgFAAQgHAAgHgEgAg0hPQgFACgEAGQgCAHABAFQACAHAHADQAGADAGgBQAHgDADgGQADgGgDgHQgBgGgHgDQgDgCgEAAIgGABgAAHhjQgGADgDAGQgDAGACAGQACAHAGADQAFADAHgCQAGgCAEgHQACgFgCgHQgBgGgHgDQgEgCgEAAIgEAAg");
	this.shape_1.setTransform(106.1,27.2,1,1,0,0,0,0.5,-0.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#414141").s().p("ADLiTQglBSgYAeQgjAqglAhQglAhhuAnIh+AkQCDjSEThVg");
	this.shape_2.setTransform(20.35,61.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF0033").s().p("An7F4QAXgnAKgkIBdA0QgHAwgXApgAp+DSIBCgIIAqBZQgxAthDAXgAoIC8IgXgeIBai5QBehYBnhFIhzDsQgbAZgaAbIAnCagAh9kGQBHgnBLgdIhRCoQhTAphMA0gACml7QBTgYBYgPIhCCKQhdAWhWAegAHSmzQAvgEAvgCIg8B7QgxAFgvAHgAJ0mJQANAjAGAeIg0ACg");
	this.shape_3.setTransform(74.925,90.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AnpGNQAMgRAJgRIBgBCQgKASgPARgAqFDKIAvgFIgICVQgdALgfAFgAmzEgQAMgsgIgpQgZArgjAhIgqhaIA4gHIgEgGICIBGIAAAAQAIAzgFAsgAoiBaIAbgXQAzg5A2gyIhaC5gAjZjFQBAgrBEgjIhfDCQhQA2hIBDgAA8lWQAlgPAlgNQAigMAlgKIhKCYQgmANgkAQQgoARgmATgAF4muQBBgLBBgGIg/CBQhEAKhBAPgAJXnFIAogCIAEgIQANAfALAbIggBDIhgAIg");
	this.shape_4.setTransform(71,91.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#010101").s().p("ArEEJIB+gkQBugnAmghQAkgiAkgrQAYgdAlhRIAZg6QAxh+CQieQCNieD9AiQD9AjCPBeQANCRhMCrIgDAJIgoABQgwACguAEQhBAHhAAKQhYAPhUAXQgkAKgjAMQglAMgkAPQhLAdhHAnQhEAjg/ArQhoBFheBYQg2AzgzA4IgbAXIgEABQglAAh6jug");
	this.shape_5.setTransform(70.8944,50.2753);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate77, new cjs.Rectangle(0,0,141.8,138), null);


(lib.ppirate76 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AodJfIgMhBQgHgpAdgbQAYgVAsAAIAhAFIAhAEQAgAAAbgqQAYglAAgiQAAgrgsg7Ihfh0QiLiqAAixQAAh7BRhzQAVgeAfghQAggiAIgFIA1grQAtglAogKIBegXQA2gOARAAQC2AADiC1QAwAnBeBWQA+A4AMAAQAYAAAGgWQAIgfAqiCQADAEAAgGQAICNgYAvQgSAlg1AAQgrAAg7g4QhIhPgtgtQi1i1jXAAQi0AAiDCHQh9CCAAChQAABbAeBHQAXA3A1BFQBeBnAnA/QAnA+AAAuQAABEgvAxQgoAqgmAAIhHgKQgeAAgLAUQgJAQAAAmQAAATAHAgIANBCQgrg0gDgZg");
	this.shape.setTransform(70.2657,73.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AAQBtQgQgEgJgOIgEgHQgOACgOgBQgsgCgTgeQgSgfARgnQARgoAsgbQAsgbAqACQAsACATAfQATAegSAoQgFAMgJAMIAFAGQAJAPgEAQQgEARgOAJIglAXQgKAGgLAAIgKgBgAgmAAQgHAEgCAIQgDAJAFAIQAFAHAJACQAIACAIgFQAHgEADgJQABgIgEgIQgFgGgIgDIgFAAQgGAAgGADgAAegqQgIAFgCAIQgCAJAFAHQAEAIAJACQAJACAHgFQAIgFACgIQACgJgFgHQgFgIgIgCIgEAAQgHAAgFADg");
	this.shape_1.setTransform(60.9375,35.9546);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#00708D").s().p("AojK0Qg4gtAAhvQAAheBnghQAagJAtgMQAggMAAgTQAAg5gthFIhkiBQhDhXghhHQgthlAAhwQAAhPA3hUQA0hPBZhDQBWhDBjgnQBngoBYAAQBUAABdAtQA1AZBoA3QCQBnBBBDIAbAcQAHAHALAAQAKAAAHgCQAFgmAAgwQAAgzABgJQAFgvA4AAQAIAAAUAPQAYASAVAcQA6BOAABoQgCA5gDAQIAAAdQiGgbhNgCIg8gCQi/AAjFDoQhOBcg3BnQg1BigJBBQg9GajLAAQhIAAgoghg");
	this.shape_2.setTransform(72.7,75.3,1,1,0,0,0,3.9,2.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate76, new cjs.Rectangle(0,0,137.7,145.1), null);


(lib.ppirate75 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#004DBF").s().p("ABwgtQALgFAIgIIAgCogAAOhEQALAKANAIQAHAEALAEIiUBUgAgJhtQAJAZAMAOIitBTg");
	this.shape.setTransform(41.6,93.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0066FF").s().p("AktF9QgGgUAKhIQgdBLhqA9Qh0BEhSAIQhTAIgqgJQgZgGgNgRQAkgbAigoQBFhNACg6QACg+B7haQBuhQAtgDIABAAQAPgXAbgJQATgGATADQAoi/BSh6QBRh5DFh7QDEh6CJgXQCIgXBPAiQBPAhASAuQARAtAWAXQg7gQhAAHQhCAHi4BJQi4BJnGHPIABACQAHAXgEAXIAsAjQAwAyAeBSQAcBRgYCKQgYCJgFAVQgDAUgHAHQgHAHAGANQifkcgOgqgAkIC4IAyCdIgfipQgJAIgKAEgAnVERICUhVQgKgEgIgEQgNgIgKgKgAobD0ICvhUQgNgPgKgYg");
	this.shape_1.setTransform(79.35,70.727);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate75, new cjs.Rectangle(0,0,158.7,141.5), null);


(lib.ppirate74 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#990000").s().p("AgGiFQAFgCAjAOQAdAMAEgCQA2AjhnBjQgpAog+BHQCDiug0hdg");
	this.shape.setTransform(37.75,143.85,1,1,0,0,0,-2.6,-1.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#990000").s().p("AhvBUQgxgrAAhAQABg0AegrQgHAXgBAZQAABBAxAqQAxApBCgHQBFgGAwg0QAKgJAHgKQgMAjgcAeQgwA0hEAHIgUABQg3AAgpgjg");
	this.shape_1.setTransform(51.85,124.55,1,1,0,0,0,-1.6,-1.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCFF00").s().p("AAAA1QgUgGgPgUQgQgUABgVQgBgWAQgLQAPgMAUAHQAUAGAPAUQAPAUABAVQAAAVgPAMQgKAHgNAAQgGAAgHgCg");
	this.shape_2.setTransform(61.85,122.2,1,1,0,0,0,1.5,0);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCFF00").s().p("AAAA2QgUgHgPgUQgPgUAAgUQAAgXAPgLQAPgMAUAHQAVAGAPAUQAPAUAAAVQAAAVgPAMQgKAHgNAAQgGAAgHgBg");
	this.shape_3.setTransform(49.7,153.45,1,1,0,0,0,0.5,0);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CCFF00").s().p("AAAA1QgUgGgPgUQgPgUAAgVQAAgWAPgLQAPgMAUAHQAUAGAPAUQAPAUABAVQAAAVgPAMQgKAHgMAAQgHAAgHgCg");
	this.shape_4.setTransform(33.25,135.5,1,1,0,0,0,1.5,0.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#CCFF00").s().p("AAAA1QgUgGgPgUQgPgUAAgVQAAgWAPgLQAQgMATAHQAVAGAPAUQAPAUAAAVQABAVgQAMQgKAHgMAAQgHAAgHgCg");
	this.shape_5.setTransform(60.55,91.3,1,1,0,0,0,1.4,-0.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#990000").s().p("AgiB5Ig7gYQgSgKACjcQALAIAoBZQAdA9gCATQATgqA8gyQA8g1ACAHQgwDEhLAgQgDgGgSgHg");
	this.shape_6.setTransform(61.5,88.35,1,1,0,0,0,-1.8,-3.4);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCFF00").s().p("AAAA2QgVgHgOgUQgPgUAAgUQAAgXAPgLQAPgMAUAHQAUAGAPAUQAPAUABAVQAAAVgPAMQgKAHgNAAQgGAAgHgBg");
	this.shape_7.setTransform(94.85,17.15,1,1,0,0,0,1.7,0.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CCFF00").s().p("AAAA2QgUgHgPgUQgPgUAAgUQAAgXAPgLQAPgMAUAHQAUAGAPAUQAPAUABAVQAAAVgPAMQgKAHgNAAQgGAAgHgBg");
	this.shape_8.setTransform(65.4,43.1,1,1,0,0,0,1.6,0.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#CCFF00").s().p("AAABCQgZgHgTgZQgTgZAAgaQAAgcATgOQAUgOAYAIQAaAIATAZQATAZgBAZQACAbgUAPQgMAJgPAAQgJAAgJgDg");
	this.shape_9.setTransform(72.6,69.55,1,1,0,0,0,0.4,-0.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#CCFF00").s().p("AAABDQgZgIgTgZQgTgZAAgaQAAgcATgOQATgOAZAIQAaAIATAZQASAZABAaQAAAbgTAOQgMAJgPAAQgJAAgJgCg");
	this.shape_10.setTransform(125.1,21.3,1,1,0,0,0,1.4,0.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#CCFF00").s().p("AAABTQgggKgXgfQgYgfAAghQAAgiAYgSQAYgSAfAKQAhAKAXAfQAYAfAAAhQAAAigYASQgPALgTAAQgKAAgMgDg");
	this.shape_11.setTransform(93.5,42.65,1,1,0,0,0,0.5,0.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#CC0033").s().p("AlsOUQhaiEAGiVQiRBGiognIgPgDIADgOQApjICphrQBVg3BdgPQgEgoAPgmQAXhCA8gWIAIgDQg3iogFhcQgLiZBYjOQBXjPDwh/QDzh+DOBRQDRBPA6B5QncDCmOKsQAKAPAGATQAbBGgWBAQgTAxgmAZQAUBagVBiQgmDGisBtQgFAFgGADIgJgMg");
	this.shape_12.setTransform(74.85,86.95,1,1,0,0,0,-2.8,-5.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate74, new cjs.Rectangle(0,0,155.3,185.6), null);


(lib.ppirate73 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AgxBzIgBgWQgCgwgBgBIgEgDQgFgEgDgHQgQgZAEgyQAKh6AjAjQAVAVgNBBIA0A7IAOAAQAsgkgIA4QgFAfgNAdQgMAZgSAXg");
	this.shape.setTransform(7.2,11.6,1,1,0,0,0,-0.7,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate73, new cjs.Rectangle(0,0,15.9,28.2), null);


(lib.ppirate72 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D49D67").s().p("AhVCfQApiegCgBIgEgCQgFgEgDgHQgQgZAEgyQAKh7AjAjQAVAVgNBBIA0A9IAOgBQAsglgIA6QgJA4hbCKg");
	this.shape.setTransform(8.55,11.65,1,1,0,0,0,0,-6.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate72, new cjs.Rectangle(0,0,17.2,37), null);


(lib.ppirate71 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AgxBzQgChGgCgBIgEgDQgFgEgDgHQgQgZAEgyQAKh6AjAjQAVAVgNBBIA0A7IAOAAQAsgkgIA4QgJA6gnAyg");
	this.shape.setTransform(7.2,11.6,1,1,0,0,0,-0.7,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate71, new cjs.Rectangle(0,0,15.9,28.2), null);


(lib.ppirate70 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AhyD1QBilEgBgBIgFgDQgEgEgEgHQgQgZAEgzQALh6AiAjQAVAVgNBBIA1A8IANAAQAtglgJA5QgJA6iKErg");
	this.shape.setTransform(14.25,11.6,1,1,0,0,0,2.8,-15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate70, new cjs.Rectangle(0,0,23,53.2), null);


(lib.ppirate69 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ah2BzQBMi3BDhoIBeAjIiqE2g");
	this.shape.setTransform(18.8,-15.55,1,1,0,0,0,6.9,-32.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate69, new cjs.Rectangle(0,0,23.9,34.6), null);


(lib.ppirate68 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AhyD1QBilEgBgBIgFgDQgEgEgEgHQgQgZAEgzQALh6AiAjQAVAVgNBBIA1A8IANAAQAtglgJA5QgJA6iKErg");
	this.shape.setTransform(14.25,11.6,1,1,0,0,0,2.8,-15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate68, new cjs.Rectangle(0,0,23,53.2), null);


(lib.ppirate67 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AAIAqIgwgzQgHgHAAgJQAAgJAHgHQAHgGAJAAQAJgBAHAHIAxAyQAHAHAAAKQAAAJgHAGQgHAHgKAAQgIAAgIgGg");
	this.shape.setTransform(12.35,41,1,1,0,0,0,0,-0.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAOA1QgJgCgFgIIglg8QgFgIACgJQACgJAIgFQAIgFAJABQAJACAEAJIAmA7QAGAIgDAJQgBAJgJAFQgGAEgGAAIgFAAg");
	this.shape_1.setTransform(16.6,38,1,1,0,0,0,0,-0.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AABA3QgIgFgDgJIgWhCQgDgKAFgIQAEgIAJgEQAJgCAIAEQAIAEADAJIAWBDQADAJgFAIQgDAJgKACQgEACgEAAQgFAAgEgCg");
	this.shape_2.setTransform(20.85,35.45,1,1,0,0,0,-0.1,-0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#6633FF").s().p("AgfADIgBgCIAcgBIAAAAIgxA9gAAAAcIgEgcIABgBIA5AvIAEAGgAAog3IAHgFIgVA3IgcAEgAg5guIAzATIACAZg");
	this.shape_3.setTransform(13.8,26.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3399CC").s().p("AABgCIAEAcIg0AhgAACgDIgBgBIgCgZIABAAIAugdIgrA3IAcgEIgBADIAeAwgAg7gzIAIACIA0AtIAAABIgbADg");
	this.shape_4.setTransform(13.225,26.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#CC0000").s().p("AgIAKIhcgEIBagPIAFhbIAPBaIBbAFIhaAOIgFBcg");
	this.shape_5.setTransform(13.375,25.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF9900").s().p("ABWAtQgXgkgugfQgtgfgqgJQgegFgPAHQABgHAEgGQANgUAqAJQAqAIAuAgQAuAgAXAjQAXAkgOAUQgEAGgHADQACgRgQgag");
	this.shape_6.setTransform(25.1247,8.796);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF6600").s().p("ABABMQgqgIgtggQgvgggXgjQgQgZACgSQAPgHAeAFQAqAJAtAfQAuAgAXAjQAQAagCARQgIAFgNAAQgKAAgNgDg");
	this.shape_7.setTransform(24.3252,10.1543);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("Ag8BZQglgZgIgsQgIgrAZglQAaglArgIQArgIAlAZQAlAaAIArQAIArgZAlQgZAlgsAIQgLACgKAAQgfAAgcgTg");
	this.shape_8.setTransform(13.534,25.8843);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF6600").s().p("AhLBvQgvgfgKg3QgKg2AgguQAfgvA3gKQA2gKAvAgQAuAgAKA2QAKA2ggAvQgfAug3AKQgOACgMAAQgoAAgigYgAgThpQgrAIgaAlQgZAlAIArQAIAsAlAZQAlAZArgIQAsgIAZglQAZglgIgrQgIgrglgaQgcgTggAAQgJAAgLACg");
	this.shape_9.setTransform(13.525,25.8842);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#BA4A00").s().p("AgOAeIgHgGQgLgHgDgOQgDgMAIgLQAIgLANgDQAMgCAMAHIAIAGQALAIACANQADAMgIALQgIALgNADIgHAAQgIAAgJgFg");
	this.shape_10.setTransform(21.2,14.7847);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate67, new cjs.Rectangle(0,0,36.8,46.1), null);


(lib.ppirate66 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#2E4573").s().p("Ah8C0IAjgaQAggWAEgWQAJgogIgbQgIgcgig1Qgig2AYhDQAXhCAtgLQAsgMAqARQAqARAXAxQAWAwgbArQgaAqgTAHQgUAHgNgDQgQgEADgTQABgNAUgXQAUgVABgQQAAgWgOgRQgPgTgUgIQgUgIgUAQQgWASgCAaQgCAbAgA1QAhAzAGAyQAEAugRAjIgUAtIghA9QgPAFgMAAQguAAgCg+g");
	this.shape.setTransform(28.8864,24.1574);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E9F1F8").s().p("AgoAnQgJgJAGgSQAGgRARgQQARgQARgFQASgFAJAJQAJAJgGASQgHARgRAQQgRAQgRAFQgGACgFAAQgKAAgFgGg");
	this.shape_1.setTransform(9.6541,47.5115);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4D6B7D").s().p("ABMCEQiGgGhjhYIAAgNQAEhAAxguQAxguBAgBQBBAAAsAvQAsAugEBAQgEA+guAuIgggBg");
	this.shape_2.setTransform(15.8168,51.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate66, new cjs.Rectangle(0,0,41.4,64.4), null);


(lib.ppirate65 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D8D9D6").s().p("AipFrIAAgBQGvlIkgmhQBdBOBBBxQBJB+hBC9QhCC/hyAzQgeANgYAGg");
	this.shape.setTransform(35.4988,40.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9C9C9C").s().p("AiQE6QAsgyAVgyQAyh4hSh4QAlgLAag4QArhXARjEIABgJQAJALAHAMQEhGhmvFIIAAABIgBAAIgBACg");
	this.shape_1.setTransform(29.867,38.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F6C203").s().p("AAZBHQgagGgegVQgegVgPgXQgPgYAJgNIABAAIAcgkQgIALAMASIACADQAPAYAeAUQAdAWAcAGIADABQASADAKgFIgZAmQgGAGgMAAQgHAAgLgDg");
	this.shape_2.setTransform(17.4527,78.132);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FDEA03").s().p("AAnA7IgDgBQgcgGgdgWQgegVgPgXIgCgDQgMgSAIgLIAAgEIABgBIABgCQAKgKAZAGQAbAHAdAVQAeAVAPAXQALARgBAMIgJANQgGADgIAAIgOgBg");
	this.shape_3.setTransform(19.3571,75.4346);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#56350E").s().p("AgoBaIATgmQgUgOgfg3Qgdg3AWgWQAWgXAqAHQAqAHAYAGIAWAJIALAIIACgBIAEACIhaC8QgHADgHAAQgSAAgIgWgAgkg2QgEAgAOAXIARAbIAwhkQgGABghgIIgKgBQgXAAgDAag");
	this.shape_4.setTransform(8.9801,90.3627);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate65, new cjs.Rectangle(0,0,52.6,101.6), null);


(lib.ppirate64 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AADA2QgHgEgEgJIgZhBQgDgJAEgJQAEgJAIgDQAKgDAIADQAIAEADAKIAZBBQADAJgEAJQgDAJgKADQgEABgEAAQgFAAgEgCg");
	this.shape.setTransform(3.7,10.2,1,1,0,0,0,0.2,-0.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AADA2QgHgEgEgIIgZhDQgDgJAEgIQAEgIAIgEQAKgDAIAEQAIADADAJIAZBCQADAJgEAJQgDAJgKADQgEABgEAAQgFAAgEgCg");
	this.shape_1.setTransform(8.05,7.75,1,1,0,0,0,0.2,-0.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AADA2QgIgEgDgIIgZhDQgDgIAEgJQADgJAKgDQAJgDAJADQAHAEADAJIAZBCQADAJgEAJQgDAIgJADQgFACgEAAQgFAAgEgCg");
	this.shape_2.setTransform(11.9,5.6,1,1,0,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate64, new cjs.Rectangle(0,0,15.6,16.2), null);


(lib.ppirate63 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("Ai0BtIC7l/IA+AYIgoBLIBHguIAmA4IgmA8IA5gRIAcA3IgoAnIAyACIgGByIkoC6Qh5gvAwh2g");
	this.shape.setTransform(19.4933,27.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate63, new cjs.Rectangle(0,0,39,54.9), null);


(lib.ppirate62 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AiCEzIhsikIA2gvIARgRQAZgZAXgZQAWgYATgXIAEgGQATgXASghQAQgcAQgjIAYg7IAHgSIBBhfQBAAiA1A0IgBgEQArBTgOAiQgOAigKAnQgLAmgYA/QgZA/gOAoQgNApgUAWQgUAXggAUQghAUgWAKIgjANQgLAEgxACg");
	this.shape.setTransform(23.9377,31.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate62, new cjs.Rectangle(0,0,47.9,63.2), null);


(lib.ppirate61 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E3E9FF").s().p("AiCEzIhsikIA2gvIARgRQAZgZAXgZQAWgYATgXIAEgGQATgXASghQAQgcAQgjIAYg7IAHgSIBBhfQBAAiA1A0IgBgEQArBTgOAiQgOAigKAnQgLAmgYA/QgZA/gOAoQgNApgUAWQgUAXggAUQghAUgWAKIgjANQgLAEgxACg");
	this.shape.setTransform(23.9377,31.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate61, new cjs.Rectangle(0,0,47.9,63.2), null);


(lib.ppirate60 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AgeDmQghgMgMgXQgMgYAAgkQgCgkAbgyQAChHAhhhQAfhiAOgBQA7gpAMBRQgyB8gNA+QgOA+AIAJIA8A+QAFAIgIAJQgIAIgTgFQgSgFgGgIQgBAPgLAnQgKAegVAAQgGAAgHgCg");
	this.shape.setTransform(8.846,23.2642);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate60, new cjs.Rectangle(0,0,17.7,46.5), null);


(lib.ppirate59 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AgeDmQghgMgMgXQgMgYAAgkQgCgkAbgyQAChHAhhhQAfhiAOgBQA7gpAMBRQgyB8gNA+QgOA+AIAJIA8A+QAFAIgIAJQgIAIgTgFQgSgFgGgIQgBAPgLAnQgKAegVAAQgGAAgHgCg");
	this.shape.setTransform(8.846,23.2642);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate59, new cjs.Rectangle(0,0,17.7,46.5), null);


(lib.ppirate58 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AgeDmQghgMgMgXQgMgYAAgkQgCgkAbgyQAChHAhhhQAfhiAOgBQA7gpAMBRQgyB8gNA+QgOA+AIAJIA8A+QAFAIgIAJQgIAIgTgFQgSgFgGgIQgBAPgLAnQgKAegVAAQgGAAgHgCg");
	this.shape.setTransform(8.846,23.2642);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate58, new cjs.Rectangle(0,0,17.7,46.5), null);


(lib.ppirate57 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D49D67").s().p("AgeDmQghgMgMgXQgMgYAAgkQgCgkAbgyQAChHAhhhQAfhiAOgBQA7gpAMBRQgyB8gNA+QgOA+AIAJIA8A+QAFAIgIAJQgIAIgTgFQgSgFgGgIQgBAPgLAnQgKAegVAAQgGAAgHgCg");
	this.shape.setTransform(8.846,23.2642);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate57, new cjs.Rectangle(0,0,17.7,46.5), null);


(lib.ppirate56 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D49D67").s().p("AgeDmQghgMgMgXQgMgYAAgkQgCgkAbgyQAChHAhhhQAfhiAOgBQA7gpAMBRQgyB8gNA+QgOA+AIAJIA8A+QAFAIgIAJQgIAIgTgFQgSgFgGgIQgBAPgLAnQgKAegVAAQgGAAgHgCg");
	this.shape.setTransform(8.846,23.2642);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate56, new cjs.Rectangle(0,0,17.7,46.5), null);


(lib.ppirate55 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AgeDmQghgMgMgXQgMgYAAgkQgCgkAbgyQAChHAhhhQAfhiAOgBQA7gpAMBRQgyB8gNA+QgOA+AIAJIA8A+QAFAIgIAJQgIAIgTgFQgSgFgGgIQgBAPgLAnQgKAegVAAQgGAAgHgCg");
	this.shape.setTransform(8.846,23.2642);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate55, new cjs.Rectangle(0,0,17.7,46.5), null);


(lib.ppirate54 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AgUEJIAdhQIhAA3IgtgyIAehBIg3AZIgjgyIAjgtIgyAFIgKhyIENjhQB+AegfB9IiHGUg");
	this.shape.setTransform(18.5561,28);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate54, new cjs.Rectangle(0,0,37.1,56), null);


(lib.ppirate53 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AifFBQgkATgRgpIgOgzQgEgPAIgrQAIgrAhgzQAhg0AFgTQAKgjAOgjQAUgwAegtQAcgsASgZQASgZAFgqQAFgqBAgPIAeAOICCCUIgvA2IgPATQgWAcgTAcQgSAagQAaIgDAHQgPAZgOAjQgMAegLAlQgJAdgIAgIgFATQgSB4gugaQgkAMgbAAQgbAAgUgLg");
	this.shape.setTransform(22.844,33.2438);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate53, new cjs.Rectangle(0,0,45.7,66.5), null);


(lib.ppirate52 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E3E9FF").s().p("AifFBQgkATgRgpIgOgzQgEgPAIgrQAIgrAhgzQAhg0AFgTQAKgjAOgjQAUgwAegtQAcgsASgZQASgZAFgqQAFgqBAgPIAeAOICCCUIgvA2IgPATQgWAcgTAcQgSAagQAaIgDAHQgPAZgOAjQgMAegLAlQgJAdgIAgIgFATQgSB4gugaQgkAMgbAAQgbAAgUgLg");
	this.shape.setTransform(22.844,33.2438);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate52, new cjs.Rectangle(0,0,45.7,66.5), null);


(lib.ppirate51 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AgnhnQgNCAASB/IhTgKIAok6IAuAGIgFAfIAhgJQAmCeBTCIIhQAXg");
	this.shape.setTransform(11.775,78.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AjpAQIgMg+QEoAxC6guIAKBAQhrAahyAAQh8AAiHgfg");
	this.shape_1.setTransform(27.25,63.5528);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAbBhIgCgDQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAABgBQAAAAAAgBQAAAAAAgBQABAAAAAAQABgBAAAAIAPgHIgkgDQgBAAAAAAQAAgBgBAAQAAAAAAAAQgBAAAAgBIgCgEQAAAAABgBQAAAAAAgBQAAAAABAAQAAgBABAAQAAAAAAAAQABgBAAAAQABAAAAAAQAAAAABAAIAxADIACAAIAJAAIAqgNIAFAAQAAAAAAABQABAAAAAAQAAAAABABQAAAAAAABIAAAEQgBABAAAAQAAAAAAAAQgBABAAAAQgBAAAAAAIgiALIAQAEQAAAAABAAQAAAAABABQAAAAAAAAQAAABAAAAQABABAAAAQAAABAAAAQABABAAAAQAAABgBAAQAAABAAAAQAAABAAAAQgBAAAAABQgBAAAAAAQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAgBAAIgggJIgBAAIgbAOIgDABIgCAAgAA+BHIgCAAIABAAIABAAgAigA0IgBgEQAAgBAAAAQAAgBABAAQAAAAAAgBQABAAAAAAQAZgWgJgQQgNgUAAgSQgBgSAJgNIAAgBQAHgKAJgCQABgBAAAAQAAAAABAAQAAAAABAAQAAAAABABIACADIAAAEIgDACQgGACgFAHIABAAQgIALABAPQgBAPAMASQAQAWgiAcIgDABQgBAAAAAAQgBAAAAAAQgBAAAAgBQAAAAgBAAgACaAgQgPgMgFgLIAAAAQgHgOAJgMQAMgTAAgPQAAgPgHgLQgFgHgGgCIgDgCQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAABAAQAAgBAAAAQABAAAAAAQABAAAAAAQAAAAABABQAJACAHAKIABABQAHANABASQAAASgOAVQgFAIAEAJQAFAJANALQAAAAAAAAQAAABABAAQAAAAAAABQAAAAAAABIgBAEQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAAAAAIgEgBgAgbAfQAAAAgBAAQAAgBgBAAQAAAAAAgBQAAAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAABAAQAAgBAAAAQAAgBABAAQAAAAABAAQAAgBAAAAIAYgHIgqgDQgBAAAAAAQgBgBAAAAQgBAAAAAAQAAAAAAgBQgBAAAAgBQAAAAgBAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBABAAQAAAAABAAQAAgBAAAAQABAAAAAAQABAAAAAAIBDAEIBRgZQAAgBABAAQAAAAABAAQAAAAABAAQAAAAAAABIADADIgBAEIgCACIg5ASIBCAEQAAAAAAAAQABAAAAAAQABAAAAABQABAAAAABIABADQAAABAAAAQAAABAAAAQgBAAAAABQAAAAgBABIgDABIhbgGIgvAQIgBAAIgCgBgAhQgeQAAgBgBAAQAAAAgBgBQAAAAAAgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBABAAQAAAAABAAQAAAAAAAAIBZgZIh2gLQAAAAgBAAQAAAAgBAAQAAAAAAgBQgBAAAAAAIgBgEQAAgBAAAAQAAgBAAAAQAAAAABgBQAAAAABAAQAAgBAAAAQABAAAAAAQABgBAAAAQABAAAAAAICRAOIBBgSQAAgBABAAQAAAAABAAQAAAAABABQAAAAAAAAQABAAAAABQABAAAAAAQAAABABAAQAAABAAAAIgBAEIgCACIgoALIAxAEQAAAAAAAAQABAAAAABQABAAAAAAQABABAAAAIABAEQAAAAAAABQAAAAAAABQgBAAAAAAQAAABgBAAIgDABIhMgGIhyAfIgBAAIgDAAg");
	this.shape_2.setTransform(24.9,9.6833);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate51, new cjs.Rectangle(0,0,51.9,95.9), null);


(lib.ppirate50 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AgSAZQgLgHgDgMQgCgLAIgKQAIgLANgCQANgDALAHQALAHACAMQADALgIAKQgIALgNACIgHABQgJAAgIgFg");
	this.shape.setTransform(11.8087,72.1853);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AgSAZQgLgHgDgMQgCgLAIgKQAIgLANgCQANgDALAHQALAHACAMQADALgIAKQgIALgNACIgHABQgJAAgIgFg");
	this.shape_1.setTransform(11.4087,62.1353);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AgSAZQgLgHgDgMQgCgLAIgKQAIgLANgCQANgDALAHQALAHACAMQADALgIAKQgIALgNACIgHABQgJAAgIgFg");
	this.shape_2.setTransform(12.0587,52.3353);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AiYDJIABAAIgBgFQgEgLgCgLQgBgMABgNQAAgOAKgYIgsk2QCUAkBwg0Ig8EpIA4gMQAZgIAmAKQAlALAQAiQANAbgDAPIABgBIACATIjzAeIgHgIIgDAJIhVAIg");
	this.shape_3.setTransform(19.3,60.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#993300").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape_4.setTransform(22.7922,74.5757);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_5.setTransform(14.9386,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate50, new cjs.Rectangle(0,0,38.6,82.3), null);


(lib.ppirate49 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate49, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate48 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#993300").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate48, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate47 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#993300").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate47, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate46 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#541C00").s().p("AisAOIABAAIAEgEIA3gFIgKABIEkgiIABAAIACATIjzAdIgHgIIgDAJIhVAIg");
	this.shape.setTransform(17.975,79.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#993300").s().p("AioDGQgEgLgBgLQgCgMABgNQABgOAJgYIAGk6QBiAoAugdIAHESIA4gMQAYgIAmAKQAlALARAiQAMAbgCAOIkkAjIAKgBIg4AFIgDAEg");
	this.shape_1.setTransform(17.5258,60.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#7A2900").s().p("AhHC/IAKlqIB7grIAKGhQgTAMgcAAQgnAAg5gYg");
	this.shape_2.setTransform(8.85,21.5136);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate46, new cjs.Rectangle(0,0,35.3,82.7), null);


(lib.ppirate45 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3333").s().p("AhyAeQgkgSADgNIADgNIALgTQAbAJAjAFQAjAFAugHQAwgIgzgQIgEgBIAHABQBlAYAbATQAoAahsASQg8AEgsABIgCAAQgsAAgigRg");
	this.shape.setTransform(19.0422,74.5757);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAGFqQgigGgbgJIg4qbIB7grIARK0IA5AGQAzARgwAIQgcAEgYAAQgQAAgPgCg");
	this.shape_1.setTransform(11.1886,36.4042);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate45, new cjs.Rectangle(0,0,33.9,79.3), null);


(lib.ppirate44 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#3366FF").s().p("AhXEGIhNoQIFJAGIhFIOg");
	this.shape.setTransform(16.5,26.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate44, new cjs.Rectangle(0,0,33,53.3), null);


(lib.ppirate43 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6600").s().p("AAUGjIhLtDIAkgCIBLNFg");
	this.shape.setTransform(13.15,42.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#BF0D31").s().p("AA4GmIhLtFIB5gHIAdNNgAgRGlIhys+IBMgEIBLNDg");
	this.shape_1.setTransform(13.15,42.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate43, new cjs.Rectangle(0,0,26.3,84.5), null);


(lib.ppirate42 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#006666").s().p("AiekHIDpgNIBUIGIgVADIgvguIgDA1IgIABIgjg/IgRBHIgZADIgshBIgQBKIgYADg");
	this.shape.setTransform(15.925,27.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate42, new cjs.Rectangle(0,0,31.9,55.3), null);


(lib.ppirate41 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#66CC33").s().p("AhIDLIg2AYIADg1QAFg8ABgeQAAgeARiDIABh2QgNhDBRAEQBQADBOgDIgpH6IgngVIgnAVIgggnIAAAzg");
	this.shape.setTransform(12.675,25.9413);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate41, new cjs.Rectangle(0,0,25.4,51.9), null);


(lib.ppirate40 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AgtAdIACg7IBZACIgCA7gAAJASIASABIABgjIgRgBgAgaARIATABIABgjIgTgBg");
	this.shape.setTransform(17.575,86.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#993300").s().p("AhrA8QgchXAsg9QBYAoBqghQAlBSgyBOQgfAKgjAAQg6AAhJgdg");
	this.shape_1.setTransform(18.1702,48.7309);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("Aikj1IFJAFIhFHcIiCAKg");
	this.shape_2.setTransform(16.5,24.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate40, new cjs.Rectangle(0,0,33,89.3), null);


(lib.ppirate39 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3333").s().p("AhoDuIg8nbIFJAGIgeHVg");
	this.shape.setTransform(16.5,23.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate39, new cjs.Rectangle(0,0,33,47.5), null);


(lib.ppirate38 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AACBtQgKgHgMgKQgtgogJhmQgEgyAHgiQAcALAZATQAyAmgOAsQgNAsAiApQAIAKAdA+g");
	this.shape.setTransform(45.2773,32.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgiBdQAVhAgagzQgZgzAmhCQATghAWgYQAQAoALBBQAVCDghBDQgIASgIANIg/A7QAKhYAFgQg");
	this.shape_1.setTransform(32.8622,38.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AghAjQgOgPABgUQgBgUAOgPQAOgOATAAQAUAAAOAOQANAPAAAUQAAAUgNAPQgOAPgUAAQgTAAgOgPg");
	this.shape_2.setTransform(35.15,20.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgRAWQAghphHACQAHgUAegBQAngBAYAPQAXAOgSBGQgTBFgoAfQgJAHgGAAQgSAAAahRg");
	this.shape_3.setTransform(41.3574,10.2988);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AA6BgQhagKhAgeQhAgfgUgsQgJgrA9gWQA+gXABADQABADgFAYQgGAXBfA2QBgA2A+AoQALAKgUABIgCAAQgWAAhXgJg");
	this.shape_4.setTransform(18.2202,12.2836);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate38, new cjs.Rectangle(0,0,52.9,58), null);


(lib.ppirate37 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E82030").s().p("AA3B/QghgqgWgNQgWgOAJgMIAegXQAPgLgGgQIgJgOQg6gSgRgBQgFgBAAABIAAABQgNgQgNgUQgagpAAgRQAAgRAhAFQBGAIAPAAQAsAAAVgPIAMgQQAKAAgFAVQgFAXgVATQgRAPgoAEQghADAAAGQAAAKAxALQAwAKAgAAQAYAAgIAgQgEAPgJAPIgRCTIgdgng");
	this.shape.setTransform(32.925,32.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CA1C2A").s().p("Aj0izQAagwB1gkQAAACBcAAIBYgCQAqgCA1AgQA1AgASAkQgIDfg0DPQjWi0jXkIgAAaASQAQACA7ARIAJAPQAGARgPAKIgfAXQgJANAXANQAWAOAhAqIAdAnIARiTQAJgQAEgQQAIgfgYAAQggAAgwgLQgygKABgKQgBgFAigDQAogEASgQQAUgTAGgXQAEgVgJAAIgNAQQgVAQgsAAQgQAAhFgJQghgEAAAQQAAASAaAoQANATAMAQIAAAAIACgBIAEAAg");
	this.shape_1.setTransform(24.5,26.4442);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate37, new cjs.Rectangle(0,0,49,52.9), null);


(lib.ppirate36 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AAgEKQgRkOikkFQA2AFAdAWQAiAdAaAwIBGCRQBJCUAJAkQAKAlgTAbQgSAcgfAEQgUACgSAAIgSAAg");
	this.shape.setTransform(55.7112,26.6333);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("ABkE0QgegCgvgJIgigHQgzgKgYgIQgMgEgFgDQgMgHgXgLQgQgNAMgiQAJgaAPhEQA8gFASgeQARgfAIgcQAIgcgJgcQgIgZgjhDQgSgigXg/QAIgRAhgTQAhgTAsgTQAMAtAMAVIAMAWQARAfAPAfQA+CIAABbQAACHgGApQgJA+gfAAIgCAAg");
	this.shape_1.setTransform(13.4,33.4,1,1,0,0,0,-1.4,1.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate36, new cjs.Rectangle(0,0,70.7,62.6), null);


(lib.ppirate35 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("AAAAsIANgYIgUAJQgZAHgQgIQgQgIARgOIATgMIgPAHQgUAJgWADQgXADAAgSIAFgTQAVgPAZgLQA0gWASAUQAVAVAoAAIAjgDIgFAjQgIAqgMAEQgNAFgEgMIgBgNIgOAJQgTALgWAIQgGACgDAAQgJAAAHgQg");
	this.shape.setTransform(12.15,23.9873);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AAoBGQgDgDABgGQACgPgSAMQgSALgqgLQgsgLALgZQgBgWAIgWQAIgWAWgNQAWgNAcABQAcAAAMARQAPAWADAfQACAfgRAUQgPASgDAAIgBAAg");
	this.shape_1.setTransform(33.1748,16.5156);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgIAJQgEgDAAgGQAAgEAEgEQAEgEAEAAQAFAAAFAEQADAEAAAEQAAAGgDADQgFAEgFAAQgEAAgEgEg");
	this.shape_2.setTransform(24.75,13);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgWAXQgJgKAAgNQAAgMAJgKQAKgKAMAAQANAAAKAKQAJAKAAAMQAAANgJAKQgKAKgNAAQgMAAgKgKgAgIgIQgEAEAAAEQAAAGAEADQAEAEAEAAQAFAAAFgEQADgDAAgGQAAgEgDgEQgFgEgFAAQgEAAgEAEg");
	this.shape_3.setTransform(24.75,13);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF3300").s().p("Ag9BsQgRgFgNgOQgLgNgBgNIAAgMIAegKIgHgEQgIgEgIgCQgHgBgBgQIABgOIAeAJQgFgGgFgJQgKgTAAgSQAAgRAVgRIAVgNIAPAjIAAgSQAAgLAPgOIAPgMIABAUQABAZADAUQADAUAmAKIAmAFQA4Arg5AqQgVAQgeALQgaAJgQAAQgeAAgPgDg");
	this.shape_4.setTransform(26.694,11.125);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF6600").s().p("AgyBLQgagNgXABQgGgCgBgHQAAgGAEgXQAGgkAsgeQAugaAGgHQAHgKAdACQAXABAIAEIAJADQALAFAHAIQAXAYgUAnQgZAxgpAVQgXALgUAAQgTABgTgJg");
	this.shape_5.setTransform(21.058,28.8166);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF0000").s().p("AhCAvQgUgEABgOIAFgNICGg+IAPAUIASAWIhBAbQg8AYgXAAIgFAAg");
	this.shape_6.setTransform(8.6476,33.0254);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCFF00").s().p("AhIA5IgBgOIBlhtIAVANIAZAOIgyAyQg0A0gUADIgIABQgNAAgDgKg");
	this.shape_7.setTransform(12.075,35.1371);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF3300").s().p("AhKBaQAEgSgJAEQgLAFgBgKIAAgKIAggyICXh3IgRAuQgSA2gHAlQgGAngSAPQgIAFgKAFIgTAIQgSAIAAgJIACgLIgSAKQgVAKgIAAQgGAAAGgTgAg7ALIAAAAIAAAAIAAAAg");
	this.shape_8.setTransform(11.75,36.425);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#5E9CD7").s().p("AAcBhIgEgDQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQABAAAAgBQAAAAAAgBQABAAAAAAQAAgBABAAIAOgHIgjgDQAAAAgBAAQAAgBgBAAQAAAAAAAAQgBAAAAgBIgBgEQAAAAAAgBQAAAAAAgBQAAAAABAAQAAgBAAAAQABAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAIAxADIACAAIAIAAIAsgNIADAAQABAAAAABQABAAAAAAQAAAAABABQAAAAAAABIAAAEQgBABAAAAQAAAAAAAAQgBABAAAAQAAAAgBAAIgiALIAPAEQABAAABAAQAAAAABABQAAAAAAAAQAAABABAAQAAABAAAAQAAABABAAQAAABAAAAQAAABAAAAQgBABAAAAQAAABAAAAQgBAAAAABQAAAAgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAAAAAIgigJIAAAAIgcAOIgCABIgBAAgAA+BHIgCAAIAAAAIACAAgAifA0IgCgEQAAgBAAAAQAAgBAAAAQABAAAAgBQAAAAABAAQAZgWgJgQQgOgUAAgSQAAgSAJgNIAAgBQAHgKAJgCQAAgBABAAQABAAAAAAQABAAAAAAQABAAAAABIADADIgBAEIgDACQgGACgFAHIAAAAQgGALgBAPQAAAPANASQAPAWghAcIgFABQAAAAAAAAQgBAAAAAAQgBAAAAgBQAAAAAAAAgACaAgQgPgMgEgLIAAAAQgIgOAJgMQALgTAAgPQAAgPgGgLQgFgHgGgCIgDgCQAAgBAAAAQgBgBAAAAQAAgBABAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAQABAAAAABQAJACAHAKIAAABQAJANgBASQABASgNAVQgGAIAFAJQAEAJANALQAAAAAAAAQAAABABAAQAAAAAAABQAAAAAAABIgBAEQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAIgDgBgAgbAfQgBAAAAAAQAAgBgBAAQAAAAAAgBQAAAAgBgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAAAQABgBAAAAQAAgBABAAQAAAAABAAQAAgBABAAIAXgHIgqgDQgBAAAAAAQgBgBAAAAQgBAAAAAAQAAAAgBgBQAAAAAAgBQAAAAgBAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBABAAQAAgBAAAAQABgBAAAAQAAAAABAAQAAgBAAAAQABAAAAAAQABAAABAAIBCAEIBQgZQABgBAAAAQABAAAAAAQABAAAAAAQABAAABABIACADIAAAEIgEACIg5ASIBCAEQABAAAAAAQABAAAAAAQABAAAAABQABAAAAABIABADQAAABAAAAQAAABAAAAQgBAAAAABQAAAAAAABIgEABIhbgGIgvAQIgBAAIgCgBgAhQgeQgBgBAAAAQAAAAgBgBQAAAAAAgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAgBABAAQAAgBAAAAQAAgBABAAQAAAAABAAQAAAAABAAIBYgZIh2gLQgBAAAAAAQAAAAgBAAQAAAAAAgBQgBAAAAAAIgCgEQAAgBABAAQAAgBAAAAQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQABgBAAAAQAAAAABAAICRAOIBBgSQAAgBABAAQAAAAABAAQAAAAABABQAAAAABAAQAAAAAAABQABAAAAAAQAAABABAAQAAABAAAAIAAAEIgEACIgnALIAwAEQABAAAAAAQABAAAAABQABAAAAAAQABABAAAAIABAEQAAAAAAABQAAAAAAABQgBAAAAAAQAAABAAAAIgFABIhLgGIhyAfIgBAAIgDAAg");
	this.shape_9.setTransform(51.5,43.0333);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate35, new cjs.Rectangle(0,0,67.7,52.7), null);


(lib.ppirate34 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AklhuQAPgFAOgPQATgUgCglQACgOgFgWQgGgXgNgZQgNgZgTgPIgIgGIB8hUQB3gTBlACIAdABQAUAAAWAIQAIADALAJQBlgFAyHFQAyHFgZiQIADAiIpHAZg");
	this.shape.setTransform(35.05,42.5,1,1,0,0,0,4.1,0.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate34, new cjs.Rectangle(0,0,61.9,83.9), null);


(lib.ppirate33 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("Akxh9QAPgFAOgPQATgUgBglQABgNgFgXQgFgXgOgZQgMgZgUgPIgIgGIB9hTQB2gTBlABIAeACQATgBAWAJQAJADAKAIQBPBbBrHwIABAFIAVDWIgkADIgMhnIgLBoIhUAGIgMhuIgNBvIhaAGIgPh1IgNB3IhZAGIgOh9IgQB+IhoAHIgPiFIgRCHIhQAFg");
	this.shape.setTransform(35.15,42.55,1,1,0,0,0,3,-0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate33, new cjs.Rectangle(0,0,64.3,86.8), null);


(lib.ppirate32 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#BB0E34").s().p("AjoB+IA2gvIARgRQAdA7APA6QAOAxAEAwIgZAOgAgvB3Qgag0gog3QAWgXATgYQBbBOAxBdQgjAngqAlQgNgtgZgwgAgfhhQAQgcAPgjQBuApBDBDIgPAjQgOAigTAhQg0hOhshFgAAZjbIAHgSIATg0QBrAUBLAxQgJAigOAqQhLg1hugWg");
	this.shape.setTransform(23.325,35.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC33").s().p("AifDcQgPg7gdg7QAZgZAWgYQAoA3AbAzQAZAwANAuIgDABQgmAggpAaIgIAFQgFgwgNgxgAhyAFIAEgFQATgXASgiQBsBFA0BPQgaAsgkApQgvhchchPgAgph4IAZg6QBsAWBMA0QgOArgTAxQhDhDhtgpgAAJj5IAXhDQBsAVBAArIgLA8IgCANQhMgyhqgUg");
	this.shape_1.setTransform(27.55,31.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#BB0E34").s().p("AjvCfIA2gvIASgRQAZgZAWgYQAWgYATgXIAFgGQASgXATgiQAPgbARgkIAYg6IAHgSIAqh4QBsAVBAArIgLA8IgCANQgJAigOApQgOArgUAxIgOAjQgOAigTAiQgbAsgjApQgiAogqAlIgDABQgmAggpAaIghATg");
	this.shape_2.setTransform(23.975,32.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate32, new cjs.Rectangle(0,0,48,64.8), null);


(lib.ppirate31 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3300").s().p("AiWAAIA3gvIARgRQAdA6APA6QANAxAFAwIgZAOgAAjgIQgbgzgng4QAWgYATgXQBcBOAwBcQgiAogrAkQgNgsgZgwg");
	this.shape.setTransform(15.05,22.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AhlBaQgPg6gdg6QAagZAWgZQAoA3AaAzQAZAwAMAtIgDACQglAggpAZIgIAFQgEgwgOgxgAg4h8IAFgGQASgXATghQBrBFA1BPQgbArgjAqQgxhchbhPg");
	this.shape_1.setTransform(21.7,18.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF3300").s().p("Ai0AeIA2guIARgRQAZgZAXgZQAWgYATgYIAEgGQASgXASghQBtBFA0BPQgaAsgjApQgjAngrAlIgDACQgmAggoAZIghATg");
	this.shape_2.setTransform(18.125,19.425);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate31, new cjs.Rectangle(0,0,36.3,38.9), null);


(lib.ppirate30 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E3E9FF").s().p("AjoB+IA2gvIARgRQAdA7APA6QAOAxAEAwIgZAOgAgvB3Qgag0gog3QAWgXATgYQBbBOAxBdQgjAngqAlQgNgtgZgwgAgfhhQAQgcAPgjQBuApBDBDIgPAjQgOAigTAhQg0hOhshFgAAZjbIAHgSIATg0QBrAUBLAxQgJAigOAqQhLg1hugWg");
	this.shape.setTransform(23.325,35.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5E9CD7").s().p("AifDcQgPg7gdg7QAZgZAWgYQAoA3AbAzQAZAwANAuIgDABQgmAggpAaIgIAFQgFgwgNgxgAhyAFIAEgFQATgXASgiQBsBFA0BPQgaAsgkApQgvhchchPgAgph4IAZg6QBsAWBMA0QgOArgTAxQhDhDhtgpgAAJj5IAXhDQBsAVBAArIgLA8IgCANQhMgyhqgUg");
	this.shape_1.setTransform(27.55,31.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5E9CD7").s().p("AjvCfIA2gvIASgRQAZgZAWgYQAWgYATgXIAFgGQASgXATgiQAPgbARgkIAYg6IAHgSIAqh4QBsAVBAArIgLA8IgCANQgJAigOApQgOArgUAxIgOAjQgOAigTAiQgbAsgjApQgiAogqAlIgDABQgmAggpAaIghATg");
	this.shape_2.setTransform(23.975,32.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate30, new cjs.Rectangle(0,0,48,64.8), null);


(lib.ppirate29 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFCC33").s().p("AiyEeIACg9IACgNQBSAnBrAFIgOBGQhtgGhGgigAihCGQAHgsANg0QBMA6BxAZQgJAdgIAhQhugHhSgqgAhrhGQATgvAegtQA8BUBlBCIgDAHQgPAYgOAkQh0g3g+hGgAA5iiQgfgsgTgqIADgDQAhglAlgeIAJgHQAJAvAUAwQAYA3AlA3QgWAbgUAdQgugygigwg");
	this.shape.setTransform(17.85,34.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#BB0E34").s().p("AjOEAQAEgkAIgrQBSArBwAGIgFATIgLA3QhtgGhRgmgAitBRIAJglQAKgkAOgjQA+BGB0A3QgLAegLAlQhygahLg6gAhah3QAcgsAlgqQAUArAeArQAhAwAvAyQgSAZgQAbQhlhBg8hVgABWi7QgUgwgKguIAWgSICBCUIguA3IgPATQgkg3gYg3g");
	this.shape_1.setTransform(21.1,29.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#BB0E34").s().p("AjQEnIACg+IABgMQAFgkAIgrQAIgsANgzIAJgmQAJgjAPgjQAUgwAdgtQAdgsAlgqIADgCQAgglAlgfIAfgXICBCUIguA2IgPATQgWAcgTAcQgSAagQAbIgEAGQgPAZgOAjQgLAegMAlQgJAdgIAgIgDATIgaB8QhugFhFgig");
	this.shape_2.setTransform(20.925,33.425);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate29, new cjs.Rectangle(0,0,41.9,66.9), null);


(lib.ppirate28 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3300").s().p("AiOBBQATgwAegsQA9BUBkBCIgDAHQgPAZgOAjQh1g2g9hHgAAWgaQgegsgTgrIADgCQAgglAlgfIAJgGQAJAvAVAvQAXA3AlA2QgXAcgTAcQgugygigug");
	this.shape.setTransform(17.65,20.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("Ai+CVIAJglQAKgkAOgkQA+BHB1A3QgMAdgKAlQhygZhMg6gAhrg0QAcgsAmgpQATAqAeAsQAhAwAvAwQgSAbgQAaQhkhCg9hUgABFh3QgUgwgKgvIAWgRICCCUIgvA3IgPASQgkg3gYg2g");
	this.shape_1.setTransform(19.075,23.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF3300").s().p("Ai+CVIAJglQAKgkAOgkQAUguAeguQAcgsAmgpIADgDQAhglAkgfIAegXICCCUIgvA3IgPASQgWAbgTAcQgSAbgQAaIgDAHQgPAZgOAkQgMAdgKAlQhygZhMg6g");
	this.shape_2.setTransform(19.075,23.2);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate28, new cjs.Rectangle(0,0,38.2,46.4), null);


(lib.ppirate27 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#5E9CD7").s().p("AiyEeIACg9IACgNQBSAnBrAFIgOBGQhtgGhGgigAihCGQAHgsANg0QBMA6BxAZQgJAdgIAhQhugHhSgqgAhrhGQATgvAegtQA8BUBlBCIgDAHQgPAYgOAkQh0g3g+hGgAA5iiQgfgsgTgqIADgDQAhglAlgeIAJgHQAJAvAUAwQAYA3AlA3QgWAbgUAdQgugygigwg");
	this.shape.setTransform(17.85,34.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E3E9FF").s().p("AjOEAQAEgkAIgrQBSArBwAGIgFATIgLA3QhtgGhRgmgAitBRIAJglQAKgkAOgjQA+BGB0A3QgLAegLAlQhygahLg6gAhah3QAcgsAlgqQAUArAeArQAhAwAvAyQgSAZgQAbQhlhBg8hVgABWi7QgUgwgKguIAWgSICBCUIguA3IgPATQgkg3gYg3g");
	this.shape_1.setTransform(21.1,29.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5E9CD7").s().p("AjQEnIACg+IABgMQAFgkAIgrQAIgsANgzIAJgmQAJgjAPgjQAUgwAdgtQAdgsAlgqIADgCQAgglAlgfIAfgXICBCUIguA2IgPATQgWAcgTAcQgSAagQAbIgEAGQgPAZgOAjQgLAegMAlQgJAdgIAgIgDATIgaB8QhugFhFgig");
	this.shape_2.setTransform(20.925,33.425);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate27, new cjs.Rectangle(0,0,41.9,66.9), null);


(lib.ppirate26 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#BB0E34").s().p("AlYEaIAEhoQFwB4EkjDIAZBYQjACJjfAAQiEAAiOgugAlQBWIAGh1QFHBHD5iiIAlBrQi3CAjfAAQhmAAhvgbgAkoiZQATgUASglQACgOgDgOQDvASC6hrQAMATAHAVIAYA7QifBZi7AAQhNAAhRgOg");
	this.shape.setTransform(34.5,44.2492);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC33").s().p("AldF1IgEhKQGCB/EvjaIASBNQitCMjkAAQiMAAiig0gAldDDIAEhcQFiBVEJi7QAUA8ARA7Qi1B5jRAAQiBAAiNgugAlTgOIAFhmQAPgFAOgPQEZAzDfh+QAUA1ASA1QitBwjSAAQhdAAhkgVgAkNjdQgIgfgggiQgOgQgTgPIgIgGIB8hUQB3gTBlACIAdABQATAAAXAIQAWAJAiArQAUAZAPAcQieBbjGAAQgiAAgjgCg");
	this.shape_1.setTransform(35.4,42.5258);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#BB0E34").s().p("AldF1IgEhKIATmfQAPgFAOgPQATgUASglQACgOgDgOQgIgfgggiQgOgQgTgPIgIgGIB8hUQB3gTBlACIAdABQATAAAXAIQAWAJAiArQAUAZAPAcQAMATAHAVIAYA7QAUA1ASA1IAlBqQAUA8ARA7IAZBYIASBNQitCMjkAAQiMAAiig0g");
	this.shape_2.setTransform(35.4,42.5258);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate26, new cjs.Rectangle(0,0,70.8,85.1), null);


(lib.ppirate25 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E3E9FF").s().p("AlYEaIAEhoQFwB4EkjDIAZBYQjACJjfAAQiEAAiOgugAlQBWIAGh1QFHBHD5iiIAlBrQi3CAjfAAQhmAAhvgbgAkoiZQATgUASglQACgOgDgOQDvASC6hrQAMATAHAVIAYA7QifBZi7AAQhNAAhRgOg");
	this.shape.setTransform(34.5,44.2492);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5E9CD7").s().p("AldF1IgEhKQGCB/EvjaIASBNQitCMjkAAQiMAAiig0gAldDDIAEhcQFiBVEJi7QAUA8ARA7Qi1B5jRAAQiBAAiNgugAlTgOIAFhmQAPgFAOgPQEZAzDfh+QAUA1ASA1QitBwjSAAQhdAAhkgVgAkNjdQgIgfgggiQgOgQgTgPIgIgGIB8hUQB3gTBlACIAdABQATAAAXAIQAWAJAiArQAUAZAPAcQieBbjGAAQgiAAgjgCg");
	this.shape_1.setTransform(35.4,42.5258);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5E9CD7").s().p("AldF1IgEhKIATmfQAPgFAOgPQATgUASglQACgOgDgOQgIgfgggiQgOgQgTgPIgIgGIB8hUQB3gTBlACIAdABQATAAAXAIQAWAJAiArQAUAZAPAcQAMATAHAVIAYA7QAUA1ASA1IAlBqQAUA8ARA7IAZBYIASBNQitCMjkAAQiMAAiig0g");
	this.shape_2.setTransform(35.4,42.5258);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate25, new cjs.Rectangle(0,0,70.8,85.1), null);


(lib.ppirate24 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF9900").s().p("AgUCJQgJgDgEgJIgCgBIgCAAQgJAEgJgCQgHgCgIgKQgEgGADgMQADgKAJgFQAIgEAJABIANguIgzANQACAIgFAFQgDAJgMACQgKACgKgEQgHgFgDgKQgDgLAGgKIABAAIgBgBQgKgEgBgLQgCgJADgJQAHgIAKgDQAKgCAHAFQAIAFABAHIBLgRIAThKQgGgDgEgJQgEgIACgKQAEgIAGgGQAKgEAJABQAKADAEAIQAAABABABQAAAAAAAAQAAABABAAQAAAAABAAIABgBQAKgFAHADQAMADACAJQAHAIgEAKQABAKgLADQgFAFgJgBIgOAxIAugMQgBgIAFgHQAHgJAIgDQAKABAHACQAMAFAAAJQADALgGAKIAAABIACABQAKADABALQADAJgGAJQgEAJgKACQgKAEgKgGQgFgEgDgFIhIASIgUBIQAHADACAEQAFAKgCAJQgDAKgJAFQgFAEgHAAIgIgBg");
	this.shape.setTransform(78.3,60.3,1,1,0,0,0,0.1,0.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#060606").s().p("Aqag5QBthHBGAoQAKAGAKAFQA3AfAuANQA2AQB0gFQB1gEA9huQA8hugSiHIgEgeQgEgkABgSQABgmAZgcQAZgdB5gOQB5gQBKAdQBKAdB+BLQA3AhB+BTIkAEpQktgnjKBLQhWAghEA1Qi1COg3EhIjSAoIiqAgQgFo8BnhBgAlRiaQhGgEgtgrQAWhxBghIQBjhLB3AMQAPABAOADQAOAugMA2QgSBUhLA3QhEA0hOAAIgNAAg");
	this.shape_1.setTransform(88.1111,72.1624);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1E1E1E").s().p("ArzKOQhXiPAJkgQAGkfBSixQBQiyBcACQBZACAUBLQAHAbAAAiIgBAfQABApAVAjQAWhxBghJQBjhLB4AMIAnAGIgKgLQgRgVghgZQgmgjgSgPQgagXAAgYQABgdAigSQBHgnDUACQDUACBtApQBaAjCjCMQBSBHA/A/IgYAcQh+hTg3ghQh+hLhKgdQhKgdh5AQQh5AOgZAdQgZAcgBAmQgBASAEAkIAEAeQASCHg9BuQg8Bth1AEQh0AFg2gQQgugNg3geQgKgFgKgGQhGgohtBGQhnBCAFI8IgkAGIgBAAgAkgk+QhgBIgWBxQAtArBGAEQBWAEBJg4QBLg3AShUQAMg2gOguQgOgDgPgBQgQgCgQAAQhlAAhVBBg");
	this.shape_2.setTransform(83.5372,65.3742);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("ArzKOQhXiPAJkgQAGkfBSixQBQiyBcACQBZACAUBLQAHAbAAAiIgBAfQABApAVAjQAWhxBghJQBjhLB4AMIAnAGIgKgLQgRgVghgZQgmgjgSgPQgagXAAgYQABgdAigSQBHgnDUACQDUACBtApQBaAjCjCMQBSBHA/A/IkYFEQktgmjKBKQhWAhhEA1Qi1COg3EhIjSAoIiqAgIgkAGIgBAAg");
	this.shape_3.setTransform(83.5372,65.3742);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate24, new cjs.Rectangle(0,0,167.1,130.8), null);


(lib.ppirate23 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#33CCFF").s().p("AhOAqQAfhMAghIIBeCMIgjBJg");
	this.shape.setTransform(17.9375,61.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AisC5IA3h7QB6luArgRQARgHAdAKQAgAMAXAZQA+BFhjCxIh8DiIhBCGg");
	this.shape_1.setTransform(33.61,32.5434);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AiTHBQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQAuirBBiLQB6lvArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIh+DlIAJARQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgVBMIgEABQgGAAgFgGg");
	this.shape_2.setTransform(25.4378,45.4737);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate23, new cjs.Rectangle(0,0,50.9,91), null);


(lib.ppirate22 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFCC00").s().p("AhQEQIAzo5IAkAAIAkI0QgjAfgfAAQgeAAgbgagAkMD5IDLoiIARAAIhTI0QggAUgeAAQgoAAgjgmgABYEOIhEo3IAvAAICQIpQglAcgkAAQgZAAgZgOgAD8D4IioohIARAAIAWAaIDpHqQgeAmglAAQgSAAgTgJgAn1CvIF1nYIAuAAIkHILQh1gCgngxgAGJDWIjfmuIFMGBQglAug3AAIgRgBg");
	this.shape.setTransform(52.3875,29.7701);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#8A6262").s().p("AhVEhIADgpQA6A2BBg7IADAvQgjAfgfAAQghAAgegggAkaEFIANgkQA8BDBNgwIgGApQghAVgeAAQgsAAglgtgABbEfIgFgoQA9AhA/gvIAJAkQgnAfgmAAQgZAAgagNgAEFEEIgKgjQA7AbAtg5IARAjQggApglAAQgUAAgWgLgAoMCzIAWgcQAnAyB1ABIEHoKIAEAAIkbIwQh/gCgjg7gAGXDbIgPgdQBCAIArg0IAYAcQgmAvg3AAQgNAAgMgCg");
	this.shape_1.setTransform(52.5,32.1348);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B38080").s().p("AATEDIgio0IANAAIBCI3IAFAoQgmgkgJAogAigEtIAGgqIBTo0IATAAIg0I5IgDApQgbgngaAjgAC8D4IiQopIARAAICoIhIAKAkQgpgegBAngAmAD/IEbowIANAAIjLIiIgNAjQgVgwg7AbgAFNDTIjpnqIAvA3IDfGuIAPAdIgjALg");
	this.shape_2.setTransform(54.7,30.5625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate22, new cjs.Rectangle(0,0,105,64.3), null);


(lib.ppirate21 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F2B05C").s().p("AhdhhIgFgEIAAgCIDEgNQABAHgBAHIgQDbg");
	this.shape.setTransform(28.25,18.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AjkE+QhuBvA2njQAPgFAOgPQATgUASglQACgNgQgiQgQghgRgTQgQgSgLgHIgIgGIB8hTIA5gIIABBLIAAACIAFAEICuDXIAQjcQABgHgBgHQgFgRgVgNQgWgOgIgTIAAgJIAXAAIAdACQAUgBAWAJQAWAIAiArQAUAZAQAcQALAUAIAUIAXA7QAUA1AUDEQAUDFgIATQgJASgVAEQgWAEgGgQQhxAlhwAAQh7AAh7gtg");
	this.shape_1.setTransform(30.3273,36.2731);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate21, new cjs.Rectangle(0,0,60.7,72.6), null);


(lib.ppirate20 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E3E9FF").s().p("AkDGUQhCgNgTh0IATmfQAPgFAOgPQATgUASglQACgOgDgOQgIgfgfgiQgPgQgTgPIgIgGIB8hUIA4gIIACBNIAFAFICuDXIAQjcQABgHgBgIQgFgQgWgOQgUgNgIgTIAAgJIAWAAIAdABQAUAAAWAIQAWAJAiArQAUAZAQAcQALATAIAVIAXA7QAUA1ATA1IAkBrQAUA7ARA7QANAsALBxQALBxiOAyQg7AhhpAAQh6AAi6gtg");
	this.shape.setTransform(34.4756,44.9022);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D49D67").s().p("AhchhIgFgEIAAgCIDDgNQABAHgBAHIgQDbg");
	this.shape_1.setTransform(28.294,18.8625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate20, new cjs.Rectangle(0,0,69,89.8), null);


(lib.ppirate19 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFCC00").s().p("AgTAVQgJgIgBgLQgBgLAJgIQAIgJANAAQALgBAKAHQAIAIABALQABALgIAIQgJAJgMABIgCAAQgLAAgIgHg");
	this.shape.setTransform(41.2465,37.3457);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AgTAVQgJgIgBgLQgBgLAJgIQAIgJANAAQALgBAJAHQAJAIABALQABALgIAIQgJAJgMABIgCAAQgLAAgIgHg");
	this.shape_1.setTransform(42.6962,63.0957);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AgTAVQgJgIgBgLQAAgLAIgIQAIgJAMAAQAMgBAKAHQAIAIABALQAAALgHAIQgJAJgMABIgCAAQgLAAgIgHg");
	this.shape_2.setTransform(42.2001,54.4957);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("AgTAUQgJgHgBgLQgBgLAJgIQAIgJAMAAQAMgBAJAHQAJAIABALQABALgIAIQgJAIgNABIgBAAQgLAAgIgHg");
	this.shape_3.setTransform(41.7042,45.9207);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFCC00").s().p("AgTAVQgKgIAAgLQAAgLAIgIQAIgJAMAAQAMgBAKAHQAIAIABALQAAALgHAIQgJAJgNABIgBAAQgLAAgIgHg");
	this.shape_4.setTransform(40.7501,28.7457);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFCC00").s().p("AgVAUQgIgIAAgMQAAgKAIgJQAKgHALgBQANABAIAHQAJAJAAAKQAAAMgJAIQgIAHgNAAQgLAAgKgHg");
	this.shape_5.setTransform(25.75,37.25);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFCC00").s().p("AgVATQgIgIAAgLQAAgLAIgHQAKgJALAAQANAAAIAJQAJAHAAALQAAALgJAIQgIAJgNgBQgLABgKgJg");
	this.shape_6.setTransform(25.75,63.05);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFCC00").s().p("AgVAUQgIgJAAgLQAAgKAIgJQAKgHALgBQANABAIAHQAJAJAAAKQAAALgJAJQgIAHgNABQgLgBgKgHg");
	this.shape_7.setTransform(25.75,54.45);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFCC00").s().p("AgVATQgIgHAAgMQAAgKAIgIQAKgJALABQANgBAIAJQAJAIAAAKQAAAMgJAHQgIAJgNgBQgLABgKgJg");
	this.shape_8.setTransform(25.75,45.85);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC00").s().p("AgVAUQgIgJAAgLQAAgLAIgHQAKgJALABQANgBAIAJQAJAHAAALQAAALgJAJQgIAIgNAAQgLAAgKgIg");
	this.shape_9.setTransform(25.75,28.65);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#916868").s().p("AhLDGIgygQQgGgCgFgGQgEgGAAgGQAAgGAEgDQAFgDAGACIAyAQQAGACAEAGQAFAFAAAGQAAAGgFAEQgCACgEAAIgEgBgABCDAQgFgDAAgGQAAgGAFgGQAEgFAGgBIAygKQAGgBAFAEQAEAEAAAGQAAAGgEAFQgFAFgGABIgyAKIgCAAQgFAAgDgDgAhLBuIgygPQgGgCgFgGQgEgGAAgGQAAgGAEgDQAFgDAGACIAyAPQAGACAEAGQAFAGAAAGQAAAGgFADQgCACgEAAIgEgBgABCBpQgFgEAAgGQAAgGAFgFQAEgGAGgBIAygJQAGgBAFAEQAEADAAAGQAAAGgEAGQgFAFgGABIgyAJIgCAAQgFAAgDgCgAhLAXIgygQQgGgCgFgFQgEgGAAgGQAAgGAEgDQAFgDAGACIAyAQQAGACAEAFQAFAFAAAGQAAAGgFAEQgCACgEAAIgEgBgABCARQgFgDAAgGQAAgGAFgFQAEgFAGgBIAygKQAGgBAFAEQAEAEAAAGQAAAGgEAEQgFAFgGABIgyAKIgCAAQgFAAgDgDgAhLhAIgygPQgGgCgFgGQgEgGAAgGQAAgGAEgDQAFgDAGACIAyAPQAGACAEAGQAFAGAAAGQAAAGgFADQgCACgEAAIgEgBgABChFQgFgEAAgGQAAgGAFgFQAEgGAGgBIAygJQAGgBAFAEQAEADAAAGQAAAGgEAGQgFAFgGABIgyAJIgCAAQgFAAgDgCgAhLiXIgygQQgGgCgFgGQgEgGAAgGQAAgGAEgDQAFgDAGACIAyAQQAGACAEAGQAFAFAAAGQAAAGgFAEQgCACgEAAIgEgBgABCidQgFgDAAgGQAAgGAFgGQAEgFAGgBIAygKQAGgBAFAEQAEAEAAAGQAAAGgEAFQgFAFgGABIgyAKIgCAAQgFAAgDgDg");
	this.shape_10.setTransform(33.375,45.825);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#8A6262").s().p("Ak1GqIC1hsIBzhnIgcnGIihjXIAAAAIAQgDQBtgQBfABIA5AEIgBABIg8DjIAoG2ID3CzIAJAxIhzhRIgBAAIixhyQgtBDhzBMIimBjg");
	this.shape_11.setTransform(32.675,47.2945);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#B38080").s().p("AkpiPQAPgFAOgPQATgUgCglQACgNgFgXQgEgPgHgQIgIgRQgNgZgTgPIgIgGIB8hTIChDYIAcHFIhzBnIi1BsgABDDbIgom1IA8jkIAPAFIAEACQB0ALAyG/QAdELAEA8IAJA0g");
	this.shape_12.setTransform(31.3875,45.1625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate19, new cjs.Rectangle(0,0,63.7,94.6), null);


(lib.ppirate18 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#8A6262").s().p("AhRBvQgUgKgOgXQgOgYgBgWQAAgVAMgJICuh3IAAAFQACAjAWAlQAWAjAdAQIivBlIgEADQgGADgGAAQgKAAgLgHg");
	this.shape.setTransform(45.549,18.1141);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66FFFF").s().p("AAJA7QgVgNgRgcQgQgagCgaQgBgUAHgJIACgCQAGgCAHABQAdARAWAlQAUAgADAgIgCAGQgCAEgDAEIgEABIgBAAIgBAAIgCAAQgLAAgNgIg");
	this.shape_1.setTransform(61.0191,9.185);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AAlA9IACgFQgDgggUghQgWgkgegRQgHgBgFABIAEgDIABgBQAPgHAVANQAVANARAbQARAbABAaQACAVgKAJIgCADIgDACIgFABQAEgDACgFg");
	this.shape_2.setTransform(61.9674,8.8128);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("AADBXIgBgBIAAAAQgdgQgVgkQgXgjgBgkIAAgFQABgcAQgNIAWgNIgGAHQgHALgBAUIAAAGQABAjAWAkQAWAkAeARQAVALAQgCQAFAAADgCIgXAPIgDABQgGACgHAAQgOAAgRgKg");
	this.shape_3.setTransform(58.475,10.589);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFF00").s().p("AACBUQgdgRgWgkQgXgkgBgjIAAgGQABgUAIgLIAGgHIAKgGQAUgIAaAPQAeARAWAlQAWAjABAjQACAegQAOIgLAGQgEACgFAAIgEABQgPAAgSgKgAghhHIgBABIgFADIgCACQgHAJABAUQACAaAQAaQARAcAVANQAPAJALgBIABAAIABAAIAEgBIAFgCIACgBIADgDQAJgKgCgVQgBgagRgaQgQgcgXgNQgMgIgLAAQgGAAgFADgAgshBIgCACIAEgCIgCAAg");
	this.shape_4.setTransform(61.0064,9.3611);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#8A6262").s().p("AhBBaQgPgJgMgTQgLgSgBgSQAAgRAKgHICLhgIAAAEQABAcASAeQARAcAYANIiMBQIgEADQgFADgFAAQgHAAgJgFg");
	this.shape_5.setTransform(23.7488,31.5658);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFCC00").s().p("AACBFQgXgOgRgcQgSgdgCgcIAAgEQABgWANgKIASgLIgFAGQgFAJgBAPIAAAFQAAAcATAdQARAdAXANQARAJANgBQADAAADgCIgSAMIgCABQgFACgFAAQgMAAgOgJg");
	this.shape_6.setTransform(34.05,25.5614);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF9900").s().p("AAdAwIACgEQgDgagQgZQgRgdgYgOQgFgBgFACIAEgDIABgBQALgFARAKQARAKANAWQAOAVABAVQABARgHAHIgCACIgCACIgEABQADgCABgFg");
	this.shape_7.setTransform(36.8559,24.1524);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFF00").s().p("AACBDQgXgNgSgdQgSgdgBgcIAAgFQABgPAGgJIAFgGIAIgFQAQgHAVAMQAYAOASAeQARAcABAbQABAZgNALIgJAFQgDACgDAAIgDAAQgMAAgPgIgAAdA0IABABIADgCIAEgBIACgCIACgCQAHgHgBgRQgBgVgOgVQgNgWgSgKQgQgKgLAFIgBABIgEADIgBABQgHAIACAQQABAUANAVQAOAWARALQALAHAJgBgAgig0IgCACIADgCIgBAAg");
	this.shape_8.setTransform(36.0828,24.5511);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC00").s().p("AACA4QgTgMgOgWQgOgXgBgWIAAgEQAAgSAMgIIAOgIIgEAEQgFAIgBAMIAAAEQABAWAOAXQAOAXATALQANAHAKgBIAGgBIgPAJIgCABQgDABgFAAQgJAAgLgGg");
	this.shape_9.setTransform(14.5,37.6723);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFF00").s().p("AABA2QgSgLgOgXQgOgXgBgWIAAgEQABgMAFgIIAEgEIAGgEQANgGARAKQASALAPAYQAOAWAAAWQABAUgKAJIgHAEIgGABIgCAAQgKAAgMgGgAAXAqIABAAIACgBIAEgBIABgBIACgCQAGgGgBgNQgBgRgLgQQgLgSgOgIQgNgIgIAEIgBAAIgDADIgBABQgGAGABANQACAQAKARQALARANAJQAJAGAIgBgAgdgnIADgCIgBAAIgCACg");
	this.shape_10.setTransform(16.1094,36.8554);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#8A6262").s().p("AgwBCQgMgGgIgOQgJgOAAgNQgBgNAIgFIBohHIAAADQAAAUAOAXQANAVASAJIhpA8IgDADQgDACgEAAQgGAAgGgFg");
	this.shape_11.setTransform(7.8484,42.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF9900").s().p("AAWAlIABgDQgCgTgMgTQgMgWgTgKIgHAAIADgCIAAgBQAJgEANAIQAMAHAKARQAKAPABAQQABAMgFAGIgCACIgCABIgDABIAEgFg");
	this.shape_12.setTransform(17.7077,36.394);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate18, new cjs.Rectangle(0,0,68.4,49.1), null);


(lib.ppirate17 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#D49D67").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape.setTransform(5.7,12.6,1,1,0,0,0,-0.1,0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D49D67").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_1.setTransform(7.8,7.85,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D49D67").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_2.setTransform(8.75,3,1,1,0,0,0,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate17, new cjs.Rectangle(0,0,14.7,15.5), null);


(lib.ppirate16 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape.setTransform(13.75,85.4,1,1,0,0,0,-0.1,0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_1.setTransform(14.5,80.25,1,1,0,0,0,-0.1,0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F5BA6E").s().p("AAfAdIhFgNQgKgCgFgHQgFgHABgJQACgKAIgFQAHgGAKACIBFANQAJACAGAIQAFAGgCAKQgBAJgIAGQgGADgHAAIgEAAg");
	this.shape_2.setTransform(15.45,75.25,1,1,0,0,0,-0.1,0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#999999").s().p("AApFpIiQg1IgzgUQgbhDAqg4IBOALIAAgCIA0ASIB7otIABgBQAAAJAWBAQANAoAPApIhqGrIBVA2QgIA3g1Aqg");
	this.shape_3.setTransform(16.5217,36.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#666666").s().p("Ah4GBIApiKIgRgIICQA2IgXgDIg6CEQgSAMgQAAQgfAAgWgxgAg2BpIBQmtIBfhtIh7Itg");
	this.shape_4.setTransform(15.8,43.4833);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#666666").s().p("Ah/GCIApiLIhEgbQgbhDAqg3IBOALIBQmwIBfhtIABgBQAAAIAWBBQANAnAPApIhqGrIBVA2QgIA3g1ArIhBgIIg6CDQgSAMgQAAQggAAgVgwg");
	this.shape_5.setTransform(16.5217,43.4333);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate16, new cjs.Rectangle(0,0,33.1,88.3), null);


(lib.ppirate15 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#66FFFF").s().p("AggC3IgLgJQgkhJAAhhQABhqArhNQANgKAOgDIAGAAQAdAMAWAqQAfA6AABQQAABQgfA6QgTAlgaANIgCADIgCABIgIACQgNgEgLgHg");
	this.shape.setTransform(15.25,25.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AAmDDIgIgBQghgKgYguQgeg6AAhQQAAhQAeg6QAbg2ApgCIADAAQAHAAAIACQgOADgNAKQgqBNgBBqQAABhAjBJIALAJQALAHANAEQgIABgHAAIgGAAg");
	this.shape_1.setTransform(8.45,25.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFF00").s().p("AhnC2QgrhLAAhrQAAhqArhNQAlhCA0gIIAdAAQALACALAEQAfAOAbAoIAIAOQAsBNAABqQAABrgsBLQgdA0glARQgLAFgLABIgdABQg0gIglhEgAhZiNQgfA6AABQQAABQAfA5QAYAvAhAJIAIACIAHAAQAHAAAHgCIAIgCIADgBIACgCQAZgNAUgmQAeg5AAhQQAAhQgeg6QgXgrgegLIgFgBQgHgCgHAAIgDAAQgpADgcA2gAAEjFIANAAIgHgBIgGABg");
	this.shape_2.setTransform(14.7,25.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("AhmEBQAMgBAKgEQAmgSAdg0QArhLAAhqQAAhqgrhOIgIgNQgbgogggOQgKgFgMgCIBBgBQAzAFAnA8IAGAKQArBOABBqQgBBpgqBLIgBAAIAAABQgkBCgvAJIgHABg");
	this.shape_3.setTransform(26.45,25.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#660000").s().p("AkFAHQgBhqgrhNIgGgKIITAdQAmACAZAvQAdAwAABDQAABFgdAwQgbAxgmAAQgHAAgGgCIn9AQQAqhLABhpg");
	this.shape_4.setTransform(62.95,25.2);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9900").s().p("AAcCdIgEgCQgagHgTglQgYgwAAg/QAAg/AYgvQAVgsAhgCIADAAQAEAAAGACQgLACgKAKQgiA8ABBVQAABOAbA6IAIAHQAJAHAKACQgGACgEAAIgIAAg");
	this.shape_5.setTransform(82.85,25.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFF00").s().p("AhTCSQghg8gBhWQABhWAhg9QAeg0AqgGIAYAAQAJAAAJAEQAYAMAWAfIAHALQAhA9ABBWQgBBWghA8QgZAogcAOQgJAEgJACIgYABQgqgIgeg1gAhGhxQgYAvAAA/QAAA/AYAwQATAlAbAHIAEACIAIAAQAEAAAGgCIAGgBIACgCIACgCQAVgKAPgdQAYgwAAg/QAAg/gYgvQgRgigYgJIgFgBQgGgCgEAAIgDAAQghACgWAsgAAEieIAKAAIgGgBIgEABg");
	this.shape_6.setTransform(87.75,25.95);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFCC00").s().p("AhRDOQAJgBAJgEQAdgOAYgpQAhg8AAhWQAAhVghg9IgHgLQgVgggZgLQgJgEgJgBIA0gBQAoADAfAxIAGAIQAiA9AABVQAABUgiA9IAAABQgdA0gmAIIgGABg");
	this.shape_7.setTransform(97.2,25.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#660000").s().p("AjRAFQABhVgjg9IgFgIIGoAXQAfACAVAlQAVAnAAA1QAAA4gVAmQgXAngeAAQgHAAgEgCImXAOQAjg9gBhUg");
	this.shape_8.setTransform(126.35,25.4);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF9900").s().p("AAWB1IgFgBQgSgGgPgcQgSgiAAgwQAAgwASgiQAQghAZgBIACAAIAIABQgJACgHAHQgZAtAAA/QAAA7AUArIAHAGQAHAEAHACIgIABIgFAAg");
	this.shape_9.setTransform(142.6,25.7);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFF00").s().p("AgICbQgfgEgWgpQgagtAAhAQAAhBAagsQAWgoAfgFIARAAQAHABAGADQASAJARAXIAEAJQAbAsAABBQAABAgbAtQgQAfgXAJQgGAEgFABgAg1hUQgTAjABAxQgBAuATAjQAPAcASAFIAGACIAEAAIAIgCQADAAACgCIABAAQAAAAABAAQAAAAAAAAQAAAAABAAQAAgBAAAAQAPgHALgXQAUgjgBguQABgxgUgjQgOgagRgFIgDgBIgIgBIgCAAQgZABgQAgg");
	this.shape_10.setTransform(146.35,25.85);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFCC00").s().p("AgSCbIgoAAQAEgBAGgEQAXgJARgfQAagtAAhAQAAhBgagsIgFgJQgQgXgTgJQgGgDgHgBIAoAAQAeABAXAmQACABABAFQAbAsAABBQAAA+gZAuIgCAAIAAABQgVAmgcAHIgEAAg");
	this.shape_11.setTransform(153.4,25.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#660000").s().p("AicAEQAAhAgbgtQgBgEgCgCIE/ARQAVABAQAcQARAdAAAoQAAApgRAdQgQAegXAAQgFAAgEgCIkvAKQAZgtAAg/g");
	this.shape_12.setTransform(175.3,25.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate15, new cjs.Rectangle(0,0,194,51.7), null);


(lib.ppirate14 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AleBXQiSgkAAgzQAAgyCSgkQCRgkDNAAQDOAACSAkQCRAkAAAyQAAAziRAkQiSAkjOAAQjNAAiRgkg");
	this.shape.setTransform(49.7,12.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate14, new cjs.Rectangle(0,0,99.4,24.6), null);


(lib.ppirate13 = function(mode,startPosition,loop,reversed) {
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
	this.frame_15 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(15).call(this.frame_15).wait(11));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2B05C").s().p("AgcB2QgqgMgagZIgDjGIADgHICLAAIAACAQAVAKAPAQQAbAcgHAaQgIAbglAJIgLADQgLACgNAAQgVAAgagHg");
	this.shape.setTransform(10.0231,12.4809);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D49D67").s().p("AgcB2QgqgMgagZIgDjGIADgHICLAAIAACAQAVAKAPAQQAbAcgHAaQgIAbglAJIgLADQgLACgNAAQgVAAgagHg");
	this.shape_1.setTransform(10.0231,12.4809);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FE7A2E").s().p("AnfBsQEdgUhdj9IG+iOQBED9D9BGQiEC4mRBpQABgCgfACQgPAAgHgBQgMAEgQAAQhuAAjsjIg");
	this.shape_2.setTransform(8.7,-10.1478);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_2},{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},1).wait(1).to({_off:false},0).wait(24));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-39.3,-40.9,96,65.9);


(lib.ppirate11 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3399").s().p("AUOH0Qksg/jIlYQjKlZkTh+QhagphegPQgogHgogDIgEgBIgPABQiFACgtAIQheAPhaApQkTB+jKFZQjIFYksA/QhbAThbgKIg5hMIAwAJQBdALBegTQEsg/DHlYQDKlZEUh+QBZgpBfgPQAtgICFgCIAPgBIAEABQAoADAoAHQBeAPBZApQEUB+DJFZQDJFYEsA/QBdATBcgLIBGgOIg/BQIgCAAQghAEgiAAQg7AAg8gMg");
	this.shape.setTransform(155.7,61.8984);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgnDDQggAAgXgXQgWgXgBgfIACgPQgZgKgWgPQhDgvAAhBQAAhDBDguQBEgvBeAAQBfAABDAvQBEAuAABDQAABBhEAvQgVAPgZAKIABAPQAAAfgWAXQgXAXggAAgAAsgqQgLAMAAAQQAAAQALALQANAMAQAAQAQAAAMgMQAMgLAAgQQAAgQgMgMQgMgMgQAAQgQAAgNAMgAhogqQgMAMAAAQQAAAQAMALQALAMARAAQAQAAAMgMQAMgLAAgQQAAgQgMgMQgMgMgQAAQgRAAgLAMg");
	this.shape_1.setTransform(154.6,64.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("A4ZDbIACgqIBGAOIAAAAQBZAJBZgSQEsg/DIlXQDJlbEUh9QBZgpBfgPQAtgJCFgBIAPgBIAEABQAoACAoAIQBeAPBZApQEUB9DKFbQDIFXEsA/QBdATBdgLIASgEIAegxQAGAVAEAUIALgCIgJAMQCOGgpFCMQgOgFi0iOQiziPoyhRQowhRlMDkQlLDkgqAQQm9jfgLlCg");
	this.shape_2.setTransform(154.678,76.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate11, new cjs.Rectangle(-1.5,0,312.4,152.8), null);


(lib.ppirate7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#57190C").s().p("AguAVIAAgIQAJACALAAQAbAAAUgTQAKgJAFgLIALAAQgFARgNAMQgVAUgbAAQgPAAgMgEg");
	this.shape.setTransform(16.6,20.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AhkA0QgqgegJgrIAKgKQAwgrBJgGQBJgHA3AiQAdASAPAYQgKAXgUAVQgrAqhBAGIgRABQg2AAgrgeg");
	this.shape_1.setTransform(15.2,18.8607);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgIAJQgDgEgBgFQABgEADgEQAEgDAEAAQAFAAADADQAFAEAAAEQAAAFgFAEQgDADgFAAQgEAAgEgDg");
	this.shape_2.setTransform(19.35,3.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgMANQgGgFAAgIQAAgHAGgFQAFgGAHAAQAIAAAFAGQAGAFAAAHQAAAIgGAFQgFAGgIAAQgHAAgFgGg");
	this.shape_3.setTransform(19.225,3.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF0000").s().p("AgZAaQgLgLAAgPQAAgOALgMQALgLAOAAQAPAAAMALQALAMgBAOQABAPgLALQgMALgPAAQgOAAgLgLg");
	this.shape_4.setTransform(19.2,3.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D93432").s().p("AgEAhQgCgDAAgCIAAg2QAAgDACgDQACgCACAAQADAAACACQADADgBADIAAA2QABACgDADQgCACgDAAQgCAAgCgCg");
	this.shape_5.setTransform(19.7,8.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgIAJQgEgEABgFQgBgEAEgEQAEgDAEAAQAFAAADADQAEAEAAAEQAAAFgEAEQgDADgFAAQgEAAgEgDg");
	this.shape_6.setTransform(10.85,3.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgMANQgGgFAAgIQAAgHAGgFQAFgGAHAAQAIAAAFAGQAGAFAAAHQAAAIgGAFQgFAGgIAAQgHAAgFgGg");
	this.shape_7.setTransform(10.725,3.775);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF0000").s().p("AgaAaQgKgLgBgPQABgOAKgMQAMgLAOAAQAQAAAKALQAMAMAAAOQAAAPgMALQgKALgQAAQgOAAgMgLg");
	this.shape_8.setTransform(10.7,3.75);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D93432").s().p("AgFAhQgCgDAAgCIAAg2QAAgDACgDQADgCACAAQADAAACACQACADABADIAAA2QgBACgCADQgCACgDAAQgCAAgDgCg");
	this.shape_9.setTransform(11.2,8.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate7, new cjs.Rectangle(0,0,30.4,27.1), null);


(lib.ppirate6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#57190C").s().p("AAFA8QgDgEAAgDQgvg1Avg0QAAgDADgEQADgCAEgBQAEABADACQADAEAAADQgpAiApBHQAAADgDAEQgDADgEAAQgEAAgDgDg");
	this.shape.setTransform(2.2125,6.25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate6, new cjs.Rectangle(0,0,4.4,12.5), null);


(lib.ppirate5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF0000").s().p("AgxAqQgUgRAAgZQAAgYAUgRQAVgSAcAAQAdAAAVASQASAPACAWIhUgKIBNApQgFAIgIAHQgVASgdAAQgcAAgVgSg");
	this.shape.setTransform(10.1,10.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#57190C").s().p("AAYA3QgEgBgCgDIg0haQgCgEABgEQABgEAEgCQADgCAEABQAFABACAEIAzBaQACADgBAEQgBAEgEACIgFABIgCAAg");
	this.shape_1.setTransform(3.6405,5.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate5, new cjs.Rectangle(0,0,17.1,16.2), null);


(lib.ppirate3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3333").s().p("AATBFQgKgZgFgbIgDgUIAAgCQApgVAyAUIAKAGQAJAJgJAPIgiA2IgFAEQgHAFgHACIgHABQgPAAgIgVgAhoACQgCgGAAgIIACgIIAcg4QAIgPANACQAGAAAFAGQAlAwAHAeIgUAJQgaAJgaAFIgJABQgTAAgEgRg");
	this.shape.setTransform(10.05,18.75,1,1,0,0,0,-0.6,-0.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#56350D").s().p("AhfBlIAvgnQgDgHAAgJQAAgNAKgKQAHgIALgBQgHgKAAgLQAAgRAMgNQAMgMARAAIADABIgBgBIgIgMQgFgJAAgSQAAgVANgOQAOgOAVAAQAUAAAOAOQAOAOAAAVQABAUgQAPQgOAPgNgBIgHAAQACACACALQADAKgBANQAAAMgNAMQgMAMgQAAQACAGAAAHQABAOgKAKQgJAKgNAAIAAA6g");
	this.shape_1.setTransform(12.05,13.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate3, new cjs.Rectangle(0,0,21.7,28), null);


(lib.palmsm = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["#87B902","#A0DC03"],[0,1],-3.2,0,3.3,0).s().p("AgfgBIgBgCQAMgJAQAAQAPAAALAJQAJAGACAKQgagZgmALg");
	this.shape.setTransform(5.725,9.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_4
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#87B902","#A0DC03"],[0,1],0.3,-1.9,-0.3,1.9).s().p("AgQAQQABgLAGgOIAHgOIACgEIAKgIIACgBIAAAAIABAAIAAABIAAgBIABAAIABAAIABAAIADACIAAABIgBABQgZAcgLApIACgVg");
	this.shape_1.setTransform(7.725,13.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#87B902","#A0DC03"],[0,1],-2.5,-1.2,3,-1.2).s().p("AgZAQQACgIADgGQAIgHAIgGIABgBQALgOAPgEIACAAIACACIgLAIIgCAEQgXASgPAdQgCgGABgJg");
	this.shape_2.setTransform(6.0969,13.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#87B902","#A0DC03"],[0,1],1,-1.2,-0.8,1.2).s().p("AgaAIQAGgMANgJQAKgHALgBIAGAAIABAAIAJACIgBABIgFABIgCAAQgPAEgLANIgBABQgIAGgIAHIgHAIQgBgHADgHg");
	this.shape_3.setTransform(6.1889,12.0375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["#87B902","#A0DC03"],[0,1],2.7,0.1,-1.4,-0.2).s().p("AgTAAQALgJAQAAIAHAAIAPAKIgOAAQgFABgGACQgQAAgSAFQAEgFAGgEg");
	this.shape_4.setTransform(4,8.4);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#87B902","#A0DC03"],[0,1],3.2,-0.8,-0.9,0.3).s().p("AgaAAQAHgFAIgDQAGgCAFAAIANAAIANAMIgBAAIgGAAIgBAAQgbgBgZALQACgHAGgFgAAigBIAAAAIABABIAAAAIgBgBg");
	this.shape_5.setTransform(5.675,9.6875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["#87B902","#A0DC03"],[0,1],-1.9,-0.9,2.2,1.5).s().p("AAMAJQgOgOgUgIQAFgDAHABQALABAKAJQAHAFAEAGIAAAEIABAGIgLgHg");
	this.shape_6.setTransform(6.1,6.8357);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#87B902","#A0DC03"],[0,1],1.8,0.6,-1.8,-0.5).s().p("AAcAVIAFgBIgBABIAAAAIAAAAIAAAAIgCACIgCgCgAAgAWIABAAIgBAAgAAZARIgNgNIgOgKQgOgJgSgHIAVAFQALADAMAIIAFADIALAGIABABIACADIAEAGIAAADIABABIAAABIgBABIAAAAIgIgCg");
	this.shape_7.setTransform(5.8,8.125);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#87B902","#A0DC03"],[0,1],-1.7,0,1.7,0).s().p("AgOAYIgBgBIgBgGIAAgEQAAgKAGgIQAGgMAJgGQAHgEAFABQgRASgIAWIgDAKIgBADIgCgDg");
	this.shape_8.setTransform(10.025,6.1219);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["#87B902","#A0DC03"],[0,1],-3.2,-0.3,2.8,-0.3).s().p("AAbAMQgUgNgQgFIgFgCIgNgDIAIgBQAOAAANADQALAGAGAJIADAHg");
	this.shape_9.setTransform(12.325,11.4214);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["#87B902","#A0DC03"],[0,1],-2.6,0,2.6,0).s().p("AAZAXQgXgagWgOIACgCIgBAAIgCgDIACAAIANADIAEACQAIAEAHAIQAJAKADAKIABAIgAgZgWIAAAAIAAAAg");
	this.shape_10.setTransform(11.5583,12.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["#87B902","#A0DC03"],[0,1],1.7,0.5,-1.7,0).s().p("AALADQgNgDgOABIgIAAIgCABIgBAAIgBAAIgBAAIAAAAIgBAAIAAAAIABAAIAAgBIAAAAIABgBIAAAAIABgBIAAAAIAEgDIAFgCIAIgCIAKAAQAOABAJAHQAGAEACAFQgKgEgKgCg");
	this.shape_11.setTransform(12.025,10.0875);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.lf(["#87B902","#A0DC03"],[0,1],1.4,-1.2,-1.3,1.3).s().p("AgRAJQABgIAGgFQAGgFAIgBIACAAIABAAQAGAAAFACQgRAFgJAJIgEACIgGADIABgCg");
	this.shape_12.setTransform(11.75,7.425);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.lf(["#87B902","#A0DC03"],[0,1],-2.8,0,2.8,0).s().p("AgXAXIAAgBIgEgGIABgDIADgKQAEgHAHgGQAMgLANgCQAJgBAGADQgLAFgIAGIgDACQgHABgGAFQgHAFAAAIIgBACQgGAFgBAGIgBgBg");
	this.shape_13.setTransform(11.5,7.2125);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.lf(["#87B902","#A0DC03"],[0,1],-4,0.1,4.1,0.1).s().p("AgoAKIABgBQABgGAGgEIAFgCIAFgCQALgGAOAAQARAAANAIIAHADQgmgCgYAHIgIACIgEACIgFADIgBgCg");
	this.shape_14.setTransform(13.2,8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_5
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#663300").s().p("AgVBSQAwg4gZhhIgFgUIAEgBIAJAdQASBCgIBPIAAABQgGAKgKAAQgJAAgQgLg");
	this.shape_15.setTransform(8.1755,16.7438);

	this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.palmsm, new cjs.Rectangle(1.1,3.4,16.2,22.700000000000003), null);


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


(lib.os_Symbol6 = function(mode,startPosition,loop,reversed) {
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

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);


(lib.os_Symbol1 = function(mode,startPosition,loop,reversed) {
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


(lib.os_point = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("rgba(0,0,0,0.004)").s().p("AgEAFIAAgJIAJAAIAAAJg");
	this.shape.setTransform(0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_point, new cjs.Rectangle(0,0,1,1), null);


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

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AIg8jMgX3A5HIG4AAMAX3g5Hg");
	this.shape.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AsGckICAkzIjWAAIgFgCIB1kYIACABIDZAAIh1EZIDcAAIiAEzgAoRTYIB1kYIjcAAIBqj9IDcAAIBqj+IDbAAIhpD+IjcAAIhqD9IDcAAIh1EYgAoRTYgAmkHFIBqj9IDcAAIhqD9gAheDIIBpj8IjcAAIBqj+IAOAAIDNAAIBqj+IDcAAIhqD+IjcAAIhpD+IDbAAIhpD8gAheDIgAACowIBqj9IDcAAIhqD9gAFIstIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstgAIc0oIBqj9IjcAAIBqj+IDcAAIhqD+IDcAAIhqD9gAIc0og");
	this.shape_1.setTransform(99.5375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AvXckMAX3g5HIG4AAMgX3A5Hg");
	this.shape_2.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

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


(lib.forNew13 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["#54E4FE","#FFFFFF"],[0,1],0,-34.5,0,34.6).s().p("EhJlAFaIAAqzMCTLAAAIAAKzg");
	this.shape.setTransform(471,34.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.forNew13, new cjs.Rectangle(0,0,942,69.2), null);


(lib.element_one = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5D5AF").s().p("AgdAUQgIAAgGgGQgGgGAAgIQAAgHAGgGQAGgGAIAAIA7AAQAIAAAGAGQAGAGAAAHQAAAIgGAGQgGAGgIAAg");
	this.shape.setTransform(7.2,68.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5D5AF").s().p("AgdAUQgIAAgGgGQgGgGAAgIQAAgHAGgGQAGgGAIAAIA7AAQAIAAAGAGQAGAGAAAHQAAAIgGAGQgGAGgIAAg");
	this.shape_1.setTransform(7.2,15.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#9A4F28").s().p("AAABzQgQAAgMgMQgLgLAAgRIAAiVQAAgRALgMQAMgLAQAAIAAAAQARAAALALQAMAMAAARIAACVQAAARgMALQgLAMgRAAg");
	this.shape_2.setTransform(8.775,45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#853E1E").s().p("ABODhIibAAIgDAAQgtkFAsi8IAEAAICbAAIAEAAQAqD1goDMIgGAAg");
	this.shape_3.setTransform(11.7835,42.1625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D39451").s().p("AhNExQgQAAgMgMQgMgLAAgRQAAgQAMgMQALgLAPgBIACAAICbAAIAGABQAMABAKAKQALAMAAAQQAAARgLALQgMAMgQAAgAhNjgIgEAAQgNgBgLgKQgMgMAAgRQAAgQAMgMQAMgMAQAAICbAAQAQAAAMAMQALAMAAAQQAAARgLAMQgKAJgOACIgEAAg");
	this.shape_4.setTransform(11.75,42.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#743A20").s().p("AgxF8IAAsEIBjAAIAAMEQgZANgZAAQgYAAgZgNg");
	this.shape_5.setTransform(11.75,39.2718);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.element_one, new cjs.Rectangle(0,0,23.5,78.6), null);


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
	this.shape.setTransform(7.9997,7.9997,0.7601,0.7601);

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



(lib.coin = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FEF157").s().p("Ah8AcIAAghIADACIAAAAQAUAIAWAFIAvAGIAGAAIApgEQAhgFAbgOIADgBQAcgQAKgVIABgCIAGAAIACAdQgRAYgeASQgrAYg9AAQg5ABgpgVg");
	this.shape.setTransform(17.55,15.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFC0").s().p("AAGA2IADgBQAagRAJgVIAAgCQADgGABgHIAAgFIAAgBQAAgHgCgGQgGgZgfgUIgDgCIgCgBIgMgIQAzAdAIAZIAAABIABABIABATIAAAAQgBAIgDAHIgBADQgKAUgcAQIgDACQgaAPghAFQAhgGAZgQg");
	this.shape_1.setTransform(24.375,9.175);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FEFA51").s().p("AgJAmIAFgDQAXgPAAgUQAAgTgXgPIgFgDQgagPgjgBIAAAAQAkAAAbANIAFADQAbAPABAWIAnAAIAAABIAAAGQgBAHgDAGIAAAAIgngFQgGANgSAKIgFAEQgbAMgkAAQAjgCAagOgABCAXQADgIABgIIAAAAIACAQg");
	this.shape_2.setTransform(22.65,8.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FCEE59","#CC8E17"],[0.533,1],3.8,0.9,0,3.8,0.9,13.3).s().p("AAEA2IgEAAIgDAAQgjgCgagOIgGgDQgXgPAAgUQAAgQAQgMIANgJQAHgEAHgDQAVgHAagCIADAAIABAAIADAAIAAAAQAjABAaAPIAGADQAXAPAAATQAAAUgXAPIgGADQgaAOgjACg");
	this.shape_3.setTransform(15.125,8.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC970D").s().p("AghBIQgdgQgOgWIgBgzQABAJAEAIIABACIAAABQAKAUAcAQIAHAEIAAAhIgHgEgAAHATIAAAAIgBAAIgFgDIAAAAQgbgPgBgVIAAgBIAAgBQABgSAUgOIABgBIAGgEQAKgGALgDIAAAAIAFgCQAUgFAXAAIAAAAQgaABgVAIQgIADgHAEIgLAIQgQANAAARQAAAUAWAOIAFADQAaAOAkACQgkAAgbgNgABNhLIgDAAIADAAIABAAg");
	this.shape_4.setTransform(7.775,10.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EFC01C").s().p("AAGA0IAAAAIgDgBIgGgEQgcgQgKgVIAAAAIgBgCQgEgIgBgKIAAAAIAAgCIAAgBQAAgbAkgZQgfAWAAAfIAAACIAAAAQABAKADAHIABABQAIAVAbAQIACACIAEADIACABIABAAQASAKAXAGQgXgGgTgJg");
	this.shape_5.setTransform(4.775,9.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FDFDC9").s().p("AghACIADgCIAFgDIACgBQARgKAUgGIATAXIABADIgFACIgBAAQgLADgJAGIgHAEg");
	this.shape_6.setTransform(7.1,2.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#FCEE59","#CC8E17"],[0.533,1],-14.1,0,14.1,0).s().p("AgCBGIgwgGQgWgGgTgKIAAAAIgDgBIgEgCIgDgCQgagRgJgUIAAgCQgEgHAAgJIAAgBIAAgCQAAgfAfgWIABgBIAiATIAAABQgUAOgBASIAAABIAAABQABAVAbAPIAAAAIAGADIAAABIABAAQAaAMAjAAIAEAAIAEAAIAAAAQAkAAAbgMIAGgEQASgKAHgMIAmAEIAAADQgJAUgaARIgDACQgaAPghAGIgqAEIgEAAg");
	this.shape_7.setTransform(14.625,10.15);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#FCEE59","#CC8E17"],[0.533,1],-10.3,0,10.4,0).s().p("ABAApQgBgVgbgQIgGgDQgbgMgjAAIgDAAIgBAAIgEAAQgXAAgTAGIgBgDIgTgZQAJgDAKgBIAogEIAEAAIApADQAgAGAaAPIABABIADACQAfASAHAaQABAGAAAGg");
	this.shape_8.setTransform(18.825,4.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.coin, new cjs.Rectangle(0,0,30,20.4), null);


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


(lib.chestBottom = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#641C0B").s().p("AgBBIQgGgGAAgIIAAgzQgGgDgGgFQgNgNAAgSQAAgSANgNQANgNARAAQAMAAAKAGQgGgCgHAAQgSAAgMANQgNANAAASQAAASANAMQAGAFAFAEIAAAzQAAAIAGAFIACACQgHgBgDgEg");
	this.shape.setTransform(60.55,46.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgNBHQgFgFAAgIIAAgzQgGgDgGgFQgNgNAAgSQAAgSANgNQANgNARAAQASAAANANQANANAAASQAAASgNANQgGAFgGADIAAAzQAAAIgGAFQgFAGgIAAQgHAAgGgGg");
	this.shape_1.setTransform(61.8,46.7991);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E77008").s().p("AhEAxIADAAQArAAAegvQASgaAIgiIAiAJQgHAjgSAaQgeAvgrAAQgUAAgSgKg");
	this.shape_2.setTransform(66.85,57.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFA90E").s().p("AgRBNQgTgMgRgZQgfguABhCIAAgEICoAtQgIAigSAbQgfAvgqAAIgDAAg");
	this.shape_3.setTransform(61.75,54.25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_4.setTransform(200.96,36.5956);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_5.setTransform(200.9568,39.3556);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgJQADgLALgJQAMgJALgBQANgBAGAHQAGAIgBALIgBACQgDAMgLAJQgLAJgMAAIgBABQgLAAgHgIg");
	this.shape_6.setTransform(200.9025,37.4499);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_7.setTransform(197.21,103.5956);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgMALgJQAMgKALgBQANAAAGAIQAGAHgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_8.setTransform(197.1525,104.4499);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_9.setTransform(197.2068,106.3556);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_10.setTransform(130.21,127.5956);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgJQADgLALgJQAMgJALgBQANgBAGAIQAGAHgBALIgBACQgDAMgLAJQgLAJgMAAIgBABQgLAAgHgIg");
	this.shape_11.setTransform(130.1525,128.4499);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_12.setTransform(130.2068,130.3556);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_13.setTransform(197.21,75.0956);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgLALgKQAMgJALgCQANAAAGAHQAGAIgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_14.setTransform(197.1525,75.9499);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_15.setTransform(197.2068,77.8556);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_16.setTransform(134.21,90.5956);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgJQADgLALgJQAMgJALgBQANgBAGAHQAGAIgBALIgBACQgDAMgLAJQgLAJgMAAIgBABQgLAAgHgIg");
	this.shape_17.setTransform(134.1525,91.4499);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_18.setTransform(134.2068,93.3556);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_19.setTransform(162.71,45.0956);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_20.setTransform(162.7068,47.8556);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgMALgJQAMgKALgBQANAAAGAIQAGAHgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_21.setTransform(162.6525,45.9499);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFCC").s().p("AgOAMQgCgCADgGQACgEAHgFQAEgFAGgCQAGgCACADQADADgDAFQgDAFgFAFQgGAFgFABIgEABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_22.setTransform(133.21,52.5956);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFDD50").s().p("AgaAWIgEgFQgBgGABgIQADgLALgKQAMgJALgCQANAAAGAHQAGAIgBALIgBABQgDANgLAJQgLAJgMABIgBAAQgLAAgHgIg");
	this.shape_23.setTransform(133.1525,53.4499);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#F07A0C").s().p("AgaAQQgGgHACgKIADAEQAHAIANgBQAMAAALgJQAKgIAEgOIAAgBQADAGgDAIQgDAMgLAJQgLAJgNABIgCAAQgKAAgGgHg");
	this.shape_24.setTransform(133.2068,55.3556);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFCC").s().p("AAAAJQgIgCgFgEQgFgCAAgEQABgDAGgBQAGgCAHACQAIABAEADQAFADgBADQAAAFgGABIgGAAIgGAAg");
	this.shape_25.setTransform(110.45,89.55);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJACgJIACgHQADgFAIgEQALgFAOACQAOADAJAJQAIAJgBAJQgCAJgKAGIAAAAIgBABQgIAEgKAAIgHgBg");
	this.shape_26.setTransform(109.7439,90.05);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_27.setTransform(108.6893,91.1167);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgFgDQgFgEAAgDQABgDAGgBQAGgCAHACQAIABAEADQAFADgBAEQAAADgGABIgGABIgGgBg");
	this.shape_28.setTransform(84.45,46.05);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_29.setTransform(82.6893,47.6167);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFDD50").s().p("AgDAZQgPgCgIgKQgJgJACgKIACgFQADgGAIgEQALgFAOACQAOACAJAKQAIAJgBAJQgCAJgKAFIAAABIgBABQgIAEgKAAIgHgBg");
	this.shape_30.setTransform(83.7439,46.55);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFCC").s().p("AAAAJQgIgCgFgEQgFgDABgCQAAgEAGgCQAGgBAHABQAHACAFAEQAFACAAADQgBAFgGABIgGAAIgGAAg");
	this.shape_31.setTransform(14.45,63.55);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_32.setTransform(12.6893,65.1167);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFDD50").s().p("AgDAZQgPgCgIgKQgJgJACgJIACgHQADgFAIgEQALgGAOADQAOACAJAKQAIAJgBAIQgCAKgKAGIAAAAIgBABQgIAEgKAAIgHgBg");
	this.shape_33.setTransform(13.7439,64.05);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgFgDQgFgEABgCQAAgEAGgCQAGgBAHABQAIACAEAEQAFACAAAEQgBADgGABIgGABIgGgBg");
	this.shape_34.setTransform(43.45,35.05);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_35.setTransform(41.6893,36.6167);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJACgKIACgGQADgFAIgEQALgGAOADQAOACAJAKQAIAJgBAIQgCAKgKAFIAAABIgBABQgIAEgKAAIgHgBg");
	this.shape_36.setTransform(42.7439,35.55);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgGgDQgEgEABgDQAAgDAGgBQAGgCAHABQAHACAFADQAFADgBADQgBAEgFABIgGABIgGgBg");
	this.shape_37.setTransform(11.9684,96.1554);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFDD50").s().p("AgDAZQgOgDgJgJQgJgJACgJIACgHQADgFAIgEQALgFANACQAPADAJAJQAIAJgBAJQgCAJgKAGIAAAAIgCABQgHAEgJAAIgIgBg");
	this.shape_38.setTransform(11.2431,96.6276);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#F07A0C").s().p("AgCAXQgOgDgJgJQgJgJACgJQABgKALgFIgDAGQgCALAJAIQAJAJANACQAPADALgFIACgBQgDAFgIAEQgIADgKAAIgHAAg");
	this.shape_39.setTransform(10.1893,97.6891);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFCC").s().p("AAAAJQgIgCgFgDQgFgEAAgDQABgDAGgCQAGgBAHABQAHABAFAEQAFADgBADQAAAEgGABIgIABIgEAAg");
	this.shape_40.setTransform(111.4061,127.6075);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJABgJQABgDACgDQADgGAIgEQALgFANACQAOADAJAJQAJAJgCAJQgBAJgKAFIgCACQgHAEgKAAIgHgBg");
	this.shape_41.setTransform(110.7075,128.075);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#F07A0C").s().p("AgCAXQgOgDgJgJQgJgJACgJQABgKALgFQgDADAAADQgCAKAJAIQAJAJANADQAOACAMgFIACgCQgEAHgHADQgIAEgKAAIgHAAg");
	this.shape_42.setTransform(109.6826,129.1868);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFCC").s().p("AgBAJQgHgCgFgDQgFgEAAgDQABgDAGgBQAFgCAIACQAHABAFADQAFADgBADQAAAEgGABIgIABIgFAAg");
	this.shape_43.setTransform(111.45,53.0825);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFDD50").s().p("AgEAZQgOgCgIgKQgJgJACgKIACgFQADgGAIgEQALgFANACQAPADAJAJQAIAJgCAJQgBAJgKAGIAAAAIgBABQgJAEgKAAIgHgBg");
	this.shape_44.setTransform(110.7328,53.5977);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#F07A0C").s().p("AgCAWQgPgCgJgKQgIgIACgKQABgJAKgFIgCAFQgCALAJAIQAIAKANACQAPADAMgGIABgBQgDAGgIADQgHAEgKAAIgHgBg");
	this.shape_45.setTransform(109.706,54.6641);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFCC").s().p("AAAAIQgIgBgFgEQgFgDABgCQAAgEAGgCQAGgBAHABQAIACAEAEQAFACAAADQgBAFgGAAIgGABIgGgBg");
	this.shape_46.setTransform(11.95,28.55);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFDD50").s().p("AgDAZQgPgDgIgJQgJgJACgJIACgHQADgFAIgEQALgGAOADQAOADAJAJQAIAJgBAIQgCAKgKAGIAAAAIgBABQgIAEgKAAIgHgBg");
	this.shape_47.setTransform(11.2439,29.05);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#F07A0C").s().p("AgCAWQgOgCgJgJQgJgJACgKQACgJAKgFIgDAGQgCAKAKAIQAIAKANACQAPADALgGIACgBQgEAGgHAEQgIADgJAAIgIgBg");
	this.shape_48.setTransform(10.1893,30.1167);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFA90E").s().p("AhkhxQBRAKA8A2QAuAqAOAvIjCBKg");
	this.shape_49.setTransform(133.225,129.175);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFDB47").s().p("AAmgEQg7g2hRgKIgBgQQBVAJA9A4QA0AuAJAtIgGANQgNgwgvgpg");
	this.shape_50.setTransform(133.475,124.675);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFA90E").s().p("AhXBtQAHhUAsg8QAyhIBKgBIgPCkIiaA1g");
	this.shape_51.setTransform(196.2,105.125);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFDB47").s().p("AhdBsQAEhUAwhCQAzhIBKAAIAKAAIgBANQhKAAgyBIQgsA9gHBTg");
	this.shape_52.setTransform(195.7,104.5);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFA90E").s().p("AhJAcQgYgfgMgnIDbg6IgIC/QgYAKgbAAQhJAAgzhJg");
	this.shape_53.setTransform(198.7,37.9);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFFCC").s().p("AhxAVIDjg7IgBAUIjcA5QgDgJgDgJg");
	this.shape_54.setTransform(198.45,29.675);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#F9C112").s().p("AgfBAQhChEAAhjIAAgSIC6AzIAJDAIgCAAQhJAAg2g6g");
	this.shape_55.setTransform(109.525,56.6258);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFA90E").s().p("AhhhJIDEgrIAAACQgBBfhBBEQg4A7hLAJg");
	this.shape_56.setTransform(135,56.55);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFCC").s().p("Agmg9Ii7gzIACgSIDJAzIAKDNIgRAFgAAMhPIDOgzQAIANAAAJIjFArIgBC+IAAACIgSACg");
	this.shape_57.setTransform(122.325,55.75);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#F9C112").s().p("Ah3AlQALg3AygqQA/g2BaAAIAVACIAEDjg");
	this.shape_58.setTransform(110.55,129.45);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFDB47").s().p("Ah5BQQAGg/A4guQA/g1BaAAQAOAAAOABIABAPIgWgBQhZAAhAA1QgxApgLA4g");
	this.shape_59.setTransform(109.9,124.825);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#F9C112").s().p("AheAhIgCiBQBHgHA4AoQA6ApAHBCQADAcgGAag");
	this.shape_60.setTransform(13.5724,99.2473);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFDB47").s().p("ABaBoQAHgagDgcQgIhCg6gpQg3gohIAHIAAgMIACAAQBKgIA4AoQA6AqAIBBQAEAkgMAfg");
	this.shape_61.setTransform(13.8266,98.609);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#F9C112").s().p("AhiBoIgOjTIDhA2IAAADQAABBgyAvQgyAuhFAAQgWAAgUgEg");
	this.shape_62.setTransform(11.275,30.675);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFDB47").s().p("AhmBwIgBgIQAUAFAWAAQBFAAAyguQAygvAAhBIAAgDIjhg2IAEgMIDlA1IACAPIAAALQAABBgyAvQgyAuhFAAQgbAAgYgHg");
	this.shape_63.setTransform(11.775,30.6);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#CCFF33").s().p("AtdADIi3gsIKyi8IV3EDItmDIgAtqgnIQPDRIJsiMIxpjMg");
	this.shape_64.setTransform(105.6,23);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#C15014").s().p("AFpGLIGChXIgBCCIgMAHIl1CEgArZEAIgFixIJtCuIADCwgAFpAoIGDhWIgBCpImCBXgArmiOIgFiQIJ1CpIACCWgAlamOIgHiyIPFCuInNBpg");
	this.shape_65.setTransform(106.975,69.85);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFDB47").s().p("AA1lUIvuj4IQNDkINmjIItiDcIAAOhgAuJmuIAUAFIAMLCIgCADg");
	this.shape_66.setTransform(114.725,82.125);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#CCFF33").s().p("AgBAAIADAAIAAABg");
	this.shape_67.setTransform(0.35,19);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFA90E").s().p("AAmJLIgBg3IgBh1IgBgUIgCiwIAAgUIgDiwIAAgYIgCiXIp1ioIg8gQIgUgGIAeLLIjfhJIgqtJIAAgCIgBgDIC8AvIPuD3IAjOhgAjPpjIgChBIRnDMIigAkg");
	this.shape_68.setTransform(92.325,73.275);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#B54001").s().p("AgzFFIARqKIBVgWIgmK3g");
	this.shape_69.setTransform(186.9,81.3);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#A03710").s().p("ArbB7IgBgUIJrCtIAAAUgAFmDeIGChXIAAAUImCBXgArhhJIgBgUIJvCtIAAAUgAFmA5IGChWIAAAOImCBXgArokNIgBgaIJyCwIABAYgAFmiEIGEhYIAAAVImEBXg");
	this.shape_70.setTransform(107.25,85.15);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#B84514").s().p("ArYDPIgDhvIJqCtIABB2gAFlAtIGDhWIgBCVImCBXgArjh4IgGiwIJyCvIADCugAFlkfIGFhjIgBCMImEBYg");
	this.shape_71.setTransform(107.325,87.8);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#82360D").s().p("ALhH6IABiBIAAgVIAAiWIAAgPIABiqIABgUIAAiLIAPgEIgQKKIgFACgArymaIGDhjIAFABIAHCyg");
	this.shape_72.setTransform(107.875,63);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#E77008").s().p("ABeKjIAAuhINijcIhCNHIieBBIAFgEIAmq3IhWAWIgPAEImFBjIAACBIAAATIAACqIAAAOIAACWIAAAUIAAC3IAAA7IjDBQgAtvlSIA9AQIAECQIABAZIAGCvIABAUIAGCyIABATIADBvIhHARgAu/ogIISiHIACABIADBBIgFgBImEBjg");
	this.shape_73.setTransform(114.1,73.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#B84514").s().p("AC5K/IgLgEIAAADIj3hRIABgDIgQgFIgBg3Ipoi0IhIARIgCADIjfhJIAAgFIgHgCIgCiOIACgBIAAAAIgXnPIgDgBIgPjbIADgIIgCgBIACAAIABgCIACAAIAAgBIAGABIKyi8IVvEDIAEgBIAAACIADABIgMDSIgEACIgkHJIACAAIgPCxIhkAiIg6AYIAFgFIgDAAIgFAAIgFgEIg0gSIgFACIADgFIgMAIIl1CFIAAASQAGAMACAMIgGANIgCABIAAACIjDBQg");
	this.shape_74.setTransform(105.05,70.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_74).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.chestBottom, new cjs.Rectangle(0,0,210.1,141.5), null);


(lib.CATSUN = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFF900").s().p("AjpDqQhhhhgBiJQABiIBhhiQBghgCJAAQCKAABgBgQBhBiABCIQgBCJhhBhQhgBiiKgBQiJABhghig");
	this.shape.setTransform(41.45,35.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CATSUN, new cjs.Rectangle(8.3,2.3,66.3,66.3), null);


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

	// Layer_2
	this.instance = new lib.os_point();
	this.instance.setTransform(1100.5,0.5,1,1,0,0,0,0.5,0.5);

	this.instance_1 = new lib.os_point();
	this.instance_1.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("EBSUADqQgSgEgLgMQgJADgJAAQgWACgQgMIgHAAQgJAAgHgDQgQAGgQgEQgJAIgLADQgUAGgUgJQgKgEgIgHQgHABgIgBQgNAKgPACQgVACgSgMQgMgIgHgLQgNgDgLgHQgSgNgFgUQgGgTAJgUQAKgUASgJQAJgEAIgBIABgFQACgQAKgMQAMgPAUgFIABAAQAEgJAHgJQAPgOAUgEIAIAAQAEgQALgMQANgOARgEQAQgDAQAFQAEgGAFgFQAOgOAUgCQAVgDAQAKQAQAKAIASIACgBQASgEARAGQAQAGALAPQALAPAAAQQAAAIgBAHIACABQAIgDAJABQAaAAAQAUQAQATgCAYIAFAAQAVAFAMAQQAMAQAAAVQgBAWgNAPQgNAPgVAEIgHABQgEAGgHAFQgRALgVgCQgKAMgOAGQgKAEgLAAIgNgCgEhNrADLQgWgGgOgOQgLADgLABQgcACgUgQIgIABQgLAAgJgDQgUAGgUgEQgLAJgOAEQgYAIgagLQgMgGgKgHIgTgBQgPANgUACQgZADgXgPQgPgKgJgOQgPgDgOgKQgXgQgGgYQgHgZALgYQAMgZAWgLQALgFALgBIABgFQADgVAMgPQAPgSAZgGIAAAAQAFgMAJgKQATgUAZgEIAKAAQAEgUAPgPQAQgSAVgFQAUgEAUAHQAFgHAGgHQARgRAagDQAZgDAVANQATAMAKAWIADgBQAWgGAVAIQAUAHAOATQANATABAWQAAAJgCAJIADABQAKgDAKAAQAhABAUAYQAUAYgCAcIAFABQAaAGAPAUQAQAUgBAaQgBAbgQATQgQATgbAFIgHABQgGAHgJAGQgUAOgbgCQgMAPgSAHQgMAFgNAAQgJAAgIgCgEgweAC5QgRgEgLgLQgIACgJABQgWABgPgMIgHABQgIAAgIgDQgPAGgQgEIAAAAQgJAHgKADQgTAGgUgIQgKgEgHgHQgHABgIgBQgMAKgQACQgTACgSgMQgMgIgHgLQgMgCgLgIQgRgMgFgTQgGgTAJgTQAJgUASgIQAIgEAJgBIAAgFQACgQAKgLQAMgOATgFIABAAQADgJAIgIQAOgPAUgDIAIgBQADgPALgMQANgOARgEQAPgDAQAGQADgGAFgFQAOgNAUgDQATgCAQAJQAQAKAIARIACAAQARgFAQAGQAQAGALAOQAKAPABARIgCAOIADABQAHgCAJAAQAZABAQATQAQARgCAXIAEABQAUAFAMAPQAMAPAAAVQgBAVgNAPQgMAPgVADIgGABQgFAGgHAFQgQALgUgCQgKAMgOAFQgJAEgLAAIgNgCgAhQCYQgTgFgNgNQgJADgKABQgYABgSgNIgHAAQgKAAgIgCQgSAFgRgEIAAAAQgKAJgMADQgVAGgWgJQgSgHgJgNIgCABQgQARgWADQgXADgUgOQgNgJgHgMQgOgCgMgJQgUgOgGgVQgGgWAKgWQAKgUAUgKQAKgEAJgBIABgFQACgSALgOQANgQAWgFIABAAQAEgLAIgIQAQgSAXgDIAIAAQAEgSANgOQAOgPATgEQARgEARAHIAKgNQAPgPAXgCQAWgDASALQARAKAJAUIACgBQAUgFASAHQASAGAMARQAMAQAAATQAAAJgCAHIADABQAJgCAJAAQAcABASAVQARAVgCAaIAFAAQAXAGANAQQANARAAAYQgBAXgOARQgOARgYAEIgGABQgGAGgHAFQgSANgXgCQgKANgQAGQgLAEgMAAQgHAAgHgBgEAiRAB0QgTgFgMgNQgKADgKABQgYACgSgOIgHAAQgKAAgIgCQgRAGgRgEIgBAAQgJAIgMADQgWAHgWgKQgRgHgKgNIgBABQgRASgWACQgWADgUgNQgOgJgHgNQgOgCgMgJQgUgNgFgWQgHgVAKgVQAKgWAUgJQAKgFAJgBIABgFQADgSAKgNQAOgRAWgFQAEgKAIgJQARgRAWgEQAEgBAFABQADgRANgOQAOgQATgEQARgDASAGQAEgHAGgGQAPgOAWgDQAWgDASALQARALAJATIADAAQATgFASAGQASAHAMAQQAMARAAATQAAAIgBAHIACACQAJgDAJAAQAdABASAVQARAVgCAaIAFABQAXAFANARQAOASgBAWQgBAYgOAQQgOARgXAEIgHABQgGAHgHAFQgSAMgXgCQgLANgPAGQgLAEgLAAQgIAAgIgBg");
	this.shape.setTransform(542.9685,23.5772);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,1101,47.2), null);


(lib.sun = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CATSUN();
	this.instance.setTransform(42.85,37.8,1,1,0,0,0,40.1,36.2);
	this.instance.shadow = new cjs.Shadow("rgba(255,255,0,1)",0,0,10);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(230,253,0,0.2)").s().p("EggNgDlIAAg8MBARAPiQvzgBEmBjgA+mMGIjGumIK2OmgEgj4gCgIBIAAIAANgIlDAygAu4LyIxVuSIeKOSgEgqfAC4IAAkfIGEiOIl/GtgEggNgFpMA13gG5IU2BEMhKtAGXgEggKgHpIJ6j4ITDAAI89FLg");
	this.shape.setTransform(-186.75,72.85,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sun, new cjs.Rectangle(-458.7,-7.5,550.8,160.7), null);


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


(lib.rato13 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.rato14();
	this.instance.setTransform(106.4,21.5,1,1,25.2348,0,0,15.1,10.2);

	this.instance_1 = new lib.rato14();
	this.instance_1.setTransform(85.45,15.4,1,1,-24.2341,0,0,15.1,10.2);

	this.instance_2 = new lib.rato14();
	this.instance_2.setTransform(146.95,34,1,1,61.9486,0,0,15.1,10.2);

	this.instance_3 = new lib.rato14();
	this.instance_3.setTransform(105.95,47.9,1,1,-24.2341,0,0,15.1,10.2);

	this.instance_4 = new lib.rato14();
	this.instance_4.setTransform(52.9,38,1,1,25.2348,0,0,15.1,10.2);

	this.instance_5 = new lib.rato14();
	this.instance_5.setTransform(31.95,33,1,1,61.9486,0,0,15.1,10.2);

	this.instance_6 = new lib.rato14();
	this.instance_6.setTransform(98.95,26.5,1,1,61.9486,0,0,15.1,10.2);

	this.instance_7 = new lib.rato14();
	this.instance_7.setTransform(50.9,24,1,1,25.2348,0,0,15.1,10.2);

	this.instance_8 = new lib.rato14();
	this.instance_8.setTransform(104.4,43,1,1,25.2348,0,0,15.1,10.2);

	this.instance_9 = new lib.rato14();
	this.instance_9.setTransform(130.9,38,1,1,25.2348,0,0,15.1,10.2);

	this.instance_10 = new lib.rato14();
	this.instance_10.setTransform(69.45,38.4,1,1,-24.2341,0,0,15.1,10.2);

	this.instance_11 = new lib.rato14();
	this.instance_11.setTransform(114.9,44,1,1,25.2348,0,0,15.1,10.2);

	this.instance_12 = new lib.rato14();
	this.instance_12.setTransform(85.95,44.4,1,1,-24.2341,0,0,15.1,10.2);

	this.instance_13 = new lib.rato14();
	this.instance_13.setTransform(67.95,21,1,1,61.9486,0,0,15.1,10.2);

	this.instance_14 = new lib.rato14();
	this.instance_14.setTransform(76.4,36,1,1,25.2348,0,0,15.1,10.2);

	this.instance_15 = new lib.rato14();
	this.instance_15.setTransform(124.45,33,1,1,61.9486,0,0,15.1,10.2);

	this.instance_16 = new lib.rato14();
	this.instance_16.setTransform(77.4,24,1,1,25.2348,0,0,15.1,10.2);

	this.instance_17 = new lib.rato14();
	this.instance_17.setTransform(17.95,29.4,1,1,-24.2341,0,0,15.1,10.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato13, new cjs.Rectangle(0,0,163,63.4), null);


(lib.rato9 = function(mode,startPosition,loop,reversed) {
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
	this.top6 = new lib.rato11();
	this.top6.name = "top6";
	this.top6.setTransform(177.55,80.4,1,1,0,0,0,177.2,80.4);

	this.chestBottom = new lib.rato10();
	this.chestBottom.name = "chestBottom";
	this.chestBottom.setTransform(105,131.05,1,1,0,0,0,105,70.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.chestBottom},{t:this.top6}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato9, new cjs.Rectangle(0,0,211.2,201.8), null);


(lib.rato2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// mouseTail
	this.mouseTail = new lib.rato3();
	this.mouseTail.name = "mouseTail";
	this.mouseTail.setTransform(80.55,99.7,0.6305,0.6305,0,0,0,4.2,38);

	this.timeline.addTween(cjs.Tween.get(this.mouseTail).wait(1));

	// mousceLegFront
	this.mousceLegFront = new lib.rato4();
	this.mousceLegFront.name = "mousceLegFront";
	this.mousceLegFront.setTransform(72,105.7,0.6305,0.6305,0,0,0,13.4,7.3);

	this.timeline.addTween(cjs.Tween.get(this.mousceLegFront).wait(1));

	// mouseHandFront
	this.mouseHandFront = new lib.rato5();
	this.mouseHandFront.name = "mouseHandFront";
	this.mouseHandFront.setTransform(58.9,73.05,0.6305,0.6305,22.4745,0,0,62.3,4.8);

	this.timeline.addTween(cjs.Tween.get(this.mouseHandFront).wait(1));

	// mouseBody
	this.mouseBody = new lib.rato6();
	this.mouseBody.name = "mouseBody";
	this.mouseBody.setTransform(56.65,83.15,0.6305,0.6305,0,0,0,40.7,56.4);

	this.timeline.addTween(cjs.Tween.get(this.mouseBody).wait(1));

	// mouseLegBack
	this.mouseLegBack = new lib.rato7();
	this.mouseLegBack.name = "mouseLegBack";
	this.mouseLegBack.setTransform(54.7,105.4,0.6305,0.6305,0,0,0,16,6.8);

	this.timeline.addTween(cjs.Tween.get(this.mouseLegBack).wait(1));

	// mouseHead
	this.mouseHead = new lib.rato8();
	this.mouseHead.name = "mouseHead";
	this.mouseHead.setTransform(53.6,32.1,0.6305,0.6305,0,0,0,67,50.9);

	this.timeline.addTween(cjs.Tween.get(this.mouseHead).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rato2, new cjs.Rectangle(11.1,0,112.5,140), null);


(lib.rato1 = function(mode,startPosition,loop,reversed) {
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
	this.frame_47 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(47).call(this.frame_47).wait(1));

	// mouse
	this.mouse = new lib.rato2();
	this.mouse.name = "mouse";
	this.mouse.setTransform(223.75,42.95,1,1,0,0,0,98,111);

	this.timeline.addTween(cjs.Tween.get(this.mouse).wait(6).to({rotation:14.9983,x:291.8,y:62.55},2).to({x:694.95},39).wait(1));

	// top6
	this.instance = new lib.rato9();
	this.instance.setTransform(86.7,75.4,1,1,0,0,0,132.6,188.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(6).to({_off:false},0).to({regX:132.7,scaleX:0.9999,scaleY:0.9999,rotation:16.7528,x:141.25,y:75.3},2).to({regX:132.6,scaleX:1,scaleY:1,rotation:14.9983,x:549.4,y:73.45},39).wait(1));

	// top6
	this.top6 = new lib.rato11();
	this.top6.name = "top6";
	this.top6.setTransform(59.85,-57.4,1,1,0,0,0,105.4,56);
	this.top6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.top6).wait(5).to({_off:false},0).to({_off:true},2).wait(41));

	// top5
	this.top5 = new lib.rato12();
	this.top5.name = "top5";
	this.top5.setTransform(60.55,-76.9,1,1,0,0,0,105.1,50.6);
	this.top5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.top5).wait(4).to({_off:false},0).to({_off:true},1).wait(43));

	// coins
	this.coins = new lib.rato13();
	this.coins.name = "coins";
	this.coins.setTransform(58.35,-36.35,1,1,0,0,0,81.5,31.7);

	this.timeline.addTween(cjs.Tween.get(this.coins).to({_off:true},5).wait(43));

	// top4
	this.top4 = new lib.rato15();
	this.top4.name = "top4";
	this.top4.setTransform(70.3,-83.3,1,1,0,0,0,101,57.3);
	this.top4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.top4).wait(3).to({_off:false},0).to({_off:true},1).wait(44));

	// top3
	this.top3 = new lib.rato16();
	this.top3.name = "top3";
	this.top3.setTransform(80.55,-93.8,1,1,0,0,0,113.4,67.3);
	this.top3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.top3).wait(2).to({_off:false},0).to({_off:true},1).wait(45));

	// top2
	this.top2 = new lib.rato17();
	this.top2.name = "top2";
	this.top2.setTransform(97,-94.85,1,1,0,0,0,108.8,68);
	this.top2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.top2).wait(1).to({_off:false},0).to({_off:true},1).wait(46));

	// top1
	this.top1 = new lib.rato18();
	this.top1.name = "top1";
	this.top1.setTransform(128.6,-89.15,1,1,0,0,0,103,65.5);

	this.timeline.addTween(cjs.Tween.get(this.top1).to({_off:true},1).wait(47));

	// chestBottom
	this.chestBottom = new lib.rato10();
	this.chestBottom.name = "chestBottom";
	this.chestBottom.setTransform(59.1,17.65,1,1,0,0,0,105,70.8);

	this.timeline.addTween(cjs.Tween.get(this.chestBottom).to({_off:true},6).wait(42));

	// shadow
	this.instance_1 = new lib.rato19();
	this.instance_1.setTransform(188.25,72.65,0.9929,0.9929,0,0,0,49.6,12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(6).to({x:253.25,y:79.5},2).to({x:655.25},39).wait(1));

	// shadow
	this.instance_2 = new lib.rato19();
	this.instance_2.setTransform(65.15,56.9,2.8241,2.8241,0,0,0,49.6,12.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(6).to({regY:12.5,scaleX:2.21,scaleY:2.779,x:145.55,y:57.9},2).to({regY:12.4,scaleX:2.0592,scaleY:2.4411,x:527.1,y:62.85},39).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-74.9,-162.8,803.6,272.9);


(lib.ppirate219 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ppirate44();
	this.instance.setTransform(16.5,26.7,1,1,0,0,0,16.5,26.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate219, new cjs.Rectangle(0,0,33,53.3), null);


(lib.ppirate197 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ppirate7();
	this.instance.setTransform(39.2,26.8,1,1,-6.4746,0,0,15.2,13.6);

	this.instance_1 = new lib.ppirate6();
	this.instance_1.setTransform(45.05,30.9,1,1,0,-6.4746,173.5254,2.5,-0.4);

	this.instance_2 = new lib.ppirate6();
	this.instance_2.setTransform(35.5,32.25,1,1,-6.4746,0,0,4,-0.1);

	this.instance_3 = new lib.ppirate5();
	this.instance_3.setTransform(30.2,32.5,1,1,0,-6.4746,173.5254,0.2,0.4);

	this.instance_4 = new lib.ppirate5();
	this.instance_4.setTransform(51.2,28.75,1,1,-6.4746,0,0,0.6,-1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AlfE4Qi6gTgehjQgMgqAUgtQA1AbBaAJQC8AXDqhFQDrhGCRh3QBUhEAag9QA4AeAPAzQAaBYhuBkQg9gBhCAHQhqANh3AjQivAzh/BRQgqAZgkAeQgSAOgOAOQgkgBgigEgAlHB2IgCAAQgYgegJgqQgPhJAihFQARgnAhgkQBehmCcggQCagfB9A6QAOAGANAHQBeA2AZBaIgFAEQiRB3jqBGQigAviKAAIgbgBg");
	this.shape.setTransform(57.2581,31.6821);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("Al/C8QhbgJg1gcIAGglQAyAdBBAIQBBAJAsADIADAAQCUAFCwg0QDqhGCRh3IAGgDIAAABIBhh2QANAPADACQgaA9hUBDQiRB3jrBGQiwA1iWAAQgxAAgugGg");
	this.shape_1.setTransform(54.05,27.2016);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate197, new cjs.Rectangle(0,0,114.5,63.4), null);


(lib.ppirate157 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#F5BA6E").s().p("Ah6FQQgggLgXgaQg+hEBSiFQBRiDAwg0QAug0AGgXIBHi2IBuAZIglB2IgFAaIgIAkQgTBSgIASIgOAgQiVFIgpAQQgHAEgJAAQgNAAgRgHg");
	this.shape.setTransform(20.4984,59.0563);

	this.instance = new lib.ppirate68();
	this.instance.setTransform(33,26.6,1,1,0,0,0,11.5,26.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ppirate157, new cjs.Rectangle(0,0,44.5,93.3), null);


(lib.ppirate12 = function(mode,startPosition,loop,reversed) {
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
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(26));

	// pants
	this.instance = new lib.ppirate39();
	this.instance.setTransform(16.5,23.8,1,1,0,0,0,16.5,23.8);

	this.instance_1 = new lib.ppirate40();
	this.instance_1.setTransform(16.5,44.6,1,1,0,0,0,16.5,44.6);

	this.instance_2 = new lib.ppirate41();
	this.instance_2.setTransform(19.4,20.7,1,1,0,0,0,12.7,25.9);

	this.instance_3 = new lib.ppirate42();
	this.instance_3.setTransform(19.75,28.35,1,1,0,0,0,15.9,27.7);

	this.instance_4 = new lib.ppirate43();
	this.instance_4.setTransform(17.05,42.85,1,1,0,0,0,13.2,42.2);

	this.instance_5 = new lib.ppirate44();
	this.instance_5.setTransform(16.5,26.7,1,1,0,0,0,16.5,26.7);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AgaAbQAKgJAJgOQgOAAgQAEQgNgNAQgHQARAGAQACQAHgNAFgSQAPgIACATQgLAKgIALQAPABAOgDQAMAIgNALQgQgIgSgBQgJAPgEARIgGABQgKAAAAgLg");
	this.shape.setTransform(30.7003,90.4084);

	this.instance_6 = new lib.ppirate111();
	this.instance_6.setTransform(16.5,26.7,1,1,0,0,0,16.5,26.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0129").s().p("AhcAmIAchZQBAAjAugkIAvBUQg5AVgxAAQgrAAgkgPg");
	this.shape_1.setTransform(18.85,79.4937);

	this.instance_7 = new lib.ppirate130();
	this.instance_7.setTransform(23.4,45.45,1,1,0,0,0,16,46.6);

	this.instance_8 = new lib.ppirate138();
	this.instance_8.setTransform(16.9,26.7,1,1,0,0,0,17.8,26.7);

	this.instance_9 = new lib.ppirate148();
	this.instance_9.setTransform(16.5,22.7,1,1,0,0,0,16.5,22.7);

	this.instance_10 = new lib.ppirate155();
	this.instance_10.setTransform(16.5,41.5,1,1,0,0,0,16.5,41.5);

	this.instance_11 = new lib.ppirate208();
	this.instance_11.setTransform(16.5,38.8,1,1,0,0,0,16.5,38.8);

	this.instance_12 = new lib.ppirate212();
	this.instance_12.setTransform(16.5,26.7,1,1,0,0,0,16.5,26.7);

	this.instance_13 = new lib.ppirate213();
	this.instance_13.setTransform(16.5,26.7,1,1,0,0,0,16.5,26.7);

	this.instance_14 = new lib.ppirate215();
	this.instance_14.setTransform(16.5,29.1,1,1,0,0,0,16.5,29.1);

	this.instance_15 = new lib.ppirate217();
	this.instance_15.setTransform(16.5,35.4,1,1,0,0,0,16.5,35.4);

	this.instance_16 = new lib.ppirate219();
	this.instance_16.setTransform(16.5,26.7,1,1,0,0,0,16.5,26.7);

	this.instance_17 = new lib.ppirate221();
	this.instance_17.setTransform(16.5,42.4,1,1,0,0,0,16.5,42.4);

	this.instance_18 = new lib.ppirate224();
	this.instance_18.setTransform(16.5,26.7,1,1,0,0,0,16.5,26.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.shape}]},1).to({state:[]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[]},1).to({state:[{t:this.instance_11}]},1).to({state:[]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[]},1).to({state:[{t:this.instance_18}]},1).wait(1));

	// foot
	this.instance_19 = new lib.ppirate45();
	this.instance_19.setTransform(28.15,56.7,1,1,0,0,0,16.9,39.6);

	this.instance_20 = new lib.ppirate46();
	this.instance_20.setTransform(26.2,58.5,1,1,0,0,0,17.6,41.4);

	this.instance_21 = new lib.ppirate47();
	this.instance_21.setTransform(28.15,56.7,1,1,0,0,0,16.9,39.6);

	this.instance_22 = new lib.ppirate48();
	this.instance_22.setTransform(28.15,56.7,1,1,0,0,0,16.9,39.6);

	this.instance_23 = new lib.ppirate49();
	this.instance_23.setTransform(28.15,56.7,1,1,0,0,0,16.9,39.6);

	this.instance_24 = new lib.ppirate50();
	this.instance_24.setTransform(24.55,58.65,1,1,0,0,0,19.3,41.1);

	this.instance_25 = new lib.ppirate112();
	this.instance_25.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_26 = new lib.ppirate99();
	this.instance_26.setTransform(20.05,47.5,1,1,0,0,0,16.6,49.8);

	this.instance_27 = new lib.ppirate113();
	this.instance_27.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_28 = new lib.ppirate119();
	this.instance_28.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_29 = new lib.ppirate125();
	this.instance_29.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_30 = new lib.ppirate131();
	this.instance_30.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_31 = new lib.ppirate139();
	this.instance_31.setTransform(23.9,57.15,1,1,0,0,0,19.1,39.6);

	this.instance_32 = new lib.ppirate149();
	this.instance_32.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_33 = new lib.ppirate156();
	this.instance_33.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_34 = new lib.ppirate162();
	this.instance_34.setTransform(25.05,50.85,1,1,0,0,0,17.8,46.1);

	this.instance_35 = new lib.ppirate209();
	this.instance_35.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_36 = new lib.ppirate210();
	this.instance_36.setTransform(25.05,50.85,1,1,0,0,0,17.8,46.1);

	this.instance_37 = new lib.ppirate211();
	this.instance_37.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_38 = new lib.ppirate214();
	this.instance_38.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_39 = new lib.ppirate216();
	this.instance_39.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_40 = new lib.ppirate218();
	this.instance_40.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_41 = new lib.ppirate220();
	this.instance_41.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_42 = new lib.ppirate222();
	this.instance_42.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.instance_43 = new lib.ppirate223();
	this.instance_43.setTransform(25.05,48.45,1,1,0,0,0,17.8,48.4);

	this.instance_44 = new lib.ppirate225();
	this.instance_44.setTransform(25.9,57.15,1,1,0,0,0,16.9,39.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19}]}).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[{t:this.instance_33}]},1).to({state:[{t:this.instance_34}]},1).to({state:[{t:this.instance_35}]},1).to({state:[{t:this.instance_36}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_39}]},1).to({state:[{t:this.instance_40}]},1).to({state:[{t:this.instance_41}]},1).to({state:[{t:this.instance_42}]},1).to({state:[{t:this.instance_43}]},1).to({state:[{t:this.instance_44}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.9,-5.2,46.1,105);


(lib.ppirate10 = function(mode,startPosition,loop,reversed) {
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
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(26));

	// sleve
	this.instance = new lib.ppirate27();
	this.instance.setTransform(20.9,33.4,1,1,0,0,0,20.9,33.4);

	this.instance_1 = new lib.ppirate52();
	this.instance_1.setTransform(19.05,31.8,1,1,0,0,0,22.9,33.2);

	this.instance_2 = new lib.ppirate53();
	this.instance_2.setTransform(19.05,31.8,1,1,0,0,0,22.9,33.2);

	this.instance_3 = new lib.ppirate54();
	this.instance_3.setTransform(21.65,26.05,1,1,0,0,0,18.6,28);

	this.instance_4 = new lib.ppirate28();
	this.instance_4.setTransform(22.8,23.2,1,1,0,0,0,19.1,23.2);

	this.instance_5 = new lib.ppirate29();
	this.instance_5.setTransform(20.9,33.4,1,1,0,0,0,20.9,33.4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AgKAIQgEgDAAgFQAAgEAEgEQAFgDAFAAQAGAAAEADQAFAEAAAEQAAAFgFADQgEAFgGAAQgFAAgFgFg");
	this.shape.setTransform(2.95,48.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AgKAJQgEgEAAgFQAAgEAEgEQAFgEAFAAQAGAAAEAEQAFAEAAAEQAAAFgFAEQgEADgGAAQgFAAgFgDg");
	this.shape_1.setTransform(0.7,54.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AgJAJQgFgEAAgFQAAgEAFgEQAEgEAFAAQAGAAAEAEQAFAEAAAEQAAAFgFAEQgEADgGAAQgFAAgEgDg");
	this.shape_2.setTransform(-1.3,59.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#8A6262").s().p("AjLEpQA7iPA6iBQB6luArgRQARgHAeAKQAgAMAWAZQA+BFhiCxIh+DiIhiDQg");
	this.shape_3.setTransform(16.51,35.7559);

	this.instance_6 = new lib.ppirate23();
	this.instance_6.setTransform(11.45,45.05,1,1,0,0,0,25.4,45.5);

	this.instance_7 = new lib.ppirate109();
	this.instance_7.setTransform(22.8,23.2,1,1,0,0,0,19.1,23.2);

	this.instance_8 = new lib.ppirate117();
	this.instance_8.setTransform(16.05,38.3,1,1,0,0,0,19.4,33.5);

	this.instance_9 = new lib.ppirate124();
	this.instance_9.setTransform(21.4,32.65,1,1,0,0,0,21.4,34.1);

	this.instance_10 = new lib.ppirate140();
	this.instance_10.setTransform(20.85,33,1,1,0,0,0,20.9,33);

	this.instance_11 = new lib.ppirate147();
	this.instance_11.setTransform(22.8,23.2,1,1,0,0,0,19.1,23.2);

	this.instance_12 = new lib.ppirate166();
	this.instance_12.setTransform(24.4,19.9,1,1,0,0,0,17.4,19.9);

	this.instance_13 = new lib.ppirate168();
	this.instance_13.setTransform(24.4,10.7,1,1,0,0,0,12.7,14.6);

	this.instance_14 = new lib.ppirate169();
	this.instance_14.setTransform(23.15,14.45,1,1,0,0,0,14.1,18.9);

	this.instance_15 = new lib.ppirate170();
	this.instance_15.setTransform(20.9,33.4,1,1,0,0,0,20.9,33.4);

	this.instance_16 = new lib.ppirate171();
	this.instance_16.setTransform(25.15,16.9,1,1,0,0,0,18.2,22.9);

	this.instance_17 = new lib.ppirate172();
	this.instance_17.setTransform(20.85,33,1,1,0,0,0,20.9,33);

	this.instance_18 = new lib.ppirate173();
	this.instance_18.setTransform(20.9,33.4,1,1,0,0,0,20.9,33.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[]},1).to({state:[{t:this.instance_12}]},2).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[]},1).to({state:[{t:this.instance_17}]},2).to({state:[{t:this.instance_18}]},1).to({state:[]},1).wait(1));

	// arm
	this.instance_19 = new lib.ppirate55();
	this.instance_19.setTransform(9.1,62.45,1,1,0,0,0,8.8,23.2);

	this.instance_20 = new lib.ppirate56();
	this.instance_20.setTransform(9.1,62.45,1,1,0,0,0,8.8,23.2);

	this.instance_21 = new lib.ppirate57();
	this.instance_21.setTransform(9.1,62.45,1,1,0,0,0,8.8,23.2);

	this.instance_22 = new lib.ppirate58();
	this.instance_22.setTransform(9.1,62.45,1,1,0,0,0,8.8,23.2);

	this.instance_23 = new lib.ppirate59();
	this.instance_23.setTransform(9.1,62.45,1,1,0,0,0,8.8,23.2);

	this.instance_24 = new lib.ppirate60();
	this.instance_24.setTransform(9.1,62.45,1,1,0,0,0,8.8,23.2);
	this.instance_24._off = true;

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F5BA6E").s().p("AiTHBQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQAuirBBiLQB6lvArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIh+DlIAJARQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgVBMIgEABQgGAAgFgGg");
	this.shape_4.setTransform(11.4878,45.0237);

	this.instance_25 = new lib.ppirate118();
	this.instance_25.setTransform(10.75,47.7,1,1,0,0,0,24.7,42.9);

	this.instance_26 = new lib.ppirate132();
	this.instance_26.setTransform(11.45,45.05,1,1,0,0,0,25.4,45.5);

	this.instance_27 = new lib.ppirate165();
	this.instance_27.setTransform(11.45,45.05,1,1,0,0,0,25.4,45.5);
	this.instance_27._off = true;

	this.instance_28 = new lib.ppirate167();
	this.instance_28.setTransform(12.4,53.15,1,1,0,0,0,12.1,32.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19}]}).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.shape_4}]},1).to({state:[]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_27}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(5).to({_off:false},0).to({_off:true},1).wait(2).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).wait(1).to({_off:true},1).wait(5).to({_off:false},0).to({_off:true},1).wait(3).to({_off:false},0).wait(1).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(14).to({_off:false},0).wait(1).to({_off:true},1).wait(1).to({_off:false},0).wait(1).to({_off:true},1).wait(2).to({_off:false},0).wait(1).to({_off:true},1).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.9,-6,57.4,96.5);


(lib.ppirate9 = function(mode,startPosition,loop,reversed) {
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
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(26));

	// sleve
	this.instance = new lib.ppirate30();
	this.instance.setTransform(23.9,90.5,1,1,0,0,0,23.9,32.4);

	this.instance_1 = new lib.ppirate61();
	this.instance_1.setTransform(23.9,92.2,1,1,0,0,0,23.9,31.6);

	this.instance_2 = new lib.ppirate62();
	this.instance_2.setTransform(23.9,92.2,1,1,0,0,0,23.9,31.6);

	this.instance_3 = new lib.ppirate63();
	this.instance_3.setTransform(22.95,93.35,1,1,0,0,0,19.5,27.4);

	this.instance_4 = new lib.ppirate31();
	this.instance_4.setTransform(18.1,103.45,1,1,0,0,0,18.1,19.4);

	this.instance_5 = new lib.ppirate32();
	this.instance_5.setTransform(23.9,90.5,1,1,0,0,0,23.9,32.4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AgKAJQgEgEAAgFQAAgEAEgEQAFgEAFAAQAGAAAEAEQAFAEAAAEQAAAFgFAEQgEADgGAAQgFAAgFgDg");
	this.shape.setTransform(36.25,79.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AgJAIQgFgDAAgFQAAgEAFgEQAEgDAFgBQAGABAEADQAFAEAAAEQAAAFgFADQgEAFgGAAQgFAAgEgFg");
	this.shape_1.setTransform(38.75,73.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AgKAIQgEgDAAgFQAAgEAEgEQAFgDAFAAQAGAAAEADQAFAEAAAEQAAAFgFADQgEAFgGAAQgFAAgFgFg");
	this.shape_2.setTransform(40.75,66.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#8A6262").s().p("Ah4FTQgggMgWgZQg/hFBSiEQBSiEAvg0QAvg0ABgcIA6i1IB7AyQgbBNgTBSQgTBTgHARQiiFngqASQgIADgJAAQgNAAgRgGg");
	this.shape_3.setTransform(22.3484,91.0063);

	this.instance_6 = new lib.ppirate98();
	this.instance_6.setTransform(22.3,91,1,1,0,0,0,20.2,34.5);

	this.instance_7 = new lib.ppirate110();
	this.instance_7.setTransform(20.5,100.35,1,1,0,0,0,20.5,22.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#098771").s().p("Ah4FTQgggMgWgZQg/hFBSiEQBSiEAvg0QAvg0ABgcIA6i1IB7AyQgbBNgTBSQgTBTgHARQiiFngqASQgIADgJAAQgNAAgRgGg");
	this.shape_4.setTransform(22.3484,91.0063);

	this.instance_8 = new lib.ppirate126();
	this.instance_8.setTransform(23.9,90.5,1,1,0,0,0,23.9,32.4);

	this.instance_9 = new lib.ppirate141();
	this.instance_9.setTransform(22.9,94.35,1,1,0,0,0,22.9,28.6);

	this.instance_10 = new lib.ppirate150();
	this.instance_10.setTransform(20.5,100.35,1,1,0,0,0,20.5,22.6);

	this.instance_11 = new lib.ppirate226();
	this.instance_11.setTransform(18.1,103.45,1,1,0,0,0,18.1,19.4);

	this.instance_12 = new lib.ppirate227();
	this.instance_12.setTransform(10.8,109.05,1,1,0,0,0,11.7,17.1);

	this.instance_13 = new lib.ppirate228();
	this.instance_13.setTransform(14.65,108.95,1,1,0,0,0,15.2,19.8);

	this.instance_14 = new lib.ppirate229();
	this.instance_14.setTransform(23.9,90.5,1,1,0,0,0,23.9,32.4);

	this.instance_15 = new lib.ppirate230();
	this.instance_15.setTransform(17.55,103.45,1,1,0,0,0,18.9,19.4);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#AFCEEB").s().p("AjkB5IA2gvIARgRQAagZAWgZQAWgXATgXIAFgHQASgWATgiQAPgcAPgjIAag6IAHgTIA6grQBSAVAfATQAiAugVAuQgUAvgUAxIgPAkQgOAhgSAhQgbAtgjApQgiAogqAkIgDACQgmAggpAaIghATg");
	this.shape_5.setTransform(22.8997,94.3125);

	this.instance_16 = new lib.ppirate231();
	this.instance_16.setTransform(23.9,90.5,1,1,0,0,0,23.9,32.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.instance_8}]},1).to({state:[]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[]},1).to({state:[{t:this.instance_11}]},2).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[]},1).to({state:[{t:this.shape_5}]},2).to({state:[{t:this.instance_16}]},1).to({state:[]},1).wait(1));

	// details
	this.instance_17 = new lib.ppirate64();
	this.instance_17.setTransform(41.35,43.65,1,1,0,0,0,7.8,8.1);

	this.spyglass = new lib.ppirate15();
	this.spyglass.name = "spyglass";
	this.spyglass.setTransform(62.65,37.05,0.3994,0.3994,0,-31.3557,148.6443,96.3,26.2);

	this.instance_18 = new lib.ppirate17();
	this.instance_18.setTransform(44.75,52.45,1,1,0,0,0,7.3,7.8);

	this.instance_19 = new lib.ppirate65();
	this.instance_19.setTransform(58.65,13.35,1,1,0,0,0,26.2,50.8);

	this.instance_20 = new lib.ppirate97();
	this.instance_20.setTransform(67.05,27.85,1,1,0,0,0,42,57.1);

	this.instance_21 = new lib.ppirate16();
	this.instance_21.setTransform(49.15,16.05,1,1,0,0,0,16.5,43.4);

	this.instance_22 = new lib.ppirate66();
	this.instance_22.setTransform(44.1,49.75,1,1,0,0,0,20.7,32.1);

	this.instance_23 = new lib.ppirate67();
	this.instance_23.setTransform(50.9,38.95,1,1,0,0,0,18.4,23);

	this.instance_24 = new lib.ppirate18();
	this.instance_24.setTransform(59.35,29.7,1,1,-4.9862,0,0,34.2,24.6);

	this.instance_25 = new lib.ppirate134();
	this.instance_25.setTransform(57.25,48.45,1,1,0,0,0,7.3,7.8);

	this.instance_26 = new lib.ppirate151();
	this.instance_26.setTransform(82.65,49.25,1,1,0,0,0,46.9,38.2);

	this.instance_27 = new lib.ppirate158();
	this.instance_27.setTransform(46.95,15.65,1,1,0,0,0,11.8,34.4);

	this.instance_28 = new lib.ppirate163();
	this.instance_28.setTransform(80.4,45.5,1,1,0,0,0,46.9,38.2);

	this.instance_29 = new lib.ppirate232();
	this.instance_29.setTransform(45.15,44.25,1,1,0,0,0,17.6,18.5);

	this.instance_30 = new lib.ppirate233();
	this.instance_30.setTransform(62,16.4,1,1,0,0,0,39.9,39.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F5BA6E").s().p("AAIAqIgwgzQgHgHAAgJQAAgJAHgHQAHgGAJAAQAJgBAHAHIAxAyQAHAHAAAKQAAAJgHAGQgHAHgKAAQgIAAgIgGg");
	this.shape_6.setTransform(48.15,61.85,1,1,-50.9945,0,0,-0.3,0.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F5BA6E").s().p("AAOA1QgJgCgFgIIglg8QgFgIACgJQACgJAIgFQAIgFAJABQAJACAEAJIAmA7QAGAIgDAJQgBAJgJAFQgGAEgGAAIgFAAg");
	this.shape_7.setTransform(48.4,56.6,1,1,-50.9945,0,0,-0.3,0);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F5BA6E").s().p("AABA3QgIgFgDgJIgWhCQgDgKAFgIQAEgIAJgEQAJgCAIAEQAIAEADAJIAWBDQADAJgFAIQgDAJgKACQgEACgEAAQgFAAgEgCg");
	this.shape_8.setTransform(49.15,51.95,1,1,-50.9945,0,0,-0.6,0.3);

	this.instance_31 = new lib.ppirate143();
	this.instance_31.setTransform(42.85,46.7,1,1,8.0206,0,0,19.7,20.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.spyglass,p:{x:62.65,y:37.05}},{t:this.instance_17,p:{x:41.35,y:43.65}}]}).to({state:[{t:this.instance_19,p:{x:58.65,y:13.35,regX:26.2,rotation:0}},{t:this.instance_18}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21,p:{x:49.15,y:16.05}}]},1).to({state:[{t:this.instance_22,p:{x:44.1,y:49.75}}]},1).to({state:[{t:this.instance_23,p:{x:50.9,y:38.95}}]},1).to({state:[{t:this.instance_24},{t:this.instance_17,p:{x:41.1,y:41.9}}]},1).to({state:[{t:this.instance_22,p:{x:43.6,y:23}}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21,p:{x:46.9,y:7.8}}]},1).to({state:[{t:this.instance_23,p:{x:50.9,y:38.95}}]},1).to({state:[{t:this.instance_19,p:{x:70.9,y:6.6,regX:26.2,rotation:0}},{t:this.instance_25}]},1).to({state:[]},1).to({state:[{t:this.instance_26,p:{x:82.65,y:49.25}}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_23,p:{x:51.65,y:33.2}}]},1).to({state:[{t:this.instance_19,p:{x:54.5,y:13.65,regX:26.3,rotation:-8.5002}},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.instance_21,p:{x:49.15,y:16.05}}]},1).to({state:[{t:this.spyglass,p:{x:61.65,y:31.8}},{t:this.instance_17,p:{x:40.35,y:38.4}}]},1).to({state:[{t:this.instance_22,p:{x:45.35,y:24.5}}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_23,p:{x:50.9,y:38.95}}]},1).to({state:[{t:this.instance_26,p:{x:79.9,y:40.75}}]},1).wait(1));

	// arm
	this.instance_32 = new lib.ppirate73();
	this.instance_32.setTransform(40.35,53.55,1,1,0,0,0,7.9,14.1);

	this.instance_33 = new lib.ppirate72();
	this.instance_33.setTransform(39.7,57.85,1,1,0,0,0,8.6,18.4);

	this.instance_34 = new lib.ppirate71();
	this.instance_34.setTransform(40.35,53.55,1,1,0,0,0,7.9,14.1);

	this.instance_35 = new lib.ppirate70();
	this.instance_35.setTransform(36.85,66.05,1,1,0,0,0,11.5,26.6);

	this.instance_36 = new lib.ppirate69();
	this.instance_36.setTransform(32.75,76.1,1,1,0,0,0,11.9,9.5);

	this.instance_37 = new lib.ppirate68();
	this.instance_37.setTransform(36.85,66.05,1,1,0,0,0,11.5,26.6);
	this.instance_37._off = true;

	this.instance_38 = new lib.ppirate133();
	this.instance_38.setTransform(30.7,76.95,1,1,0,0,0,34.8,43.9);

	this.instance_39 = new lib.ppirate143();
	this.instance_39.setTransform(45.05,47,1,1,8.0206,0,0,19.7,20.4);

	this.instance_40 = new lib.ppirate157();
	this.instance_40.setTransform(24.3,78.8,1,1,0,0,0,22.2,46.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F5BA6E").s().p("Ah6FQQgggLgXgaQg+hEBSiFQBRiDAwg0QAug0AGgXIBHi2IBuAZIglB2QgCAMgLAyQgTBSgIASQihFngrARQgHAEgJAAQgNAAgRgHg");
	this.shape_9.setTransform(22.5984,91.2563);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F5BA6E").s().p("AiTEGQC7lDgJgwQgKgwgCgCQgFgEgDgHQgPgZAEgzQAJh6AjAjQAVAVgNBBIA1A8IAOAAQAsglgWB1QgWB0irFNg");
	this.shape_10.setTransform(32.6824,73.6861);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_32,p:{x:40.35,y:53.55}}]}).to({state:[{t:this.instance_33}]},1).to({state:[{t:this.instance_34}]},1).to({state:[{t:this.instance_35}]},1).to({state:[{t:this.instance_36}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_32,p:{x:36.35,y:50.05}}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_39},{t:this.instance_37}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_40}]},1).to({state:[{t:this.instance_37},{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_9},{t:this.instance_37}]},1).to({state:[{t:this.shape_9},{t:this.instance_37}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_9},{t:this.instance_37}]},1).to({state:[{t:this.shape_9},{t:this.instance_37}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.shape_9},{t:this.instance_37}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(5).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false,x:35.1,y:58.8},0).wait(1).to({x:36.85,y:66.05},0).wait(1).to({x:35.1,y:58.8},0).wait(1).to({x:36.85,y:66.05},0).to({_off:true},1).wait(1).to({_off:false},0).wait(1).to({_off:true},1).wait(1).to({_off:false,x:35.1,y:58.8},0).to({_off:true},1).wait(1).to({_off:false},0).wait(2).to({x:36.85,y:66.05},0).to({_off:true},1).wait(1).to({_off:false,x:35.1,y:58.8},0).wait(2).to({x:36.85,y:66.05},0).wait(2).to({x:35.1,y:58.8},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4.1,-44.2,133.6,172.89999999999998);


(lib.ppirate235 = function(mode,startPosition,loop,reversed) {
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
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(26));

	// hat
	this.hat = new lib.ppirate11();
	this.hat.name = "hat";
	this.hat.setTransform(96.25,76.85,0.5366,0.5366,0,-31.8315,148.1685,154.5,78.1);

	this.instance = new lib.ppirate74();
	this.instance.setTransform(73.75,127.9,1,1,0,0,0,77.7,92.8);

	this.instance_1 = new lib.ppirate75();
	this.instance_1.setTransform(93,140.85,1,1,0,0,0,79.4,70.7);

	this.instance_2 = new lib.ppirate76();
	this.instance_2.setTransform(95.65,88.3,1,1,0,0,0,68.8,72.5);

	this.instance_3 = new lib.ppirate24();
	this.instance_3.setTransform(105.05,77.9,1,1,0,0,0,83.5,65.3);

	this.instance_4 = new lib.ppirate77();
	this.instance_4.setTransform(98.15,89.55,1,1,0,0,0,70.9,69);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#8A6262").s().p("AgSAfQgJgMgBgSQAAgQAIgNQAIgNAMgBQAKAAAJAMQAJANAAARQABARgIANQgIANgMAAQgKAAgJgMg");
	this.shape.setTransform(160.3541,71.499);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#8A6262").s().p("AAIAjQgOgCgNgNQgMgMgEgOQgDgOAIgJQAIgIAPACQAOADANAMQANANADANQADAPgIAJQgGAGgKAAIgHgBg");
	this.shape_1.setTransform(71.175,128.7607);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("Ag2A2QAWgSASgbQgdAAgfAHQgbgaAfgOQAjAMAgAEQAPgbALgkQAdgQAFAmQgXAVgRAWQAgACAcgHQAXARgbAWQgfgPgkgDQgTAfgHAiQgHACgGAAQgVAAAAgXg");
	this.shape_2.setTransform(101.3933,71.1818);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("AgBBPQgMgEgFgMIgCgGQgKAAgLgCQgggGgKgZQgLgYASgbQARgbAjgPQAigQAgAHQAgAHALAYQAKAYgSAbQgFAJgHAIIACAEQAFAMgFAMQgEAMgMAFIgdANQgHACgGAAQgGAAgEgCgAgegGQgGADgDAFQgCAGACAGQADAGAGADQAHACAGgDQAGgCACgGQACgHgCgGQgDgFgGgCIgGgBIgGABgAAYgeQgGADgDAGQgCAGACAGQADAGAGADQAHABAGgCQAGgCACgGQACgGgCgGQgDgGgGgDIgGgBIgGABg");
	this.shape_3.setTransform(95.0465,57.0856);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#8A6262").s().p("ABfG1IABgDQAMgYgLgKQgCgRgEgPQgFgSgbgaQgbgZh2iAQiUigBsjGQAVgnAagjQBgiACcg1QhKAdg7AwQhSBCg4BmQhsDGCUCfQB2CAAbAaQAcAZAFATQAFASACAXQACAhgmALIAEgGg");
	this.shape_4.setTransform(66.6844,82.475);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D19696").s().p("AFvDdQgigLgHgbQgEgTgkg/Qh3jWh8g6Qh7g7jWBAQgaAIgZAKQgvASgoAaQA7gwBKgdIAXgHQDWhAB7A7QB7A6B4DWQAkA/ADATQAJAeAmAKQAHAQAkgLQglAQgTAAQgGAAgEgBg");
	this.shape_5.setTransform(114,56.3391);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B38080").s().p("AmGHmQgpgXgHgaQgHgZAKgWIABgCQAKgWAWgGIALgBQARgBAPAKQAMAIAHALQAFAIADAIQAEABADgDIgEAGQAmgMgCghQgCgWgFgTQgFgSgcgaQgbgZh3iAQiUifBsjHQA4hlBThDQApgaAugSQAZgKAbgIQDVhAB7A7QB8A6B4DXQAjA/AEATQAIAbAhALQATAGAwgVQgkALgIgQQARAEAXABQgKgHgHgKQgGgKgEgMQgHgZALgXIAAgBQALgXAWgGIALgBQAQgBAQALQAUAOAHAZQAHAagKAXQgHAOgKAHIgGAEIACgBQgdAXggAOQhVAmhigfQhpgihgAfQgZAHgYAMQhCAhg9BRQgtA7gpBUIhtDeQgFAHgJAIQgLAJgQAMIAAAAQgPAKgRAAQgSAAgVgMgAlCF1IAAgKQAKAKgLAYQACgHgBgRg");
	this.shape_6.setTransform(108.7619,86.1168);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#8A6262").s().p("AgxBJQgWgfAAgqQAAgmARgcIAFgHQABgCABgJIAbAfIgIAJQgMATAAAaQAAAaAMASQAMATAQAAQARAAAMgTQAMgSgBgcQgBgdgNgbIgRgfIABgOQAXAEASAZQAUAeAAArQAAAqgUAfQgWAegdAAQgcAAgVgeg");
	this.shape_7.setTransform(91.95,167.05);

	this.instance_5 = new lib.ppirate100();
	this.instance_5.setTransform(103.5,79.55,1,1,0,0,0,75.2,49.6);

	this.instance_6 = new lib.ppirate104();
	this.instance_6.setTransform(89.9,117.35,1,1,0,0,0,59.6,80.4);

	this.instance_7 = new lib.ppirate114();
	this.instance_7.setTransform(106.15,67,1,1,0,0,0,82.5,60);

	this.instance_8 = new lib.ppirate120();
	this.instance_8.setTransform(106.35,66.45,1,1,0,0,0,66.5,47);

	this.instance_9 = new lib.ppirate127();
	this.instance_9.setTransform(86.65,123.9,1,1,0,0,0,86.3,45.8);

	this.instance_10 = new lib.ppirate135();
	this.instance_10.setTransform(90.3,68.4,1,1,0,0,0,67.3,52);

	this.instance_11 = new lib.ppirate145();
	this.instance_11.setTransform(107.3,85.45,1,1,0,0,0,67.8,36.8);

	this.instance_12 = new lib.ppirate152();
	this.instance_12.setTransform(89.8,111.1,1,1,0,0,0,76.1,56.2);

	this.instance_13 = new lib.ppirate159();
	this.instance_13.setTransform(109.6,93.2,1,1,0,0,0,67.6,48.1);

	this.instance_14 = new lib.ppirate184();
	this.instance_14.setTransform(137.45,151.1,1,1,0,0,0,51.2,49.9);

	this.instance_15 = new lib.ppirate189();
	this.instance_15.setTransform(87.25,84.1,1,1,0,0,0,76.7,82);

	this.instance_16 = new lib.ppirate191();
	this.instance_16.setTransform(98.3,58.9,1,1,0,0,0,56.6,48.8);

	this.instance_17 = new lib.ppirate193();
	this.instance_17.setTransform(95.1,54.85,1,1,0,0,0,68.9,59.6);

	this.instance_18 = new lib.ppirate197();
	this.instance_18.setTransform(103.6,69.4,1,1,0,0,0,57.2,31.7);

	this.instance_19 = new lib.ppirate198();
	this.instance_19.setTransform(116.5,107,1,1,0,0,0,92.9,79.3);

	this.instance_20 = new lib.ppirate201();
	this.instance_20.setTransform(110,88.1,1,1,0,0,0,62.6,61.2);

	this.instance_21 = new lib.ppirate202();
	this.instance_21.setTransform(84.7,62.45,1,1,0,0,0,66.5,63);

	this.instance_22 = new lib.ppirate204();
	this.instance_22.setTransform(61.85,97.95,1,1,0,0,0,98.5,63.7);

	this.instance_23 = new lib.ppirate206();
	this.instance_23.setTransform(60.9,135.75,1,1,0,0,0,44.1,37.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hat}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).wait(1));

	// faceFeatures
	this.instance_24 = new lib.ppirate83();
	this.instance_24.setTransform(130,122.35,1,1,0,0,0,43.9,43.6);

	this.instance_25 = new lib.ppirate82();
	this.instance_25.setTransform(130,138.35,1,1,0,0,0,43.9,27.6);

	this.instance_26 = new lib.ppirate81();
	this.instance_26.setTransform(130,138.35,1,1,0,0,0,43.9,27.6);

	this.instance_27 = new lib.ppirate80();
	this.instance_27.setTransform(130,138.35,1,1,0,0,0,43.9,27.6);

	this.instance_28 = new lib.ppirate79();
	this.instance_28.setTransform(133.2,154.35,1,1,0,0,0,47.1,43.6);

	this.instance_29 = new lib.ppirate78();
	this.instance_29.setTransform(130,138.35,1,1,0,0,0,43.9,27.6);
	this.instance_29._off = true;

	this.instance_30 = new lib.ppirate105();
	this.instance_30.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_31 = new lib.ppirate194();
	this.instance_31.setTransform(134.2,144.15,1,1,0,0,0,48.1,33.4);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF9966").s().p("AggAyQgOgVAAgdQAAgcAOgVQAOgVASAAQATAAAOAVQAOAVAAAcQAAAdgOAVQgOAVgTAAQgSAAgOgVg");
	this.shape_8.setTransform(169.2,142.325);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF9966").s().p("AgvAyQgUgVAAgdQAAgcAUgVQAUgVAbAAQAcAAAUAVQAUAVAAAcQAAAdgUAVQgUAVgcAAQgbAAgUgVg");
	this.shape_9.setTransform(121.65,157.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#EDA64E").s().p("AAfAQQgMgPgTAAQgRAAgNAPQgHAIgDALQgDgJAAgJQAAgVANgPQANgPARAAQATAAAMAPQANAPAAAVQAAAJgCAJQgDgLgIgIg");
	this.shape_10.setTransform(93.55,152.9);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F5BA6E").s().p("AgRBOQgfgJgPgdQgQgdAJgeQAJggAigYQAdgWBIBKQgEBWgbALQgRAHgSAAQgMAAgNgDg");
	this.shape_11.setTransform(93.5097,154.0464);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_12.setTransform(122.2,124.4125);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_13.setTransform(152.9,111.925);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#CC0000").s().p("AhiAqQgKgEgaggQASAIgIgCQAvALB7g9QB9g+gzBOQgyBNgwAKQgKACgMAAQgpAAg5gZg");
	this.shape_14.setTransform(143.8353,156.6649);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D17E22").s().p("AguAUIAOgOQAKgKASgHQARgIAPgBQAPAAAEAIQADAIgKAJQgLAMgcgBQgbgBgMAEIgJABQAAAAABAAg");
	this.shape_15.setTransform(152.6542,139.05);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#01090B").s().p("AiVB2QgTgMgKgZQgLgZAEgWQAEgWAQgHQAQgGATALQATANAJAWQAJAWgagPQgagPAIAvQAGAlgLAAQgDAAgEgDgACQgZQgJgCgKgXQgKgWAEgUQADgUAPgGQAOgGAQALQAQAMADAVQAEAVgWgJQgWgJADAbQADAZgHAAIgBAAg");
	this.shape_16.setTransform(138.3676,128.8028);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24}]}).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_29}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(5).to({_off:false},0).wait(2).to({_off:true},1).wait(1).to({_off:false},0).wait(1).to({_off:true},1).wait(1).to({_off:false},0).wait(2).to({_off:true},1).wait(1).to({_off:false},0).wait(2).to({_off:true},1).wait(2).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).wait(3));

	// hair
	this.instance_32 = new lib.ppirate84();
	this.instance_32.setTransform(114.5,115.6,1,1,0,0,0,60.8,57.1);

	this.braidLeft = new lib.ppirate3();
	this.braidLeft.name = "braidLeft";
	this.braidLeft.setTransform(89.95,166.35,2,2,0,0,0,20.4,1.4);

	this.instance_33 = new lib.ppirate85();
	this.instance_33.setTransform(109.5,110.5,1,1,0,0,0,70.5,62.8);

	this.instance_34 = new lib.ppirate86();
	this.instance_34.setTransform(113.5,112.65,1,1,0,0,0,64.5,61.9);

	this.instance_35 = new lib.ppirate87();
	this.instance_35.setTransform(113.25,117,1,1,0,0,0,70.9,71.1);

	this.instance_36 = new lib.ppirate88();
	this.instance_36.setTransform(116.2,122.35,1,1,0,0,0,65.8,64.2);

	this.instance_37 = new lib.ppirate89();
	this.instance_37.setTransform(111.35,133.2,1,1,0,0,0,64,76.1);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FE7A2E").s().p("An7ITQBUhTAUkDQAaDXhLBbQgnAxguAQIAegdgAohg1QgJhVBVheQAagdAhgaIAbgVQi1CuBDDlQgviLgBgJgAgijBQg6hBAAhZIgKhKQAdCPBdBxgADSkdQgIgCh6hjIgmhwQAcAaAzBDIBIBdQAWAbgEAAIgBAAgACzoIQARAABxA1QCEA+AZAuIAYAsQg1g2kCiXgAE+ovQB3AVA1AuQA1AtACAbQACAagBADQhbh4iJgwg");
	this.shape_17.setTransform(113.9008,136.325);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FE7A2E").s().p("AAAB0QgSgHgCguQgCgsAbhkQAbhagUCPQgTCPAdgCQgIAEgHAAIgHgBg");
	this.shape_18.setTransform(89.0934,121.8394);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FE9340").s().p("AgiH8Qh9gkg5g2QgSgOgRgPQiqiaAAjaQAAjZCqibQCqiaDrgBQDrgBipAVQipAVFgBFQBSAqkUAEQkrAFBaG+QBUGehkAAQgIAAgKgDg");
	this.shape_19.setTransform(92.3298,129.7066);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FE9340").s().p("AErCYQhhiti0gMQiygMjLA2QiQAmhfBiQARgtAWhOQAWhNDDiEQDDiDEUBvQEUBvAhCmQAgCnBRg6QBSg7g4BhIAAABQhGApg5AAQhcAAg7hrg");
	this.shape_20.setTransform(134.8973,92.6976);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FE9340").s().p("AmcAsQAAirCDh5QCEh6C6AAQC7AACDB6QAhAeAZAiQgsAFAQAVQh3hchzgaQBbAwBJBFQiFAehCAcQhWgSg4hWQgGBCBVBCIgFADQg9AchJA5QhVgZgihfQgNBsBXA0QhJBFhyD3QhejIAAh/g");
	this.shape_21.setTransform(124.65,118.175);

	this.instance_38 = new lib.ppirate101();
	this.instance_38.setTransform(98.9,168.85,1,1,0,0,0,86.4,106.2);

	this.instance_39 = new lib.ppirate106();
	this.instance_39.setTransform(103.6,117.3,1,1,0,0,0,62.9,65.2);

	this.instance_40 = new lib.ppirate115();
	this.instance_40.setTransform(121.95,119.05,1,1,0,0,0,117.8,81);

	this.instance_41 = new lib.ppirate121();
	this.instance_41.setTransform(113.1,128.9,1,1,0,0,0,64.7,72.4);

	this.instance_42 = new lib.ppirate128();
	this.instance_42.setTransform(83.3,160,1,1,0,0,0,91.9,101.5);

	this.instance_43 = new lib.ppirate136();
	this.instance_43.setTransform(120.7,117.1,1,1,0,0,0,67,60.2);

	this.instance_44 = new lib.ppirate146();
	this.instance_44.setTransform(113.9,117.95,1,1,0,0,0,62,58.1);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("Al9GoIgWCoQgNgLgMgXQgaguAAg4QAAg5gnA+QgUAfgTArIgBkEQAOhhhhDgIBQkmIhrAtQADgXAHgXQAPguASgDQATgCgkgdIgpgbIBOgYQg8hQgHiBIB+B5QhKh7A4hKIAZBWQACg8AuhhQAthjBqhFQBqhFgQAvQgQAugYAqQDzkBEsCgIh+BGQD4gwCkCtIiAAIIB4BeQB0BfgPgEQhMgeh7ACQgFALBlBWQrDgog0BcQg0BaCmFHQh1h/gRCbIgPCdIgMBug");
	this.shape_22.setTransform(116.2663,122.2899);

	this.instance_45 = new lib.ppirate160();
	this.instance_45.setTransform(112.6,99,1,1,0,0,0,60.5,61.6);

	this.instance_46 = new lib.ppirate185();
	this.instance_46.setTransform(111.1,119.75,1,1,0,0,0,58.3,61.2);

	this.instance_47 = new lib.ppirate190();
	this.instance_47.setTransform(111.3,129.15,1,1,0,0,0,55.6,66.8);

	this.instance_48 = new lib.ppirate192();
	this.instance_48.setTransform(109.7,139.3,1,1,0,0,0,70.9,70.4);

	this.instance_49 = new lib.ppirate195();
	this.instance_49.setTransform(113.65,116.65,1,1,0,0,0,61.5,52.7);

	this.instance_50 = new lib.ppirate196();
	this.instance_50.setTransform(115.8,111.9,1,1,0,0,0,63.3,55);

	this.instance_51 = new lib.ppirate199();
	this.instance_51.setTransform(116.7,108.35,1,1,0,0,0,50.8,42.1);

	this.instance_52 = new lib.ppirate200();
	this.instance_52.setTransform(107.35,114.75,1,1,0,0,0,77.5,74);

	this.instance_53 = new lib.ppirate203();
	this.instance_53.setTransform(104.9,116.5,1,1,0,0,0,69.8,68.6);

	this.instance_54 = new lib.ppirate205();
	this.instance_54.setTransform(110.3,135.55,1,1,0,0,0,73,74.4);

	this.instance_55 = new lib.ppirate207();
	this.instance_55.setTransform(110.3,116.2,1,1,0,0,0,54.6,60.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.braidLeft},{t:this.instance_32}]}).to({state:[{t:this.instance_33}]},1).to({state:[{t:this.instance_34}]},1).to({state:[{t:this.instance_35}]},1).to({state:[{t:this.instance_36}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17}]},1).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_39}]},1).to({state:[{t:this.instance_40}]},1).to({state:[{t:this.instance_41}]},1).to({state:[{t:this.instance_42}]},1).to({state:[{t:this.instance_43}]},1).to({state:[{t:this.instance_44}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.instance_45}]},1).to({state:[{t:this.instance_46}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_48}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_51}]},1).to({state:[{t:this.instance_52}]},1).to({state:[{t:this.instance_53}]},1).to({state:[{t:this.instance_54}]},1).to({state:[{t:this.instance_55}]},1).wait(1));

	// Layer_2
	this.instance_56 = new lib.ppirate90();
	this.instance_56.setTransform(129,171.2,1,1,0,0,0,45.1,12.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_56).wait(26));

	// face
	this.instance_57 = new lib.ppirate91();
	this.instance_57.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);

	this.braidLeft_1 = new lib.ppirate3();
	this.braidLeft_1.name = "braidLeft_1";
	this.braidLeft_1.setTransform(143.35,147.85,2,2,-90.2929,0,0,20.3,1.4);

	this.instance_58 = new lib.ppirate92();
	this.instance_58.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);

	this.instance_59 = new lib.ppirate93();
	this.instance_59.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);
	this.instance_59._off = true;

	this.instance_60 = new lib.ppirate94();
	this.instance_60.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);

	this.instance_61 = new lib.ppirate95();
	this.instance_61.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);

	this.instance_62 = new lib.ppirate96();
	this.instance_62.setTransform(134,130.55,1,1,0,0,0,68,53.5);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#F5BA6E").s().p("Ag/IIIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYiAgXiIQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCyIAAAHQAGBphEBkQgiBAhRBBQibBuiqAAQg/AAhBgPg");
	this.shape_23.setTransform(122.7391,130.5333);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FE9340").s().p("Ar5DgQDui4ieiuIFfhJQCEFriTE6QqNg+Dti4gAEymaIC5g7QHbCejJFsQlphkhilrg");
	this.shape_24.setTransform(121.9043,161.625);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FE7A2E").s().p("AoqG4QCSk5iElsIJ8jLQBjFrFoBkIAAAAIAAAAQjBEMlbBfQgHgMgLgNQgVgXgegOIAAi0IjEAAIgFAKIAFEWQhsAJiGAAIg+gBg");
	this.shape_25.setTransform(142.875,164.6105);

	this.instance_63 = new lib.ppirate102();
	this.instance_63.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);

	this.instance_64 = new lib.ppirate107();
	this.instance_64.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);

	this.instance_65 = new lib.ppirate122();
	this.instance_65.setTransform(131.8,130.55,1,1,0,0,0,65.8,53.5);

	this.instance_66 = new lib.ppirate187();
	this.instance_66.setTransform(128.9,130.55,1,1,0,0,0,62.9,53.5);

	this.instance_67 = new lib.ppirate188();
	this.instance_67.setTransform(123.3,136.15,1,1,0,0,0,57.3,59.1);

	this.instance_68 = new lib.ppirate186();
	this.instance_68.setTransform(122.8,130.55,1,1,0,0,0,56.8,53.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.braidLeft_1},{t:this.instance_57}]}).to({state:[{t:this.instance_58}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_60}]},1).to({state:[{t:this.instance_61}]},1).to({state:[{t:this.instance_62}]},1).to({state:[{t:this.shape_25},{t:this.shape_24},{t:this.shape_23}]},1).to({state:[{t:this.instance_63}]},1).to({state:[{t:this.instance_64}]},1).to({state:[{t:this.instance_57}]},1).to({state:[{t:this.instance_65}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_66}]},1).to({state:[{t:this.instance_67}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_68}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_59).wait(2).to({_off:false},0).to({_off:true},1).wait(8).to({_off:false},0).wait(5).to({_off:true},1).wait(2).to({_off:false},0).wait(5).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-36.6,-4.7,276.3,279.8);


(lib.ppirate234 = function(mode,startPosition,loop,reversed) {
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
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(26));

	// details
	this.instance = new lib.ppirate35();
	this.instance.setTransform(11.35,2.5,1,1,0,0,0,33.9,26.4);

	this.instance_1 = new lib.ppirate51();
	this.instance_1.setTransform(29.95,57.35,1,1,0,0,0,25.9,47.9);

	this.instance_2 = new lib.ppirate36();
	this.instance_2.setTransform(33.5,31.2,1,1,0,0,0,35.3,31.2);

	this.instance_3 = new lib.ppirate37();
	this.instance_3.setTransform(27.7,25.85,1,1,0,0,0,24.5,26.4);

	this.instance_4 = new lib.ppirate38();
	this.instance_4.setTransform(27.4,27.8,1,1,0,0,0,26.4,29);

	this.instance_5 = new lib.ppirate153();
	this.instance_5.setTransform(26.5,18.2,1,1,0,0,0,19.9,15.7);

	this.instance_6 = new lib.ppirate176();
	this.instance_6.setTransform(28.55,26.8,1,1,0,0,0,24.4,26.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).to({state:[{t:this.instance_5}]},8).to({state:[]},1).to({state:[{t:this.instance_6}]},4).to({state:[]},1).wait(6));

	// shirt
	this.instance_7 = new lib.ppirate25();
	this.instance_7.setTransform(35.4,42.5,1,1,0,0,0,35.4,42.5);

	this.instance_8 = new lib.ppirate20();
	this.instance_8.setTransform(34.5,44.9,1,1,0,0,0,34.5,44.9);

	this.instance_9 = new lib.ppirate21();
	this.instance_9.setTransform(30.35,36.2,1,1,0,0,0,30.3,36.2);

	this.instance_10 = new lib.ppirate33();
	this.instance_10.setTransform(32.4,43.4,1,1,0,0,0,32.1,43.4);

	this.instance_11 = new lib.ppirate34();
	this.instance_11.setTransform(31.2,41.9,1,1,0,0,0,30.9,41.9);

	this.instance_12 = new lib.ppirate26();
	this.instance_12.setTransform(35.4,42.5,1,1,0,0,0,35.4,42.5);

	this.instance_13 = new lib.ppirate19();
	this.instance_13.setTransform(32.1,47.3,1,1,0,0,0,31.8,47.3);

	this.instance_14 = new lib.ppirate22();
	this.instance_14.setTransform(33.65,92.5,1,1,0,0,0,52.5,32.1);

	this.instance_15 = new lib.ppirate103();
	this.instance_15.setTransform(31.3,41.9,1,1,0,0,0,31,41.9);

	this.instance_16 = new lib.ppirate108();
	this.instance_16.setTransform(31.2,40.35,1,1,0,0,0,30.9,43.5);

	this.instance_17 = new lib.ppirate116();
	this.instance_17.setTransform(25.15,37.05,1,1,0,0,0,38.1,46.8);

	this.instance_18 = new lib.ppirate123();
	this.instance_18.setTransform(33.85,60.7,1,1,0,0,0,63.2,63.2);

	this.instance_19 = new lib.ppirate129();
	this.instance_19.setTransform(32.7,48.1,1,1,0,0,0,32.4,48.1);

	this.instance_20 = new lib.ppirate137();
	this.instance_20.setTransform(31.2,43.9,1,1,0,0,0,30.9,43.9);

	this.instance_21 = new lib.ppirate144();
	this.instance_21.setTransform(31.2,46.5,1,1,0,0,0,30.9,46.5);

	this.instance_22 = new lib.ppirate154();
	this.instance_22.setTransform(32.05,43.5,1,1,0,0,0,33.8,43.5);

	this.instance_23 = new lib.ppirate161();
	this.instance_23.setTransform(32.85,57.1,1,1,0,0,0,64.5,57.1);

	this.instance_24 = new lib.ppirate164();
	this.instance_24.setTransform(30.7,46.6,1,1,0,0,0,30.4,46.6);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhbBLQgqgagFgdQgSgvAFgxICugXQA1ABAlAcQAoAdAAApQAAAqgoAdQgoAdg+AAQg9AAgpgZg");
	this.shape.setTransform(28.4967,9.325);

	this.instance_25 = new lib.ppirate174();
	this.instance_25.setTransform(34.4,57.5,1,1,0,0,0,53.1,57.7);

	this.instance_26 = new lib.ppirate175();
	this.instance_26.setTransform(31,39.1,1,1,0,0,0,30.7,39.1);

	this.instance_27 = new lib.ppirate177();
	this.instance_27.setTransform(35.4,42.5,1,1,0,0,0,35.4,42.5);

	this.instance_28 = new lib.ppirate178();
	this.instance_28.setTransform(35.4,42.5,1,1,0,0,0,35.4,42.5);

	this.instance_29 = new lib.ppirate179();
	this.instance_29.setTransform(30.9,39,1,1,0,0,0,30.6,39);

	this.instance_30 = new lib.ppirate180();
	this.instance_30.setTransform(31.2,41.9,1,1,0,0,0,30.9,41.9);

	this.instance_31 = new lib.ppirate181();
	this.instance_31.setTransform(30.9,47.2,1,1,0,0,0,30.6,47.2);

	this.instance_32 = new lib.ppirate182();
	this.instance_32.setTransform(33.7,58.2,1,1,0,0,0,49,58.2);

	this.instance_33 = new lib.ppirate183();
	this.instance_33.setTransform(31.2,40.6,1,1,0,0,0,30.9,40.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7}]}).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_14},{t:this.instance_13}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.shape},{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[{t:this.instance_33}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-31.6,-23.9,129,148.6);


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


(lib.os_startLine_item = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_startLine_item, new cjs.Rectangle(-2.5,-2.5,238.2,370.6), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F0EBFF").s().p("Ah2BDQgHgHAAgKIAAgFIgEAAIgEAGQgJAIgMAAQgLAAgJgIQgEgFgCgFIgCACQgIAGgKAAQgLAAgHgGQgIgHAAgIQAAgJAIgGQAHgGAKgBIgDgFIgCABQgGAFgJAAQgGAAgEgCIAAAFQAAAMgIAJQgJAIgMAAQgLAAgJgIQgIgJAAgMQAAgLAIgIQAJgIALAAQALAAAIAGQABgEAEgDQAGgEAJAAQAJAAAGAEIADADIACgEQAGgGAIAAQAHAAAGAGQAFAFAAAIQAAAHgFAFQgEAEgGABIACACIAEAEQABgEADgDQAJgIALAAQAKAAAIAGQAAgIAFgEQAGgGAJAAQAIAAAGAGQAGAFAAAIQAAAIgGAGIgDADIABABIACAAQAHAAAFADQABgEAEgDQAFgFAHAAQAIAAAFAFIACACQACgGAFgFQAHgIAKAAQAIAAAHAGQADgDAEAAQAFAAADADQAEADAAAFQAAAFgEADQgCADgEAAIAAACIgBAFIACgBQAGgGAHAAQAGAAAEACIAAgCQAAgGAEgEQAEgFAGAAQAGAAAEAFQAEAEAAAGIgBAGIADACIAAgCQAAgJAFgGQAFgHAIAAQAHAAAGAHQADAEABAFIACgCIABgBQABgEADgDQAEgFAHAAQAHAAAFAFQACADABADQABgIAFgGQAHgGAIAAQAGAAAEACQAAgKAIgIQAJgIALAAQAMAAAIAIQAIAIAAAKQAAAMgIAIIAFAAQABgHAGgFQAGgGAJgBIAAgDQAAgKAHgHQAGgGAHgBQABgHAFgFQAGgFAIAAQAIAAAFAFQAGAGAAAIIAAABIADAAIACAAQABgDADgCQAEgEAGAAIAGABIAFgEIADgCQgCgEAAgGQAAgIAFgFQAGgGAIAAQAIAAAFAFQABgEADgEQAFgHAGAAQAHAAAFAHQAEAHAAAKQAAAJgEAHQgFAHgHAAQgGAAgFgHIgBgBIgBACQAHAFAAAGQAAAHgIAEQgHAEgKAAQgIAAgHgCIgCADQgFAEgGAAIgBAAQAAAEgEAEQgFAFgGAAQgHAAgFgFIgBgBQgBAHgGAFQgHAHgKAAIgCAAIAAACQAAAJgHAGQgGAHgKAAIgGADQgMAFgQAAQgRAAgMgFQgLgFAAgGIgDABQgBAHgIAFQgIAGgNAAQgMAAgJgGQgEgCgCgDIgDgDIgDgEIgDAFQgGAHgHAAIgFgBQAAAFgEAEQgEAEgGAAQgFAAgEgEQgEgEAAgGIgDgCIgCgDQgBAHgFAGQgGAGgJAAQgHAAgGgGQgGgGAAgJIAAgBIgCADQgHAIgKAAQgKAAgHgIQgEgEgBgEIgEAEQgFAFgIAAIgGgBQgBAIgFAGQgHAHgKAAQgKAAgGgHgACaAiIABAAIABgBIgBgBIgBACgAktgBQgDgDAAgEIAAgDQgFACgGAAQgIAAgGgEIgIAAQgOAAgKgIQgJgJAAgNQAAgMAJgJQAKgJAOAAQAOAAAKAJIAGAIQAFACAFAEIADAEIAAAAQADgDAEAAQAFAAACADQADACAAAFQAAAEgDADQgCADgFAAIgDgBQgBAGgEAFIABAAQAFAAADADQADADAAAFQAAAEgDADQgDACgFAAQgEAAgDgCg");
	this.shape.setTransform(37.1278,82.5261,0.8883,0.8883);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFBD31").s().p("Ai2B6Qh+ggglgdQAAgWAJgZQASgwAtgPIAagJIAngFIAFA8IAjAEQAVgUAEgTIAAgFQAoAGADA1IACAAQAjgCAOgkQABgEAFgCIAAAiIAZAAIAYAjIBLgjIAAhtIAPgKIAFgjIAFAyIBaAPIAeBBIAjgPIAMAJIAYAOQAMAIAGAGQALANAMAWIAIATIgEADIgMAKQgVAPgaANQhUAqiAAHIgrABQhpAAhpgbg");
	this.shape_1.setTransform(37.5275,73.4921,0.8883,0.8883);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC5C").s().p("AgYBXIgZAAIAAgjQgFACgCAEQgNAlgjACIgDAAQgDg2gngGIgBAFQgEATgUAVIgjgFIgFg8IgnAFIAigMIAXgGQAIgBAGgFQAEgDAHgIQAGgHAEgEQAHgFAIgCQAHgBAKgMIARgYQALgQAJgIQANgLAOAAQAMAAATgGIAggKQATgEARAEQAWAEAXARQAVAPAaAPIAnAWQATAMAMAKQAOANAJARQALAXAYASIgiAPIgehAIhagPIgFgyIgFAjIgPAKIAABtIhLAjg");
	this.shape_2.setTransform(38.1049,66.3089,0.8883,0.8883);

	this.instance = new lib.palmsm();
	this.instance.setTransform(40.95,38.3,2.6009,2.6009,0,0,180,8.1,12.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#663300").s().p("Ag5DzIAAgDQgIhSABhNQACiNAhh+QAMgsAOgqIALAOIgMAvQgpCgAaB4QASBRAuBBIAUAZIgUAOQghATgXAAQgeAAgQgeg");
	this.shape_3.setTransform(40.7759,49.362,0.8883,0.8883);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_2
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F0EBFF").s().p("Ah2BDQgHgHAAgKIAAgFIgEAAIgEAGQgJAIgMAAQgLAAgJgIQgEgFgCgFIgCACQgIAGgKAAQgLAAgHgGQgIgHAAgIQAAgJAIgGIADgCQAGgEAIgBIgDgFIgCABQgGAFgJAAQgGAAgEgCIAAABIAAAEQAAAMgIAJQgJAIgMAAQgLAAgJgIQgIgJAAgMQAAgLAIgIQAJgIALAAQALAAAIAGQABgEAEgDQAGgEAJAAQAJAAAGAEIADADIACgEQAGgGAIAAQAHAAAGAGQAFAFAAAIQAAAHgFAFQgEAEgGABIACACIAEAEQABgEADgDQAJgIALAAQAKAAAIAGQAAgIAFgEQAGgGAJAAQAIAAAGAGQAGAFAAAIQAAAIgGAGIgDADIABABIACAAQAHAAAFADQABgEAEgDQAFgFAHAAQAIAAAFAFIACACQACgGAFgFQAHgIAKAAQAIAAAHAGQADgDAEAAQAFAAADADQAEADAAAFQAAAFgEADQgCADgEAAIAAACIgBAFIACgBQAGgGAHAAQAGAAAEACIAAgCQAAgGAEgEQAEgFAGAAQAGAAAEAFQAEAEAAAGIgBAGIADACIAAgCQAAgJAFgGQAFgHAIAAQAHAAAGAHQADAEABAFIACgCIABgBQABgEADgDQAEgFAHAAQAHAAAFAFQACADABADQABgIAFgGQAHgGAIAAQAGAAAEACQAAgKAIgIQAJgIALAAQAMAAAIAIQAIAIAAAKQAAAMgIAIIAFAAQABgHAGgFQAGgGAJgBIAAgDQAAgKAHgHQAGgGAHgBQABgHAFgFQAGgFAIAAQAIAAAFAFQAGAGAAAIIAAABIADAAIACAAQABgDADgCQAEgEAGAAIAGABIAFgEIADgCQgCgEAAgGQAAgIAFgFQAGgGAIAAQAIAAAFAFIADgIIABAAQAFgHAGAAQAHAAAFAHQAEAHAAAKQAAAJgEAHQgFAHgHAAQgGAAgFgHIgBgBIgBACQAHAFAAAGQAAAHgIAEQgHAEgKAAQgIAAgHgCIgCADQgFAEgGAAIgBAAQAAAEgEAEQgFAFgGAAQgHAAgFgFIgBgBQgBAHgGAFQgHAHgKAAIgCAAIAAACQAAAJgHAGQgGAHgKAAIgGADQgMAFgQAAQgRAAgMgFQgLgFAAgGIgDABQgBAHgIAFQgIAGgNAAQgMAAgJgGQgEgCgCgDIgDgDIgDgEIgDAFQgGAHgHAAIgFgBQAAAFgEAEQgEAEgGAAQgFAAgEgEQgEgEAAgGIgDgCIgCgDQgBAHgFAGQgGAGgJAAQgHAAgGgGQgGgGAAgJIAAgBIgCADQgHAIgKAAQgKAAgHgIQgEgEgBgEIgEAEQgFAFgIAAIgGgBQgBAIgFAGQgHAHgKAAQgKAAgGgHgACaAiIABAAIABgBIgBgBIgBACgAktgBQgDgDAAgEIAAgDQgFACgGAAQgIAAgGgEIgIAAQgOAAgKgIQgJgJAAgNQAAgMAJgJQAKgJAOAAIABAAQAOAAAJAJIAGAIQAFACAFAEIADAEIAAAAQADgDAEAAQAFAAACADQADACAAAFQAAAEgDADQgCADgFAAIgDgBQgBAGgEAFIABAAQAFAAADADQACADABADIAAACQAAAEgDADQgDACgFAAQgEAAgDgCg");
	this.shape_4.setTransform(37.1278,82.5261,0.8883,0.8883);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFBD31").s().p("AAmCqIABgHQAAgGgEgEQgEgEgGAAQgGAAgEAEQgEAEAAAGIAAADQgEgDgGAAQgHAAgGAGIgCACIABgFIAAgCQAEAAACgDQAEgEAAgEQAAgFgEgEQgDgDgFAAQgEAAgDADQgHgGgIAAQgKAAgHAIQgFAFgCAHIgCgDQgFgFgIAAQgHAAgFAFQgEAEgBAEQgFgDgHAAIgCAAIgBgCIADgCQAGgGAAgJQAAgIgGgGQgGgGgIAAQgJAAgGAGQgFAGAAAHQgIgFgKAAQgLAAgJAIQgDADgBADIgEgEIgCgBQAGgBAEgEQAFgGAAgHQAAgIgFgGQgGgFgHAAQgIAAgGAFIgCAEIgDgCQgGgFgJAAQgJAAgGAFQgEADgBAEQgIgHgLAAQgLAAgJAJIgEgCQAAgDgCgCQgDgDgFAAIgBAAQAEgFABgHIADABQAFAAACgDQADgDAAgEQAAgEgDgDQgCgDgFAAQgEAAgDADIAAAAIgDgEQgFgEgFgCIgGgHQgKgJgNAAIAEgOQASgwAtgPIAbgJIAigMIAXgGQAIgBAGgGQAEgDAHgIQAGgHAEgEQAHgFAIgCQAHgBAKgMIARgYQALgQAJgIQANgLAOAAQAMAAA/gRIAAAAQANgCALADQAWAEAXARQAVAPAaAPIAnAWQATAMAMAKQAOANAJASQALAXAYASIAMAIIAYAOQANAIAGAHQALANALAWIABACIgDAIQgFgFgIAAQgIAAgGAFQgFAGAAAIQAAAFACAFIgDACIgFADIgGgBQgGAAgEAEQgDADgBADIgCAAIgDAAIAAgBQAAgIgGgGQgFgGgIAAQgIAAgGAGQgFAFgBAHQgHABgGAFQgHAIAAAKIAAAEQgJAAgGAGQgGAGgBAHIgFgBQAIgIAAgLQAAgMgIgIQgIgIgMAAQgLAAgJAIQgIAIAAAMQgEgDgGAAQgIAAgHAHQgFAFgBAIQgBgDgCgCQgFgFgHAAQgHAAgEAFQgDADgBADIgBABIgCACQgBgFgDgEQgGgGgHAAQgIAAgFAGQgFAHAAAJIAAACIgDgCgACYCkIABACIgBAAIgBABIABgDgAjqCLIAAgCQAEACAGAAQAJAAAGgEIACgCIADAGQgIAAgGAEIgQgEg");
	this.shape_5.setTransform(37.4054,70.7527,0.8883,0.8883);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["#87B902","#A0DC03"],[0,1],5.2,2.3,10.4,9.4).s().p("AAAAAIAAAAIAAABIAAgBg");
	this.shape_6.setTransform(41.5692,22.9662,0.8883,0.8883);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#87B902","#A0DC03"],[0,1],2.3,-3.4,12.9,-6.6).s().p("AgNALIAAgCIACgCIAGABIgEAGIgEgDgAAOgNIgLAMIgFABIAQgNg");
	this.shape_7.setTransform(42.9017,22.7663,0.8883,0.8883);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#87B902","#A0DC03"],[0,1],0.5,-1.9,12.6,1.2).s().p("AAAAAIAAAAIAAABIAAgBg");
	this.shape_8.setTransform(41.2028,21.6005,0.8883,0.8883);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#87B902").s().p("AAGAWIgLgOIgEgFQhEAphDBRIgBAAQgCgLADgLQAJghAageQAWgYAZgMQgzAPg7ArIgBABQADgKAGgKQAQgcAhgSQgdAFgdALQAEgNASgOQAagVApgDQAQgCAQACQhJgZhvALQAJgHANgHQAkgVA1AAQAsAAAgAPQgdgfgzgNQAOgHATAAIADAAIAIAAIgIgFQgagRgfgPQATgJAZADQApAGAjAfQAVATALAWQgYhEg1g0QAQgCATALQAdARASAjQAHAMAFAMIAAABIAEANIAAACIABAGIAAACIABAIQAMgTAUgQQAfgZAigDQAUgDAPAHQg7AZgtArIAOgJQAogYAggHIA8gPQgyAVgqAaIAUAAQAxAAAgAYQAUAOAJASQgzgQgyAAQAZAHATASQATAQAGASQhLgfhQADIgDAAQAgADAfATQAnAZARAmQAKAWgDAUQgKgNgMgKQAKAVAFAVQAEAbgHARQgrhThGg7QAMAVAIAWQASAqADAgIAHA/Qgdhug/hNgAAHgHIAFAEIAEgGIgGgBIgDADgAAEgFIABgBIgCAAgAAAgOIADADIABACIAAABIABAAIAAAAIAAgBIABgCIACgFIgIACgAATgSIAGgBIALgMIgRANgAACgeIgCADIAAADIADgHg");
	this.shape_9.setTransform(39.5262,32.6402,0.8883,0.8883);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.island, new cjs.Rectangle(4.2,14.1,65.89999999999999,75), null);


(lib.floor = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.wooden_texture();
	this.instance.setTransform(603.85,201.4,1,1,0,0,180,333.4,14.2);

	this.instance_1 = new lib.wooden_texture();
	this.instance_1.setTransform(358.3,264.5,1,1,0,0,0,333.4,14.2);

	this.instance_2 = new lib.wooden_texture();
	this.instance_2.setTransform(344.2,14.4,1,0.507,0,0,180,333.4,14.2);

	this.instance_3 = new lib.wooden_texture();
	this.instance_3.setTransform(344.2,89.2,1,1,0,0,180,333.4,14.2);

	this.instance_4 = new lib.wooden_texture();
	this.instance_4.setTransform(571.1,147.85,1,1,0,0,0,333.4,14.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6B3218").s().p("AKSAfImFAAIgJAAQgBgBgBAAQgBAAAAAAQgBAAAAgBQAAAAAAAAQAAAAAAAAQAAgBABAAQAAAAABAAQABAAABgBIAJAAIGHAAIAEAAQFGAMJNgBIDNgBIAKAAIABAAIAuAAIBmgBIAAAAIBvAAIAkABIAAAAIAFAAQEEAAAugBIA0gDIBEgCIg/gEQhSgEgsABIgKAAQgFgBAAgBQAAAAAAAAQAAgBAAAAQAAAAABAAQABAAABgBIAJAAQAxgBBZAFQBYAFAtgBIAKABQABAAABAAQAAAAABABQAAAAABAAQAAAAAAABIgDABIgJABIgCAAQhfACgqACIg5ADQhEACoBgBIgBAAIglABIgBAAIgCAAIjNAAQpQAAlJgLgAojAcQg2gFi5gCImlgDInvgCQkdgDi5gFIgIAAQgBgBgBAAQAAAAAAAAQgBAAAAgBQAAAAAAAAIAAgJIADgBIAIgBIDwgIIACAAIEnAAQCEAADDACIAJABQABAAABAAQAAAAABABQAAAAAAAAQAAAAAAAAIgFABIgKABQjBgCiDgBIkhAAQhEAEikAFIAAAGQC2AEERACIHvADIGnADQDCADA4AFIAHABQAAAAAAAAQAAAAAAAAQAAABgBAAQAAAAgBAAIgIABIgLAAgAGuAOIgJAAQgBgBgBAAQgBAAAAAAQgBgBAAAAQAAAAAAgBIAEgBIAJAAIGQAAIAKAAIAEABQAAABAAAAQAAAAgBABQAAAAgBAAQgBAAgBABIgKAAgARWAHIgJgBQgBAAgBAAQgBAAAAgBQgBAAAAAAQAAAAAAAAQAAgBAAAAQAAAAABAAQAAAAABAAQABAAABAAIAJgCQKeAAHDACIAJABQABAAABAAQABAAAAAAQABAAAAABQAAAAAAAAQAAAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBABIgKAAQnCgCqeABgAA9AIIgugDIh2gBIjPADIgJgBQgBAAgBAAQgBAAAAgBQgBAAAAAAQAAAAAAAAQAAgBAAAAQAAAAABAAQAAAAABAAQABAAABAAIAJgCIDMgCIABAAIB9AAQAgABAaAEIAFABIgDABIgJABIgKAAgAv7gBIgEgCIAAgFQAAAAAAAAQAAAAABAAQAAgBABAAQABAAABAAIAJgBIGGgCIGkgDIABAAIAJAAICaAAIBZAAIBZAAIA3AAIABAAICIAAMAuqAADIAKABIAEABIAAACQAAABAAAAQAAAAgBAAQAAABgBAAQgBAAgBAAIgKAAIgeAAIgJAAQgBAAgBAAQgBAAAAgBQgBAAAAAAQAAAAAAgBIABgBMguAgACIkZAAQmZAAkGACIl6ADIAAADIgEACIgKAAIgJAAgEgj9gAUIAAAAIgngBIg7gBIuZACIgJAAQgBgBgBAAQgBAAAAAAQgBAAAAgBQAAAAAAAAIAEgCIAJAAIOYgDIAAAAQAnAAAeACIAhABIAIAAIAKAAIAEACQAAAAAAAAQAAABgBAAQAAAAgBAAQgBAAgBABIgKAAIgLAAgAaRgiIgEAAIn1AAQn5AAnigDIkrAAIgJAAQgBgBgBAAQgBAAAAAAQgBAAAAgBQAAAAAAAAQAAAAAAAAQAAgBABAAQAAAAABAAQABAAABAAIAJgBIErAAIABAAQHiADH4ABIICgBIAKABQABAAABAAQABAAAAAAQABAAAAABQAAAAAAAAIAAABIgEABIgKABIgJgBg");
	this.shape.setTransform(578.3725,-8.8);

	this.instance_5 = new lib.wooden_texture();
	this.instance_5.setTransform(358.3,-73.05,1,0.4372,0,0,0,333.4,14.4);

	this.instance_6 = new lib.wooden_texture();
	this.instance_6.setTransform(344.2,43.85,1,0.6479,0,0,0,333.4,14.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.shape},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9A4F28").s().p("EhJlAYCIAAmYMCTLAAAIAAGYgEhJlAGuIAAnRMCTLAAAIAAHRgEhJlgJgIAAleMCTLAAAIAAFegEhJlgU5IAAjIMCTLAAAIAADIg");
	this.shape_1.setTransform(471,70.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#853E1E").s().p("EhJlAeRIAAoqMCTLAAAIAAIqgEhJlAMrIAAoXMCTLAAAIAAIXgEhJlgFfIAAmpMCTLAAAIAAGpgEhJlgTuIAAkTMCTLAAAIAAETgEhJlgcTIAAh9MCTLAAAIAAB9g");
	this.shape_2.setTransform(471,94.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#522612").s().p("EhJlAeTMAAAg8lMCTLAAAMAAAA8lg");
	this.shape_3.setTransform(471,93.65);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.floor, new cjs.Rectangle(0,-100.2,942,388.7), null);


(lib.flatpri = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol1();
	this.instance.setTransform(142.15,77.2,1,1,29.9992,0,0,34.6,24.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2B05C").s().p("AhFAPIgBheQBIAQBFgLIAABPQgdBLglAAQghAAgphBg");
	this.shape.setTransform(60.3,127.5228);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EDA64E").s().p("AAWALQgJgLgNAAQgMAAgJALQgFAGgCAIQgCgHAAgGQAAgOAJgLQAJgLAMAAQANAAAJALQAJALAAAOQAAAGgCAHQgCgIgFgGg");
	this.shape_1.setTransform(36.625,98.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AALBMQgLgCgHgKIgCgFQgKABgJAAQgfgBgNgWQgGgKgBgLQgBgNAHgOQAMgdAegTQAfgSAdABQAYABANANIAHAJQANAVgMAcQgEAJgGAIIADAEQAHAKgDAMQgDAMgKAGIgZAQQgHAEgIAAIgHgBgAgaAAQgGADgBAGQgCAGAEAFQADAGAGABQAGACAGgEQAFgDABgGQACgGgEgFQgDgFgGgBIgDgBQgFAAgDACgAAVgdQgGAEgBAFQgCAHAEAFQADAFAGABQAGACAGgDQAFgEABgGQACgGgEgFQgDgFgGgCIgEAAQgEAAgDACg");
	this.shape_2.setTransform(35.0813,40.8417);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E3E9FF").s().p("AjTIfQgqgKgqgOIAFhoIAAAAQFvB4EkjDIAZBYQhPA5hUAhQh5AviEAAQhcAAhhgWgAm9HnQgtgIgngNQgVgIgTgJQAEgjAIgrQAXAMAbAJQAnAPAvAHQAbAEAfACIgFATIgLAyIAAAEQgjgBgfgFgAmLFaQgsgOglgTQgggRgcgVIAJglQAKgkAOgkQA+BHB1A3QgLAdgLAlQgagFgXgHgAkeFDIgBAAIAGhzIgKAQQhlhCg9hUQAcgtAlgoQATApAgAsQAZAlAhAlIgCA5IACABQFEBHD6ijIAlBrQi3CBjfAAQhmAAhugbgAjEBbIgngGIgMgCIAGgHQgUgjgPgjQgUgvgKgvIARgNIAEAEQAUAPAOAQQAgAiAIAfIATABQDBAKCfhIQAcgNAagPQgPgcgUgZQgUgagQgNIAPgNIASgRQAcA7AQA6IAGAcIAHARIASAsIAGAOQifBZi7AAQg0AAg3gGgAEhibQgag0gog3IAOgPIAzAZIAKACQAMAAAKgCIADgBQAyA2AgA9QgjAngqAlQgNgtgagwgAGMkwIAnhVQAtAcAiAiIgOAjQgPAjgSAhQgcgpgrgngAFhmYIAfgIQAVAKAUALIhFABQAAgHgDgHgAG3nZIgIgPIgGgIIgygfIAKgdIADgIQAqAIAmAMQA5ATAuAeQgKAigNAqQgwgig9gUg");
	this.shape_3.setTransform(64.5,148.5987);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC0000").s().p("AgkAoQgagBgPgLQgPgLAAgQQAAgPAKgJQAKgJgCAgQgCAhBggvQBggwgeArQgfApghAKQgeAIgXAAIgFAAg");
	this.shape_4.setTransform(72.9412,103.7763);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9966").s().p("AjABXQgOgPAAgVQAAgUAOgPQAOgPAUAAQAUAAAOAPQAOAPAAAUQAAAVgOAPQgOAOgUAAQgUAAgOgOgACWgQQgJgOAAgVQAAgUAJgOQAKgQAOABQANgBAKAQQAKAOAAAUQAAAVgKAOQgKAPgNAAQgOAAgKgPg");
	this.shape_5.setTransform(72.175,96.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D17E22").s().p("AggAOIAKgJQAHgHANgFQALgGALAAQALAAACAFQACAGgHAGQgHAIgUAAQgSgBgJACIgGABQgBAAABAAg");
	this.shape_6.setTransform(77.9795,88.9917);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#01090B").s().p("AgFAiQgMgIgGgQQgHgOACgOQADgPAKgEQAKgEALAIQAMAHAHAQQAGAPgCAOQgDAOgKAFIgHABQgHAAgHgFg");
	this.shape_7.setTransform(79.1906,77.2721);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#651E1A").s().p("AgBAAQgWACgPAGIgBgHQAQgIAWAAQAWAAARAJIACABIgDAFQgRgIgVAAg");
	this.shape_8.setTransform(78.175,70.025);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#5E9CD7").s().p("AjcJdQglgJgmgNIgFhKQArAOApAKQDtA4DNhQQBUgiBPg5IASBOQhFA4hOAiQh2AyiJAAQhqAAh3gfgAnSIjQgtgHgkgNQgQgGgPgHIACg+IACgMQATAJAVAHQAnAOAtAHQAfAFAjACIABgEIgPBJQgkgCgggEgAknGWIAAAAIAEhcIAAAAQFhBVEJi8QAUA8ARA8Qi1B4jQAAQiCAAiMgtgAmqGUQgugHgogOQgagKgYgMQAIgsANgzQAcAVAhARQAlASArAOQAYAHAZAGQgJAdgIAgQgegBgcgFgAn8CdQAUgwAegtQA9BVBlBCIgDAHQgPAZgOAjQh2g2g+hHgAkcDEIgCAAIADg5QgigmgZgkQgfgsgTgqIADgCIAUgWIANgHIAIgGIAKgRIATgQIAIgGQAKAvAUAvQAPAiAUAjIgGAHIAMACIAoAGQD5AgDLhyQAUA0ATA1QiuByjSAAQhcAAhjgWgAjFgJIgTgCQgIgfgfgiQgPgQgTgPIgFgDIgDgDIB8hTIA5gIQBUCGA5iQIAWAAIAdACQAUgBAWAJQAJADALAKQAQANAUAZQAUAZAQAcQgbAPgbANQiLBAikAAIgygBgADlg8IgHgQIgHgcQgQg7gcg7QAZgZAWgZQAoA4AbAzQAZAwANAtIgDACQgkAegmAYIgRgsgAE+kHQAZgJgGgjQgFgagIgaIACgBIA4BDIAKgVQAqAnAcApQgbAtgjApQggg8gyg3gAGumOIADgGIgNAAQgUgLgVgKIAdgLQAjgOgHgdIgCgEQA9AVAwAhQgOArgUAxQgigigtgbgAHQopQgmgNgrgIIgDAIIAZhFIAHAFQAGAEAFABQAFAAAEgCIACgDIAHgEIAKADIBuAqIASALIgLA9IgCAMQgugdg4gTg");
	this.shape_9.setTransform(64.975,149.5361);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#56350D").s().p("AnwG2IBDg4IgBgCIAVgHIAegNQgGgUgNgYIADgBQgJgOAAgRQAAgYARgSQARgRAYAAIAFACIgBgCQgFgEgHgMQgIgNAAgaQAAgcAUgUQAIgIAKgFQhMg7gvhcIApgMQAEgFAdhRQAdhQCjiKQCjiJCWAHIA5ADIiyDLIAAAAIgBABIgdARIABgFIgHAJQghAVgZAXQgnAWgXgJQgZgKgHAJQgGAGgCASQgBAMAPBNIACAHIgBAAIAAAVIAEgEIALAzIgDAHQgLAEgGAQQgsgqgTAOQgYARgGAVQgHAXALAUQALAUAWAGQAVAGAVgIQAFgCADgFIABAIQADA2gNARQgFAFgGACQgGABgIgCIgKgCIAAAGQAAAdgVAVQgVAUgSAAIgKAAQADACAEAPQAEAPgCASQgBARgSASQgQAQgXABIACAFQgTAEgRAJIAAADIADAcIADAOQgGACgHAAIAABSgAGGCvIgCABIgCgJIgFgMIgOgeQgTAGgYAOIgBgEQgOAJgRAAIgMgBQAngjATgkIAGgJQAFAKAAAMIAGgCQADASAJARIADAAIAdgDIAOgDQACAGAAAHIBFAAIANAAIgDAGIgmBUIgKAVgAEakwIgTgYIgIgKIAAAAQgtAjg4gZIAFAgIgsgUIgGA2IgngbQgNAUgTAOIgNgTQCLiRAohCQBUADAMgCIAAAAQAqA/AHBbQAHBegIAyIgCAGQgQg7gwhBg");
	this.shape_10.setTransform(58.575,95.908);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF3399").s().p("AntFAIAZgKQAhgOAZgZQAugrAUhBQADgbAHgaQAFgggCgkQgEiVA/hfQAVgfAagXIAYgTIABgBIAGgDQAqgaAQgGQAigOAkgFQBwgOCFBGQCDBHBtgoQAigMAbgWIANgNIgCAkQgbAVgiAMQhsAniEhGQiEhHhxAPQgkAFghANQgQAHgrAaIgFACIgCACIgXATQgbAXgVAfQg+BfAECVIABAIQAABVgbA+QgUArghAfQgaAZggAOIgBABg");
	this.shape_11.setTransform(43.45,52.8013);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AA4FlQgUgVgZgfIgZAfIgEAEIAAgVIAAAAIAWgcQANg5AzgvQAYgXAhgVIAGgEIAegRIABgBIABAAICyjKIg5gDQiXgHiiCIQijCKgdBQQgeBRgDAFIgpAMQiwAqghiQIgGgDIAEgBIgFgPIAUAKIAGgDQAggPAagZQBUhPgFiUQgEiXA/hfQAUgeAbgYQALgKANgJIABgBIAFgDQArgZAQgHQAhgOAlgFQBwgOCFBHQCEBGBsgoQAggLAagVIAAAAIAUgSIAJANQA8BphhCfIgBAAQgMAChUgDQgnBCiMCQIAOATQAkA0AJAwQAMA/gWApQgXArg1ACIgFAAQgxAAgngogAhCllQgkAFghAOQgRAGgqAaIgGADIgBABIgXATQgbAXgVAfQg/BfAFCVQABAkgEAgQgIAagDAbQgUBBguArQgZAZggAOIgZAKIAjANIABgBQAggOAagZQAhgfAUgrQAbg+AAhVIgBgIQgEiVA/hfQAUgfAbgXIAYgTIABgCIAFgCQArgaAQgHQAhgNAlgFQBwgPCFBHQCDBGBtgnQAhgMAbgVIADgkIgOANQgbAWgiAMQhsAoiEhHQhug6hgAAQgUAAgTACgAhahSQAGAKAMACQAMADAKgGIAagQQAKgGADgMQACgMgGgKIgDgEQAGgIAEgKQALgcgMgVIgHgJQgOgNgXgBQgfgBgeASQgfATgMAdQgGAPABANQAAALAGAKQANAWAfABQAKAAAKgBIACAFgAhph3QgGgBgEgGQgDgFACgGQABgGAFgDQAFgDAHABQAFACAEAFQADAFgBAGQgCAGgFADQgEADgEAAIgDgBgAg5iVQgGgBgEgFQgDgFACgHQABgFAFgEQAFgDAHABQAFACAEAFQADAFgBAGQgCAGgFAEQgDACgEAAIgEgBg");
	this.shape_12.setTransform(43.4333,55.5136);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("rgba(0,0,0,0.498)").s().p("AlfBXQiRgkAAgzQAAgyCRgkIAPgDIgFAoIgOARIgGAMQgFANAfAYQAfAYAtAIQAtAIA7AGQBtAEgigiQgXgYhegqIgGgCIgzgPIAKg4QBtgQCHAAIA9ABIASBUIgIAUIgCAOQAAANAlANQAlANAtgFQAtgHA6gLQBqgfgsgWQgdgPhngLIgHgBIAEABIg5AAIgIgzQBvAJBXAWQCSAkAAAyQAAAziSAkQiRAkjOAAQjNAAiSgkg");
	this.shape_13.setTransform(77.55,277.1);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF3333").s().p("AAVO1Qg6gHgtgHQgtgIgfgYQgfgZAFgNIAGgNIAOgQQAZAOAhAMQAhALAxADQAvABgugaIgDgBIAGACQBdArAXAXQAgAfhYAAIgTAAgAEbONQglgNAAgOIACgOIAIgUQAcAGAkAAQAjABAugMQAvgOg1gLIgEAAIAHABQBnALAdAPQAsAWhqAfQg6AMgtAGQgOACgNAAQgdAAgagJgAgNHDIhrgVIhJgOIAYjJQEPBGDRhZIAYDnIg3AHIhtAOIhKAJIgbhpIgcBtgAlunMQgLgdgHgfIgDgOIgEgcIAAgDQASgJASgEQArgIAwATIAPAJQAMANgMAVIglA7IgLARIgHAGIgOAHIgFACIgKABQgWAAgLgcgAocorQgCgJAAgMIACgKIAohPQALgVASADQAJAAAGAIQAdAlAQAdQAOAYAFAUIgdANIgVAHQgaAIgbAFIgMABQgaAAgHgYgAFZqKIgKgBIgzgaIgcgOQgWgKAEgSQAAgKAHgGQAlgdAegQQAYgOATgGIAOAeIAEAMIADAJQAIAaAFAaQAGAjgZAJIgEABQgIACgJAAIgEAAgAFjshQgJgRgEgSQgDgRABgRQAUglAHgnQAMgGARAKIAaAQIAyAfIAGAHIAIAPIABAEQAIAdgjAOIgeALIgeAIIgOADIgcADg");
	this.shape_14.setTransform(59.8308,188.5381);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F5BA6E").s().p("AhVQuQgxgCghgLQghgMgZgPIAFgoIAnluIBrAVIg2FIIgKA4IAzAQIADABQAuAYgsAAIgDAAgAEDQZQgkgBgcgFIgShVIhDk7IBtgOIAzFOIAHAzIA5gBQA1AKgvAOQgqAMgiAAIgFAAgAoPIgQghgMgMgXQgMgXAAgkQgCgkAbgzIACggQAkANAuAHQgHAkAGAHIA8A+QAFAHgIAJQgIAJgTgGQgSgFgGgIQgBAPgLAoQgJAegWAAQgHAAgHgDgAh/nuIgGgCIgIgCIgCAAIgJgDIgcgJIhTgtIgLgJQAGgCAEgFQAOgRgEg2IAAgHQgEAEgEACQgVAJgWgGQgWgHgKgUQgLgUAGgWQAGgWAYgRQAUgOArArQAGgRAMgEIACgHIgKgzIAagfQAZAfAUAVQApApA0gCQA1gCAWgqQAWgqgMg+QgJgwgjg1QASgNAOgUIAlAbIAGg3IAtAUIgFggQA3AaAtgjIAJAKIATAXQAvBBARA7IABgGQAVA2ANA/IAAAFQABAXgDAWQgHAmgUAmIgIANIgHAKQgSAjgnAkIgXATQhRA6hYAOQgcAFgeAAQgpAAgrgJgAgMqkQgKAJAAAQQAAAQAPALQAOALAaABQAZABAigJQAhgKAfgqQAegrhgAwQhgAwACghQACgagGAAIgEACgAiBrFQgOAPAAAUQAAAVAOAOQAOAPAUAAQATAAAOgPQAOgOAAgVQAAgUgOgPQgOgPgTAAQgUAAgOAPgAkOq0QAFAGACAIQACgGAAgHQAAgPgJgLQgJgKgNAAQgNAAgJAKQgJALAAAPQAAAHACAGQACgIAFgGQAJgKANAAQANAAAJAKgADVssQgJAPAAAUQAAAVAJAOQAKAPANAAQAOAAAKgPQAJgOAAgVQAAgUgJgPQgKgPgOAAQgNAAgKAPgAB1soQgMAFgIAIIgJAJIAGgBQAIgCAUABQATAAAIgIQAHgHgDgGQgCgFgLAAQgKAAgNAGgAB0u7QgKAEgCAPQgDAOAHAPQAHAQAMAIQAMAIAKgEQAKgFADgOQACgOgHgQQgHgQgMgHQgHgFgHAAIgIABgACfvVIAEgFIgDgCQgQgKgXAAQgXAAgQAKIACAHQAOgHAXgBIAEAAQATAAAPAIgAG5s7IgJgCIgHAEIgDACQgEADgEgBIABhrQAEgpAGgYIACgHIABgBQAMgjAVAVQAJAJADAQIADAAIgGgQQgDgJAEgJQAEgIAIgEQAKgDAIAEQAJAEADAJIALAdIACAAIgOgmQgDgJADgJQAEgIAJgEQAJgDAJAEQAIADAEAJIAQCTIABAAQAFgBAEgCIAEgDIAAAAIgCASIgHAgIgBABQgIAkgGAOIgKAWgAj0s2QgPhOABgMQACgRAFgHQAIgIAYAKQAXAJAogXQgzAwgNA4IgXAcIgBgGgAhcvoIgBAFIgGADIAHgIg");
	this.shape_15.setTransform(65.921,169.0769);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatpri, new cjs.Rectangle(-7.7,15.8,192.29999999999998,273.59999999999997), null);


(lib.dragChest = function(mode,startPosition,loop,reversed) {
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
	this.top6 = new lib.top6();
	this.top6.name = "top6";
	this.top6.setTransform(177.55,80.4,1,1,0,0,0,177.2,80.4);

	this.chestBottom = new lib.chestBottom();
	this.chestBottom.name = "chestBottom";
	this.chestBottom.setTransform(105,131.05,1,1,0,0,0,105,70.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.chestBottom},{t:this.top6}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dragChest, new cjs.Rectangle(0,0,211.2,201.8), null);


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


(lib.coins = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.coin();
	this.instance.setTransform(106.4,21.5,1,1,25.2348,0,0,15.1,10.2);

	this.instance_1 = new lib.coin();
	this.instance_1.setTransform(85.45,15.4,1,1,-24.2349,0,0,15.1,10.2);

	this.instance_2 = new lib.coin();
	this.instance_2.setTransform(146.95,34,1,1,61.9486,0,0,15.1,10.2);

	this.instance_3 = new lib.coin();
	this.instance_3.setTransform(105.95,47.9,1,1,-24.2349,0,0,15.1,10.2);

	this.instance_4 = new lib.coin();
	this.instance_4.setTransform(52.9,38,1,1,25.2348,0,0,15.1,10.2);

	this.instance_5 = new lib.coin();
	this.instance_5.setTransform(31.95,33,1,1,61.9486,0,0,15.1,10.2);

	this.instance_6 = new lib.coin();
	this.instance_6.setTransform(98.95,26.5,1,1,61.9486,0,0,15.1,10.2);

	this.instance_7 = new lib.coin();
	this.instance_7.setTransform(50.9,24,1,1,25.2348,0,0,15.1,10.2);

	this.instance_8 = new lib.coin();
	this.instance_8.setTransform(104.4,43,1,1,25.2348,0,0,15.1,10.2);

	this.instance_9 = new lib.coin();
	this.instance_9.setTransform(130.9,38,1,1,25.2348,0,0,15.1,10.2);

	this.instance_10 = new lib.coin();
	this.instance_10.setTransform(69.45,38.4,1,1,-24.2349,0,0,15.1,10.2);

	this.instance_11 = new lib.coin();
	this.instance_11.setTransform(114.9,44,1,1,25.2348,0,0,15.1,10.2);

	this.instance_12 = new lib.coin();
	this.instance_12.setTransform(85.95,44.4,1,1,-24.2349,0,0,15.1,10.2);

	this.instance_13 = new lib.coin();
	this.instance_13.setTransform(67.95,21,1,1,61.9486,0,0,15.1,10.2);

	this.instance_14 = new lib.coin();
	this.instance_14.setTransform(76.4,36,1,1,25.2348,0,0,15.1,10.2);

	this.instance_15 = new lib.coin();
	this.instance_15.setTransform(124.45,33,1,1,61.9486,0,0,15.1,10.2);

	this.instance_16 = new lib.coin();
	this.instance_16.setTransform(77.4,24,1,1,25.2348,0,0,15.1,10.2);

	this.instance_17 = new lib.coin();
	this.instance_17.setTransform(17.95,29.4,1,1,-24.2349,0,0,15.1,10.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.coins, new cjs.Rectangle(0,0,163,63.4), null);


(lib.clouds = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol3();
	this.instance.setTransform(1235.7,6.2,1,1,0,0,0,135.7,6.2);

	this.instance_1 = new lib.Symbol3();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clouds, new cjs.Rectangle(0,0,2201,47.2), null);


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
	this.info.lineWidth = 104;
	this.info.parent = this;
	this.info.setTransform(21.45,2);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// Layer_1
	this.instance = new lib.timerclock();
	this.instance.setTransform(1.15,1.35,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(1.1,0,125.9,20.8), null);


(lib.Character = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {waiting:0,run:28,win:41,hearts:59,lose:69,loseloop:81};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_23 = function() {
		this.gotoAndPlay(0);
	}
	this.frame_40 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_68 = function() {
		this.gotoAndPlay("hearts");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("loseloop");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(17).call(this.frame_40).wait(28).call(this.frame_68).wait(25).call(this.frame_93).wait(1));

	// Layer_13
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-223.4,-208);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(94));

	// head
	this.head = new lib.ppirate235();
	this.head.name = "head";
	this.head.setTransform(-71.5,-181.45,0.7,0.7,0,0,0,129.4,179.3);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:129.5,regY:179.6,rotation:-4.6563,x:-71.45,y:-181.25},4).to({regX:129.4,regY:179.3,rotation:0,x:-71.5,y:-181.45},6).to({rotation:8.9502,y:-181.4},6).to({rotation:0,y:-181.45},7).to({y:-201.45},5).to({y:-181.45},6).to({y:-201.45},7).to({y:-181.45},6).to({y:-201.45},7).wait(1).to({x:-55.4,y:-189.05},4).to({regY:179.5,rotation:-21.7434,y:-224.6},4).to({regY:179.3,rotation:0,y:-189.05},5).to({x:-71.5,y:-184.65},1).to({rotation:31.9907,x:-28.9,y:-160.75},6).to({regX:129.5,regY:179.2,rotation:74.7007,x:-33.65,y:-155.9},6).to({regX:129.6,rotation:77.6874,x:-33.6,y:-155.85},6).to({regX:129.5,rotation:74.7007,x:-33.65,y:-155.9},6).wait(1));

	// neck
	this.neck = new lib.ppirate13();
	this.neck.name = "neck";
	this.neck.setTransform(-70.15,-169.4,1,1,0,0,0,10,12.5);

	this.timeline.addTween(cjs.Tween.get(this.neck).wait(23).to({y:-189.4},5).to({y:-169.4},6).to({y:-189.4},7).to({y:-169.4},6).to({y:-189.4},7).wait(1).to({x:-54.05,y:-177},4).to({y:-212.65},4).to({y:-177},5).to({x:-70.15,y:-172.6},1).to({regX:10.1,rotation:31.991,x:-34,y:-149.85},6).to({regX:10.2,rotation:43.9688,x:-33.15,y:-148.95},6).wait(13));

	// body
	this.body = new lib.ppirate234();
	this.body.name = "body";
	this.body.setTransform(-62.95,-128.1,1,1,0,0,0,35.4,42.5);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(23).to({y:-148.1},5).to({y:-128.1},6).to({y:-148.1},7).to({y:-128.1},6).to({y:-148.1},7).wait(1).to({x:-46.85,y:-135.7},4).to({y:-171.35},4).to({y:-135.7},5).to({x:-62.95,y:-131.3},1).to({regY:42.6,rotation:31.991,x:-49.9,y:-110.95},6).wait(19));

	// handRight
	this.handRight = new lib.ppirate10();
	this.handRight.name = "handRight";
	this.handRight.setTransform(-94.25,-153.75,1,1,0,0,0,31.9,6.9);

	this.timeline.addTween(cjs.Tween.get(this.handRight).wait(23).to({regY:7,rotation:15.0393,y:-173.65},5).to({regY:6.9,rotation:0,y:-153.75},6).to({regY:7,rotation:15.0393,y:-173.65},7).to({regY:6.9,rotation:0,y:-153.75},6).to({regY:7,rotation:15.0393,y:-173.65},7).wait(1).to({regY:6.9,rotation:0,x:-78.15,y:-161.35},4).to({rotation:87.4402,x:-69.15,y:-190.6},4).to({rotation:0,x:-78.15,y:-161.35},5).to({regY:7,rotation:15.0393,x:-94.25,y:-156.85},1).to({regY:6.9,rotation:31.991,x:-62.8,y:-149.35},6).to({rotation:22.2747,x:-60.4,y:-147.75},6).wait(13));

	// handLeft
	this.handLeft = new lib.ppirate9();
	this.handLeft.name = "handLeft";
	this.handLeft.setTransform(-53.15,-158.95,1,1,0,0,0,5.2,112.5);

	this.timeline.addTween(cjs.Tween.get(this.handLeft).to({rotation:55.2097,x:-53.25,y:-158.9},10).to({rotation:0,x:-53.15,y:-158.95},13).to({rotation:78.9651,x:-53.2,y:-178.9},5).to({rotation:0,x:-53.15,y:-158.95},6).to({rotation:78.9651,x:-53.2,y:-178.9},7).to({rotation:0,x:-53.15,y:-158.95},6).to({rotation:78.9651,x:-53.2,y:-178.9},7).wait(1).to({rotation:0,x:-37.05,y:-166.55},4).to({y:-202.2},4).to({y:-166.55},5).to({rotation:78.9651,x:-53.2,y:-162.1},1).to({rotation:31.991,x:-25.2,y:-132.05},6).to({rotation:115.2094,x:-29.2,y:-135.2},6).to({rotation:117.6802,x:-29.15},6).to({rotation:115.2094,x:-29.2},6).wait(1));

	// legRight
	this.legRight = new lib.ppirate12();
	this.legRight.name = "legRight";
	this.legRight.setTransform(-74.85,-79.15,1,1,10.953,0,0,18.6,18.2);

	this.timeline.addTween(cjs.Tween.get(this.legRight).wait(23).to({rotation:26.1502,y:-99.1},5).to({rotation:10.953,y:-79.15},6).to({rotation:26.1502,y:-99.1},7).to({rotation:10.953,y:-79.15},6).to({rotation:26.1502,y:-99.1},7).wait(1).to({rotation:10.953,x:-58.75,y:-86.75},4).to({rotation:1.7585,x:-58.7,y:-122.4},4).to({rotation:10.953,x:-58.75,y:-86.75},5).to({regX:18.7,regY:18.3,rotation:12.1892,x:-74.8,y:-82.2},1).to({regX:18.6,regY:18.2,rotation:10.953,x:-74.85,y:-79.15},6).wait(19));

	// legLeft
	this.legLeft = new lib.ppirate12();
	this.legLeft.name = "legLeft";
	this.legLeft.setTransform(-54.85,-79.25,1,1,-7.2222,0,0,18.6,18.2);

	this.timeline.addTween(cjs.Tween.get(this.legLeft).wait(23).to({rotation:-27.2086,y:-99.2},5).to({rotation:-7.2222,y:-79.25},6).to({rotation:-27.2086,y:-99.2},7).to({rotation:-7.2222,y:-79.25},6).to({rotation:-27.2086,y:-99.2},7).wait(1).to({rotation:-7.2222,x:-38.75,y:-86.85},4).to({rotation:1.5109,x:-38.8,y:-122.45},4).to({rotation:-7.2222,x:-38.75,y:-86.85},5).to({regY:18.3,rotation:-2.7192,x:-54.8,y:-82.3},1).to({regY:18.2,rotation:-7.2222,x:-54.85,y:-79.25},6).wait(19));

	// shadow
	this.shadowPirate = new lib.ppirate14();
	this.shadowPirate.name = "shadowPirate";
	this.shadowPirate.setTransform(-55.7,-5.75,1,1,0,0,0,49.7,12.3);

	this.timeline.addTween(cjs.Tween.get(this.shadowPirate).wait(23).to({scaleX:0.8,scaleY:0.8},5).to({scaleX:1,scaleY:1},6).to({scaleX:0.8,scaleY:0.8},7).to({scaleX:1,scaleY:1},6).to({scaleX:0.8,scaleY:0.8},7).wait(1).to({scaleX:1,scaleY:1,x:-39.6,y:-13.35},4).wait(9).to({scaleX:0.8,scaleY:0.8,x:-55.7,y:-5.75},1).wait(25));

	// coins
	this.coins = new lib.coins();
	this.coins.name = "coins";
	this.coins.setTransform(132.35,-122.9,1.1318,1.1318,0,0,0,81.5,31.8);
	this.coins._off = true;

	this.timeline.addTween(cjs.Tween.get(this.coins).wait(55).to({_off:false},0).to({_off:true},14).wait(25));

	// lid
	this.top1 = new lib.top1();
	this.top1.name = "top1";
	this.top1.setTransform(210.9,-181.95,1.1312,1.1312,0,0,0,103.1,65.6);
	this.top1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.top1).wait(59).to({_off:false},0).to({_off:true},10).wait(25));

	// Layer_8
	this.top4 = new lib.top4();
	this.top4.name = "top4";
	this.top4.setTransform(152.6,-170,1.0574,1.0574,0,0,0,101.1,57.4);
	this.top4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.top4).wait(55).to({_off:false},0).to({_off:true},4).wait(35));

	// bottom
	this.chestBottom = new lib.chestBottom();
	this.chestBottom.name = "chestBottom";
	this.chestBottom.setTransform(131.85,-60.65,1.1593,1.1593,0,0,0,105,70.8);
	this.chestBottom._off = true;

	this.timeline.addTween(cjs.Tween.get(this.chestBottom).wait(55).to({_off:false},0).to({_off:true},14).wait(25));

	// Layer_10
	this.instance = new lib.dragChest();
	this.instance.setTransform(1214.2,4,1.1593,1.1593,0,0,0,132.7,188.9);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({x:163.95,y:6.45},13).to({_off:true},1).wait(39));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-223.6,-347.2,1528.8,368.59999999999997);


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


(lib.banisters = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#C48247").s().p("EhJlAAoIAAhPMCTLAAAIAABPg");
	this.shape.setTransform(471,4);

	this.instance = new lib.element_one();
	this.instance.setTransform(776.7,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_1 = new lib.element_one();
	this.instance_1.setTransform(732.6,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_2 = new lib.element_one();
	this.instance_2.setTransform(915.45,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_3 = new lib.element_one();
	this.instance_3.setTransform(868.95,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_4 = new lib.element_one();
	this.instance_4.setTransform(822.45,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_5 = new lib.element_one();
	this.instance_5.setTransform(684.45,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_6 = new lib.element_one();
	this.instance_6.setTransform(640.35,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_7 = new lib.element_one();
	this.instance_7.setTransform(596.25,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_8 = new lib.element_one();
	this.instance_8.setTransform(552.15,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_9 = new lib.element_one();
	this.instance_9.setTransform(508.05,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_10 = new lib.element_one();
	this.instance_10.setTransform(463.95,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_11 = new lib.element_one();
	this.instance_11.setTransform(419.85,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_12 = new lib.element_one();
	this.instance_12.setTransform(375.75,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_13 = new lib.element_one();
	this.instance_13.setTransform(331.65,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_14 = new lib.element_one();
	this.instance_14.setTransform(287.55,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_15 = new lib.element_one();
	this.instance_15.setTransform(243.45,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_16 = new lib.element_one();
	this.instance_16.setTransform(199.35,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_17 = new lib.element_one();
	this.instance_17.setTransform(155.25,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_18 = new lib.element_one();
	this.instance_18.setTransform(111.15,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_19 = new lib.element_one();
	this.instance_19.setTransform(67.05,39,0.8,0.8,0,0,0,11.8,45.1);

	this.instance_20 = new lib.element_one();
	this.instance_20.setTransform(22.95,39,0.8,0.8,0,0,0,11.8,45.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.banisters, new cjs.Rectangle(0,0,942,65.8), null);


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

	// Layer_3
	this.banisters = new lib.banisters();
	this.banisters.name = "banisters";
	this.banisters.setTransform(357.4,133.65,1,1,0,0,0,357.4,39);

	this.timeline.addTween(cjs.Tween.get(this.banisters).wait(1));

	// Layer_2
	this.floor = new lib.floor();
	this.floor.name = "floor";
	this.floor.setTransform(357.4,341.55,1,1,0,0,0,357.4,84.5);

	this.timeline.addTween(cjs.Tween.get(this.floor).wait(1));

	// Layer_1
	this.island = new lib.island();
	this.island.name = "island";
	this.island.setTransform(720.55,44.8,1,1,0,0,0,37.1,46.9);

	this.timeline.addTween(cjs.Tween.get(this.island).wait(1));

	// sea
	this.sea = new lib.sea();
	this.sea.name = "sea";
	this.sea.setTransform(355.9,117.15,1,1,0,0,0,355.9,59.6);

	this.timeline.addTween(cjs.Tween.get(this.sea).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,12,942,533.6), null);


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
	this.instance.setTransform(1410,86.7,1,1,0,0,0,471,86.7);

	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,12,1881,533.6), null);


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

	// Layer_6
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape.setTransform(475.85,71.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_1.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.instance = new lib.flatpri();
	this.instance.setTransform(101.85,374.15,1,1,0,0,0,90.2,144.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_8
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_2.setTransform(474.725,146.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_9
	this.hills = new lib.sky();
	this.hills.name = "hills";
	this.hills.setTransform(0,28.05,1,1,0,0,0,0,33.9);

	this.clouds = new lib.clouds();
	this.clouds.name = "clouds";
	this.clouds.setTransform(-199,-0.5);

	this.sun = new lib.sun();
	this.sun.name = "sun";
	this.sun.setTransform(928.65,20,1,1,0,0,0,43.9,47.4);

	this.sky = new lib.forNew13();
	this.sky.name = "sky";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sky},{t:this.sun},{t:this.clouds},{t:this.hills}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-199,-34.9,2201,574.6), null);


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
	this.clock.setTransform(-47.5,115.55,1,1,0,0,0,17.7,19.8);

	this.timeline.addTween(cjs.Tween.get(this.clock).wait(1));

	// Layer_5
	this.mls = new cjs.Text("000 ", "20px 'Arial'");
	this.mls.name = "mls";
	this.mls.textAlign = "right";
	this.mls.lineHeight = 23;
	this.mls.lineWidth = 42;
	this.mls.parent = this;
	this.mls.setTransform(211.95,93.05);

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
	this.info.setTransform(-70.85,24);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// text
	this.tClear = new cjs.Text("Clear", "22px 'Arial'");
	this.tClear.name = "tClear";
	this.tClear.textAlign = "center";
	this.tClear.lineHeight = 25;
	this.tClear.lineWidth = 85;
	this.tClear.parent = this;
	this.tClear.setTransform(-140.5,76);

	this.tStart = new cjs.Text("Start", "22px 'Arial'");
	this.tStart.name = "tStart";
	this.tStart.textAlign = "center";
	this.tStart.lineHeight = 25;
	this.tStart.lineWidth = 88;
	this.tStart.parent = this;
	this.tStart.setTransform(-140,35.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tStart},{t:this.tClear}]}).wait(1));

	// nostoppingnow
	this.alarmWarning_mc = new lib.timerclockbgNoStop();
	this.alarmWarning_mc.name = "alarmWarning_mc";
	this.alarmWarning_mc.setTransform(-140.45,39.5,1,1,0,0,0,50.9,13);
	this.alarmWarning_mc.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.alarmWarning_mc).wait(1));

	// Layer_2
	this.bClear = new lib.os_Symbol1();
	this.bClear.name = "bClear";
	this.bClear.setTransform(-140.5,88.5,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bClear, 0, 1, 2, false, new lib.os_Symbol1(), 3);

	this.bStart = new lib.os_Symbol1();
	this.bStart.name = "bStart";
	this.bStart.setTransform(-139.5,49.55,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bStart, 0, 1, 2, false, new lib.os_Symbol1(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bStart},{t:this.bClear}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_ingametimer1, new cjs.Rectangle(-245.1,17.2,493.1,100.2), null);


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

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-199,-34.9,2201,574.6), null);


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

	// sky
	this.instance = new lib.os_Symbol6();
	this.instance.setTransform(-134.25,26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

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

	// ball
	this.ball = new lib.rato1();
	this.ball.name = "ball";
	this.ball.setTransform(552.85,347.05);

	this.timeline.addTween(cjs.Tween.get(this.ball).wait(1));

	// cats
	this.character = new lib.Character();
	this.character.name = "character";
	this.character.setTransform(-244.9,120,1,1,0,0,0,-68.2,-90.2);

	this.timeline.addTween(cjs.Tween.get(this.character).wait(1));

	// lines
	this.winLine = new lib.os_startLine_item();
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
	this.hills.setTransform(0,28.05,1,1,0,0,0,0,33.9);

	this.timeline.addTween(cjs.Tween.get(this.hills).wait(1));

	// clouds
	this.clouds = new lib.clouds();
	this.clouds.name = "clouds";
	this.clouds.setTransform(-199,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.clouds).wait(1));

	// sun
	this.sun = new lib.sun();
	this.sun.name = "sun";
	this.sun.setTransform(928.65,20,1,1,0,0,0,43.9,47.4);

	this.timeline.addTween(cjs.Tween.get(this.sun).wait(1));

	// sky
	this.sky = new lib.forNew13();
	this.sky.name = "sky";

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(70.7,166.3,2160.7000000000003,373.40000000000003);
// library properties:
lib.properties = {
	id: '3F0F5A6E7BB8CD49B475CD896D2CF440',
	width: 942,
	height: 530,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"../sounds/clapping.mp3", id:"clapping"},
		{src:"../sounds/emoiji.mp3", id:"emoiji"},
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