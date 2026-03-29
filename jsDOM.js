/*
    Tập thẻ view (output): div, section,article, nav ...

    .innerHTML: Thay đổi nội dung giữa 2 thẻ đóng mở <div>innerHTML</div>
    .innerText: Nội dung phần văn bản
    .className: class của thẻ

*/
//DOMh3
let tagH3 = document.getElementById('content');
tagH3.innerHTML = 'Hello cybersoft bc 93';

tagH3.className = 'alert alert-success my-2';
tagH3.style.fontSize = '50px';

let tagImg = document.getElementById('hinh anh');
tagImg.src = '/img/h2.jpg';
tagImg.style.width = '200px';
tagImg.style.height = '200px';
tagImg.style.objectFit = 'cover';
tagImg.style.objectPosition = 'center';

let tagInput = document.getElementById('text');
tagInput.value = 'abc';
tagInput.placeholder = 'Nhập vào nội dung';

/*
    function (hàm): Là đoạn code được xây dựng sẵn -> khi gọi hàm thì sẽ thực thi

    function [function_name] () {
        //process: đoạn code được thực thi khi gọi hàm

    } 
    function_name(); //Gọi hàm
*/

function thaydoinoidung() {
    let tagH3 = document.getElementById('content');
    tagH3.innerHTML= '<b>Hello Cybersoft news</b>'
    
}