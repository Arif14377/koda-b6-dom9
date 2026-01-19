const form = document.getElementById("form-survey-rokok")
// console.log(form)

let dataSurvey = []

form.addEventListener('submit', (event) => {
    event.preventDefault()

    // console.log(event)
    const getName = event.target.name.value
    // console.log(name)
    const age = event.target.age.value
    const gender = event.target.gender.value
    const isRokok = event.target.isRokok.value
    const whichRokok = event.target.whichRokok.value

    dataSurvey.push(
        {
            name: getName, 
            age: age,
            gender: gender,
            isSmoke: isRokok,
            rokok: whichRokok
        }
    )

    window.localStorage.setItem("dataSurvey", JSON.stringify(dataSurvey))
    
})