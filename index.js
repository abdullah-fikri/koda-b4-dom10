const form = document.querySelector("form")

form.addEventListener("submit", (e)=>{
    e.preventDefault()
    const nama = document.getElementById("name").value
    const age = document.getElementById("age").value
    const gender = document.querySelector('input[name="gender"]:checked')?.value || ""
    const perokok = document.querySelector('input[name="perokok"]:checked')?.value || ""
    const jenisRokok = []
    document.querySelectorAll('input[name="jenis-rokok"]:checked').forEach(item =>{
        jenisRokok.push(item.value)
    })
    let data = JSON.parse(localStorage.getItem("user")) || []
     data.push(
        {"nama": nama,
        "age": age,
        "gender": gender,
        "perokok": perokok,
        "jenisRokok": jenisRokok}
     )
    window.localStorage.setItem("user", JSON.stringify(data))

    window.location.href = "submission.html"
})