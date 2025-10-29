
function readContent(){
let title=$("#txtTitle").val();
let desc=$("#txtDescription").val();
let color=$("#txtColor").val();
let date=$("#txtDate").val();
let status=$("#txtStatus").val();
let budget=$("#txtBudget").val();
console.log(title, desc, color, date, status, budget);
}




function init(){
    console.log("App Initialized");
    $("#btnSave").click(readContent);
}




window.onload = init;