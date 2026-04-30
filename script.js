function showBlog(id){
document.getElementById("blogList").style.display="none";
document.querySelectorAll(".fullBlog").forEach(b=>b.style.display="none");
document.getElementById(id).style.display="block";
}

function goBack(){
document.getElementById("blogList").style.display="grid";
document.querySelectorAll(".fullBlog").forEach(b=>b.style.display="none");
}

function searchBlog(){
let input=document.getElementById("searchBox").value.toLowerCase();
let cards=document.querySelectorAll(".card");

cards.forEach(card=>{
let title=card.querySelector("h2").innerText.toLowerCase();
card.style.display=title.includes(input)?"block":"none";
});
}