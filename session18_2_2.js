let session = [
    { id: 1, name: "HTML", complete: false },
    { id: 2, name: "CSS", complete: false },
    { id: 3, name: "Basic of javascript", complete: false },
    { id: 4, name: "Node package Manager (npm)", complete: false },
    { id: 5, name: "Git", complete: false }
]
 let control=true;
while(control ===true){
let input = prompt("Nhập C/R/U/D để điều khiển");

switch (input) {
    case "C":
        let newSubject = prompt("Nhập khóa học mới vào");
        let newComplete = prompt("Nhập complete");
        let newSession = {
            id: session[session.length - 1].id + 1,
            name: newSubject,
            complete: newComplete,
        };
        session.push(newSession);
        show();
        break;
    case "R":
        show();
        break;
    case "U":
        let oldSubject = prompt("Nhập khóa học muốn thay đổi");
        let updateSubject = prompt("Nhập tên khóa học mới");
        let updateComplete = prompt("Nhập complete mới");
        let index = findIndex(oldSubject);
        if (index !== -1) {
            session[index].name = updateSubject;
            session[index].complete = updateComplete;
            show();
        } else {
            console.log("Không tìm thấy khóa học muốn thay đổi");
        }
        break;
    case "D":
        let deleteSubject= prompt("Nhập khóa học muốn xóa");
        let deleteIndex = findIndex(deleteSubject);
        if(deleteIndex!== -1){
            session.splice(deleteIndex,1);
            show();
        }else{
            console.log("Không tìm thấy khóa học muốn xóa");
        }
        break;
    case "E":
        console.log("Cảm ơn bạn đã đến với Rikkei Academy");
        show();
        control= false;
        break;
}}

function findIndex(find) {
    let index = -1;
    index = session.findIndex(function (el) {
        return el.name === find;
    });return index;
}



function show() {
    for (let key of session) {
        console.log(`
    ${key.id}. ${key.name}
    Complete: ${key.complete}`)
    }
}