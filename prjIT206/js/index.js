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
let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let monthlyCategories= [];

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
const saveBudget = () => {
    localStorage.setItem("Budgets", JSON.stringify(monthlyCategories));
};

const getBudget = () => {
    let dataBudget = localStorage.getItem("Budgets");
    if (dataBudget) {
        monthlyCategories = JSON.parse(dataBudget);
    }
};
getBudget();

let userMenu = document.getElementById("userMenu");

userMenu.addEventListener("change", () => {
    if (userMenu.value === "logout") {
        Swal.fire({
            title: "Bạn có chắc muốn đăng xuất?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Đăng xuất",
            cancelButtonText: "Hủy"
        }).then((e) => {
            if (e.isConfirmed) {
                localStorage.removeItem("currentUser");
                Swal.fire({
                    icon: "success",
                    title: "Đăng xuất thành công",
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    window.location.href = "login.html";
                });
            } else {
                userMenu.value = "profile"; 
            }
        });
    }
});


let monthElement=document.getElementById("month");
let moneyElement=document.getElementById("money");
// let spentElement = document.getElementById("spent");
const up = () => {
    let month = monthElement.value.trim();
    let money = +moneyElement.value.trim();

    if (!month) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Vui lòng chọn tháng",
        });
        return;
    }

    if (!money || money <= 0) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Vui lòng nhập số tiền hợp lệ",
        });
        return;
    }

    let index = monthlyCategories.findIndex(
        e => e.month === month && e.userId === currentUser.id
    );

    if (index !== -1) {
        monthlyCategories[index].moneyInput = money;
        monthlyCategories[index].remain =
            money - monthlyCategories[index].spent;
    } else {
        let budget = {
            id: monthlyCategories.length + 1,
            userId: currentUser.id,
            month: month,
            moneyInput: money,
            spent: 0,
            remain: money,
        };
        monthlyCategories.push(budget);
    }

    saveBudget();
    render();

  
    moneyElement.value = "";
    // monthElement.value = "";
    // remainElement.innerText = "0 VND";
};
let remainElement = document.getElementById("remainElement");
let result = document.getElementById("result");

const render = () => {
    if (monthlyCategories.length === 0) return;

    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

   let list = monthlyCategories.filter(e => e.userId === currentUser.id);

list.forEach((e) => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${e.id}</td>
            <td>${e.month}</td>
            <td>${e.moneyInput} VND</td>
            <td>0 VND</td>
        <td>
            ${e.remain} VND
         </td>
        `;

        tbody.appendChild(tr);
    });
    let monthly = monthlyCategories.filter(e => e.userId === currentUser.id);

let month = monthElement.value;

let budget = monthlyCategories.find(e =>
    e.month === month && e.userId === currentUser.id
);

if (!budget) {
    remainElement.innerText = "Chưa có dữ liệu";
    return;
}

remainElement.innerText =
    budget.remain.toLocaleString("vi-VN") + " VND";

remainElement.style.color =
    budget.remain < 0 ? "red" : "green";
     
};

// getBudget();
render();

