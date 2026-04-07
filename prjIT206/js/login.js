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

let form=document.querySelector("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let email = emailElement.value.trim();
    let password = passwordElement.value.trim();

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Email hoặc mật khẩu không đúng!"
        });
        return;
    } else {
        localStorage.setItem("currentUser", JSON.stringify(user));
        Swal.fire({
            icon: "success",
            title: "Đăng nhập thành công",
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            window.location.href = "index.html";
        });
    }
});