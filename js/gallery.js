function upDate(previewPic){
    var background = "url('" + previewPic.src + "')";
    document.getElementById("image").style.backgroundImage = background;
    var text = previewPic.alt;
    document.getElementById("image").innerHTML = text;
	}

	function unDo(){
	document.getElementById("image").style.backgroundImage = "url('')";
    document.getElementById("image").innerHTML = "Hover over an image below to display here.";
	}