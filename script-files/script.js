const apiKey = "e80f283093ad6a5b6915988343409bb6"

let statusImg = document.createElement("img")
statusImg.setAttribute("class" , "weather-icon")
statusImg.setAttribute("src" , "")

setTimeout(() => {
    document.querySelector(".weather-splash").style.display = "none";
}, 7000);


document.getElementById("getWeatherBtn").addEventListener("click" , function () {
    
        let cityName = document.getElementById("cityInput").value

        if (cityName === ""){
            alert("You Must Enter City")
            return
        }

            fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`)
            .then(respose => respose.json())
            .then(data => {
                if (data.cod === "404") {
                    alert("This country is not found");
                    return;
                }

                
                
                console.log(data)
                statusImg.src = `assets/images/${data.weather[0].main.toLowerCase()}.png`
                document.getElementById("img").appendChild(statusImg)
                console.log(statusImg)
                
                document.querySelector(".temp-deg").textContent = `${data.main.temp}°C`
                document.querySelector(".name").textContent = `${data.name}`


                document.querySelector(".humidity").textContent = `${data.main.humidity}%`
                document.querySelector(".wind-speed").textContent = `${data.wind.speed} km/h`

                document.querySelector("#weather-details").style.display = "flex"


            })
})

































































// const apiKey = "e80f283093ad6a5b6915988343409bb6"


//  document.getElementById("getWeatherBtn").addEventListener("click", function () {
     
     //     const city = document.getElementById("cityInput").value;
     //     if (city === "") {
     //         alert("يرجى إدخال اسم المدينة");
     //         return;
     //     }
    
     //     const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ar`;
    
     //     fetch(apiUrl)
     //         .then(response => response.json())
     //         .then(data => {
     //             if (data.cod === "404") {
     //                 alert("لم يتم العثور على المدينة!");
     //                 return;
     //             }
    
     //             document.getElementById("cityName").textContent = `المدينة: ${data.name}`;
     //             document.getElementById("temperature").textContent = `درجة الحرارة: ${data.main.temp}°C`;
     //             document.getElementById("description").textContent = `الحالة: ${data.weather[0].description}`;
     //             document.getElementById("humidity").textContent = `الرطوبة: ${data.main.humidity}%`;
     //             document.getElementById("wind").textContent = `سرعة الرياح: ${data.wind.speed} م/ث`;
    
     //             document.getElementById("weatherResult").style.display = "block";
     //         })
     //         .catch(error => {
     //             console.error("حدث خطأ أثناء جلب البيانات:", error);
     //             alert("حدث خطأ، يرجى المحاولة لاحقًا.");
     //         });
//  });

