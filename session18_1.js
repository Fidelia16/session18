let person= {
    name : "Nguyễn Văn B",
    age : 20,
    address : "TPHCM"
};
console.log(`tên : ${person.name}`);
console.log(`tuổi : ${person.age}`);
console.log(`địa chỉ : ${person.address}`);

let student = {
    id : 1,
    name : "Nguyễn Văn A",
    gender : "nam",
    age : 20,
    mark : 8,
};
let newStudent={
    id : 2,
    name : "Nguyễn Văn C",
    gender : "nam",
    age : 20,
    mark :9,
};
let students =[student,newStudent];
console.log("Tên các học sinh có trong danh sách");
console.log(`${students[0].name}`);
console.log(`${students[1].name}`);

let maxScoreStudent = students[0];
for(let i =1; i<students.length;i++){
    students[i].mark> maxScoreStudent.mark;
    maxScoreStudent = students[i];
}
console.log(`Học sinh có điểm số cao nhất là ${maxScoreStudent.name}`);
console.log(`Điểm số của học sinh đó là ${maxScoreStudent.mark}`);
