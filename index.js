let input = document.querySelector("input");
function addValue(element) {
  input.value = input.value + element;
}
function clearval(){
  input.value = "";
}
function deleteval(){
  input.value = input.value.slice(0, -1);
}
function caleval(){
  input.value = eval(input.value);
}