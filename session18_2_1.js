let products= [
    {id : 1, name : "Milk", count : 100},
    {id : 2, name : "Orange", count : 100},
    {id : 3, name : "Butter", count : 100},
];
let newProducts= {
    id: 4,name :"Banana", count : 100
};
products.push(newProducts);

products.splice(findIndex("id",2),1);

products[findIndex("id",3)].count= 0

let find =findIndex("name","Butter");
if (find!== -1){
    console.log(`id : ${products[find].id}`);
    console.log(`name : ${products[find].name}`)
    console.log(`count : ${products[find].count}`);
}else{
    console.log("Không có dữ liệu bạn tìm kiếm");
}







console.log(products);

function findIndex(findKey,findValue){
    let index = -1;
    index =products.findIndex(function(el){
        return el[findKey]=== findValue
    });
    return index;
}