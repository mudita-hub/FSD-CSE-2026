function register () {
    setTimeout(()=>{
            console.log("register here")},10000);
}
function login() {
    setTimeout(()=>{
            console.log("login here")},5000);
}
function getData() {
    setTimeout(()=>{
            console.log("fetch data ")
        },4000);
}
function DisplayData() {
    setTimeout(()=>{
            console.log("display data ")},6000);
    }
register();
login();
getData();
DisplayData();
console.log("call another application");