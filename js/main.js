// global index
var index;
// regeeeeeeeeeeeeeeeeeex
var nameRegex= /^[\u0600-\u06FFa-zA-Z ]{2,}$/
var phoneRegex=/^01[0125][0-9]{8}$/
var emailRegex=/^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/
// regex paragraph
var p_nRegex = document.getElementById("nRegex")
var p_pRegex = document.getElementById("pRegex")
var p_eRegex = document.getElementById("eRegex")

// fav and eme check
var fav_checked=
  "<span class=\"star d-flex justify-content-center align-items-center\">\
    <i class=\"fa-solid fa-star text-warning\"></i>\
  </span>"
  ;
var fav_not_checked=
  "<span class=\"star d-flex justify-content-center align-items-center\">\
    <i class=\"fa-regular fa-star text-warning\"></i>\
  </span>"
var eme_checked=
  "<span class=\"heart rounded-2 d-flex justify-content-center align-items-center\">\
    <i class=\"fa-solid fa-heart-pulse text-danger\"></i>\
  </span>";
var eme_not_checked=
  "<span class=\"heart rounded-2 d-flex justify-content-center align-items-center\">\
    <i class=\"fa-regular fa-heart text-danger\"></i>\
  </span>";
// declaretion of buttons
var add = document.getElementById("add");
var light_box = document.getElementById("light_box");
var btn_close = document.getElementById("btn_close");
var save = document.getElementById("save");
var update = document.getElementById("update");
var cancel = document.getElementById("cancel");
var toggle_fav = document.querySelector(".toggle_fav");
var toggle_eme = document.querySelector(".toggle_eme");
var btn_edit = document.querySelectorAll(".btn_edit");
var btn_delete = document.querySelectorAll(".btn_delete");
// declaretion of places
var contacts = document.getElementById("contacts");
var favorites_contact = document.getElementById("favorites_contact");
var emergency_contacts = document.getElementById("emergency_contacts");
var manage_number = document.getElementById("manage_number");
// declaretion of inputs
var get_url = document.getElementById("get_url");
var cName = document.getElementById("cName");
var cNumber = document.getElementById("cNumber");
var cEmail = document.getElementById("cEmail");
var cAddress = document.getElementById("cAddress");
var cGroup = document.getElementById("cGroup");
var cNotes = document.getElementById("cNotes");
var ch_favorite = document.getElementById("ch_favorite");
var ch_emergency = document.getElementById("ch_emergency");
// number of contacts
var profile = document.getElementById("profile");
var total_contact=document.getElementById("total_contact");
var number_fav=document.getElementById("number_fav");
var number_eme=document.getElementById("number_eme");
// declaretion of arrays
var all_contact;
var fav_contact;
var eme_contact;
if(localStorage.getItem("all_contact")){
    all_contact=JSON.parse(localStorage.getItem("all_contact"));
    display_contact(all_contact);
    update_favorites();
    update_emergency();
  }else{
    all_contact = [];
    fav_contact = [];
    eme_contact = [];
    contacts.innerHTML=`
    <div class="text-center py-4 gap-2 d-flex flex-column align-items-center">
      <span class="mb-4"> <i class="fa-solid fa-address-book text-muted fs-3"></i>  </span>
      <p class="mb-0 fw-bold text-secondary">No contacts found</p>
      <p class="mb-0 fs-xs-12 fs-sm-12  text-muted fw-600 ">Click "Add Contact" to get started</p>
    </div>
    `
}
manage_number.innerHTML=all_contact.length;
if(fav_contact.length>0){
  display_favorites_contact(fav_contact);
}else{
    favorites_contact.innerHTML=`<p class="mb-0 fs-xs-14 fs-sm-14 py-4 text-muted text-center" >No favorites yet</p>`
}
if(eme_contact.length>0){
  display_emergency_contacts(eme_contact);
}else{
  emergency_contacts.innerHTML=`<p class="mb-0 fs-xs-14 fs-sm-14 py-4 text-muted text-center" >No emergency contacts</p>`
}
update_counter();




