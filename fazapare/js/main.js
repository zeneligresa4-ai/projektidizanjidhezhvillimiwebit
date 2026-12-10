function ndryshoMenune() {
  var menu = document.getElementById("navLinks");

  if (menu.style.display == "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}
function shfaqFjalekalimin(id, butoni) {
  var fusha = document.getElementById(id);

  if (fusha.type == "password") {
    fusha.type = "text";
    butoni.innerHTML = "Fshih";
  } else {
    fusha.type = "password";
    butoni.innerHTML = "Shfaq";
  }
}

function dergoFormen(event, id, mesazhi) {
  event.preventDefault();
  document.getElementById(id).innerHTML = mesazhi;
  return false;
}