const form=document.querySelector('form');
const btn=document.querySelector('.submit');
const subnum=document.querySelector('#subjects');
let num=0;
console.log(subnum);
console.log(btn);
console.log(form);
btn.addEventListener('click',function(e){
    e.preventDefault();
    num=parseInt(subnum.value);
  form.innerHTML=changeform();

})
function changeform(){
  let sum=``;
  for (let i=0;i<num;i++){
    sum +=`
    <div>
      <label for="grade${i+1}">Enter grade for subject ${i+1}</label>
      <input type="text" id="grade${i+1}" name="grade${i+1}" required>
    </div>
    `
  }
  return sum
}