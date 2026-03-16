$(function(){
   // declare variables
   // if we are in the canvas or not 
    var paintingerasing=false;
    // paint or erase
   var erasepaint="paint";
    // get the canvas and context
    var canvas=document.getElementById("paint");
    var ctx=canvas.getContext('2d');
    //get canvas container
    var container=$("#canvass");
    // mouse position
    var mouse={x:0,y:0};
    // set drawing parameters
    ctx.lineWidth=3;
    ctx.lineJoin="round";
    ctx.lineCap="round";
    // load the canvas from local storage
    if(localStorage.getItem("imgcanvas")!=null){
        var img=new Image();
        img.onload=function(){
            ctx.drawImage(img,0,0);
        };
        img.src=localStorage.getItem("imgcanvas");
    }
    // click inside container
    container.mousedown(function(e){
        paintingerasing=true;
        ctx.beginPath();
        mouse.x=e.pageX-this.offsetLeft;// this will give us x coordinates of the mouse inside the container
        mouse.y=e.pageY-this.offsetTop;
        ctx.moveTo(mouse.x,mouse.y);
    });
    // move the mouse holding mouse key
    container.mousemove(function(e){
        mouse.x=e.pageX-this.offsetLeft;// this will give us x coordinates of the mouse inside the container
        mouse.y=e.pageY-this.offsetTop;
        if(paintingerasing==true){
            if(erasepaint=="paint"){
                // get color input
                ctx.strokeStyle=$("#inputColor").val();
            }else{
                // white color
                ctx.strokeStyle='white';
            }
            ctx.lineTo(mouse.x,mouse.y);
            ctx.stroke();// to show the line
        }
    });
    // mouse up
    container.mouseup(function(){
        paintingerasing=false;
    });
     // if we are leaving the container , we are not painting or earasing anymore
    container.mouseleave(function(){
        paintingerasing=false;
    });
    // click on reset button
    $("#reset").click(function(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        erasepaint="paint";
        $("#erase").removeClass("eraseMode");
        localStorage.removeItem("imgcanvas");
    });
    // click on save button
    $("#save").click(function(){
        if(typeof(localStorage)!=null){
            localStorage.setItem("imgcanvas",canvas.toDataURL());
        }else{
            window.alert("Your browser does not have local Storage");
        }
    });
    
    // click on erase button
    $("#erase").click(function(){
        if(erasepaint=="paint"){
            erasepaint="erase";
        }else{
            erasepaint="paint";
        }
        $(this).toggleClass("eraseMode");
    });
    //get width input
      $("#slider").slider({
        min:3,
        max:30,
        slide:function(event,ui){
            $("#sliderink").height(ui.value);
            $("#sliderink").width(ui.value);
            ctx.lineWidth=ui.value;
        }
    });
    //get color input
    $("#inputColor").change(function(){
        $("#sliderink").css('background-color',$(this).val());
    });
    
});