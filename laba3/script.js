//у атрибуті href тегу a,
//• у атрибуті src тегу img,
//• у атрибуті action тегу form
//let all_students = [{name:"Jane", rate:5}, {name:"Doe", rate:4}, {name:"Loseer", rate: 2}]
let all_students = [];
let counter = 0;
function clean_form() {
  let da_form = document.forms[0]
  da_form[0].value = ""
  for (var i = 1; i <= 5; i++) {
    da_form[i].value = 2
  }
}

function add_info() {
  let temp_array = [0,0,0,0]
  for (var i = 1; i <= 5; i++) {
    let temp = document.forms[0].elements[i].value
    temp_array[temp-2] += 1
  }
  if (temp_array[3] == 5) {
    all_students[counter] = {name:document.forms[0].elements[0].value, rate:5}
  } else if ((temp_array[0] == 0) && (temp_array[1] == 0)) {
    all_students[counter] = {name:document.forms[0].elements[0].value, rate:4}
  } else if (temp_array[0] >= 1) {
    all_students[counter] = {name:document.forms[0].elements[0].value, rate:2}
  } else {
    all_students[counter] = {name:document.forms[0].elements[0].value, rate:3}
  }
  counter += 1
  clean_form()
  //document.forms[0].elements[1].value
}

function show_info() {
  let results_array = [0,0,0,0]
  let losers_str = "";

  for (var i = 0; i < all_students.length; i++) {
    results_array[all_students[i].rate - 2] += 1
    if (all_students[i].rate == 2) {
      losers_str += all_students[i].name;
      losers_str += ", "
    }
  }
  if (losers_str == "") losers_str = "нікого";
  else losers_str = losers_str.slice(0,losers_str.length-2)
  document.getElementById('test').innerHTML = 'З усіх ' + all_students.length + ' студентів ми маємо: <br>' +
                                              results_array[3] + ' відмінників;<br>' +
                                              results_array[2] + ' хорошистів;<br>' +
                                              results_array[1] + ' трієчників;<br>' +
                                              results_array[0] + ' неуспішних студентів, а саме: ' +
                                              losers_str + '.';
}
