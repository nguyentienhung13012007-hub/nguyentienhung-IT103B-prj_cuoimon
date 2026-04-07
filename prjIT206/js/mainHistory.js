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

let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let monthlyCategories = [];

const saveBudget = () => {
    localStorage.setItem("Budgets", JSON.stringify(monthlyCategories));
};

const getBudget = () => {
    let dataBudget = localStorage.getItem("Budgets");
    if (dataBudget) {
       monthlyCategories = JSON.parse(dataBudget).filter(e => e.userId === currentUser.id);
    }
};
getBudget();

let monthElement = document.getElementById("month");
let remainElement = document.getElementById("remainElement");

const searchBudget = () => {
    let month = monthElement.value;

    let budget = monthlyCategories.find(e => e.month === month);

    if (!budget) {
        remainElement.innerText = "Chưa có dữ liệu";
       
        // Swal.fire({
        //     icon: "error",
        //     title: "Lỗi",
        //     text: "Tháng này chưa có ngân sách"
        // });
        return;
    }

    remainElement.innerText =
        budget.remain.toLocaleString("vi-VN") + " VND";
};

monthElement.addEventListener("change", () => {
    renderSelect();
render();
searchBudget();
});



let catagoris = [];

const saveCatagory = () => {
    localStorage.setItem("catagoris", JSON.stringify(catagoris));
};

const getCatagory = () => {
    let data = localStorage.getItem("catagoris");
    if (data) {
        catagoris = JSON.parse(data).filter(e => e.userId === currentUser.id);
    }
};
getCatagory();



let catagoryElement = document.getElementById("list-catagories");

const renderSelect = () => {
    let month = monthElement.value;

    let list = !month
        ? catagoris
        : catagoris.filter(c => c.month === month);

    catagoryElement.innerHTML = `
        <option value="">-- chọn danh mục --</option>
    `;

    list.forEach(c => {
        catagoryElement.innerHTML += `
            <option value="${c.id}">${c.catagoryName}</option>
        `;
    });
    catagoryElement.value = "";
};


let transactions = [];

const saveHistory = () => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
};

const getHistory = () => {
    let data = localStorage.getItem("transactions");
    if (data) {
      transactions = JSON.parse(data).filter(e => e.userId === currentUser.id);
    }
};
getHistory();

let moneyElement = document.getElementById("amount");
let noteElement = document.getElementById("description");

const addTransaction = () => {
    let amount = +moneyElement.value;
    let description = noteElement.value;
    let month = monthElement.value;
    let categoryId = Number(catagoryElement.value);
    let createdDate = new Date();
if (!month) {
    Swal.fire({
        icon: "error",
        title: "Lỗi",
text: "Vui lòng chọn tháng"
    });
    return;
}
    if (!amount || amount <= 0) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Nhập số tiền hợp lệ"
        });
        return;
    }
if (!catagoryElement.value) {
    Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Vui lòng chọn danh mục"
    });
    return;
}
    let budget = monthlyCategories.find(e => e.month === month);
    if (!budget) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Chưa có ngân sách tháng"
        });
        return;
    }

    let category = catagoris.find(e => Number(e.id) === categoryId);
let remainCategory = category.limit - category.spent;
    if (!category) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Danh mục không tồn tại"
        });
        return;
    }

    if (amount > remainCategory) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Vượt ngân sách của danh mục"
        });
        return;
    }

    let newTransaction = {
        id: Date.now(),
        userId: currentUser.id,
        createdDate: createdDate,
        total: amount,
        description: description,
        categoryId: category.id,
        month: month
    };

    budget.spent += amount;
    budget.remain -= amount;

    if (category) {
        category.spent += amount;
    }

    transactions.push(newTransaction);

    saveHistory();
    saveBudget();
    saveCatagory();

    searchBudget();
    render();
moneyElement.value = "";
    noteElement.value = "";
    catagoryElement.value = "";
    Swal.fire({
        icon: "success",
        title: "Hoàn thành",
        text: "Đã thêm thành công"
    });
};


let sortElement = document.getElementById("sort");
const render = () => {
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    let searchElement = document.getElementById("search");

    let month = monthElement.value;
    let keyword = searchElement ? searchElement.value.trim().toLowerCase() : "";

    // lọc theo tháng
let list = transactions.filter(e => e.month === month && e.userId === currentUser.id);


    // if (keyword !== "") {
    //     list = list.filter(item => {
    //         let category = catagoris.find(c => c.id === item.categoryId);
    //         // let name = category ? category.catagoryName.toLowerCase() : "";

    //         return name.includes(keyword) ||
    //                item.description.toLowerCase().includes(keyword);
    //     });
    // }
    if (keyword !== "") {
    list = list.filter(item => item.description.toLowerCase().includes(keyword));
}
    let sort = sortElement ? sortElement.value : "";

    if (sort === "price-asc") {
        list.sort((a, b) => a.total - b.total);
    } else if (sort === "price-desc") {
        list.sort((a, b) => b.total - a.total);
    }

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5">Không tìm thấy</td></tr>`;
        return;
    }

    list.forEach((item, index) => {
        let category = catagoris.find(c => c.id === item.categoryId);

        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${category ? category.catagoryName : "Không có"}</td>
            <td>${Number(item.total).toLocaleString("vi-VN")} VND</td>
            <td>${item.description || ""}</td>
            <td>
                <button onclick="deleted(${item.id})">
                    <img src="../assets/Vector (4).png">
                </button>
            </td>
        </tr>
        `;
    });
};
// xóa
const deleted = (id) => {
    Swal.fire({
        title: "Bạn có chắc muốn xóa?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy"
    }).then(result => {
        if (!result.isConfirmed) return;

        let index = transactions.findIndex(e => e.id === id);
        if (index === -1) return;

        let item = transactions[index];

        let budget = monthlyCategories.find(e => e.month === item.month && e.userId === currentUser.id);
let category = catagoris.find(e => e.id === item.categoryId && e.userId === currentUser.id);
        if (budget) {
            budget.spent -= item.total;
            budget.remain += item.total;
        }

        if (category) {
            category.spent -= item.total;
        }

        transactions.splice(index, 1);

        saveHistory();
        saveBudget();
        saveCatagory();

        render();
        searchBudget();
    });
};

let searchElement = document.getElementById("search");

if (searchElement) {
    searchElement.addEventListener("input", () => {
        render();
    });
}
if (sortElement) {
    sortElement.addEventListener("change", () => {
        render();
    });
}
renderSelect();
render();
searchBudget();