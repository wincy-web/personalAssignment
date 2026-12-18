/* Sound */
// 1. 宣告音效物件
const sound = new Audio('audio/dogBarkingSound.mp3');

// 2. 取得元素 (推薦使用 querySelector，它能精準抓到畫面上第一個符合該 class 的元素)
const dog = document.querySelector('.dog_pic'); 

// 3. 監聽滑鼠移入事件 (Hover)
dog.addEventListener('mouseenter', () => {
  // 將播放時間歸零，確保連續快速 hover 時每次都能重頭觸發狗叫聲
  sound.currentTime = 0; 
  
  // 播放音效
  sound.play().catch(error => {
    console.log("播放被瀏覽器阻擋，需要先有點擊互動：", error);
  });
});	
  
// 4. (選填) 如果希望滑鼠離開時立刻「靜音」或「停止」
dog.addEventListener('mouseleave', () => {
  // 如果想讓聲音在滑鼠離開時立刻消失，解除下方註解：
  // sound.pause();
  // sound.currentTime = 0;
});
	




/* Map function */
	var france_maps = ['<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625.1261568113227!2d2.2958016764642877!3d48.855804671331875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e670209c1c4807%3A0x9702c4c43d00821e!2sChamp%20de%20Mars!5e0!3m2!1sen!2shk!4v1791881345079!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>', 
		'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2623.8073202758756!2d2.380180612562571!3d48.8809495712157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66dc6143ed387%3A0xf26bed6076959491!2sParc%20des%20Buttes-Chaumont!5e0!3m2!1sen!2shk!4v1791881622701!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1351181.1921142654!2d1.0652474310710025!3d48.59020550978104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47edb722f69c5dc7%3A0x4a812c1e7a4bad61!2sSeine!5e0!3m2!1sen!2shk!4v1791881775550!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
	]
	

	function change_france_1(){
		//document.getElementById("map_frame").innerHTML='<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625.1261568113227!2d2.2958016764642877!3d48.855804671331875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e670209c1c4807%3A0x9702c4c43d00821e!2sChamp%20de%20Mars!5e0!3m2!1sen!2shk!4v1791881345079!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
		document.getElementById("map_frame").innerHTML=`${france_maps[0]}`;
	}
	
	function change_france_2(){
		//document.getElementById("map_frame").innerHTML='<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2623.8073202758756!2d2.380180612562571!3d48.8809495712157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66dc6143ed387%3A0xf26bed6076959491!2sParc%20des%20Buttes-Chaumont!5e0!3m2!1sen!2shk!4v1791881622701!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
		document.getElementById("map_frame").innerHTML=`${france_maps[1]}`;
	}
	
	function change_france_3(){
		//document.getElementById("map_frame").innerHTML='<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1351181.1921142654!2d1.0652474310710025!3d48.59020550978104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47edb722f69c5dc7%3A0x4a812c1e7a4bad61!2sSeine!5e0!3m2!1sen!2shk!4v1791881775550!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
		document.getElementById("map_frame").innerHTML=`${france_maps[2]}`;
	}
	
	
	var germany_maps = ['<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2661.7459749967866!2d11.590512112528334!3d48.15370237112541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e75bda71602b9%3A0xf21b6ba1b9f247c6!2sEnglischer%20Garten%2C%20M%C3%BCnchen%2C%20Germany!5e0!3m2!1sen!2shk!4v1791882779639!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2430.2363136981935!2d13.398012312737228!3d52.47485687193282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a84fe8f7d899eb%3A0x88898e99acbb718b!2sTempelhofer%20Feld!5e0!3m2!1sen!2shk!4v1791882843861!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10790.703862597744!2d10.963288320828783!3d47.457255536898224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479d020cf5cceb9d%3A0x57098d3badeaa1dc!2sEibsee!5e0!3m2!1sen!2shk!4v1791882931325!5m2!1sen!2shk" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
	]
	
	function change_germany_1(){
		document.getElementById("map_frame").innerHTML=`${germany_maps[0]}`;
	}	
	
	function change_germany_2(){
		document.getElementById("map_frame").innerHTML=`${germany_maps[1]}`;
	}	

	function change_germany_3(){
		document.getElementById("map_frame").innerHTML=`${germany_maps[2]}`;
	}		
	
	
	var russia_maps = ['<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9013.77382867264!2d37.67587033979512!3d55.611699089613616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x414ab3cc65ff1f95%3A0x6261499f9a7afd91!2sTsaritsyno%20Museum-Reserve!5e0!3m2!1sen!2shk!4v1791945108769!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
	'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8981.61931693148!2d37.618520539904914!3d55.75146944719999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a5800eeae21%3A0xa52fd9d0c8a86745!2sZaryadye%20Park!5e0!3m2!1sen!2shk!4v1791945216998!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
	'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8048.710135642188!2d30.383175843099657!3d59.71323902025716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4696217232103881%3A0x83f4ce0a5f24101d!2sCatherine%20Park!5e0!3m2!1sen!2shk!4v1791945245847!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
	]
	

	function change_russia_1(){
		document.getElementById("map_frame").innerHTML=`${russia_maps[0]}`;
	}	
	
	function change_russia_2(){
		document.getElementById("map_frame").innerHTML=`${russia_maps[1]}`;
	}	
		
	function change_russia_3(){
		document.getElementById("map_frame").innerHTML=`${russia_maps[2]}`;
	}

	var mexico_maps = ['<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30962850.81095647!2d-114.87879989591138!3d18.67992536575224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f92af577b44b%3A0xdb290ed58ba64e40!2sAlameda%20Central!5e0!3m2!1sen!2shk!4v1791945326109!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
	'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14940.697709289941!2d-87.12997627960773!3d20.58093318488179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4e446dadd87053%3A0x8042e81e921809a5!2sXcaret%20Park!5e0!3m2!1sen!2shk!4v1791945433142!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
	'<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.7990176138196!2d-92.97565785970032!3d17.564753047739227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85edb7260e2b891f%3A0xd75aa6a8607f94dd!2s86808%20Chapultepec%2C%20Tabasco%2C%20Mexico!5e0!3m2!1sen!2shk!4v1791945464661!5m2!1sen!2shk" width="100%" height="400px" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
	]
	
	function change_mexico_1(){
		document.getElementById("map_frame").innerHTML=`${mexico_maps[0]}`;
	}

	function change_mexico_2(){
		document.getElementById("map_frame").innerHTML=`${mexico_maps[1]}`;
	}

	function change_mexico_3(){
		document.getElementById("map_frame").innerHTML=`${mexico_maps[2]}`;
	}	
	
	
	
	
	
/* Contact Us Page*/
	
	function submitForm() {
	  window.alert('首席旅遊體驗官會在十四個工作天內聯絡您'); /* alert = pop up window */
	}