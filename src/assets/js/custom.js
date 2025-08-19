

// JavaScript Document
var Fintech = function() {
	//var resBreakpointMd = CommonFunctions.getResponsiveBreakpoint('md');
	var handleBookingMaxheight = function (){
		$('.bookmaxheight').css('height', 'inherit');
		var highestBox = 0;
		$('.bookmaxheight').each(function(){
			//alert($(this).height())
			if($(this).height() > highestBox){
				highestBox = $(this).innerHeight();  
			}
		});
		$('.bookmaxheight').css('height', highestBox);
	};
	
	// Set proper height for sidebar and content. The content and sidebar height must be synced always.
    
	return {
		init : function(){
			handleBookingMaxheight();
		}
	};
}();
//common rules
 
function parallaxMouse() {
	if ($('#parallax').length) {
		var scene = document.getElementById('parallax');
		var parallax = new Parallax(scene); 
	};
}; 


$(document).ready(function(){
	parallaxMouse ();
	
	$('a.requestquote[href^="#"]').on('click', function (e) {
        e.preventDefault();

        var target = this.hash;
        var $target = $(target);

        $('html, body').stop().animate({
            'scrollTop': $target.offset().top
        }, 900, 'swing', function () {
            window.location.hash = target;
        });
    });
	
	
});
new WOW().init();