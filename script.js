const inputvalue =document.getElementById("input");
const btn=document.getElementById("addbtn");
const list=document.getElementById('list');

btn.addEventListener('click',()=>{
    let task = inputvalue.value;
    if(task !==''){
        let li = document.createElement('li')
        li.innerHTML=`${task} <i class="bi bi-trash  dlt"  ></i>`;
        list.appendChild(li);


        li.querySelector('.dlt').addEventListener('click',()=>{
            list.removeChild(li)
        })

           inputvalue.value ='';
    }
    else{
        alert('text task')
    }
  
})
