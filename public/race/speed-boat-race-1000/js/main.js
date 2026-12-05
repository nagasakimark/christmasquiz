function Main(fromURL)
{
	var isAppAlarmClock;
	var timeMls;
	var coreData=[];
	var coreTimer;
	var waitTimer;
	var clock;
	var timerMenu;
	var sound;
	var userLogo;
	var cacheQuality=parseFloat(fromURL.c);
	var characters=[];
	var animationCharacters=[];
	var realWindow=Helper.getRealWindow();
	var originalTitle=realWindow.title;
	var listWinners;
	var cache;
	var settings;
	var showNumbers;
	var showNames;
	var prevState={charNum:null,showNumbers:null,showNames:null};
	var fpsTimeout;
	var language;

	function bubbleMaker(character,prop)
	{

		var textWidth;
		var bubleBound;

		cache.uncache(character.no);
		cache.uncache(character.boat.no);



		character.no.visible = (showNames || showNumbers);

		if(character.no.txt.text !== '1y')
		{
			character.no.left.x = 2;
			character.no.center.scaleX	= 1;
			character.no.center.x 		= 18;
			character.no.txt.text =	'1y';
			character.no.txt.x =	40;

			character.no.txt.text =	prop.name;
			character.no.txt.textAlign = "right";

		}
		else
		{
			character.no.txt.text =	prop.name;
			character.no.txt.textAlign = "right";
		}

		character.no.txt.lineWidth=null;

		var bds = character.no.txt.getBounds();

		var centerWidth 			= 14; 	// Width of MC
		var leftWidth 				= 17; // Width of MC
		var fixedPoint 				= 35; // The point where the bubble is fixed from
		var rightEdgeOfBubble 		= 81; 	// Right edge of the bubble
		var pushText 				= 30;	// Just a nice distance
		var leftEdge				= Math.floor(((rightEdgeOfBubble - leftWidth) - bds.width));
		var pixelSnapFix			= 2 + (character.scaleX * 2);



		if(leftEdge > 0)
		{
			character.no.txt.textAlign = "center";
		}
		else
		{
			character.no.txt.x     	   += pushText;
			character.no.left.x 		= leftEdge;

			var scaleX 					= (leftEdge + leftWidth)-pixelSnapFix;
			var scaleWidth				= (fixedPoint -scaleX) / centerWidth;

			character.no.center.scaleX	= scaleWidth;
			character.no.center.x 		= scaleX;

		}

		bubleBound=character.no.nominalBounds;
		textWidth=character.no.txt.getMeasuredWidth();

		var boatBounds=character.boat.nominalBounds;

		character.boat.no.myNum.text = prop.number.toString();
		character.boat.setBounds(0,-boatBounds.height/3,boatBounds.width*1.2,boatBounds.height*1.2+boatBounds.height/3);


		character.no.setBounds(
			-textWidth,
			0,
			bubleBound.width+textWidth,
			bubleBound.height);



		var cacheQ= (isMobile.apple.device)?cacheQuality/1.2:cacheQuality;
		cache.simple(character.no,cacheQ*character.scaleX);

		//cache.simple(character.boat.no,cacheQ*character.scaleX);

	}



	// Change per game as needed
	var characterOriginalBounds={x:0,y:0,width:410,bubbleHeight:180,normalHeight:180};
	var charMaxWidth=42;
	var charactersNumber = {max:1000,min:2, nonPremium:6,default:4};
	var charactersNum = charactersNumber.default;
	var timerMusic				= "music";
	var timersfx				= "clap";
	var trackSpeed 				=  Math.getRandomArbitrary(1000,2000); // Speed of the background - which gives the impression of the speed of the race
	var scaleFactor={min:0.3,max:0.7};

	var characterFrames={
		waitStart:0,
		waitStop:41,
		raceStart:42,
		raceStop:73
	};



	var offScreenPos		= 400; // The distance to move items offscreen - constant to keep the items moving with floor
	var stageDim			= {width:942,height:530};
	var endLineStartPos		= 1000; // Just to get it out the way!
	var trackWidth 			= (exportRoot.hills.nominalBounds.width/2);
	var startLineSpeed 		= (trackSpeed / trackWidth) * (exportRoot.trackStart.x + offScreenPos);


	var knobHorizontalMax	= 650;  // Width of drag bar
	var nonPremiumDragMax	= 300; // Width of drag bar for non-premium users

	var fromServer		= {};

	var finishPrepareTime = (trackSpeed / trackWidth) * (endLineStartPos + offScreenPos);
	var trackStart={x:exportRoot.trackStart.x,y:exportRoot.trackStart.y,startX: exportRoot.trackStart.x};



	function resetGame(e)
	{
		createjs.Sound.stop();
		createjs.Tween.removeAllTweens();

		if (e!=="keepRemoveWinner")timerMenu.resetRemoveWinner();
		timerMenu.hideNextRace();

		if (coreTimer && isAppAlarmClock) timeMls=coreTimer.duration-coreTimer.position;
		if (isAppAlarmClock) setTimers();

		hullArr.length=0;
		hullColorArr0.length=0;
		hullColorArr1.length=0;
		topArr.length=0;
		topColorArr.length=0;
		railsArr.length=0;
		windowArr.length=0;
		decalArr.length=0;
		engineArr.length=0;
		humanHeadArr.length=0;
		humanBodyArr.length=0;


		exportRoot.timer.tStart.text=language.translate("Start");
		exportRoot.hills.x=0;

		timerMenu.showShuffle();
		timerMenu.update(timeMls);

		realWindow.title = originalTitle;
		createjs.Ticker.paused=false;
		listWinners.hideWinOrder();


		exportRoot.trackStart.x=trackStart.x;
		exportRoot.trackStart.y=trackStart.y;
		exportRoot.winLine.x = endLineStartPos;

	}



	function resumeGame()
	{
		sound.playMusic();
		createjs.Ticker.paused=false;
		for (var i=0;i<characters.length;i++) characters[i].instance.play();

	}

	function pauseGame()
	{
		createjs.Sound.stop();
		createjs.Ticker.paused=true;

		for (var i=0;i<characters.length;i++) characters[i].instance.stop();
	}

	function runGame()
	{
		if(!fpsTimeout) fpsTimeout=setTimeout(fpsCheck,5000);

		userLogo.small();

		sound.playCustomSfx("airhorn0",0,0.2);
		sound.playCustomSfx("cheer0",0,0.2);


		sound.playMusic();


		reallyStart();
		function reallyStart()
		{
			var hillsBound=exportRoot.hills.nominalBounds;
			createjs.Tween.get(exportRoot.hills,{override:true,loop:true}).to({x:-hillsBound.width/2},trackSpeed);
			createjs.Tween.get(exportRoot.trackStart).to({x:-offScreenPos}, startLineSpeed);


			 for (var i=0;i<characters.length;i++) characterAnim(i);
			 if (!isAppAlarmClock) setTimers();

		}
	}

	function setTimers()
	{
		if (coreTimer)
		{
			coreTimer.removeAllEventListeners();
			createjs.Tween.removeTweens(coreTimer.target);
		}


		coreTimer=createjs.Tween.get({},{ignoreGlobalPause:isAppAlarmClock}).wait(timeMls).call(showWinner);
		coreTimer.addEventListener("change",gameProcess);

		finishPrepareTime=(timeMls - finishPrepareTime<0)?timeMls-100:20000;


		if (waitTimer)
		{
			waitTimer.removeAllEventListeners();
			createjs.Tween.removeTweens(waitTimer.target);
		}
		waitTimer=createjs.Tween.get({}).wait((timeMls - finishPrepareTime)).call(prepareWinner);
	}


	function checkOut()
	{
		var onScreenPosCounter=0;
		for (var i=0;i<characters.length;i++)
		{

			if (characters[i].targetX>0) onScreenPosCounter++;
		}
		return onScreenPosCounter;
	}

	function reArange(characterData)
	{
		var inRace = animationCharacters.map(function(e) {return e.number;});
		var notInRace = coreData.filter(function(e) {return inRace.indexOf(e.number) === -1;});
		notInRace=notInRace.shuffle();
		characterData.name=notInRace[0].name;
		characterData.number=notInRace[0].number;
		bubbleMaker(characterData.instance, notInRace[0]);

	}



	function characterAnim(characterIndex)
	{

		var character=animationCharacters[characterIndex].instance;

		var characterScale=character.scaleX;
		var postDelay=10;
		var preDelay=0;
		var realFps=createjs.Ticker.getMeasuredFPS();


		var randomX;
		var slowFlag=(realFps<24 && realFps>2 && charactersNum>20);

		var maxCharactersForAnimation=50;

		if (slowFlag && checkOut()>maxCharactersForAnimation)
		{
			randomX=-Math.getRandomArbitrary(characterOriginalBounds.width*characterScale*2,stageDim.width/2);
		}
		else if (slowFlag  && checkOut()<=maxCharactersForAnimation)
		{
			randomX	= Math.getRandomArbitrary(characterOriginalBounds.width*characterScale,stageDim.width-stageDim.width/4);
		}
		else if (characters.length>maxCharactersForAnimation)
		{
			var delta=Helper.convertRange((charactersNum>100)?100:charactersNum,{min:0,max:0.5},{min:4,max:100});
			randomX	= Math.getRandomArbitrary(-stageDim.width*delta,stageDim.width-stageDim.width/4);
		}
		else if (characters.length<=maxCharactersForAnimation)
		{
			randomX	= Math.getRandomArbitrary(characterOriginalBounds.width*characterScale,stageDim.width-stageDim.width/4);
		}


		preDelay=(timeMls < 10000)?0: Math.getRandomArbitrary(5.30);
		var characterSpeed	= Math.getRandomArbitrary(400,1000);

		if (randomX<0)
		{
			postDelay=Math.getRandomArbitrary(100,300);
			if (animationCharacters[characterIndex].firstRun)
			{
				preDelay=(timeMls < 10000)?0: Math.getRandomArbitrary(0,50);
				characterSpeed=Math.getRandomArbitrary(100,300);
			}
		}

		if (animationCharacters[characterIndex].firstRun)
		{
			preDelay=0;
			createjs.Tween.get({},{useTicks:true}).wait(preDelay).call(function ()
			{
				var startFrame = Math.getRandomArbitrary(characterFrames.raceStart,characterFrames.raceStop);
				character.gotoAndPlay(startFrame);
			});
			if (randomX>0 && characters.length>20)
			{
				randomX	= Math.getRandomArbitrary(stageDim.width/4,stageDim.width/2+stageDim.width/4);
				characterSpeed=Math.getRandomArbitrary(100,200);
			}
			animationCharacters[characterIndex].firstRun=false;


		}

		animationCharacters[characterIndex].targetX=randomX;


		createjs.Tween.removeTweens(character);
		var tween=createjs.Tween.get(character,{override:true,useTicks:true}).wait(preDelay).to({x:randomX},characterSpeed).wait(postDelay);
		animationCharacters[characterIndex].tween=tween;
		tween.addEventListener("complete",function (f)
		{
			createjs.Tween.removeTweens(f.target.target);
			tween.removeAllEventListeners();
			tween=null;
			characterAnim(characterIndex);

		});
		tween.addEventListener("change",function (f)
		{
			var character=f.target.target;
			if (character.x>-(character.nominalBounds.width/3)*character.scaleX)
			{
				character.play();
				character.visible=true;
			}
			else
			{
				character.stop();
				character.visible=false;
			}

		});




	}











	function showWinner()
	{


		sound.playSfx();
		coreTimer.removeAllEventListeners();
		createjs.Tween.removeTweens(coreTimer.target);

		timerMenu.update(0);

		Helper.callBackOnTimerFinish();



		var i;

		exportRoot.timer.tStart.text="";
		var goBackDistance=Math.getRandomArbitrary(100,200);
		for (i=0;i<finishCharacters.length;i++)
		{
			if(i !== 0)
			{
				createjs.Tween.get(finishCharacters[i].instance,{override:true}).wait(400)
					.to({x:finishCharacters[i].instance.x-goBackDistance},Math.getRandomArbitrary(2000,2500));
				finishCharacters[i].instance.gotoAndPlay("lose");

			}
			else
			{


				createjs.Tween.get(finishCharacters[i].instance,{override:true}).wait(400)
					.to({x:finishCharacters[i].instance.x-goBackDistance/2},Math.getRandomArbitrary(2000,2500));

				finishCharacters[i].instance.gotoAndPlay("win");

			}

		}
		createjs.Tween.get(exportRoot.winLine,{override:true}).to({x:-300},Math.getRandomArbitrary(trackSpeed/1.5,trackSpeed*1.2));


		if (isAppAlarmClock) timeMls=Helper.calculateClock(clock.time,clock.ampm);
		if(coreData.length > 2) timerMenu.showNextRace();



		exportRoot.winOrder.alpha = 0;
		exportRoot.winOrder.visible = true;


		var inRace = finishCharacters.map(function(elt) {return elt.number; });
		var notInRace = coreData.filter(function(elt) {return inRace.indexOf(elt.number) === -1;});
		notInRace=notInRace.shuffle();
		var overall=finishCharacters.concat(notInRace);

		createjs.Tween.get(exportRoot.winOrder,{override:true}).to({alpha:1},300).call(listWinners.offerWinOrder,[overall]);

	}


	function chooseWinner()
	{
		var winner=coreData.shuffle()[0];
		var onScreenArr = animationCharacters.filter(function (obj) {return obj.name === winner.name;});

		if (onScreenArr.length===0)
		{
			var characterChange;
			var outOfScreen= animationCharacters.filter(function (obj) {return obj.instance.x < 0;});

			if (outOfScreen.length===0)
			{
				characterChange=animationCharacters.reduce(function(a, b)
				{
					return (a.instance.x < b.instance.x) ? a : b;
				});

			}
			else
			{
				characterChange=outOfScreen[0];
			}
			characterChange.name=winner.name;
			characterChange.number=winner.number;

			bubbleMaker(characterChange.instance,winner);

			characters.sort(function(x,y)
			{ return x.number === characterChange.number ? -1 : y.number === characterChange.number ? 1 : 0; });
			finishCharacters=characters.clone();
			var first=finishCharacters.shift();
			finishCharacters=finishCharacters.shuffle();
			finishCharacters.unshift(first);
		}
		else
		{
			finishCharacters=characters.clone();
			finishCharacters=finishCharacters.shuffle();
		}



	}




	var finishCharacters=[];
	function prepareWinner()
	{

		chooseWinner();

		var timeLeftMls=coreTimer.duration-coreTimer.position;
		if(coreTimer.duration===0) timeLeftMls=1000;


		var characterRealWidth=characterOriginalBounds.width*finishCharacters[0].instance.scaleX;



		var finishLineBounds=exportRoot.winLine.nominalBounds;
		var finishLineX=Math.getRandomArbitrary(
			stageDim.width/2,
			stageDim.width-finishLineBounds.width*1.8);

		var distanceToFinishLine=timeLeftMls*(trackWidth/trackSpeed);
		exportRoot.winLine.x =finishLineX+distanceToFinishLine;

		createjs.Tween.get(exportRoot.winLine,{override:true}).to({x:finishLineX},timeLeftMls);

		var finishLineOuterBounds=Helper.calcualteDimension(exportRoot.trackStart);
		var character;


		var step=(finishCharacters.length>20)?stageDim.width/finishCharacters.length:finishLineX/(finishCharacters.length);
		if (finishCharacters.length<10) step=step/2;


		if(window.cqRacing){finishCharacters=cqFair.order(finishCharacters);}
		for (var i=0;i<finishCharacters.length;i++)
		{
			character=finishCharacters[i].instance;

			createjs.Tween.removeTweens(character);
			var tween=finishCharacters[i].tween;
			tween.removeAllEventListeners();
			character.play();
			character.visible=true;


			var charPos=Helper.intersect(
				{x1:0,y1:character.y,x2:1000,y2:character.y},
				{x1:finishLineX,y1:finishLineOuterBounds.bottom.y,x2:finishLineX+finishLineOuterBounds.top.x-finishLineOuterBounds.bottom.x,y2:finishLineOuterBounds.top.y}
			);
			var timeDelimiter=Math.getRandomArbitrary(1.2,5.1);
			if (i===0)
			{
				createjs.Tween.get(character,{override:true})
					.to({x:window.cqRacing?cqFair.mid(charPos.x):Math.getRandomArbitrary(0,charPos.x-charPos.x/3)},timeLeftMls-timeLeftMls/timeDelimiter)
					.to({x:charPos.x+characterRealWidth+exportRoot.winLine.crossline.nominalBounds.width/5},timeLeftMls/timeDelimiter);
			}
			else
			{
				var maxX=charPos.x-step*i+characterRealWidth/2;
				var minX=charPos.x-step*(i+1)+characterRealWidth/2;

				createjs.Tween.get(character,{override:true})
					.to({x:window.cqRacing?cqFair.mid(charPos.x):Math.getRandomArbitrary(character.x,maxX-Math.getRandomArbitrary(character.x,maxX))},timeLeftMls-timeLeftMls/timeDelimiter)
					.to({x:(window.cqRacing?charPos.x+characterRealWidth+exportRoot.winLine.crossline.nominalBounds.width/5-cqFair.gap(i):Math.getRandomArbitrary(minX,maxX))},timeLeftMls/timeDelimiter);
			}


		}



	}





	function cacheAll()
	{

		var menuInstance=exportRoot.settings;

		menuInstance.list.thumb.txt.font="20px SANS-SERIF";
		menuInstance.list.thumb.txt.y+=2;

		cache.simple(menuInstance.bg, cacheQuality);
		exportRoot.shuffle.setBounds(0,0,150,30);
		cache.simple(exportRoot.shuffle, cacheQuality);

		cache.deep(menuInstance.timer.oldWay, cacheQuality);
		cache.deep(menuInstance.timer.newWay, cacheQuality);
		cache.simple(menuInstance.back, cacheQuality);
		cache.deep(exportRoot.timer, cacheQuality);



		cache.simple(menuInstance.list.bg, cacheQuality);
		cache.simple(menuInstance.list.thumb.bigShow.bubble, cacheQuality);
		cache.simple(menuInstance.list.thumb.circle, cacheQuality);


		cache.simple(menuInstance.list.premium0, cacheQuality,{x:0,y:0,width:270,height:60});

		cache.simple(exportRoot.siteLogo, cacheQuality);

		cache.deep(exportRoot.cog,cacheQuality);
		cache.deep(menuInstance.lightbox,cacheQuality);
		cache.deep(menuInstance.loader,cacheQuality);





		cache.flat(exportRoot.hills, cacheQuality);
		exportRoot.hills.mouseEnabled=false;



		cache.simple(exportRoot.sky, cacheQuality);
		exportRoot.sky.mouseEnabled=false;
		exportRoot.sky.tickEnabled=false;



		cache.flat(exportRoot.trackStart,cacheQuality);
		exportRoot.trackStart.mouseEnabled=false;

		cache.flat(exportRoot.winLine,cacheQuality);
		exportRoot.winLine.mouseEnabled=false;




	}




	function createAllCharacters()
	{
		var charNum=(charactersNum>100)?100:charactersNum;
		var i;

		var topTreshold;
		characters.length=0;
		if(charactersNum>100)coreData=coreData.shuffle();


		var scale=(charactersNum>100)?Helper.convertRange(charactersNum,{min:0.42,max:0.55},{min:100,max:1000},true):Helper.convertRange(charNum,scaleFactor,{min:2,max:100},true);

		var trackStartBounds=Helper.calcualteDimension(exportRoot.trackStart);
		var timerMenuHeight=exportRoot.timer.nominalBounds.height;





		if (showNumbers || showNames)
		{
			topTreshold=timerMenuHeight+characterOriginalBounds.bubbleHeight*scale/1.1;
		}
		else
		{
			topTreshold=timerMenuHeight+characterOriginalBounds.normalHeight*scale/1.1;
		}

		if (topTreshold<trackStartBounds.top.y)
		{
			topTreshold=trackStartBounds.top.y+8;
		}



		 var topIntersectPoint=Helper.intersect(
		 	 {x1:0,y1:topTreshold,x2:1000,y2:topTreshold},
			 {x1:exportRoot.trackStart.x,y1:trackStartBounds.bottom.y,x2:exportRoot.trackStart.x+trackStartBounds.top.x-trackStartBounds.bottom.x,y2:trackStartBounds.top.y}
		 );


		var bottomIntersectPoint=Helper.intersect(
			{x1:0,y1:trackStartBounds.bottom.y-exportRoot.character.nominalBounds.height*scale/8,x2:1000,y2:trackStartBounds.bottom.y-exportRoot.character.nominalBounds.height*scale/8},
			{x1:exportRoot.trackStart.x,y1:trackStartBounds.bottom.y,x2:exportRoot.trackStart.x+trackStartBounds.top.x-trackStartBounds.bottom.x,y2:trackStartBounds.top.y}

		);



		var maxPerRowFor100=25;
		var columns=100/maxPerRowFor100;

		var charactersPerRow=(charactersNum<=100)?charNum-1:maxPerRowFor100;


		var interpolation=Helper.divideIntoSegments(
			{x:bottomIntersectPoint.x,y:bottomIntersectPoint.y},
			{x:topIntersectPoint.x,y:topIntersectPoint.y},charactersPerRow);



		settings.loaderReset();


		var props=[];
		var prop;
		hullArr.length=0;
		hullColorArr0.length=0;
		hullColorArr1.length=0;
		topArr.length=0;
		topColorArr.length=0;
		railsArr.length=0;
		windowArr.length=0;
		decalArr.length=0;
		engineArr.length=0;
		humanHeadArr.length=0;
		humanBodyArr.length=0;
		for (i=0;i<charNum;i++)
		{
			prop={};

			prop.depth=exportRoot.getChildIndex(exportRoot.settings)-1;

			if (coreData[i].character)
			{
				prop.character=coreData[i].character;
			}
			else
			{
				prop.character=buildNewVisual();
			}
			if (!coreData[i].character)coreData[i].character=prop.character;



			prop.scaleX = scale;
			prop.scaleY = scale;
			prop.y = (charactersNum>100)?interpolation[Math.floor(i/columns)].y:interpolation[i].y;
			prop.x =  (charactersNum>100)?interpolation[Math.floor(i/columns)].x - (i%columns) * exportRoot.character.nominalBounds.width*scale:interpolation[i].x;


			prop.number=coreData[i].number;
			prop.name=coreData[i].name;
			props.push(prop);

		}


		createjs.Tween.get().wait(100).call(loadAsChunks,[props]);

	}

	function calculateCharacterProperties(i)
	{

		var character=characters[i].instance;
		characters[i].firstRun=true;
		characters[i].targetX=0;
		character.name="character"+i;
		character.mouseChildren=false;
		character.mouseEnabled=false;
		character.visible=true;





		settings.loaderUpdate(i/characters.length);


		character.x=characters[i].startX+Math.getRandomArbitrary(-14,2);
		character.y=characters[i].startY;
		character.scaleX=characters[i].startScaleX;
		character.scaleY=characters[i].startScaleY;

		createjs.Tween.removeTweens(character);
		character.removeAllEventListeners();



		if (i===characters.length-1)
		{
			completeCharacterSetup();
		}
		else
		{
			calculateCharacterProperties(i+1);
		}

	}

	function loadAsChunks(props)
	{
		var chunks=parseInt(fromURL.loadingChunks);
		var delay=parseInt(fromURL.loadingDelay);
		settings.loaderUpdate(0.1);
		var counter=0;
		var divider=Helper.convertRange(props.length,{min:1,max:chunks},{min:2,max:100});
		for (var i=0;i<props.length;i++)
		{
			if (i>(props.length/divider)*(counter+1)) counter++;
			createjs.Tween.get().wait(counter*delay).call(createCharacter,[props,i]);
		}
		createjs.Tween.get().wait((counter*delay)+10).call(completeCharacterSetup);
	}




	function createCharacter(props,i)
	{


		var character=new lib.Character();
		character.name="character"+i;
		character.mouseChildren = false;
		character.mouseEnabled=false;
		var prop=props[i];

		var hullFrame=prop.character.hullFrame;
		character.boat.hull.gotoAndStop(hullFrame);
		character.sea.gotoAndStop(hullFrame);
		character.boat.hull["hull"+hullFrame].color0.gotoAndStop(prop.character.hullColor0);
		character.boat.hull["hull"+hullFrame].color1.gotoAndStop(prop.character.hullColor1);
		character.boat.top.gotoAndStop(prop.character.topFrame);
		var topFrame=prop.character.topFrame;
		character.boat.top["top"+topFrame].gotoAndStop(prop.character.topColor);
		character.boat.rails.gotoAndStop(prop.character.rail);
		character.boat.window.gotoAndStop(prop.character.window);
		character.boat.decal.gotoAndStop(prop.character.decal);
		character.boat.engine.gotoAndStop(prop.character.engine);
		character.head.gotoAndStop(prop.character.head);
		character.body.gotoAndStop(prop.character.body);



		settings.loaderUpdate(i/props.length);



		character.x=prop.x+Math.getRandomArbitrary(-14,2);
		character.y=prop.y;
		character.scaleX=prop.scaleX;
		character.scaleY=prop.scaleY;

		character.no.visible = false;

		bubbleMaker(character, {name:prop.name, number:prop.number});




		characters.push(
			{
				instance:character,
				name:prop.name,
				number:prop.number,
				startX:prop.x,
				startY:prop.y,
				startScaleX: prop.scaleX,
				startScaleY: prop.scaleY,
				firstRun:true,
				targetX:0
		});


		var cacheQ= (isMobile.apple.device)?cacheQuality/1.2:cacheQuality;
		cache.flat(character,cacheQ);
		exportRoot.addChildAt(character,prop.depth);


	}









	function completeCharacterSetup()
	{
		isShuffleAllowed=true;
		for (var i=0;i<characters.length;i++)
		{
			characters[i].instance.gotoAndPlay(Math.getRandomArbitrary(characterFrames.waitStart,characterFrames.waitStop));
		}
		settings.fakeLoader("hide");
		settings.hide();
		animationCharacters=characters.clone();
		animationCharacters=animationCharacters.shuffle();


		exportRoot.settings.mouseEnabled = true;
		trackStart.x = trackStart.startX;




		if (charactersNum<=4)
		{
			cache.uncache(exportRoot.trackStart.showNos);
			cache.uncache(exportRoot.winLine.showNos);

			var frame=4-charactersNum;
			exportRoot.trackStart.showNos.visible=true;
			exportRoot.winLine.showNos.visible=true;
			exportRoot.trackStart.showNos.gotoAndStop(frame);
			exportRoot.winLine.showNos.gotoAndStop(frame);

			cache.simple(exportRoot.trackStart.showNos,cacheQuality);
			cache.simple(exportRoot.winLine.showNos,cacheQuality);

		}
		else
		{
			exportRoot.trackStart.showNos.visible=false;
			exportRoot.winLine.showNos.visible=false;
		}



		exportRoot.trackStart.x = trackStart.x;


		exportRoot.setChildIndex(exportRoot.settings,exportRoot.numChildren-1);
		exportRoot.setChildIndex(exportRoot.winOrder,exportRoot.numChildren-1);


		userLogo.big();

	}


	function generateArr(len)
	{
		var arr=[];
		for (var i=0;i<len;i++)
		{
			arr.push(i);
		}
		return arr.shuffle();
	}

	var hullArr=[];
	var hullColorArr0=[];
	var hullColorArr1=[];
	var topArr=[];
	var topColorArr=[];
	var railsArr = [];
	var windowArr = [];
	var decalArr = [];
	var engineArr = [];
	var humanHeadArr = [];
	var humanBodyArr = [];

	function buildNewVisual()
	{
		var character=exportRoot.character;
		var frame;
		var data={};


		if (!hullArr.length) hullArr=generateArr(character.boat.hull.totalFrames);
		frame=hullArr.shift(0);
		//character.boat.hull.gotoAndStop(frame);
		var hullFrame=frame;

		data.hullFrame=frame;
		///character.sea.gotoAndStop(frame);



		if (!hullColorArr0.length) hullColorArr0=generateArr(character.boat.hull["hull"+hullFrame].color0.totalFrames);
		frame=hullColorArr0.shift(0);

		data.hullColor0=frame;
		//character.boat.hull["hull"+hullFrame].color0.gotoAndStop(frame);




		if (!hullColorArr1.length) hullColorArr1=generateArr(character.boat.hull["hull"+hullFrame].color1.totalFrames);
		frame=hullColorArr1.shift(0);
		data.hullColor1=frame;
		//character.boat.hull["hull"+hullFrame].color1.gotoAndStop(frame);


		if (!topArr.length) topArr=generateArr(character.boat.top.totalFrames);
		frame=topArr.shift(0);
		data.topFrame=frame;
		//character.boat.top.gotoAndStop(frame);
		var topFrame=frame;


		if (!topColorArr.length) topColorArr=generateArr(character.boat.top["top"+topFrame].totalFrames);
		frame=topColorArr.shift(0);
		data.topColor=frame;
		//character.boat.top["top"+topFrame].gotoAndStop(frame);


		if (!railsArr.length) railsArr=generateArr(character.boat.rails.totalFrames);
		frame=railsArr.shift(0);
		data.rail=frame;
		//character.boat.rails.gotoAndStop(frame);


		if (!windowArr.length) windowArr=generateArr(character.boat.window.totalFrames);
		frame=windowArr.shift(0);
		data.window=frame;
		//character.boat.window.gotoAndStop(frame);


		if (!decalArr.length) decalArr=generateArr(character.boat.decal.totalFrames);
		frame=decalArr.shift(0);
		data.decal=frame;
		//character.boat.decal.gotoAndStop(frame);


		if (!engineArr.length) engineArr=generateArr(character.boat.engine.totalFrames);
		frame=engineArr.shift(0);
		data.engine=frame;
		//character.boat.engine.gotoAndStop(frame);


		if (!humanHeadArr.length) humanHeadArr=generateArr(character.head.totalFrames);
		frame=humanHeadArr.shift(0);
		data.head=frame;
		//character.head.gotoAndStop(frame);

		if (!humanBodyArr.length) humanBodyArr=generateArr(character.body.totalFrames);
		frame=humanBodyArr.shift(0);
		data.body=frame;
		//character.body.gotoAndStop(frame);

		return data;

	}





	function setCharacterInitialProperties(e)
	{

		if ((prevState.charNum===null || prevState.charNum!==charactersNum)||(prevState.showNumbers===null || prevState.showNumbers!==showNumbers) || (prevState.showNames===null || prevState.showNames!==showNames))
		{
			for (var i=0;i<characters.length;i++)
			{
				var character = characters[i].instance;
				character.removeAllEventListeners();
				createjs.Tween.removeTweens(character);
				character.gotoAndStop(0);
				cache.unFlat(character);
				exportRoot.removeChild(character);
				character=null;
			}

			characters.length=0;

			createAllCharacters(charactersNum);
			prevState.charNum=charactersNum;
			prevState.showNumbers=showNumbers;
			prevState.showNames=showNames;
		}
		else
		{
			calculateCharacterProperties(0);
		}

		timerMenu.update(timeMls);



	}



	var once=false;
	function gameProcess(e)
	{
		var leftTime=(e.target.duration-e.target.position);
		timerMenu.update(leftTime);
		if (isAppAlarmClock  && leftTime<60*1000 && exportRoot.timer.tStart.text.toLowerCase()!==language.translate("start").toLowerCase())
		{
			once=true;
		}
		if (isAppAlarmClock  && leftTime<60*1000 && createjs.Ticker.paused) resumeGame();
		if (!once && !exportRoot.settings.loader.visible && isAppAlarmClock  && exportRoot.timer.tStart.text.toLowerCase()===language.translate("start").toLowerCase() && leftTime<60*1000)
		{
			once=true;
			exportRoot.timer.bStart.dispatchEvent("mousedown");
		}
		else if (once && !exportRoot.settings.loader.visible && isAppAlarmClock  && exportRoot.timer.tStart.text.toLowerCase()===language.translate("start").toLowerCase() && leftTime<60*1000)
		{
			coreTimer.removeAllEventListeners();
			waitTimer.removeAllEventListeners();
			createjs.Tween.removeAllTweens();
			gotoSettings(e);
		}
	}


	function gotoSettings()
	{
		settings.show();
		listWinners.hideOnlyList();
	}


	function fpsCheck()
	{

		var fps=createjs.Ticker.getMeasuredFPS();
		if(fps>2 && fps<12 && !document.hidden)
		{

			clearTimeout(fpsTimeout);

			exportRoot.slowWarning.alpha = 0;
			exportRoot.slowWarning.visible = true;
			exportRoot.slowWarning.y+=20;
			createjs.Tween.get(exportRoot.slowWarning,{override:true}).to({alpha:1},300);

			exportRoot.slowWarning.on("mousedown",function(){window.open('https://www.online-stopwatch.com/help/#slowracetimers','_blank');});
		}

	}


	function removeWinner()
	{
		var characterNumber=finishCharacters[0].number;
		var characterInstance=finishCharacters[0].instance;



		characterInstance.parent.removeChild(characterInstance);
		characters = characters.filter(function(e) {return e.number !== characterNumber;});

		coreData = coreData.filter(function(e) {return e.number !== characterNumber;});


		var result = coreData.map(function(a) {return a.name;});

		if (showNames) settings.removeWinner(result.join("\n"));
		charactersNum = coreData.length;

		resetGame("keepRemoveWinner");
		setCharacterInitialProperties();
	}









	function clearGame()
	{

		resetGame("keepRemoveWinner");
		settings.fakeLoader("show");
		calculateCharacterProperties(0);
	}


	var isShuffleAllowed=true;
	function shuffle()
	{
		if (!isShuffleAllowed) return;
		isShuffleAllowed=false;
		settings.fakeLoader("show");
		coreData=coreData.shuffle();

		coreData = coreData.map(function(obj) {obj.character=undefined;return obj;});

		prevState.showNames=null;
		setCharacterInitialProperties();

	}




	(function ()
	{

		language=new Language(fromURL.language);
		language.init();


		cache=new Cache();
		cacheAll();

		listWinners = new ListWinners(exportRoot.winOrder,$("#listwinners"),showNames,showNumbers);


		exportRoot.settings.back.cursor = "pointer";
		exportRoot.slowWarning.cursor = "pointer";
		exportRoot.winOrder.cursor = "pointer";
		exportRoot.settings.lightbox.saveCover.cursor = "default";
		exportRoot.settings.list.listCover.cursor = "default";




		if(!urlData.userType)
		{
			knobHorizontalMax = nonPremiumDragMax;
			charactersNum = charactersNumber.default;
			if (fromURL.characters)
			{
				charactersNum=(parseInt(fromURL.characters)>charactersNumber.nonPremium)?charactersNumber.default:parseInt(fromURL.characters);
				if (charactersNum<charactersNumber.min) charactersNum=charactersNumber.min;
				if(isNaN(charactersNum)) charactersNum=charactersNumber.default;
			}
			exportRoot.settings.list.premium1.on("click",function(){window.open('https://www.online-stopwatch.com/premium/','_blank');});
			exportRoot.settings.list.premium0.on("click",function(){window.open('https://www.online-stopwatch.com/premium/','_blank');});
		}
		else
		{
			charactersNum=(fromURL.characters)?parseInt(fromURL.characters):charactersNumber.default;
			if (charactersNum>charactersNumber.max) charactersNum=charactersNumber.max;
			if (charactersNum<charactersNumber.min) charactersNum=charactersNumber.min;
			if(isNaN(charactersNum)) charactersNum=charactersNumber.default;

			exportRoot.settings.list.premiumOver.gotoAndStop(1);
			exportRoot.settings.list.showMax.text = charactersNumber.max;
			///exportRoot.settings.list.overPremiumBar.visible = false;

		}

		if (fromURL.r)
		{

			createjs.EventDispatcher.initialize(Server.prototype);
			var server=new Server();
			server.addEventListener("serverAnswer",function (e)
			{

				server.removeAllEventListeners();
				fromServer=e.data;

				var namesFromServer=fromServer.list.split(",");
				fromServer.list=namesFromServer;

				coreData=Helper.generateCoreData(namesFromServer);
				charactersNum=coreData.length;
				init();
			});
			server.load({r:fromURL.r});
		}
		else
		{
			fromServer.owner="other";
			fromServer.type=(urlData.userType)?"premium":"free";

			var namesFromServer=Helper.defaultList.split(",");
			fromServer.list=namesFromServer;

			coreData=Helper.generateCoreData(namesFromServer);
			//charactersNum=coreData.length;

			prevState.showNumbers=null;


			init();
		}
	})();

	function init()
	{
		$("canvas").show();
		$("#loader").hide();
		var keybrd=new Keybrd(exportRoot.settings,exportRoot.timer,["titleInput","namesList","selectDrop"]);
		keybrd.init();





		var timerProps={
			language:language,
			timerInstance:exportRoot.timer,
			backInstance:exportRoot.back,
			shuffleInstance:exportRoot.shuffle,
			display:fromURL.display
		};
		createjs.EventDispatcher.initialize(TimerMenu.prototype);
		timerMenu=new TimerMenu(timerProps);
		timerMenu.addEventListener("pause",pauseGame);
		timerMenu.addEventListener("run",runGame);
		timerMenu.addEventListener("resume",resumeGame);
		timerMenu.addEventListener("clear",clearGame);
		timerMenu.addEventListener("settings",gotoSettings);
		timerMenu.addEventListener("removewinner",removeWinner);
		timerMenu.addEventListener("shuffle",shuffle);
		timerMenu.init();






		var soundProps={
			timerMenu:timerMenu,
			settingsMenu:exportRoot.settings,
			menuInstance:exportRoot.cog,
			musicInstance:exportRoot.music,
			sfxInstance:exportRoot.sfx,
			musicOff:(fromURL.musicOff === 'true'),
			sfxOff:(fromURL.sfxOff === 'true'),
			musicToPlay:timerMusic,
			sfxToPlay:timersfx,
			musicVolume:0.4,
			sfxVolume:1

		};

		createjs.EventDispatcher.initialize(Sound.prototype);
		sound=new Sound(soundProps);
		sound.init();




		var logoProps={
			settings:exportRoot.settings,
			image:fromURL.logo,
			premium:{
				image1000:fromURL.premium1000
			},
			type:fromServer.type
		};
		userLogo=new UserLogo(logoProps);

		if (fromURL.premium0) cache.simple(fromURL.premium0.part1,cacheQuality);




		var settingsProps={
			language:language,
			characterNum:charactersNum,
			menuInstance:exportRoot.settings,
			timerInstance:exportRoot.timer,
			knobMax:knobHorizontalMax,
			characterMaxNum:(fromServer.type==="free")?charactersNumber.nonPremium:charactersNumber.max,
			characterMinNum:charactersNumber.min,
			soundClass:sound,
			fromServer:fromServer,
			fromURL:fromURL

		};

		createjs.EventDispatcher.initialize(Settings.prototype);
		settings=new Settings(settingsProps);
		settings.addEventListener("complete",function (e)
		{
			isAppAlarmClock=exportRoot.settings.timer.newWay.visible;
once=false;
			clock=e.data.clock;
			timerMenu.showClock(clock);
			if (isAppAlarmClock)
			{
				timeMls=Helper.calculateClock(clock.time,clock.ampm);
			}
			else
			{
				timeMls=e.data.timerMilliseconds;
			}


			charactersNum=e.data.characterNum;
			showNumbers=e.data.showNumbers;
			timerMenu.changeDisplayType(e.data.display);
			userLogo.isVisible(e.data.isLogoVisible);
			var namesFromServer;
			if (e.data.list)
			{
				namesFromServer=e.data.list;
				coreData=Helper.generateCoreData(namesFromServer);
				showNames=true;
				showNumbers=false;
			}
			else
			{
				namesFromServer=Helper.generateIncrementalArray(charactersNum);
				coreData=Helper.generateCoreData(namesFromServer);
				showNames=false;
			}
			charactersNum=coreData.length;
			if(window.cqRacing){showNames=true;showNumbers=false;}
			timerMenu.changeToShuffle();
			prevState.charNum=null;
			if (coreTimer)
			{
				coreTimer.removeAllEventListeners();
				createjs.Tween.removeTweens(coreTimer.target);
				coreTimer=null;
			}

			resetGame();
			setCharacterInitialProperties();
		});
		settings.init();

	}

}
