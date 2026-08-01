function handleGetFormData() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const city = document.getElementById("city").value;
  const zipCode = document.getElementById("zip-code").value;
  const status = document.getElementById("status").checked;

  return {
    name: name,
    email: email,
    city: city,
    zipCode: zipCode,
    status: status,
  };
}

function isNumber(zipCode) {
  return !isNaN(zipCode);
}

function checkboxIsChecked() {
  const checkbox = document.getElementById("status");
  return checkbox.checked;
}

function validateFormData(formData) {
  return (
    formData.name !== "" &&
    formData.email !== "" &&
    formData.city !== "" &&
    isNumber(formData.zipCode) &&
    checkboxIsChecked() === true
  );
}

function submit(event) {
  event.preventDefault();

  const formData = handleGetFormData();
  const notifwarning = document.getElementById("warning");

  if (validateFormData(formData) === false) {
    notifwarning.innerHTML =
      '<p style="color: #ff6b6b; margin-top: 10px;">Periksa Form Sekali Lagi!</p>';
  } else {
    notifwarning.innerHTML =
      '<p style="color: #ff6b6b;  margin-top: 10px;">Data berhasil dikirim</p>';
  }
}

document.getElementById("myForm").addEventListener("submit", submit);
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("myForm").addEventListener("submit", submit);
});
