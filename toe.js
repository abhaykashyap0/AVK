const big=document.querySelectorAll("#bigbox");
let Rlt=document.getElementById("result")
let elem=document.querySelectorAll(".box");
let hom=document.getElementById("hom");
let st=document.getElementById("state");
const row=3;
let numBlock=0;
const heartContainer = document.querySelector('.background-hearts');
let res=document.getElementById("res")
const col=3;
let c=Math.floor(Math.random()*5);
let g=[];
let h=0;
let m=true;
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
};
for(let j=0;j<row;j++){
    g[j]=[];
    for(let k=0;k<col;k++){
     g[j][k]=h;
     h++;
    }
}

let findid=(a,b)=>{
    if(a==0&&b==0){
                return 0}

                else if(a==0&&b==1){
                    return 1
                    }
                    
                else if(a==0&&b==2){
                    return 2
                    }
                    
                else if(a==1&&b==0){
                    return 3
                    }
                else if(a==1&&b==1){
                    return 4
                    }
                    
                else if(a==1&&b==2){
                    return 5
                    }
                
                else if(a==2&&b==0){
                    return 6
                    }
                    
                else if(a==2&&b==1){
                    return 7
                    }
                    
                else if( a==2&&b==2){
                    return 8
                   }
}
//who will move first
if(c%2==0){
    console.log("turn")
    let a=Math.floor(Math.random()*3);
    let b=Math.floor(Math.random()*3);
    g[a][b]="O";
    numBlock++;
    let ide=findid(a,b);
                   let bx=document.getElementById(`${ide}`);
                   bx.innerText="O";
                   bx.disabled=true;
                   c=3;
}



// for two player
elem.forEach((box) =>{
    let t;
    const tik=(n,box) => {
    // for(let i=0;i<9;i++){
        // if(c%2!=0){
    numBlock++;
            if(n==="0"){
                    box.innerText="X";
                    g[0][0]="X";}

                else if(n==="1"){
                    box.innerText="X";
                    g[0][1]="X";}
                    
                else if(n==="2"){
                    box.innerText="X";
                    g[0][2]="X";}
                    
                else if(n==="3"){
                    box.innerText="X";
                    g[1][0]="X";}
                else if(n==="4"){
                    box.innerText="X";
                    g[1][1]="X";}
                    
                else if(n==="5"){
                    box.innerText="X";
                    g[1][2]="X";}
                
                else if(n==="6"){
                    box.innerText="X";
                    g[2][0]="X";}
                    
                else if(n==="7"){
                    box.innerText="X";
                    g[2][1]="X";}
                    
                else if(n==="8"){
                    box.innerText="X";
                    g[2][2]="X";}
                    
    
            
    
    
        

    
} 
box.addEventListener("click",async() =>{
    //  if(c%2!=0){
    // box.addEventListener("click",() =>{
        console.log("box click");
        t=box.getAttribute("id");
        // c++;
        console.log(c,("c"));
        console.log(t,("t"));
         Gwinner(g);
        tik(t,box);
        box.disabled=true;
        Gwinner(g);
        let moveO1=1;
        let moveO2=1;
        st.innerText="Thinking....";
        await sleep(150);
        st.innerText="";

    // })

    //  }
    //  else{
        const winpath=[[[0,0],[0,1],[0,2]]
    ,[[0,0],[1,0],[2,0]]
    ,[[1,0],[1,1],[1,2]]
    ,[[2,0],[2,1],[2,2]]
    ,[[0,1],[1,1],[2,1]]
    ,[[0,2],[1,2],[2,2]]
    ,[[0,0],[1,1],[2,2]]
    ,[[0,2],[1,1],[2,0]]]


    let i,j;
            if(t==="0"){
                    
                    i=0,j=0}

                else if(t==="1"){
                    
                    i=0,j=1}
                    
                else if(t==="2"){
                    
                    i=0,j=2}
                    
                else if(t==="3"){
                    
                    i=1,j=0}
                else if(t==="4"){
                    
                    i=1,j=1}
                    
                else if(t==="5"){
                    
                    i=1,j=2}
                
                else if(t==="6"){
                    
                    i=2,j=0}
                    
                else if(t==="7"){
                    
                    i=2,j=1}
                    
                else if(t==="8"){
                    
                    i=2,j=2}
//all winpath where current x                    
const poss=winpath.filter(val=>{
     return val.some(([x,y])=>x===i&&y===j
        );
     })
    //  
//move by comparing 2 x or not
let checkAndCompleteWin=(g, winpath)=> {
    for (const path of winpath) {
        let oCount = 0;
        let empty = null;

        path.forEach(([x, y]) => {
            if (g[x][y] === "O") oCount++;
            else if (g[x][y] !== "X") empty = [x, y];
        });
        if (oCount === 2 && empty) {
            const [a, b] = empty;
            g[a][b] = "O";
            numBlock++;
            let idx = findid(a, b);
            let box = document.getElementById(`${idx}`);
            box.innerText = "O";
            box.disabled = true;
            Gwinner(g);  
            return false; 
        }
    }

    return true; 
}

const gameContinues = checkAndCompleteWin(g, winpath);

if(gameContinues) {  
     let defend=poss.some((val)=>{
        let a,b;
        let p=0;
       
        console.log("A1");
        val.forEach(([x,y])=>{
            if(g[x][y]==="X"){
                p++;
                console.log("A2l1");
            }
            else {
                a=x;
                b=y;
                console.log("A3l1");
            }
        })
        
        
            
        //block 1
        if(p==2&&g[a][b]!="O"){
            console.log("bl1");
            g[a][b]="O";
            let ide=findid(a,b);
                   let bx=document.getElementById(`${ide}`);
                   bx.innerText="O";
                   numBlock++;
                   bx.disabled=true;
                //    c++;
                   Gwinner(g);
                   return true;
        }
        else if(p==1&&g[a][b]!="O"&&m){
            console.log("bl2")
            g[a][b]="O";
            let ide=findid(a,b);
                   let bx=document.getElementById(`${ide}`);
                   bx.innerText="O";
                   bx.disabled=true;
                   numBlock++;
                //    c++;
                   Gwinner(g);
                    m=false;
                   return true;
                  
        } 
        // else if(q==2){
        //     return false;
        // }
        else{
                    return false;
                   }
                
                
                })
        if(!defend) {
            console.log("bl3")
            const compWin= winpath.filter((val)=>{
               return  val.some(([x,y])=>g[x][y]==="O")
              
            });
             console.log(`comp${compWin}`);
            compWin.some((val)=>{
                let q=0;
                let pk,bk;
                val.forEach(([x,y])=>{
                    console.log(`x${x},y${y},${g[x][y]}`);
                    if(g[x][y]==="O"){
                        q++;

                    }
                    else{pk=x;
                        bk=y;
                    }
                })
                if(q==2&&g[pk][bk]!="X"&&g[pk][bk]!="O"&&moveO1==1){
                    console.log("bl@1")
                    g[pk][bk]="O";
                    let  idx=findid(pk,bk);
                    let ox=document.getElementById(`${idx}`);
                   numBlock++;
                    ox.innerText="O";
                    ox.disabled=true;
                    // c++;
                    Gwinner(g);
                    moveO1=0
                    return true ;

                }
                else if(q==1&&g[pk][bk]!="X"&&g[pk][bk]!="O"&&moveO2==1){
                    console.log("bl@2")
                    g[pk][bk]="O";
                    let  idx=findid(pk,bk);
                    let ox=document.getElementById(`${idx}`);
                    ox.innerText="O";
                    ox.disabled=true;
                    numBlock++;
                    // c++;
                    Gwinner(g);
                    moveO2=0;
                    return true ;
                }
                return false;

            })
        }}
    //     return false;
    //  }
    //)

     })
     
})



