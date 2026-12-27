let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.querySelector(".inputs small");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let mood = "create";
let tmp;

function getTotal() {
  if(price.value != ""){
    let valueTotal = 
    Number(price.value) + Number(taxes.value) + Number(ads.value) - Number(discount.value);
    
    total.innerHTML = valueTotal;
    total.style.backgroundColor = "#1E9D05";
  }else {
    total.innerHTML = "";
    total.style.backgroundColor = "#9D0F05";
  }
}


// create data
let dataPro;
if(localStorage.product != null){
  dataPro = JSON.parse(localStorage.product);
}else{
  dataPro = [];
}

submit.onclick = () => {
  let newData = {
    title: title.value.trim().toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.trim().toLowerCase()
  };
  
  
  
  
  
  
  if(title.value != ""
  && price.value != ""
  && category.value != ""
  && count.value < 101){
    if (mood == "create") {
      if (newData.count > 1) {
        for (let i = 0; i < +newData.count; i++) {
        dataPro.push(newData);
        }
      } else {
        dataPro.push(newData);
      }
    }else{
      dataPro[tmp].title = title.value;
      dataPro[tmp].price = price.value;
      dataPro[tmp].taxes = taxes.value;
      dataPro[tmp].ads = ads.value;
      dataPro[tmp].discount = discount.value;
      getTotal();
      dataPro[tmp].total = total.innerHTML;
  
      dataPro[tmp].category = category.value;
      count.style.display = "block";
      submit.innerHTML = "أنشاء";
      mood = "create";
    }
    clearInputs();
    trueInput();
  }else{
    falseInput();
  }
  
  
  
  localStorage.setItem("product", JSON.stringify(dataPro));
  
  showData();
};

// clear inputs
function clearInputs() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  total.style.backgroundColor = "#9D0F05";
  count.value = "";
  category.value = "";
};

// read data

function showData() {
  let table = "";
  for(let i = 0; i < dataPro.length; i++){
    table += `
      <tr>
        <td>${i + 1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updateData(${i})" id="update">تعديل</button></td>
        <td><button onclick="deleteData(${i})" id="delete">حدف</button></td>
      </tr>
    `;
  }
  document.getElementById("tbody").innerHTML = table;
  let conDelete = document.getElementsByClassName("conDelete")[0];
  
    if(dataPro.length > 0){
      conDelete.innerHTML = `
      <button onclick="deleteAll()" id="deleteAll">حدف الكل (${dataPro.length})</button>
    `;
    }else{
      conDelete.innerHTML = "";
    }
  
  
  
};
showData();



// delete
function deleteData(i) {
  dataPro.splice(i,1);
  localStorage.product = JSON.stringify(dataPro);
  showData();
};
function deleteAll() {
  dataPro.splice(0);
  localStorage.clear("product");
  showData();
};

// count

// update
function updateData(i) {
  mood = "update";
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  getTotal();
  count.style.display = "none";
  category.value = dataPro[i].category;
  submit.innerHTML = "تعديل";
  tmp = i;
};

// search
let searchMood = "العنوان";
function getMoodSearch(id) {
  let search = document.getElementById("search");
  if(id == "searchTitle"){
    searchMood = "العنوان";
  }else{
    searchMood = "الصنف";
  }
  search.placeholder = "بحث بواسطة " + searchMood;
  search.focus();
  search.value = "";
  showData();
};

function searchData(value) {
  let table = "";
  for(let i = 0; i < dataPro.length; i++)
  {
  if(searchMood == "العنوان"){
      if(dataPro[i].title.includes(value.trim().toLowerCase())){
          table += `
            <tr>
              <td>${i}</td>
              <td>${dataPro[i].title}</td>
              <td>${dataPro[i].price}</td>
              <td>${dataPro[i].taxes}</td>
              <td>${dataPro[i].ads}</td>
              <td>${dataPro[i].discount}</td>
              <td>${dataPro[i].total}</td>
              <td>${dataPro[i].category}</td>
              <td><button onclick="updateData(${i})" id="update">تعديل</button></td>
              <td><button onclick="deleteData(${i})" id="delete">حدف</button></td>
            </tr>`;
      }
    
  }else{
      if(dataPro[i].category.includes(value.trim().toLowerCase())){
        table += `
            <tr>
              <td>${i}</td>
              <td>${dataPro[i].title}</td>
              <td>${dataPro[i].price}</td>
              <td>${dataPro[i].taxes}</td>
              <td>${dataPro[i].ads}</td>
              <td>${dataPro[i].discount}</td>
              <td>${dataPro[i].total}</td>
              <td>${dataPro[i].category}</td>
              <td><button onclick="updateData(${i})" id="update">تعديل</button></td>
              <td><button onclick="deleteData(${i})" id="delete">حدف</button></td>
            </tr>`;
    }
  }
  }
  document.getElementById("tbody").innerHTML = table;
};
// style a inputs
function trueInput() {
  let inputs = [
    title,
    price,
    taxes,
    ads,
    discount,
    total,
    count,
    category,
    submit
  ];
  inputs.forEach((input)=>{
    input.classList.add("trueInput");
  });
  setTimeout(()=>{
    inputs.forEach((input) => {
      input.classList.remove("trueInput");
    });
  },1200);
}
function falseInput() {
  let inputs = [
    title,
    price,
    taxes,
    ads,
    discount,
    total,
    count,
    category,
    submit
  ];
  inputs.forEach((input)=>{
    input.classList.add("falseInput");
  });
  title.placeholder = "أرجو كتابة العنوان!";
  price.placeholder = "أكتب السعر!";
  category.placeholder = "أرجو كتابة صنف المنتج!";
  setTimeout(()=>{
    inputs.forEach((input) => {
      input.classList.remove("falseInput");
    });
    title.placeholder = "عنوان";
    price.placeholder = "السعر";
    category.placeholder = "الصنف";
  },1200);
}