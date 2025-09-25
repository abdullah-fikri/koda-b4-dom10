const btn = document.getElementById("btn")
const table = document.querySelector("table")

let users = JSON.parse(localStorage.getItem("user"))
console.log(users[0])

users.forEach(element => {
    btn.addEventListener("click",(e)=>{
        e.preventDefault()
        const hasil = document.createElement("tr")
        hasil.innerHTML = `<td>${element.nama}
        <td>${element.age}
        <td>${element.gender}
        <td>${element.perokok}
        <td>${element.jenisRokok}`
        table.append(hasil)
    })
})