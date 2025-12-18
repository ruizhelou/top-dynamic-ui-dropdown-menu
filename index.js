const dropdownBtn = document.querySelector(".dropdown-btn");
dropdownBtn.addEventListener("click", event => {
    const dropDownContent = document.querySelector(".dropdown-content")
    dropDownContent.classList.toggle("show");
})