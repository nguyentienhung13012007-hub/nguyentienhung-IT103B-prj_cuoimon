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
let monthlyCategories=[];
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
let remainElement=document.getElementById("remainElement");
let monthElemnet=document.getElementById("month");

const searchBudget = () => {
    let month = monthElemnet.value.trim();
    let budget = monthlyCategories.find(
        e => e.month === month && e.userId === currentUser.id
    );

    if (!budget) {
        remainElement.innerText = "Chưa có dữ liệu";
         Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Tháng này chưa có ngân sách,vui lòng nhập trước!"
        });
        return;
    }

    remainElement.innerText = budget.remain.toLocaleString("vi-VN") + " VND";
};
monthElemnet.addEventListener("change", () => {
    searchBudget();
    render();
});

// thêm danh mục 
let catagoris=[];
const saveCatagory = () => {
localStorage.setItem("catagoris", JSON.stringify(catagoris));
};

const getCatagory = () => {
    let dataCatagory = localStorage.getItem("catagoris");
    if (dataCatagory) {
        catagoris = JSON.parse(dataCatagory);
    }
};
getCatagory();
let catagoryElement=document.getElementById("catagoryList");
let limitElement=document.getElementById("limit");
const submit = () => {
    let catagory = catagoryElement.value.trim();
    let limit = limitElement.value.trim();
    let month = monthElemnet.value;

    if (!month) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Vui lòng chọn tháng"
        });
        return;
    }
if(!catagory){
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Vui lòng chọn danh mục"
        });
        return;
}
      if (!limit || limit < 0) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Vui lòng nhập số tiền hợp lệ",
        });
        return;
    }
let checkBudget = monthlyCategories.find(e => e.month === month);

if (!checkBudget) {
    Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Tháng này chưa có ngân sách, vui lòng nhập trước!"
    });
    return;
}
let check = catagoris.find(
    e => e.userId === currentUser.id && e.catagoryName === catagory && e.month === month
);

if (check) {
    Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Danh mục đã tồn tại",
    });
    return;
}
    let newCategory = {
        id: catagoris.length + 1,
            userId: currentUser.id,
        catagoryName: catagory,
        limit: +limit,
        month: month,
        spent: 0,
     
    };

    catagoris.push(newCategory);
    saveCatagory();
    render();
    limitElement.value="";
    catagoryElement.value="";
};
const render = () => {
    let month = monthElemnet.value;
    let container = document.getElementById("listCatagory");
    container.innerHTML = "";

    if (!currentUser) return;

    // Lọc theo user và tháng
    let list = catagoris.filter(e => e.userId === currentUser.id && e.month === month);

    if (list.length === 0) {
        container.innerHTML = "<p>Chưa có danh mục</p>";
        return;
    }

    list.forEach(e => {
        let div = document.createElement("div");
        div.classList.add("cat-item");
        let remain = e.limit - e.spent;

        div.innerHTML = `
            <div class="icon">
                <img src="../assets/Attach money (1).png" alt="">
            </div>
            <div>
                <p>${e.catagoryName}</p>
                <span>${remain.toLocaleString("vi-VN")} / ${e.limit.toLocaleString("vi-VN")} VND</span>
            </div>
            <button class="close" onclick="deleteCategory(${e.id})">
                <img src="../assets/Close.png" alt="">  
            </button>
            <button class="update" onclick="searchId(${e.id})">
                <img src="../assets/Mode edit.png" alt="">
            </button>
        `;
        container.appendChild(div);
    });
};
// hàm xóa 
const deleteCategory = (id) => {
    Swal.fire({
        title: "Bạn có chắc muốn xóa?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy"
    }).then(e => {
        if (e.isConfirmed) {
            let index = catagoris.findIndex(e => e.id === id);

            if (index !== -1) {
                catagoris.splice(index, 1);
                saveCatagory();
                render();
            }
        }
    });
};
let idEdit;
// đổ dữ liệu
let btnAdd = document.getElementById("add");
let btnSave = document.getElementById("save");
const searchId = (id) => {
     Swal.fire({
        title: "Bạn có chắc muốn sửa?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sửa",
        cancelButtonText: "Hủy"
    }).then(e => {
        if (e.isConfirmed) {
             idEdit = id;
let findCatagory = catagoris.find(e => e.id === id && e.userId === currentUser.id);
btnSave.style.display="inline-block";
btnSave.style.background="#4F46E5";
btnSave.style.color="white";
btnAdd.style.display="none";
    if (findCatagory) {
        catagoryElement.value = findCatagory.catagoryName;
        limitElement.value = findCatagory.limit;
    }
        }
    });
   
};

// update

const updateCatagory = () => {
    let catagoryIndex = catagoris.findIndex(e => e.id === idEdit);

    if (catagoryIndex !== -1) {
        catagoris[catagoryIndex].catagoryName = catagoryElement.value;
        catagoris[catagoryIndex].limit = +limitElement.value;

        saveCatagory();
        render();
btnSave.style.display = "none";
btnAdd.style.display = "inline-block";
        catagoryElement.value = "";
        limitElement.value = "";
        idEdit = null;
    }
};