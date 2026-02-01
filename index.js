let monthly = 350;
console.log('سعر الاشتراك الشهرى: ' + monthly);
let numberOfMonth = +prompt('ادخل عدد الشهور');

let total = numberOfMonth * monthly;
console.log('السعر الاصلى: ' + total);

if (numberOfMonth >= 6 && numberOfMonth < 12) {
    total = total - (10/100) * total;
    console.log('السعر بعد خصم 10%: ' + total);
}else if (numberOfMonth >= 12) {
    total = total - (15/100) * total;
    console.log('السعر بعد خصم 15%: ' + total);
}

let personalTraining = confirm('هل تريد تدريب شخصى (200EGP): ');

if (personalTraining == true) {
    total = total + 200;
    console.log('تم اضافه تدريب شخصى مقابل 200EGP: ' + total);
}else {
    console.log('لم يتم اضافه تدريب شخصى');
}

let vat = total * (14/100);
console.log('سعر الضريبه: ' + vat);
total = total + vat; 
console.log('السعر الاجمالى: ' + total);