let Gwinner=(g) => {
    if((g[0][0]==="X")&&(g[0][1]==="X")&&(g[0][2]==="X")
    ||(g[0][0]==="X")&&(g[1][0]==="X")&&(g[2][0]==="X")
    ||(g[1][0]==="X")&&(g[1][1]==="X")&&(g[1][2]==="X")
    ||(g[2][0]==="X")&&(g[2][1]==="X")&&(g[2][2]==="X")
    ||(g[0][1]==="X")&&(g[1][1]==="X")&&(g[2][1]==="X")
    ||(g[0][2]==="X")&&(g[1][2]==="X")&&(g[2][2]==="X")
    ||(g[0][0]==="X")&&(g[1][1]==="X")&&(g[2][2]==="X")
    ||(g[0][2]==="X")&&(g[1][1]==="X")&&(g[2][0]==="X"))
     {Rlt.innerText="🎉X wins"  ;
        Rlt.style.backgroundColor='aquamarine';
         Rlt.style.color='black';
        // Rlt.style.width="200px";
        document.querySelectorAll('button').forEach(button => button.disabled = true);
        for (let i = 0; i < 30; i++) {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerText="🎉";
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = 5 + Math.random() * 5 + 's';
      heart.style.animationDelay = Math.random() * 5 + 's';
      heart.style.bottom = '-30px';
      heartContainer.appendChild(heart);}
    
        return true;
    }
    else if((g[0][0]==="O")&&(g[0][1]==="O")&&(g[0][2]==="O")||(g[0][0]==="O")&&(g[1][0]==="O")&&(g[2][0]==="O")||(g[1][0]==="O")&&(g[1][1]==="O")&&(g[1][2]==="O")||(g[2][0]==="O")&&(g[2][1]==="O")&&(g[2][2]==="O")||(g[0][1]==="O")&&(g[1][1]==="O")&&(g[2][1]==="O")||(g[0][2]==="O")&&(g[1][2]==="O")&&(g[2][2]==="O")||(g[0][0]==="O")&&(g[1][1]==="O")&&(g[2][2]==="O")||(g[0][2]==="O")&&(g[1][1]==="O")&&(g[2][0]==="O"))
      {  Rlt.innerText="🎉O wins"  ;
        document.querySelectorAll('button').forEach(button => button.disabled = true);
        Rlt.style.backgroundColor='aquamarine';
        Rlt.style.color='black';
        for (let i = 0; i < 30; i++) {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerText="🎉";
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = 5 + Math.random() * 5 + 's';
      heart.style.animationDelay = Math.random() * 5 + 's';
      heart.style.bottom = '-30px';
      heartContainer.appendChild(heart);}
    
        return true;
       }
     else if(numBlock==9){

        Rlt.innerText = "🥺 Draw";

        document.querySelectorAll('button').forEach(button => button.disabled = true);
        Rlt.style.backgroundColor='aquamarine';
        Rlt.style.color='black';
        for (let i = 0; i < 30; i++) {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerText="🥺";
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = 5 + Math.random() * 5 + 's';
      heart.style.animationDelay = Math.random() * 5 + 's';
      heart.style.bottom = '-30px';
      heartContainer.appendChild(heart);}
    }

       
       
}
res.addEventListener("click",()=>{
    location.reload();
})

// home button
hom.addEventListener("click",()=>{
    window.location.href="index.html";
})