// eveeeeeeeeeeents
save.addEventListener("click", function () {
  if(name_required() && name_validation() && phone_required() && phone_validation() && email_validation() && check_dublicate()){
    all_contact.push({
    img: get_url.files.length > 0 ? get_url.files[0].name : "",
      name: cName.value,
      phone: cNumber.value,
      email: cEmail.value,
      address: cAddress.value,
      group: cGroup.value,
      notes: cNotes.value,
      cFav:ch_favorite.checked,
      cEme:ch_emergency.checked
    });
    update_all_contacts();
    update_favorites();
    update_emergency();
    display_contact(all_contact);
    display_favorites_contact(fav_contact);
    display_emergency_contacts(eme_contact);
    close_light_box();
    reset_inputs();
    update_counter();
    save_success();
  }else if(name_required()===false){
    Swal.fire({
    icon: "error",
    title: "Missing Name",
    text: "Please enter a name for the contact!",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }else if(name_validation()===false){
    Swal.fire({
    icon: "error",
    title: "Invalid name",
    text: "Please enter a valid name",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }else if(phone_required()===false){
    Swal.fire({
      icon: "error",
      title: "Missing phone",
      text: "Please enter a phone number for the contact!",
      customClass: {
        popup: 'my-high-zindex'
      }
    });
  }else if(phone_validation()===false){
    Swal.fire({
    icon: "error",
    title: "Invalid phone",
    text: "Please enter a valid phone number",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }else if(email_validation()===false){
    Swal.fire({
    icon: "error",
    title: "Invalid Email",
    text: "Please enter a valid email address",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }
});

get_url.addEventListener("change", function () {
  if (this.files) {
    profile.innerHTML = `
      <img src="images/${get_url.files[0].name}" class="w-100 h-100 object-fit-cover rounded-circle">
    `;
        all_contact[index].img= get_url.files[0].name 
  }
});

add.addEventListener("click", open_light_box);

btn_close.addEventListener("click", close_light_box);

cancel.addEventListener("click", close_light_box);

contacts.addEventListener("click", function(e) {
  const deleteBtn = e.target.closest(".btn_delete");
  if(!deleteBtn) return;
  const index = Number(deleteBtn.dataset.index);
  delete_contact(index);

});

contacts.addEventListener("click", function(e) {
  const editBtn = e.target.closest(".btn_edit");
  if(!editBtn) return;
  index = Number(editBtn.dataset.index);
  edit_contact(index);
});

contacts.addEventListener("click", function(e) {
  const toggle_fav = e.target.closest(".toggle_fav");
  if(!toggle_fav) return;
  index = Number(toggle_fav.dataset.index);
  toggle_favorites(index);
});

contacts.addEventListener("click", function(e) {
  const toggle_eme = e.target.closest(".toggle_eme");
  if(!toggle_eme) return;
  index = Number(toggle_eme.dataset.index);
  toggle_emergency(index);
});

update.addEventListener("click",after_editing)




// functions
function open_light_box() {
  light_box.classList.replace("d-none", "d-flex");
}
function close_light_box() {
  light_box.classList.replace("d-flex", "d-none");
  reset_inputs();
}
function display_contact(arr) {
  if(all_contact.length>0){
    var box = "";
    for (var i = 0; i < arr.length; i++) {
        box+=`
        <div class="contact col-sm-6 rounded-4 p-3 ">
          <div class="inner d-flex flex-column gap-3">
            <div class="d-flex gap-3 align-items-center">
              <div class="contact_avatar rounded-3 position-relative">
                <span class="fav-icon position-absolute bg-warning border border-2 border-white rounded-circle ${arr[i].cFav ? "d-flex" : "d-none"}  align-items-center justify-content-center">
                  <i class="fa-solid fa-star text-white fs-xs-7 fs-sm-7"></i>
                </span>
                <span class="eme-icon position-absolute bg-danger border border-2 border-white rounded-circle ${arr[i].cEme ?"d-flex":"d-none"} align-items-center justify-content-center">
                  <i class="fa-solid fa-heart-pulse text-white fs-xs-7 fs-sm-7"></i>
                </span>
                ${
                  arr[i].img !== ""
                    ? `<img class="w-100 rounded-3" src="images/${arr[i].img}" alt="">`
                    : `<p class="text-uppercase fw-bolder rounded-3 bg-danger text-white d-flex justify-content-center align-items-center w-100 h-100">${arr[i].name[0]}</p>`
                }
              </div>
              <div>
                <p class="mb-2 fw-600">${arr[i].name}</p>
                <p class="mb-0 fs-xs-14 lh-xs-20 fs-sm-14 lh-sm-20 text-nuted">
                  <span class="me-2 bg-primary bg-opacity-25 p-1 rounded-2">
                    <i class="fa-solid fa-phone text-primary fs-xs-10 fs-sm-10 "></i>
                  </span>
                  <span class="text-muted">${arr[i].phone}</span>
                </p>
              </div>
            </div>
            <div class="fs-xs-14 lh-xs-20 fs-sm-14 lh-sm-20 d-flex align-items-center gap-2">
              <span class="mail_span rounded-2 d-flex justify-content-center align-items-center"><i class="fa-solid fa-envelope text-main fs-xs-10 fs-sm-10"></i></span>
              <span class="text-muted">${arr[i].email}</span>
            </div>
            <div class="fs-xs-14 lh-xs-20 fs-sm-14 lh-sm-20 d-flex align-items-center gap-2">
              <span class="phone_span rounded-2 bg-success bg-opacity-25 d-flex justify-content-center align-items-center"> <i class="fa-solid fa-location-dot text-success fs-xs-10 fs-sm-10"></i> </span>
              <span class="text-muted">${arr[i].address}</span>
              </div>
              <div>
              <span class="px-2 py-1 fs-xs-11 lh-xs-17 fs-sm-11 lh-sm-17 rounded-pill bg-primary bg-opacity-25 text-primary">${arr[i].group}</span>
              </div>
              <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center gap-2">
                <span class="call rounded-2 d-flex align-items-center justify-content-center">
                  <a href="tel:${arr[i].phone}" target="_blank" class="text-decoration-none">
                    <i class="fa-solid fa-phone fs-6 text-success"></i>
                  </a> 
                </span>
                <span class="send rounded-2 d-flex align-items-center justify-content-center">
                  <a href="mailto:${arr[i].email}" target="_blank" class="text-decoration-none">
                    <i class="fa-solid fa-envelope text-main fs-6"></i>
                  </a>   
                </span>                                             
              </div>
              <div class="d-flex align-items-center gap-3">
                <button data-index="${i}" class="toggle_fav text-decoration-none border-0">
                  <input id="star_check_${i}" ${arr[i].cFav ? "checked" :""} type="checkbox" class="visually-hidden">
                    <label for="star_check_${i}">                   
                      ${arr[i].cFav ? fav_checked : fav_not_checked}
                  </label>
                </button>
                <button data-index="${i}" class="toggle_eme text-decoration-none border-0">
                  <input id="heart_check_${i}" ${arr[i].cEme ? "checked" :""} type="checkbox" class="visually-hidden">
                    <label for="heart_check_${i}">
                      ${arr[i].cEme ? eme_checked : eme_not_checked}
                  </label>
                </button>
                <button data-index="${i}" class="btn_edit text-decoration-none border-0">
                  <span class="edit">
                    <i class="fa-solid fa-pencil text-muted"></i>
                  </span>
                </button>
                <button data-index="${i}" class="btn_delete text-decoration-none border-0">
                  <span class="delete">
                    <i class="fa-solid fa-trash text-muted"></i>
                  </span>
                </button>
              </div>
            </div>
            </div>
          </div>
        `
    }
    contacts.innerHTML=box
    manage_number.innerHTML=all_contact.length;

  }else{
    contacts.innerHTML=`
    <div class="text-center py-4 gap-2 d-flex flex-column align-items-center">
      <span class="mb-4"> <i class="fa-solid fa-address-book text-muted fs-3"></i>  </span>
      <p class="mb-0 fw-bold text-secondary">No contacts found</p>
      <p class="mb-0 fs-xs-12 fs-sm-12  text-muted fw-600 ">Click "Add Contact" to get started</p>
    </div>
    `
}

}
function display_favorites_contact(arr){
  if(fav_contact.length>0){
    var box=""
    for(var i=0; i<arr.length ;i++){
      box+=`
                                      <div class="favorites_contact">
                                      <div class="fav-contact d-flex align-items-center justify-content-between">
                                          <div class="d-flex gap-2 align-items-center">
                                              <div>
                                                  <span class="char_or_avatar gradiant_burble text-white d-flex justify-content-center align-items-center rounded-3">
                                                    ${
                                                      arr[i].img !== ""
                                                        ? `<img class="w-100 rounded-3" src="images/${arr[i].img}" alt="">`
                                                        : `<p class="mb-0 text-uppercase fw-bolder rounded-3 bg-primary text-white d-flex justify-content-center align-items-center w-100 h-100">${arr[i].name[0]}</p>`
                                                    }
                                                  </span>
                                              </div>
                                              <div>
                                                  <h3 class="mb-0 fs-xs-11 lh-xs-14 fs-sm-11 lh-sm-14 fs-xl-14 lh-xl-20 fw-500">${arr[i].name}</h3>
                                                  <p class="text-muted mb-0 fs-xs-10 lh-xs-15 fs-sm-10 lh-sm-15 fs-xl-12 lh-xl-16">${arr[i].phone}</p>
                                              </div>    
                                          </div>
                                          <div>
                                              <span class="call bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                                                  <a href="tel:${arr[i].phone}" target="_blank" class="text-decoration-none">
                                                      <i class="fa-solid fa-phone text-success fs-6"></i>
                                                  </a>   
                                              </span>  
                                          </div>
                                      </div>
                                  </div>
      `
    }
    favorites_contact.innerHTML=box;
  }else{
    favorites_contact.innerHTML=`<p class="mb-0 fs-xs-14 fs-sm-14 py-4 text-muted text-center" >No favorites yet</p>`
  }
}
function display_emergency_contacts(arr){
  if(eme_contact.length>0){
    var box=""
    for(var i=0; i<arr.length ;i++){
      box+=`
                                  <div class="Emergency_contact">
                                      <div class="eme-contact d-flex align-items-center justify-content-between">
                                          <div class="d-flex gap-2 align-items-center">
                                              <div >
                                                  <span class="char_or_avatar gradiant_burble text-white d-flex justify-content-center align-items-center rounded-3">
                                                    ${
                                                      arr[i].img !== ""
                                                        ? `<img class="w-100 rounded-3" src="images/${arr[i].img}" alt="">`
                                                        : `<p class="mb-0 text-uppercase fw-bolder rounded-3 bg-primary text-white d-flex justify-content-center align-items-center w-100 h-100">${arr[i].name[0]}</p>`
                                                    }
                                              </div>
                                              <div>
                                                  <h3 class="mb-0 fs-xs-11 lh-xs-14 fs-sm-11 lh-sm-14 fs-xl-14 lh-xl-20 fw-500">${arr[i].name}</h3>
                                                  <p class="text-muted mb-0 fs-xs-10 lh-xs-15 fs-sm-10 lh-sm-15 fs-xl-12 lh-xl-16">${arr[i].phone}</p>
                                              </div>    
                                          </div>
                                          <div>
                                              <span class="call bg-danger bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                                                  <a href="tel:${arr[i].phone}" target="_blank" class="text-decoration-none">
                                                      <i class="fa-solid fa-phone text-danger fs-6"></i>
                                                  </a>   
                                              </span> 
                                          </div>
                                      </div>
                                  </div>
      `
    }
    emergency_contacts.innerHTML=box;
  }else{
    emergency_contacts.innerHTML=`<p class="mb-0 fs-xs-14 fs-sm-14 py-4 text-muted text-center" >No emergency contacts</p>`
  }
}
function reset_inputs(){
  profile.innerHTML=`<i class="fa-solid fa-user fs-2 text-white"></i>`;
  cName.value="";
  cNumber.value="";
  cEmail.value="";
  cAddress.value="";
  cGroup.value="";
  cNotes.value="";
  ch_favorite.checked=false;
  ch_emergency.checked=false;
}
function update_favorites(){
  fav_contact=all_contact.filter((ele)=>{
    return ele.cFav;
})
}
function update_emergency(){
  eme_contact=all_contact.filter((ele)=>{
    return ele.cEme;
  })
}
function update_counter(){
  total_contact.innerHTML=all_contact.length
  number_fav.innerHTML=fav_contact.length
  number_eme.innerHTML=eme_contact.length
}
function update_all_contacts(){
    localStorage.setItem("all_contact",JSON.stringify(all_contact));
}
function delete_contact(index){
    Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${all_contact[index].name} ? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "rgba(104, 104, 104, 1)",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "contact has been deleted.",
          icon: "success"
        });
          all_contact.splice(index,1);
          update_all_contacts();
          update_favorites();
          update_emergency();
          display_contact(all_contact);
          display_favorites_contact(fav_contact);
          display_emergency_contacts(eme_contact);
          update_counter();
        }
    });
}
function edit_contact(index){
  open_light_box();
  if(all_contact[index].img != ""){
    profile.innerHTML= `<img src="images/${all_contact[index].img}" class="rounded-circle w-100 object-fit-cover"> `
  }else{
    profile.innerHTML= `<p class="mb-0 fw-bolder d-flex justify-content-center align-items-center text-capitalize">${all_contact[index].name[0]}</p>`
  }
  cName.value = all_contact[index].name
  cNumber.value = all_contact[index].phone
  cEmail.value = all_contact[index].email
  cAddress.value =all_contact[index].address
  cGroup.value = all_contact[index].group
  cNotes.value =all_contact[index].notes
  ch_favorite.checked = all_contact[index].cFav
  ch_emergency.checked = all_contact[index].cEme
  save.classList.add("d-none")
  update.classList.remove("d-none")
}
function after_editing(){
  if(name_required() && name_validation() && phone_required() && phone_validation() && email_validation() && check_dublicate_editing()){
    all_contact[index].name = cName.value
    all_contact[index].phone = cNumber.value 
    all_contact[index].email = cEmail.value
    all_contact[index].address = cAddress.value
    all_contact[index].group = cGroup.value
    all_contact[index].notes = cNotes.value 
    all_contact[index].cFav = ch_favorite.checked
    all_contact[index].cEme = ch_emergency.checked
    save.classList.remove("d-none")
    update.classList.add("d-none")
    close_light_box()
    update_all_contacts();
    update_favorites();
    update_emergency();
    display_contact(all_contact);
    display_favorites_contact(fav_contact);
    display_emergency_contacts(eme_contact);
    reset_inputs();
    update_counter();
    update_success();
  }else if(name_required()===false){
    Swal.fire({
    icon: "error",
    title: "Missing Name",
    text: "Please enter a name for the contact!",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }else if(name_validation()===false){
    Swal.fire({
    icon: "error",
    title: "Invalid name",
    text: "Please enter a valid name",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }else if(phone_required()===false){
    Swal.fire({
      icon: "error",
      title: "Missing phone",
      text: "Please enter a phone number for the contact!",
      customClass: {
        popup: 'my-high-zindex'
      }
    });
  }else if(phone_validation()===false){
    Swal.fire({
    icon: "error",
    title: "Invalid phone",
    text: "Please enter a valid phone number",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }else if(email_validation()===false){
    Swal.fire({
    icon: "error",
    title: "Invalid Email",
    text: "Please enter a valid email address",
    customClass: {
      popup: 'my-high-zindex'
    }
  });
  }
}
function toggle_favorites(index){
    all_contact[index].cFav=!all_contact[index].cFav;
    update_all_contacts();
    update_favorites();
    update_emergency();
    display_contact(all_contact);
    display_favorites_contact(fav_contact);
    display_emergency_contacts(eme_contact);
    update_counter();
}
function toggle_emergency(index){
    all_contact[index].cEme=!all_contact[index].cEme;
    update_all_contacts();
    update_favorites();
    update_emergency();
    display_contact(all_contact);
    display_favorites_contact(fav_contact);
    display_emergency_contacts(eme_contact);
    update_counter();
}
function save_success(){
  Swal.fire({
  position: "center",
  icon: "success",
  title: "contact has been added successfully",
  showConfirmButton: false,
  timer: 1500
});
}
function update_success(){
  Swal.fire({
  position: "center",
  icon: "success",
  title: "contact has been Updated successfully",
  showConfirmButton: false,
  timer: 1500
});
}
function name_validation(){
      if(nameRegex.test(cName.value)){
        p_nRegex.classList.replace("d-block","d-none")
        return true
    }else{
        p_nRegex.classList.replace("d-none","d-block")
        return false
    }
}
function name_required(){
  if(cName.value===""){
    return false;
  }else{
    return true;
  }
}
function phone_validation(){
      if(phoneRegex.test(cNumber.value)){
        p_pRegex.classList.replace("d-block","d-none")
        return true
    }else{
        p_pRegex.classList.replace("d-none","d-block")
        return false
    }
}
function phone_required(){
  if(cNumber.value===""){
    return false;
  }else{
    return true;
  }
}
function email_validation(){
      if(emailRegex.test(cEmail.value) || cEmail.value==="" ){
        p_eRegex.classList.replace("d-block","d-none")
        return true
    }else{
        p_eRegex.classList.replace("d-none","d-block")
        return false
    }
}
function check_dublicate(){
  for(var i=0 ;i<all_contact.length;i++){
    if(cNumber.value===all_contact[i].phone){
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `A contact with this phone number already exists: ${all_contact[i].name} `,
        customClass: {
          popup: 'my-high-zindex'
        }
      });
      return false;
    }
  }
  return true
} 
function check_dublicate_editing(){
  for(var i=0 ;i<all_contact.length;i++){
    if(i != index && cNumber.value===all_contact[i].phone){
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `A contact with this phone number already exists: ${all_contact[i].name} `,
        customClass: {
          popup: 'my-high-zindex'
        }
      });
      return false;
    }
  }
  return true
} 

// discussionnnnnnnnnnnnnnnnnnnnnnnnnnnnn
// declaretion of place of photo
// var profileImage;
// get_url.addEventListener("change", function() {
//     var file = get_url.files[0];
//     if (file) {
//         var reader = new FileReader();
//         reader.onload = function(e) {
//             profile.innerHTML = `<img src="${e.target.result}" class="w-100 rounded-circle" style="object-fit: cover;">`;
//         }
//         reader.readAsDataURL(file);
//     }
// });




