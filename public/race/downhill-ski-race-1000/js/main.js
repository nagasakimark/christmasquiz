function Main(fromURL)
{
	var isAppAlarmClock;
	var allowNumberBubblesOnSlider=true;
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
	var hillsTween;


	function bubbleMaker(character,prop)
	{

		var textWidth;
		var bubleBound;

		cache.uncache(character.no);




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



		character.no.setBounds(
			-textWidth,
			0,
			bubleBound.width+textWidth,
			bubleBound.height);



		var cacheQ= (isMobile.apple.device)?cacheQuality/1.2:cacheQuality;
		cache.simple(character.no,cacheQ*character.scaleX);

	}


	var characterOriginalBounds={x:0,y:0,width:175,bubbleHeight:350,normalHeight:350};
	var charMaxWidth=42;
	var charactersNumber = {max:1000,min:2, nonPremium:6,default:4};
	var charactersNum = charactersNumber.default;
	var timerMusic				= "music";
	var timersfx				= "clap";
	var trackSpeed 				= Math.getRandomArbitrary(1200,2200); // Speed of the background - which gives the impression of the speed of the race
	var scaleFactor={min:0.3,max:0.6};

	var offScreenPos		= 400; // The distance to move items offscreen - constant to keep the items moving with floor
	var stageDim			= {width:942,height:530};
	var endLineStartPos		= 1000; // Just to get it out the way!
	var trackWidth 			= (exportRoot.linesHills.hills.nominalBounds.width/2);

	var startLineSpeed 		= (trackSpeed / trackWidth) * (exportRoot.linesHills.trackStart.x + offScreenPos);


	var knobHorizontalMax	= 650;  // Width of drag bar
	var nonPremiumDragMax	= 300; // Width of drag bar for non-premium users
	var fromServer		= {};
	var finishPrepareTime ;
	var trackStart={x:exportRoot.linesHills.trackStart.x,y:exportRoot.linesHills.trackStart.y,startX: exportRoot.linesHills.trackStart.x};


	var skinColor = new ColorTool({mc: exportRoot.skin,createShades:false});

	function resetGame(e)
	{
		createjs.Sound.stop();
		createjs.Tween.removeAllTweens();

		if (e!=="keepRemoveWinner") timerMenu.resetRemoveWinner();
		timerMenu.hideNextRace();

		exportRoot.linesHills.rotation=10;
		exportRoot.linesHills.y=-50;


		if (coreTimer && isAppAlarmClock) timeMls=coreTimer.duration-coreTimer.position;
		if (isAppAlarmClock) setTimers();


		skinColor.colorsNeeded(charactersNum);
		characterStyleArr.length=0;



		exportRoot.timer.tStart.text=language.translate("Start");
		exportRoot.linesHills.hills.x=0;

		timerMenu.showShuffle();
		timerMenu.update(timeMls);
		realWindow.title = originalTitle;
		createjs.Ticker.paused=false;
		listWinners.hideWinOrder();


		exportRoot.linesHills.trackStart.x=trackStart.x;
		exportRoot.linesHills.trackStart.y=trackStart.y;
		exportRoot.linesHills.winLine.x = endLineStartPos;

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


			hillsTween=createjs.Tween.get(exportRoot.linesHills.hills,{override:true,loop:true}).to({x:-trackWidth},trackSpeed);
			createjs.Tween.get(exportRoot.linesHills.trackStart).to({x:-offScreenPos}, startLineSpeed);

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
			createjs.Tween.get({},{useTicks:true}).wait(preDelay).call(function ()
			{
				var startFrame = Math.getRandomArbitrary(23,37);
				character.gotoAndPlay(startFrame);
			});
			if (randomX>0 && characters.length>20)
			{
				randomX	= Math.getRandomArbitrary(0,stageDim.width/2+stageDim.width/4);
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
			if (character.x>0)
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

		breatheAnimation(character);


	}







	function showWinner()
	{


		sound.playSfx();
		coreTimer.removeAllEventListeners();
		createjs.Tween.removeTweens(coreTimer.target);



		timerMenu.update(0);
		Helper.callBackOnTimerFinish();
		exportRoot.timer.tStart.text="";


		var winCurrentX=exportRoot.linesHills.winLine.x;

		var winTargetX=-exportRoot.linesHills.winLine.nominalBounds.width*1.1;
		var time=Math.getRandomArbitrary(trackSpeed/1.2,trackSpeed);

		createjs.Tween.get(exportRoot.linesHills,{override:true}).to({rotation:0,y:0},time/1.2);

		var v=trackWidth/hillsTween.duration;
		var newS=winCurrentX-winTargetX;
		var newT=newS/v;

		hillsTween.timeScale=newT/time;



		createjs.Tween.get(exportRoot.linesHills.winLine,{override:true})
			.to({x:winTargetX},time)
			.call(function ()
			{
				var extra=trackWidth-lib.properties.width;
				//createjs.Tween.removeTweens(exportRoot.linesHills.hills);
				createjs.Tween.get(exportRoot.linesHills.hills,{override:true})
					.to({x:exportRoot.linesHills.hills.x-(extra/1.1)},800,createjs.Ease.sineOut);

				for (var i=0;i<characters.length;i++)
				{
					createjs.Tween.removeTweens(characters[i].instance);
				}
			});


		if (isAppAlarmClock) timeMls=Helper.calculateClock(clock.time,clock.ampm);
		if(coreData.length > 2) timerMenu.showNextRace();

		exportRoot.winOrder.alpha = 0;
		exportRoot.winOrder.visible = true;


		var inRace = finishCharacters.map(function(elt) {return elt.number; });
		var notInRace = coreData.filter(function(elt) {return inRace.indexOf(elt.number) === -1;});
		notInRace=notInRace.shuffle();
		var overall=finishCharacters.concat(notInRace);

		createjs.Tween.get(exportRoot.winOrder,{override:true}).to({alpha:1},300).call(listWinners.offerWinOrder,[overall]);

		for (var i=0;i<finishCharacters.length;i++)
		{
			var character=finishCharacters[i];
			character.instance.gotoAndStop(0);

		}
	}




	var finishCharacters=[];
	function prepareWinner()
	{
		var timeLeftMls=coreTimer.duration-coreTimer.position;
		if(coreTimer.duration===0) timeLeftMls=1000;

		finishCharacters.length=0;
		finishCharacters=characters.clone();
		finishCharacters=finishCharacters.shuffle();


		var finishLineBounds=exportRoot.linesHills.winLine.nominalBounds;
		var finishLineX=Math.getRandomArbitrary(stageDim.width-finishLineBounds.width*1.5,stageDim.width-finishLineBounds.width*1);

		var distanceToFinishLine=timeLeftMls*(trackWidth/trackSpeed);
		exportRoot.linesHills.winLine.x =finishLineX+distanceToFinishLine;

		createjs.Tween.get(exportRoot.linesHills.winLine,{override:true}).to({x:finishLineX},timeLeftMls);

		var finishLineOuterBounds=Helper.calcualteDimension(exportRoot.linesHills.trackStart);
		var character;
		var characterRealWidth;

		var step=(finishCharacters.length>20)?stageDim.width/finishCharacters.length:finishLineX/(finishCharacters.length);
		if (finishCharacters.length<10) step=step/2;


		if(window.cqRacing){finishCharacters=cqFair.order(finishCharacters);}
		for (var i=0;i<finishCharacters.length;i++)
		{
			character=finishCharacters[i].instance;

			characterRealWidth=characterOriginalBounds.width*character.scaleX;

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
					.to({x:charPos.x+characterRealWidth},timeLeftMls/timeDelimiter,createjs.Ease.sineOut);
			}
			else
			{
				var maxX=charPos.x-step*i+characterRealWidth/2;
				var minX=charPos.x-step*(i+1)+characterRealWidth/2;

				createjs.Tween.get(character,{override:true})
					.to({x:window.cqRacing?cqFair.mid(charPos.x):Math.getRandomArbitrary(character.x,maxX-Math.getRandomArbitrary(character.x,maxX))},timeLeftMls-timeLeftMls/timeDelimiter)
					.to({x:(window.cqRacing?charPos.x+characterRealWidth-cqFair.gap(i):Math.getRandomArbitrary(minX,maxX))},timeLeftMls/timeDelimiter,createjs.Ease.sineOut);

			}
			breatheAnimation(character);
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


		cache.flat(exportRoot.linesHills.hills, cacheQuality);
		exportRoot.linesHills.hills.mouseEnabled=false;





		cache.flat(exportRoot.linesHills.trackStart,cacheQuality);
		exportRoot.linesHills.trackStart.mouseEnabled=false;

		cache.flat(exportRoot.linesHills.winLine,cacheQuality);
		exportRoot.linesHills.winLine.mouseEnabled=false;


	}




	function createAllCharacters(num)
	{
		var charNum=(charactersNum>100)?100:charactersNum;
		var i;
		var topTreshold;
		characters.length=0;
		if(charactersNum>100)coreData=coreData.shuffle();


		var scale=(charactersNum>100)?Helper.convertRange(charactersNum,{min:0.42,max:0.55},{min:100,max:1000},true):Helper.convertRange(charNum,scaleFactor,{min:2,max:100},true);
		var trackStartBounds=Helper.calcualteDimension(exportRoot.linesHills.trackStart);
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
			{x1:exportRoot.linesHills.trackStart.x,y1:trackStartBounds.bottom.y,x2:exportRoot.linesHills.trackStart.x+trackStartBounds.top.x-trackStartBounds.bottom.x,y2:trackStartBounds.top.y}
		);


		var bottomIntersectPoint=Helper.intersect(
			{x1:0,y1:trackStartBounds.bottom.y-exportRoot.character.nominalBounds.height*scale/8,x2:1000,y2:trackStartBounds.bottom.y-exportRoot.character.nominalBounds.height*scale/8},
			{x1:exportRoot.linesHills.trackStart.x,y1:trackStartBounds.bottom.y,x2:exportRoot.linesHills.trackStart.x+trackStartBounds.top.x-trackStartBounds.bottom.x,y2:trackStartBounds.top.y}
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
		skinColor.colorsNeeded(charactersNum);
		characterStyleArr.length=0;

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
			prop.x =  (charactersNum>100)?interpolation[Math.floor(i/columns)].x - (i%columns) * 225*scale:interpolation[i].x;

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

		var chr=(i===characters.length-1) ? completeCharacterSetup():calculateCharacterProperties(i+1);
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

		for (var j=0;j<16;j++)
		{
			character["part"+j.toString()].gotoAndStop(prop.character.frame);
		}

		for (j=0;j<3;j++)
		{
			character.part8["skin"+j.toString()].shape.graphics._fill.style = prop.character.skin;
		}




		settings.loaderUpdate(i/props.length);

		character.x=prop.x+Math.getRandomArbitrary(-14,2);
		character.y=prop.y;
		character.scaleX=prop.scaleX;
		character.scaleY=prop.scaleY;

		character.no.visible = false;

		///character.frame.myNum.text = prop.number.toString();



		if (showNumbers)
		{
			character.no.txt.textAlign = "center";
			character.no.txt.text = prop.number.toString();
			character.no.visible = true;

		}
		else if (showNames)
		{

			character.no.txt.lineWidth=null;
			character.no.txt.text =	prop.name;
			character.no.txt.textAlign = "right";

			var bds = character.no.txt.getBounds();

			var centerWidth 			= 14; 	// Width of MC
			var leftWidth 				= 17; // Width of MC
			var fixedPoint 				= 35; // The point where the bubble is fixed from
			var rightEdgeOfBubble 		= 75; 	// Right edge of the bubble
			var pushText 				= 30;	// Just a nice distance
			var leftEdge				= Math.floor(((rightEdgeOfBubble - leftWidth) - bds.width));
			var pixelSnapFix			= 2 + (prop.scaleX * 2);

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

			character.no.visible = true;

		}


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

		styleCharacter(character);
		var cacheQ= (isMobile.apple.device)?cacheQuality/1.2:cacheQuality;
		cache.flat(character,cacheQ);

		exportRoot.linesHills.addChildAt(character,0);


	}


	function styleCharacter(character)
	{

		var bubbleBound=character.no.getBounds();
		bubbleBound.width=(character.no.txt.text.length+1)*charMaxWidth;

		if (showNumbers)
		{
			character.no.setBounds(
				0,
				0,
				bubbleBound.width*1.5,
				bubbleBound.height*1.3);
		}
		else if (showNames)
		{
			character.no.setBounds(
				-bubbleBound.width,
				0,
				bubbleBound.width*2,
				bubbleBound.height*1.3);
		}



	}



	function breatheAnimation(character)
	{
		var range={min:100,max:200};
		var delta=1;
		var startY=0;
		for (var i=0;i<characters.length;i++)
		{
			if (character===characters[i].instance)
			{
				startY=characters[i].startY;
				if (characters[i].breathTween) characters[i].breathTween.paused=true;
				break;
			}
		}


		characters[i].breathTween=createjs.Tween.get(character)
			.to({y:startY},Math.getRandomArbitrary(range.min,range.max))
			.wait(Math.getRandomArbitrary(0,range.min))
			.to({y:startY+delta},Math.getRandomArbitrary(range.min,range.max))
			.to({y:startY},Math.getRandomArbitrary(range.min,range.max)).call(breatheAnimation,[character]);
	}


	function resetAnimations()
	{

		var i;
		for (i=0;i<characters.length;i++)
		{
			var character=characters[i].instance;
			characters[i].firstRun=true;
			breatheAnimation(character);
		}
	}




	function completeCharacterSetup()
	{
		isShuffleAllowed=true;
		for (var i=0;i<characters.length;i++)
		{
			characters[i].instance.gotoAndPlay(Math.getRandomArbitrary(0,19));
		}

		settings.fakeLoader("hide");
		settings.hide();
		animationCharacters=characters.clone();
		animationCharacters=animationCharacters.shuffle();
		resetAnimations();




		exportRoot.timer.parent.setChildIndex(exportRoot.timer,exportRoot.timer.parent.numChildren-1);
		exportRoot.settings.mouseEnabled = true;

		trackStart.x = trackStart.startX;




		if (charactersNum<=4)
		{
			cache.uncache(exportRoot.linesHills.trackStart.showNos);
			cache.uncache(exportRoot.linesHills.winLine.showNos);

			var frame=4-charactersNum;
			exportRoot.linesHills.trackStart.showNos.visible=true;
			exportRoot.linesHills.winLine.showNos.visible=true;
			exportRoot.linesHills.trackStart.showNos.gotoAndStop(frame);
			exportRoot.linesHills.winLine.showNos.gotoAndStop(frame);

			cache.simple(exportRoot.linesHills.trackStart.showNos,cacheQuality);
			cache.simple(exportRoot.linesHills.winLine.showNos,cacheQuality);

		}
		else
		{
			exportRoot.linesHills.trackStart.showNos.visible=false;
			exportRoot.linesHills.winLine.showNos.visible=false;
		}



		exportRoot.linesHills.trackStart.x = trackStart.x;


		exportRoot.setChildIndex(exportRoot.settings,exportRoot.numChildren-1);
		exportRoot.setChildIndex(exportRoot.winOrder,exportRoot.numChildren-1);


		userLogo.big();

	}


	var characterStyleArr=[];


	function generateArr(len)
	{
		var arr=[];
		for (var i=0;i<len;i++)
		{
			arr.push(i);
		}
		return arr.shuffle();
	}

	function buildNewVisual()
	{

		var character=exportRoot.character;
		var data={};

		//man
		if (!characterStyleArr.length) characterStyleArr=generateArr(character.part0.totalFrames);
		data.frame=characterStyleArr.shift(0);
		data.skin = skinColor.getColor();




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
				cache.unFlat(character);
				character.gotoAndStop(0);
				exportRoot.linesHills.removeChild(character);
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

		exportRoot.settings.list.tickcross.cross.visible = false;
		exportRoot.settings.list.tickcross.tick.visible = true;

	}
}
