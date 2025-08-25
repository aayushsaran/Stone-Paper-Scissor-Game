const input1 = document.getElementById("user1");
const input2 = document.getElementById("user2");

const result = document.getElementById("result");

const bu1 = document.getElementById("bu1");
const bu2 = document.getElementById("bu2");
const bu3 = document.getElementById("bu3");

const para1 = document.getElementById('para1');
const para2 = document.getElementById('para2');   

let cnt = 0;
let sc1 = 0 , sc2 = 0;
let num1 = "" , num2 = "" ;

const chk = function(user1 , user2)
{
    if(cnt==5)
    {
        bu1.removeEventListener('click' , fn1);
        bu2.removeEventListener('click' , fn2);
        let x;
        if(sc1>sc2)
        {
            x = `${user1} is winner`;
        }    
        else if(sc2>sc1)
        {
            x = `${user2} is winner`;
        } 
        else
        {
            x = "match Draw";
        }
        result.textContent = x;
    }
}

const fn1 = function()
{
    let index = Math.floor((Math.random()*3)+1);
    bu1.removeEventListener('click' , fn1);
    bu2.addEventListener('click', fn2);
    const access = document.getElementById(`i${index}`);
    if(access.id === "i1")
    {
        num1 = "stone";
    }
    else if(access.id === "i2")
    {
        num1 = "paper";
    }
    else
    {
        num1 = "scissor";
    }    
    access.style.transform = "scale(1.4)"
    setTimeout(() => {
        access.style.transform = "scale(1)";
      }, 1000);

}

const fn2 = function()
{
    cnt++;
    const user1 =input1.value;
    const user2 =input2.value;

    let index = Math.floor((Math.random()*3)+4);
    bu2.removeEventListener('click' , fn2);
    bu1.addEventListener('click', fn1);
    const access = document.getElementById(`i${index}`);
    if(access.id === "i4")
    {
        num2 = "stone";
    }
    else if(access.id === "i5")
    {
        num2 = "paper";
    }
    else
    {
        num2 = "scissor";
    }  
    access.style.transform = "scale(1.4)"
    setTimeout(() => {
        access.style.transform = "scale(1)";
      }, 1000);
    if(num1 === num2)
    {

    }
    else
    {
        if((num1 === "stone") && (num2 === "paper"))
        {
            sc2++;
        }
        else if((num1 === "stone") && (num2 === "scissor"))
        {
            sc1++;
        }
        else if((num1 === "paper") && (num2 === "scissor"))
        {
            sc2++;
        }
        else if((num1 === "paper") && (num2 === "stone"))
        {
            sc1++;
        }
        else if((num1 === "scissor") && (num2 === "paper"))
        {
            sc1++;
        }
        else if((num1 === "scissor") && (num2 === "stone"))
        {
            sc2++;
        }
    } 
    setTimeout(()=>
    {
        para1.innerHTML=`${sc1}`;
        para2.innerHTML=`${sc2}`; 
        chk(user1 , user2);
    } , 2000);
}

bu1.addEventListener('click' ,fn1);

bu3.addEventListener('click' ,() =>
{
    cnt = 0 , sc1 = 0 , sc2 = 0 ;
    num1 = "" , num2 = "";
        para1.innerHTML=`0`;
        para2.innerHTML=`0`;
        result.innerText = "Result Pending";
bu1.addEventListener('click' ,fn1);
bu2.removeEventListener('click' ,fn2);
});