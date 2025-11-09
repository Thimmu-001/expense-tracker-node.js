let data=require('./data.json');
const fs=require('fs');
let all=[];
if(fs.existsSync("data.json")){
     all=JSON.parse(fs.readFileSync('data.json'));// returns an array of objects cant assign to a all directly  
    //array inside another array

    
}

const args=process.argv.slice(2);
const option=args[0];

if(option=="add"){
    let desc=args.indexOf("--description");// it just giv the index of the description dont contain the description 
    let amount=args.indexOf("--amount");
    let date=new Date().toISOString().split("T")[0];


    let description;
    let total;
    if(desc==-1 || amount==-1){
        description=args[1];
        total=Number(args[2]);
    }
    else {
         description=args[desc+1];
        total=Number(args[amount+1]);
    }
    if(description==undefined || total==undefined || isNaN(total)){ 
        console.log("please provide a valid information");return;
    }
    let expense={};
    expense.description=description;
    expense.amount=total;
    let next=all.length;
    expense.id=++next;
    expense.date=date;
    all.push(expense);
    fs.writeFileSync('data.json',JSON.stringify(all,null,2)); // it adds the indetation like not everything in a single line
    console.log("the description is added sucess fully ");
}

if(option=="list"){
    if(all.length==0){
        console.log("the expense  list is empty ");
        return;
    }
    console.log("all the lists are here");
    console.log("id\tdate\tdescription\tamount");
    all.forEach(element => {
        console.log(`${element.id}\t${element.date}\t${element.description }\t$ ${element.amount}`);
    });
}

if(option=="summary" &&args[1]==undefined){
    if(all.length==0){
        console.log("the expense  list is empty ");
        return;
    }
    let total=0;
    all.forEach((ele)=>{
        total+=Number(ele.amount);
    })
    console.log(`the total amount that you spend is ${total}`);
}

if(option=="delete"){
    const id=args.indexOf( "--id");
    let index=0;
    if(id==-1){
        index=Number(args[1]);
    }
    else {
        index=Number(args[id+1]);
    }
    if(all.length==0){
        console.log("the expense  list is empty ");
        return;
    }
    all.splice(index,1);
    fs.writeFileSync('data.json',JSON.stringify(all,null,2));
    console.log("the expnse has been  deleted ");
}

if(option=="summary" &&args[1]!=undefined){

    if(all.length==0){
        console.log("the expense  list is empty ");
        return;
    }
    let date=args.indexOf("--month");
    let month;  
    if(date==-1){
        month=Number(args[1]);
    }
    else {
        month=Number(args[date+1]);
    }
    if(!month || month>12 || month<1){
        console.log("enter the correct month");
        return;
    }
    let total=0;
    for(const exp of all){
        let expmonth=new Date(exp.date).getMonth()+1;
        if(expmonth==month){
            total+=Number(exp.amount);
        }
    }
    console.log(`the total expensive of the month ${month} is ${total}`);

}