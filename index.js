const form = document.getElementById("form-survey-rokok")
// console.log(form)

const dataSurvey = []

const getData = JSON.parse(window.localStorage.getItem("dataSurvey"))

form.addEventListener('submit', (event) => {
    event.preventDefault()

    const data = new FormData(event.target)
    const obj = {
        name: data.get("name"),
        age: data.get("age"),
        gender: data.get("gender"),
        isRokok: data.get("isRokok"),
        whichRokok: data.getAll("whichRokok")
    }
    
    if (!getData) {
        dataSurvey.push(obj)
        window.localStorage.setItem("dataSurvey", JSON.stringify(dataSurvey))
    }
    
    dataSurvey.push(...getData, obj)
    window.localStorage.setItem("dataSurvey", JSON.stringify(dataSurvey))
})

// console.log(getData)

// const table = document.querySelector("table")


// getData.forEach(data => {
//     console.log(data.name)
//     const tableRow = document.createElement("tr")
//     table.append(tableRow)

//     const tdNama = document.createElement("tr")
//     tdNama.textContent = data.name
//     tableRow.append(tdNama)
//     const tdUmur = document.createElement("tr")
//     tdUmur.textContent = data.age
//     tableRow.append(tdUmur)
//     const tdGender = document.createElement("tr")
//     tdGender.textContent = data.gender
//     tableRow.append(tdGender)
//     const tdIsSmoke = document.createElement("tr")
//     tdIsSmoke.textContent = data.isSmoke
//     tableRow.append(tdIsSmoke)
// });