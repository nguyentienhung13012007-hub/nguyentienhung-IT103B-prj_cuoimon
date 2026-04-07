let users = [
    {
        id: 1,
        fullName: "Nguyễn Văn A",
        email: "nguyenvana@gmail.com",
        password: "123456",
        phone: "0987654321",
        gender: true,
        status: true
    },
    {
        id: 2,
        fullName: "Phạm Thị B",
        email: "phamthib@gmail.com",
        password: "123456",
        phone: "0987654321",
        gender: false,
        status: true
    }
];

const save = () => {
    localStorage.setItem("users", JSON.stringify(users));
};

const get = () => {
    let data = localStorage.getItem("users");
    if (data) {
        users = JSON.parse(data);
    }
};

get();

let emailElement = document.getElementById("email");
let passwordElement = document.getElementById("password");
let rePasswordElement = document.getElementById("rePassword");

let form = document.querySelector("form");

const isValidEmail = (email) => {
    return email.includes("@") && email.includes(".");
};
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let email = emailElement.value.trim();
    let password = passwordElement.value.trim();
    let rePassword = rePasswordElement.value.trim();

    if (!email) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "email Không được để trống!"
        });
        return;
    }

    
   
    if (!isValidEmail(email)) {
         Swal.fire({
            icon: "error",
            title: "Email sai",
            text: "Email không đúng định dạng!"
        });
        return;
    }

    let isExist = users.some(user => user.email === email);
    if (isExist) {
        Swal.fire({
            icon: "error",
            title: "Trùng email",
            text: "Email đã tồn tại!"
        });
        return;
    }
if ( !password) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: " nhập lại mật khẩu Không được để trống!"
        });
        return;
    }

    if (password.length < 6) {
       Swal.fire({
            icon: "warning",
            title: "Mật khẩu yếu",
            text: "Phải >= 6 ký tự"
        });
        return;
    }
    
     if (!rePassword) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: " nhập lại mật khẩu Không được để trống!"
        });
        return;
    }


    if (password !== rePassword) {
        Swal.fire({
            icon: "error",
            title: "Sai mật khẩu",
            text: "Mật khẩu nhập lại không khớp!"
        });
        return;
    }

    let newUser = {
        id: users.length + 1,
        fullName: "User mới",
        email: email,
        password: password,
        phone: "",
        gender: true,
        status: true
    };

    users.push(newUser);
    save();


    Swal.fire({
    icon: "success",
    title: "Đăng ký thành công ",
    timer: 1000,
    // showConfirmButton: false,
}).then(() => {
    window.location.href = "login.html";
});
});